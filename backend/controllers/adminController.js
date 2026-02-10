import validator from 'validator'
import bcrypt from 'bcrypt'
import {v2 as cloudinary} from 'cloudinary'
import doctorModel from '../models/doctorModel.js'
import jwt from 'jsonwebtoken'

// API for adding doctor
const addDoctor= async(req,res)=>{
    try {

        const {name, email,password,speciality,degree,experience,about,fees,address}=req.body
        const imageFile=req.file

        // console.log({name, email,password,speciality,degree,experience,about,fees,address},imageFile)
        // checking for all data to add doctor 
        if(!name || !email || !password||!speciality||!degree||!experience||!about||!fees||!address ){
            return res.json({success:false,message:"Missing Details "})
        }

        // validating email format
        if(!validator.isEmail(email)){
            return res.json({success:false,message:"Please enter a valid email id"})
        }
        
        // validating storng password
        if(password.length < 8){
            return res.json({success:false,message:"Please enter a password of length more that 8 characters"})
        }

        // emcrypt the password and save it in the database 
        // for this bcrypt package will be used 
        // hashing doctor password 
        const salt=await bcrypt.genSalt(10)
        const hashedPassword= await bcrypt.hash(password,salt) // we will get one encrpted password in this variable 
        
        // upload image to cloudinary 
        const imageUpload= await cloudinary.uploader.upload(imageFile.path, {resource_type:"image"})
        const imageUrl=imageUpload.secure_url

        // now we need to save these data in out database 
        // data format for the doctor 
        const doctorData={
            name,
            email,
            image:imageUrl,
            password:hashedPassword,
            speciality,
            degree,
            experience,
            about,
            fees,
            address:JSON.parse(address), // address will be stored as an object in the database
            date:Date.now() 
        }

        // now store it in the database 
        const newDoctor=new doctorModel(doctorData)
        await newDoctor.save()

        res.json({success:true,message:"Doctor Added"})

    } catch (error) {
        console.error(error);
        res.json({
        success: false,
        message: "Error adding doctor"
        });
    }
}

// API for admin login 
const loginAdmin=async (req,res) => {
    try {

        const{email,password}=req.body
        if(email=== process.env.ADMIN_EMAIL && password=== process.env.ADMIN_PASSWORD){
            // create one token and send it to the user for that we will use jwt 
            // const token=jwt.sign(email+password,process.env.JWT_SECRET) original/initial

            const token = jwt.sign(
                { email, role: "admin" },
                process.env.JWT_SECRET,
                { expiresIn: "1d" }
            );

            res.json({success:true,token})

        } else{
            res.json({success:false,message:"Invalid Credentials"})
        }
        
    } catch (error) {
        console.log(error)
        res.json({success:false,message:error.message})
        
    }
    
}

// API to get all doctors list in the admin panel
const allDoctors=async (req,res)=>{
    try {
        const doctors=await doctorModel.find({}).select('-password')
        res.json({success:true,doctors})
        
    } catch (error) {
        console.log(error)
        res.json({success:false,message:error.message})
    }
}

// GET single doctor by ID
const getDoctorById = async (req, res) => {
  try {
    const { id } = req.params;

    const doctor = await doctorModel.findById(id).select("-password");

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: "Doctor not found",
      });
    }

    res.json({
      success: true,
      doctor,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch doctor",
    });
  }
};


export {addDoctor, loginAdmin, allDoctors, getDoctorById}