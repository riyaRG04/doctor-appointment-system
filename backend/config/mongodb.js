import mongoose from "mongoose";

const connectDB = async()=>{

    if (mongoose.connections[0].readyState) return;
    mongoose.connection.on('connected', ()=>console.log("Database connected"))
    await mongoose.connect(`${process.env.MONGODB_URI}/prescripto`)
}

export default connectDB