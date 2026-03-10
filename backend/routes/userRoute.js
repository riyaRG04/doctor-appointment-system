import express from 'express'
import { getProfile, loginUser, registerUser, updateProfile, bookApointment,listAppointment, cancelAppointment, paymentRazroPay, verifyRazorPay } from '../controllers/userController.js'
import authUser from '../middleware/authUser.js'
import upload from '../middleware/multer.js'

const userRouter = express.Router()

// Creating API using the router

userRouter.post('/register', registerUser)
userRouter.post('/login',loginUser)

userRouter.get('/get-profile', authUser, getProfile)
userRouter.post('/update-profile', upload.single('image'),authUser,updateProfile)

userRouter.post('/book-appointment', authUser, bookApointment)
userRouter.get('/appointments', authUser, listAppointment)
userRouter.post('/cancel-appointment', authUser, cancelAppointment)
userRouter.post('/payment-razorpay', authUser, paymentRazroPay)
userRouter.post('/verifyRazorPay', authUser, verifyRazorPay)

export default userRouter