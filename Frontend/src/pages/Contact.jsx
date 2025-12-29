import React from 'react'
import { assets } from '../assets/assets_frontend/assets'

const Contact = () => {
  return (
    <div className="px-4 sm:px-10">

      {/* ---------- Heading ---------- */}
      <div className="text-center mt-10">
        <p className="text-3xl font-semibold text-gray-800">
          CONTACT <span className="text-primary">US</span>
        </p>
        <div className="w-16 h-1 bg-primary mx-auto mt-3 rounded-full"></div>
      </div>

      {/* ---------- Content ---------- */}
      <div className="my-14 flex flex-col md:flex-row gap-12 items-center">

        {/* Image */}
        <img
          src={assets.contact_image}
          alt="Contact Us"
          className="w-full md:max-w-[420px] rounded-xl shadow-sm"
        />

        {/* Contact Info */}
        <div className="flex flex-col gap-5 md:w-2/4 text-gray-600 text-[15px]">

          <p className="text-lg font-semibold text-gray-800">
            Get in Touch
          </p>

          <p>
            Have questions or need assistance booking an appointment?
            Our support team is here to help you every step of the way.
          </p>

          <div className="flex flex-col gap-3 mt-2">

            <p>
              <span className="font-medium text-gray-800">Email:</span>{' '}
              support@doctorsapp.com
            </p>

            <p>
              <span className="font-medium text-gray-800">Phone:</span>{' '}
              +1 (555) 123-4567
            </p>

            <p>
              <span className="font-medium text-gray-800">Address:</span>{' '}
              123 Healthcare Avenue, Medical City, USA
            </p>

          </div>

          {/* CTA */}
          <a
            href="mailto:support@doctorsapp.com"
            className="
              mt-4 w-fit px-6 py-2
              bg-primary text-white
              rounded-full
              hover:bg-primary/80
              transition-all
              inline-block
            "
          >
            Email Support
          </a>
        </div>
      </div>

    </div>
  )
}

export default Contact



// import React from 'react'
// import { assets } from '../assets/assets_frontend/assets'

// const Contact = () => {
//   return (
//     <div>
//       <div>
//         <p>CONTACT <span className="text-primary">US</span></p>
//       </div>

//       <div>
//         <img src={assets.contact_image} alt="Contact Us" />

//         <div>
          
//         </div>
//       </div>
//     </div>
//   )
// }

// export default Contact