import React, { useContext, useRef, useState } from 'react'
import { assets } from '../../assets/assets'
import { AdminContext } from '../../context/AdminContext'
import { toast } from 'react-toastify'
import axios from 'axios'

const AddDoctor = () => {

    const[docImg, setDocImg]=useState(false)
    const[name,setName]=useState('')
    const[email,setEmail]=useState('')
    const[password,setPassword]=useState('')
    const[experience,setExperience]=useState('1 Year')
    const[fees,setFee]=useState('')
    const[about,setAbout]=useState('')
    const[speciality,setSpeciality]=useState('General Physician')
    const[degree,setDegree]=useState('')
    const[address1,setAddress1]=useState('')
    const[address2,setAddress2]=useState('')
    const[address3,setAddress3]=useState('')

    const {backendURL, aToken}=useContext(AdminContext)
    const [loading, setLoading] = useState(false);
    const formRef=useRef(null);


    const onSubmitHandler=async(event)=>{
        event.preventDefault()
        setLoading(true);
        try{
            if(!docImg){
                return toast.error("Image not uploaded!")
            }

            const formData=new FormData()

            formData.append('image',docImg)
            formData.append('name',name)
            formData.append('email',email)
            formData.append('password',password)
            formData.append('experience',experience)
            formData.append('fees',Number(fees))
            formData.append('about',about)
            formData.append('speciality',speciality)
            formData.append('degree',degree)
            formData.append('address',JSON.stringify({line1:address1,line2:address2,line3:address3}))

            //console log formData
            formData.forEach((value,key)=>{
                console.log(`${key}: ${value }`)
            })
            
            console.log(aToken)
            const{data}=await axios.post(
                backendURL+'/api/admin/add-doctor',formData,
                {
                    headers:{ Authorization:`Bearer ${aToken}`,
                    },
                }
            )

            if(data.success){
                toast.success(data.message)

                formRef.current?.scrollTo({
                top: 0,
                behavior: "smooth",
                });

                setDocImg(false)
                setName('')
                setEmail('')
                setPassword('')
                setDegree('')
                setAddress1('')
                setAddress2('')
                setAddress3('')
                setAbout('')
                setFee('')
            } else {
                toast.error(data.message)
            }
        }
        catch(error){
            toast.error(error.message)
            console.log(error)
        } finally {
            setLoading(false);
        }
    }

  return (
    <form onSubmit={onSubmitHandler} 
    className='m-5 w-full'>
        <p className='mb-3 text-lg font-medium'>Add Doctor</p>
        <div className={loading ? "opacity-60 pointer-events-none" : ""}>
        <div ref={formRef} 
        className='bg-white px-8 py-8 border rounded w-full max-w-4xl max-h-[80vh] overflow-y-scroll'>
            <div className='flex items-center gap-4 mb-8 text-gray-500'>
                <label htmlFor='doc-img'>
                    <img className='w-16 bg-gray-100 rounded-full cursor-pointer'
                     src={docImg ? URL.createObjectURL(docImg) :assets.upload_area} alt=""/>
                </label>
                <input onChange={(e)=>setDocImg(e.target.files[0])} type='file' id='doc-img' hidden/>
                
                {docImg && (
                    <button
                    type="button"
                    onClick={() => setDocImg(null)}
                    className="text-s text-red-500 underline"
                    >
                    Remove
                    </button>
                )}
                <p>Upload Doctor <br/>picture</p>
            </div>

            <div className='flex flex-col lg:flex-row items-start gap-10 text-gray-600'>
                <div className='w-full lg:flex-1 flex flex-col gap-4'>

                    <div className='flex-1 flex flex-col gap-1'>
                        <p>Doctor Name</p>
                        <input onChange={(e)=>setName(e.target.value)} value={name} 
                        className='border rounded px-3 py-2' type='text' placeholder='Name' required/>
                    </div> 

                    <div className='flex-1 flex flex-col gap-1'>
                        <p>Doctor Email</p>
                        <input onChange={(e)=>setEmail(e.target.value)} value={email} 
                        className='border rounded px-3 py-2' type='email' placeholder='Email' required/>
                    </div>

                    <div className='flex-1 flex flex-col gap-1'>
                        <p>Doctor Password </p>
                        <input onChange={(e)=>setPassword(e.target.value)} value={password}
                        className='border rounded px-3 py-2' type='password' placeholder='Password' required/>
                    </div>

                    <div className='flex-1 flex flex-col gap-1'>
                        <p>Experience (Years)</p>
                        {/* <select onChange={(e)=>setExperience(e.target.value)} value={experience}
                        className='border rounded px-3 py-2' name="" id="">
                            <option value="1 Year">1 Year</option>
                            <option value="2 Year">2 Years</option>
                            <option value="3 Year">3 Years</option>
                            <option value="4 Year">4 Years</option>
                            <option value="5 Year">5 Years</option>
                            <option value="6 Year">6 Years</option>
                            <option value="7 Year">7 Years</option>
                            <option value="8 Year">8 Years</option>
                            <option value="9 Year">9 Years</option>
                            <option value="10 Year">10 Years</option>
                        </select> */}
                        <input
                        type="number"
                        min="0"
                        max="50"
                        className="border rounded px-3 py-2"
                        placeholder="Experience"
                        />

                    </div>

                    <div className='flex-1 flex flex-col gap-1'>
                        <p>Fees</p>
                        <input onChange={(e)=>setFee(e.target.value)} value={fees}
                        className='border rounded px-3 py-2' type='number' placeholder='Fees' required/>
                    </div>

                </div>
                <div className='w-full lg:flex-1 flex flex-col gap-4 '>

                    <div className='flex-1 flex flex-col gap-1'>
                        <p>Speciality</p>
                        <select onChange={(e)=>setSpeciality(e.target.value)} value={speciality} 
                        className='border rounded px-3 py-2' name="" id="">
                            <option value='General Physician'>General Physician</option>
                            <option value='Gynecologist'>Gynecologist</option>
                            <option value='Dermatalogist'>Dermatologist</option>
                            <option value='Pediatricians'>Pediatrician</option>
                            <option value='Neurologist'>Neurologist</option>
                            <option value='Gastroenterologist'>Gastroentrologist</option>  
                        </select>
                    </div>
                    <div className='flex-1 flex flex-col gap-1'>
                        <p>Education</p>
                        <input onChange={(e)=>setDegree(e.target.value)} value={degree} 
                        className='border rounded px-3 py-2' type='text' placeholder='Education' required/>
                    </div>
                    <div className='flex-1 flex flex-col gap-1'>
                        <p>Address</p>
                        <input onChange={(e)=>setAddress1(e.target.value)} value={address1} 
                        className='border rounded px-3 py-2' type='text' placeholder='Address Line 1'/>
                        <input onChange={(e)=>setAddress2(e.target.value)} value={address2}
                        className='border rounded px-3 py-2' type='text' placeholder='Address Line 2'/>
                        <input onChange={(e)=>setAddress3(e.target.value)} value={address3} 
                        className='border rounded px-3 py-2' type='text' placeholder='Address Line 3'/>
                    </div>
                        
                </div>
            </div>

            <div>
                <p className='mt-4 mb-2'>About Doctor</p>
                <textarea onChange={(e)=>setAbout(e.target.value)} value={about} 
                className='w-full px-4 pt-2 border rounded ' placeholder='Write about the Doctor' rows={5} required /> 
            </div>

            <button
                type="submit"
                disabled={loading}
                className={`px-10 py-3 mt-4 text-white rounded-full 
                ${loading ? "bg-gray-400 cursor-not-allowed" : "bg-primary"}`}
            >
                {loading ? "Adding Doctor..." : "Add Doctor"}
            </button>

            {/* <button type='submit' 
            className='bg-primary px-10 py-3 mt-4 text-white rounded-full'>Add Doctor</button> */}
        </div>
        </div>
    </form>
  )
}

export default AddDoctor