import { NavLink, useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets_frontend/assets'
import { useContext, useState, useEffect } from 'react'
import { AppContext } from '../context/AppContext'

const Navbar = () => {
  const navigate = useNavigate()
  const [showMenu, setShowMenu] = useState(false)        // profile dropdown
  const [showMobileMenu, setShowMobileMenu] = useState(false)
  const {token, setToken, userData} = useContext(AppContext)

  const logOut = () => {
    setToken(false)
    localStorage.removeItem('token')
      setShowMenu(false)
  navigate('/')

  }

  const navItem = (to, label, onClick) => (
    <NavLink to={to} onClick={onClick}>
      {/* isActive => true → current route matches to ; false → it doesn’t */}
      {({ isActive }) => (
        <li
          className={`py-2 font-medium ${
            isActive ? 'text-primary' : 'text-gray-700'
          }`}
        >
          {label}
        </li>
      )}
    </NavLink>
  )

  useEffect(() => {
  setShowMenu(false)
}, [token])

  return (
    <>
      {/* ================= Navbar ================= */}
      <div className="flex items-center justify-between text-sm py-5 mb-5 border-b border-gray-300">

        {/* Logo */}
        <img
          className="w-40 cursor-pointer"
          src={assets.logo}
          alt="logo"
          onClick={() => navigate('/')}
        />

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-start gap-5 font-medium" onClick={()=>setShowMenu(false)} >
          {navItem('/', 'Home')}
          {navItem('/doctors', 'All Doctors')}
          {navItem('/about', 'About')}
          {navItem('/contact', 'Contact')}
        </ul>

        {/* Right Section */}
        <div className="flex items-center gap-4 relative">

          {/* Auth Section */}
          {token && userData ? (
            <div className="flex items-center gap-2 cursor-pointer">
              <img
                className="w-15 rounded-full " 
                src={userData.image} 
                onClick={() => setShowMenu(prev => !prev)}/>
              {/* React guarantees that when you write: setShowMenu(prev => !prev) prev is the latest value of showMenu Even if multiple updates happen quickly */}
              {/* <img
                className="w-2.5"
                src={assets.dropdown_icon}
                onClick={() => setShowMenu(prev => !prev)}
              /> */}

              {/* Profile Dropdown */}
              {showMenu && (
                <div className="absolute top-12 right-0 bg-white shadow-lg rounded-md py-2 w-40 z-50">
                  <p
                    onClick={() => {
                      navigate('/myprofile')
                      setShowMenu(false)
                    }}
                    className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                  >
                    My Profile
                  </p>
                  <p
                    onClick={() => {
                      navigate('/my-appointments')
                      setShowMenu(false)
                    }}
                    className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                  >
                    My Appointments
                  </p>
                  <p
                    onClick={
                      logOut
                      // setShowMenu(false)
                      // navigate('/')
                    }
                    className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                  >
                    Logout
                  </p>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={() => navigate('/login')}
              className="bg-primary text-white px-6 py-2 rounded-full font-medium cursor-pointer"
            >
              Create Account / Login
            </button>
          )}

          {/* Mobile Menu Icon */}
          <img
            onClick={() => setShowMobileMenu(true)}
            className="w-6 md:hidden cursor-pointer"
            src={assets.menu_icon}
            alt="menu"
          />
        </div>
      </div>
      
      {/* ================= Mobile Menu ================= */}
      {showMobileMenu && (
        <div className="fixed inset-0 bg-black/40 z-50 md:hidden">

          {/* Drawer */}
          <div className="absolute right-0 top-0 h-full w-3/4 bg-white p-6 flex flex-col gap-4">

            {/* Close */}
            <div className="flex justify-end">
              <button
                onClick={() => setShowMobileMenu(false)}
                className="text-xl font-bold"
              >
                ✕
              </button>
            </div>

            {/* Links */}
            <ul className="flex flex-col gap-3">
              {navItem('/', 'Home', () => setShowMobileMenu(false))}
              {navItem('/doctors', 'All Doctors', () => setShowMobileMenu(false))}
              {navItem('/about', 'About', () => setShowMobileMenu(false))}
              {navItem('/contact', 'Contact', () => setShowMobileMenu(false))}
            </ul>

            <hr />

            {/* Auth Actions */}
            {token ? (
              <div className="flex flex-col gap-3">
                <p
                  onClick={() => {
                    navigate('/myprofile')
                    setShowMobileMenu(false)
                  }}
                  className="cursor-pointer"
                >
                  My Profile
                </p>
                <p
                  onClick={() => {
                    navigate('/myappointments')
                    setShowMobileMenu(false)
                  }}
                  className="cursor-pointer"
                >
                  My Appointments
                </p>
                <p
                  onClick={
                    logOut  
                  }
                  className="cursor-pointer text-red-500"
                >
                  Logout
                </p>
              </div>
            ) : (
              <button
                onClick={() => {
                  navigate('/login')
                  setShowMobileMenu(false)
                }}
                className="bg-primary text-white py-2 rounded-full cursor-pointer"
              >
                Create Account
              </button>
            )}
          </div>
        </div>
      )}
    </>
  )
}

export default Navbar


// fixed navbar
// import { NavLink, useNavigate } from 'react-router-dom'
// import { assets } from '../assets/assets_frontend/assets'
// import { useState } from 'react'

// const Navbar = () => {
//   const navigate = useNavigate()
//   const [showMenu, setShowMenu] = useState(false)
//   const [showMobileMenu, setShowMobileMenu] = useState(false)
//   const [token, setToken] = useState(true)

//   const navItem = (to, label, onClick) => (
//     <NavLink to={to} onClick={onClick}>
//       {({ isActive }) => (
//         <li
//           className={`py-2 font-medium ${
//             isActive ? 'text-primary' : 'text-gray-700'
//           }`}
//         >
//           {label}
//         </li>
//       )}
//     </NavLink>
//   )

//   return (
//     <>
//       {/* ================= Fixed Navbar ================= */}
//       <header className="fixed top-0 left-0 w-full h-16 bg-white border-b border-gray-300 z-50">
//         <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between text-sm">

//           {/* Logo */}
//           <img
//             className="w-36 cursor-pointer"
//             src={assets.logo}
//             alt="logo"
//             onClick={() => navigate('/')}
//           />

//           {/* Desktop Menu */}
//           <ul className="hidden md:flex gap-5 font-medium">
//             {navItem('/', 'Home')}
//             {navItem('/doctors', 'All Doctors')}
//             {navItem('/about', 'About')}
//             {navItem('/contact', 'Contact')}
//           </ul>

//           {/* Right Section */}
//           <div className="flex items-center gap-4 relative">
//             {token ? (
//               <div className="flex items-center gap-2 cursor-pointer">
//                 <img className="w-9 rounded-full" src={assets.profile_pic} />
//                 <img
//                   className="w-2.5"
//                   src={assets.dropdown_icon}
//                   onClick={() => setShowMenu(prev => !prev)}
//                 />

//                 {/* Profile Dropdown */}
//                 {showMenu && (
//                   <div className="absolute top-10 right-0 bg-white shadow-lg rounded-md py-2 w-40">
//                     <p
//                       onClick={() => {
//                         navigate('/myprofile')
//                         setShowMenu(false)
//                       }}
//                       className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
//                     >
//                       My Profile
//                     </p>
//                     <p
//                       onClick={() => {
//                         navigate('/myappointments')
//                         setShowMenu(false)
//                       }}
//                       className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
//                     >
//                       My Appointments
//                     </p>
//                     <p
//                       onClick={() => {
//                         setToken(false)
//                         setShowMenu(false)
//                       }}
//                       className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
//                     >
//                       Logout
//                     </p>
//                   </div>
//                 )}
//               </div>
//             ) : (
//               <button
//                 onClick={() => navigate('/login')}
//                 className="bg-primary text-white px-6 py-2 rounded-full"
//               >
//                 Create Account
//               </button>
//             )}

//             {/* Mobile Menu Icon */}
//             <img
//               onClick={() => setShowMobileMenu(true)}
//               className="w-6 md:hidden cursor-pointer"
//               src={assets.menu_icon}
//               alt="menu"
//             />
//           </div>
//         </div>
//       </header>

//       {/* ================= Mobile Menu ================= */}
//       {showMobileMenu && (
//         <div className="fixed inset-0 bg-black/40 z-50 md:hidden">
//           <div className="absolute right-0 top-0 h-full w-3/4 bg-white p-6">
//             <div className="flex justify-end mb-4">
//               <button onClick={() => setShowMobileMenu(false)}>✕</button>
//             </div>

//             <ul className="flex flex-col gap-3">
//               {navItem('/', 'Home', () => setShowMobileMenu(false))}
//               {navItem('/doctors', 'All Doctors', () => setShowMobileMenu(false))}
//               {navItem('/about', 'About', () => setShowMobileMenu(false))}
//               {navItem('/contact', 'Contact', () => setShowMobileMenu(false))}
//             </ul>
//           </div>
//         </div>
//       )}
//     </>
//   )
// }

// export default Navbar


// without mobile menu content 
// import { NavLink, useNavigate } from 'react-router-dom'
// import { assets } from '../assets/assets_frontend/assets'
// import { useState } from 'react'

// const Navbar = () => {
//   const navigate = useNavigate()
//   const [showMenu, setShowMenu] = useState(false)
//   const [token, setToken] = useState(true)

//   const navItem = (to, label) => (
//     <NavLink
//       to={to}
//       className="flex flex-col items-center"
//     >
//       {({ isActive }) => (
//         <>
//           <li className="py-1">{label}</li>
//           <span
//             className={`h-0.5 w-3/5 rounded-full transition-all
//               ${isActive ? 'bg-primary' : 'bg-transparent'}`}
//           />
//         </>
//       )}
//     </NavLink>
//   )

//   return (
//     <div className="flex items-center justify-between text-sm py-4 mb-5 border-b border-gray-300">
//       <img
//         className="w-40 cursor-pointer"
//         src={assets.logo}
//         alt="logo"
//         onClick={() => navigate('/')}
//       />

//       <ul className="hidden md:flex items-start gap-5 font-medium">
//         {navItem('/', 'Home')}
//         {navItem('/doctors', 'All Doctors')}
//         {navItem('/about', 'About')}
//         {navItem('/contact', 'Contact')}
//       </ul>

//       <div className="flex items-center gap-4 relative">
//         {token ? (
//           <div className="flex items-center gap-2 cursor-pointer">
//             <img className="w-10 rounded-full" src={assets.profile_pic} />
//             <img
//               className="w-2.5"
//               src={assets.dropdown_icon}
//               onClick={() => setShowMenu(!showMenu)}
//             />

//             {showMenu && (
//               <div className="absolute top-12 right-0 bg-white shadow-lg rounded-md py-2 w-40">
//                 <p
//                   onClick={() => {
//                     navigate('/myprofile')
//                     setShowMenu(false)
//                   }}
//                   className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
//                 >
//                   My Profile
//                 </p>
//                 <p
//                   onClick={() => {
//                     navigate('/myappointments')
//                     setShowMenu(false)
//                   }}
//                   className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
//                 >
//                   My Appointments
//                 </p>
//                 <p
//                   onClick={() => {
//                     setToken(false)
//                     setShowMenu(false)
//                   }}
//                   className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
//                 >
//                   Logout
//                 </p>
//               </div>
//             )}
//           </div>
//         ) : (
//           <button
//             onClick={() => navigate('/login')}
//             className="bg-primary text-white px-8 py-4 rounded-full font-medium cursor-pointer"
//           >
//             Create Account
//           </button>
//         )}
//         <img
//           onClick={()=>{setShowMenu(true)}}
//           className='w-6 md:hidden' 
//           src={assets.menu_icon } 
//           alt=""/>
//           {/* ----mobile menu----- */}
//       </div>
//     </div>
//   )
// }

// export default Navbar

// import React, { use } from 'react'
// import { NavLink, useNavigate } from 'react-router-dom'
// import { assets } from '../assets/assets_frontend/assets'

// const Navbar = () => {
//     const navigate=useNavigate();
//     const [showMenu,setShowMenu]=React.useState(false);
//     const [token,setToken]=React.useState(true);
//   return (
//     <div className='flex items-center justify-between text-sm py-4 mb-5 border-b-gray-300 border-b'>
//         <img className='w-40 cursor-pointer' src={assets.logo} alt="logo"/>
//         <ul className='hidden md:flex items-start gap-5 font-medium'>
//             <NavLink to="/">
//                 <li className='py-1'>Home</li>
//                 <hr className='border-none outline-none h-0.5 bg-primary w-3/5 m-auto'/>
//             </NavLink>
//             <NavLink to="/about">       
//                 <li className='py-1'>About</li>
//                 <hr className='border-none outline-none h-0.5 bg-primary w-3/5 m-auto'/>  
//             </NavLink>
//             <NavLink to="/doctors">       
//                 <li className='py-1'>All Doctors</li>
//                 <hr className='border-none outline-none h-0.5 bg-primary w-3/5 m-auto'/>
//             </NavLink>
//             <NavLink to="/contact">       
//                 <li className='py-1'>Contact</li>
//                 <hr className='border-none outline-none h-0.5 bg-primary w-3/5 m-auto'/>
//             </NavLink>
//         </ul>
//         <div className='flex items-center gap-4'>
//             {
//                 // token === true → user is treated as logged in
//                 // token === false → user is treated as not logged in
//                 token ?
//                 <div className='flex items-center gap-2 cursor-pointer relative'>
//                     <img className='w-10 rounded-full' src={assets.profile_pic} alt='Profile'/>
//                     <img className='w-2.5' src={assets.dropdown_icon} alt='Dropdown' onClick={()=>setShowMenu(!showMenu)}/>
//                     <div className={`absolute top-12 right-0 bg-white shadow-lg rounded-md py-2 w-40 ${showMenu ? 'block' : 'hidden'}`}>
//                         <p onClick={()=>{navigate('/myprofile'); setShowMenu(false);}} className='px-4 py-2 hover:bg-gray-100 cursor-pointer'>My Profile</p>
//                         <p onClick={()=>{navigate('/myappointments'); setShowMenu(false);}} className='px-4 py-2 hover:bg-gray-100 cursor-pointer'>My Appointments</p>
//                         <p onClick={()=>{setToken(false); setShowMenu(false);}} className='px-4 py-2 hover:bg-gray-100 cursor-pointer'>Logout</p>
//                         </div>
//                 </div>
//                 :
//                 <button onClick={()=>navigate('/login')} className='!bg-primary text-black px-8 py-4 rounded-md font-medium'>Create Account</button>
//             }
//             {/* <button onClick={()=>navigate('/login')} className='bg-primary text-black px-8 py-4 rounded-md font-medium'>Create Account</button> */}
//             {/* <button className="bg-primary text-black px-6 py-3"> */}
//                 {/* Create Account */}
//             {/* </button> */}

//         </div>
        
//     </div>
//   )
// }

// export default Navbar

