// import mongoose from "mongoose";

// const connectDB = async()=>{

//     if (mongoose.connections[0].readyState) return;
//     mongoose.connection.on('connected', ()=>console.log("Database connected"))
//     await mongoose.connect(process.env.MONGODB_URI)
// }

// export default connectDB

import mongoose from "mongoose";

let isConnected = false;

const connectDB = async () => {
  if (isConnected) return;

  if (mongoose.connections[0].readyState) {
    isConnected = true;
    return;
  }

  try {
    await mongoose.connect(process.env.MONGODB_URI);
    isConnected = true;
    console.log("Database connected");
  } catch (error) {
    console.log("DB connection error:", error);
  }
};

export default connectDB;