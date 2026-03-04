import React from 'react'
import { assets } from '../assets/assets_frontend/assets'

const Footer = () => {
  return (
    <div>
    <div className="flex flex-col items-center max-w-7xl mx-auto px-15 py-14 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10" >
        {/* ----Left section--- */}
        <div>
            <img src={assets.logo} alt="Logo" className="w-32 mb-4" />
            <p>Your health, our priority. Book appointments with trusted doctors easily and securely.</p>
        </div>
        {/* Quick Links */}
        <div className='px-20'>
          <h4 className="text-white font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="/" className="hover:text-primary transition">Home</a>
            </li>
            <li>
              <a href="/about" className="hover:text-primary transition">About</a>
            </li>
            <li>
              <a href="/doctors" className="hover:text-primary transition">Doctors</a>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div >
          <h4 className="text-white font-semibold mb-4">Contact</h4>
          <p className="text-sm">Email: info@doctorsapp.com</p>
          <p className="text-sm mt-2">Phone: +1 (555) 123-4567</p>
        </div>
        </div>
        {/* Bottom bar */}
        <div className="border-t border-gray-800 py-6 text-center text-sm text-gray-400">
          © {new Date().getFullYear()} Doctor&apos;s Appointment. All rights reserved.
        </div>
    </div>
  )
}

export default Footer