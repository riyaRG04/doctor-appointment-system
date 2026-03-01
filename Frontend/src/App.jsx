import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/home'
import About from './pages/About'
import Doctors from './pages/Doctors'
import Contact from './pages/Contact'
import Login from './pages/Login'
import Myprofile from './pages/Myprofile'
import MyAppointments from './pages/MyAppointments'
import Appointment from './pages/Appointment'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import { ToastContainer, toast } from 'react-toastify'
// import 'react-toastify/dist/ReactToastify.css'


export const App = () => {
  return (

    <div className='mx-4 sm:mx-[10%]'>      
      <ToastContainer/>
      <ScrollToTop/>
      <Navbar/>
      {/* off-set content for a fixed navbar */}
      {/* <main className='pt-20'> */}
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/doctors' element={<Doctors />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/login' element={<Login />} />
        <Route path='/myprofile' element={<Myprofile />} />
        <Route path='/my-appointments' element={<MyAppointments />} />  
        <Route path='/appointment/:docid' element={<Appointment />} />
      </Routes>
      {/* </main> */}
      <Footer /> 
    </div>  
  )
}

export default App



