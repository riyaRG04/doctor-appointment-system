import express from 'express'
import { addDoctor, allDoctors, loginAdmin, getDoctorById, appointmentsAdmin, appointmentCancel, adminDashboard} from '../controllers/adminController.js'
import upload from '../middleware/multer.js'
import authAdmin from '../middleware/authAdmin.js'
import { changeAvailability } from '../controllers/doctorController.js';

console.log("ADMIN ROUTE FILE LOADED");

const adminRouter=express.Router()

adminRouter.post("/login", loginAdmin);

adminRouter.get("/test", (req, res) => {
  res.send("Admin route working");
});

adminRouter.post("/add-doctor", authAdmin, upload.single("image"), addDoctor);
adminRouter.post('/all-doctors',authAdmin,allDoctors)
adminRouter.post('/change-availability',authAdmin,changeAvailability)

adminRouter.get(
  "/doctors-list/:id",
  authAdmin,
  getDoctorById
);

adminRouter.get('/appointments',authAdmin, appointmentsAdmin)
adminRouter.post('/cancel-appointment', authAdmin, appointmentCancel)
adminRouter.get('/dashboard',authAdmin, adminDashboard)

//whenever we call the end point /add-doctor , then in the form data we will have to send the image 
// while calling this function we need to pass the form data so we will add the middleware 
// adminRouter.post(
//     "/add-doctor",
//     authAdmin,
//     upload.single('image'),
//     addDoctor)
// adminRouter.post('/login',loginAdmin)



export default adminRouter

// import express from "express";
// import authAdmin from "../middleware/authAdmin.js";

// const adminRouter = express.Router();

// adminRouter.post(
//   "/add-doctor",
//   authAdmin,
//   (req, res) => {
//     res.send("Auth middleware passed");
//   }
// );

// export default adminRouter;


