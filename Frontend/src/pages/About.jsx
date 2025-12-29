import React from 'react'
import { assets } from '../assets/assets_frontend/assets'

const About = () => {
  return (
    <div className="px-4 sm:px-10">

      {/* ---------- Heading ---------- */}
      <div className="text-center mt-10">
        <p className="text-3xl font-semibold text-gray-800">
          ABOUT <span className="text-primary">US</span>
        </p>
        <div className="w-20 h-1 bg-primary mx-auto mt-3 rounded-full"></div>
      </div>

      {/* ---------- About Content ---------- */}
      <div className="my-12 flex flex-col md:flex-row gap-12 items-center">
        <img
          className="w-full md:max-w-[360px] rounded-xl shadow-sm"
          src={assets.about_image}
          alt="About Us"
        />

        <div className="flex flex-col gap-5 md:w-2/4 text-gray-600 text-[15px] leading-relaxed">
          <p>
            Welcome to our Doctor Appointment Booking Platform!
            We are dedicated to connecting patients with top-rated healthcare
            professionals for a seamless and convenient appointment scheduling experience.
            Our platform offers a wide range of medical specialties, allowing users
            to find the right doctor for their specific needs.
          </p>

          <p>
            With an easy-to-use interface, secure booking system, and comprehensive
            doctor profiles, we strive to make healthcare accessible and efficient
            for everyone.
          </p>

          <p className="font-semibold text-gray-800 mt-2">
            Our Mission
          </p>

          <p>
            Our mission is to revolutionize the way people access healthcare by
            providing a user-friendly platform that connects patients with
            qualified doctors, ensuring timely and efficient medical consultations.
          </p>
        </div>
      </div>

      {/* ---------- Why Choose Us ---------- */}
      <div className="text-center my-14">
        <p className="text-3xl font-semibold text-gray-800">
          WHY <span className="text-primary">CHOOSE US</span>
        </p>
        <div className="w-20 h-1 bg-primary mx-auto mt-3 rounded-full"></div>
      </div>

      {/* ---------- Feature Cards ---------- */}
      <div className="flex flex-col md:flex-row gap-6 mb-20">
        {[
          {
            title: 'Fast and Easy Booking',
            desc: 'Book appointments quickly with a smooth and hassle-free process.'
          },
          {
            title: 'Expert Doctors',
            desc: 'Get access to experienced and trusted doctors across specialities.'
          },
          {
            title: 'Personalized Care',
            desc: 'Find doctors that perfectly match your health needs and preferences.'
          }
        ].map((item, index) => (
          <div
            key={index}
            className="
              flex-1 border rounded-xl px-8 py-10
              text-gray-600 text-[15px]
              hover:bg-primary hover:text-white
              transition-all duration-300
              cursor-pointer
            "
          >
            <p className="font-semibold text-lg mb-3">
              {item.title}
            </p>
            <p>
              {item.desc}
            </p>
          </div>  
        ))}

      </div>
    </div>
  )
}

export default About


// import React from 'react'
// import { assets } from '../assets/assets_frontend/assets'

// const About = () => {
//   return (
//     <div>
//     <div>
//       <p>ABOUT <span>US</span></p>
//     </div>

//     <div className='my-10 flex flex-col md:flex-row gap-12'>
//       <img className='w-full md:max-w-[360px]' src={assets.about_image} alt="About Us" />
//       <div className='flex flex-col justify-center gap-4 md:w-2/4 text-medium text-gray-600'>
//         <p>
//           Welcome to our Doctor Appointment Booking Platform! 
//           We are dedicated to connecting patients with top-rated healthcare professionals for a seamless and convenient appointment scheduling experience. 
//           Our platform offers a wide range of medical specialties, allowing users to find the right doctor for their specific needs. 
//           With an easy-to-use interface, secure booking system, and comprehensive doctor profiles, we strive to make healthcare accessible and efficient for everyone. 
//           Whether you're seeking routine check-ups or specialized care, our goal is to ensure you receive the best medical attention possible.
//         </p>
//         <b>Our Mission</b>
//         <p>Our mission is to revolutionize the way people access healthcare by providing a user-friendly platform that connects patients with qualified doctors, ensuring timely and efficient medical consultations.</p>
//       </div>
//     </div>
//     <div className='my-10'>
//       <p>WHY <span className='text-gray-700 font-semibold'>CHOOSE US</span></p>
//     </div>

//     <div className='flex flex-col md:flex-row mb-20'>
//       <div 
//         className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>
//         <b>Fast and Easy Booking</b>
//         <p>Our platform allows you to book appointments quickly and easily, saving you time and reducing stress.</p>
//       </div>
//       <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>
//         <b>Expert Doctors</b>
//         <p>We connect you with highly qualified and experienced doctors in various specialties.</p>
//       </div>
//       <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>
//         <b>Personalization</b>
//         <p>Find doctors that match your specific health needs and preferences.</p>
//       </div>
//     </div>
// </div>
//   )
// }

// export default About