import React from 'react'
import { assets } from '../assets/assets_frontend/assets'

const Header = () => {
  return (
    <div className="flex flex-col md:flex-row bg-primary rounded-lg px-6 md:px-10 lg:px-20 overflow-hidden">
    
      {/* Left side */}
      <div className="md:w-1/2 flex flex-col justify-center gap-6 py-4 md:py-6">
        <p className="text-3xl md:text-4xl lg:text-5xl text-white font-semibold leading-snug">
          Book Appointments <br /> with Top Doctors Near You
        </p>

        <p className="text-white text-sm md:text-base leading-relaxed max-w-md">
          Browse through our extensive list of trusted doctors,
          <br /> schedule your appointment hassle-free.
        </p>

        <a
          href="#speciality"
          className="inline-flex items-center gap-2 bg-white text-primary px-6 py-3 rounded-md font-medium w-fit hover:scale-105 transition"
        >
          Book appointment
          <img src={assets.arrow_icon} alt="arrow right" className="w-4" />
        </a>

        <img
          src={assets.group_profiles}
          alt="group profiles"
          className="w-52 mt-4"
        />
      </div>

      {/* Right side */}
      <div className="md:w-1/2 relative flex justify-center">
        <img
          src={assets.header_img}
          alt="header"
          className="w-full max-w-md max-h-[380px] md:absolute bottom-0 h-auto"
        />
      </div>

    </div>
  )
}

export default Header


// import React from 'react'
// import { assets } from '../assets/assets_frontend/assets'

// const Header = () => {
//   return (
//     <div className='flex flex-col md:flex-row flex-wrap bg-primary rounded-lg px-6 md:px-10 lg:px-20'>
//         {/* Left side of the header */}
//         <div className='md:w-1/2 flex flex-col items-start justify-center gap-4 py-10 m-auto md:py-[10vw] md:mb-[-30px]'> 
//             <p className='text-3xl md:text-4xl lg:text-5xl text-white font-semibold leading-tight md:leading-tight lg:leading-tight'>
//                 Book Appointments <br /> with Top Doctors Near You
//             </p>
//             </div>
//                 <img src={assets.group_profiles} alt="header image"/>
//                 <p> Browse through our extensive list of trusted doctors,
//                     <br /> Schedule your appointment hasle-free.
//                 </p>
//             <div>
//             <a href="/doctors" >
//                 Book appointment <img src={assets.arrow_icon} alt="arrow right" className='w-4'/>
//             </a>
//         </div>
//         {/* Right side of the header */}
//         <div className='md:w-1/2 relative'>
//             <img src={assets.header_img} alt="header" className='w:full md:absolute bottom-0 h-auto rounded-lg '/>
//         </div>
//     </div>
//   )
// }

// export default Header