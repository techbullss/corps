import React from 'react'
import { FaMapMarkerAlt, FaPhoneAlt, FaTwitter } from 'react-icons/fa'
import Image from "next/image"
import Navbar from './Navbar'
// or if you're using react-icons/fa6
import {  FaEnvelope, FaFacebook, FaInstagram, FaLinkedin, FaYoutube } from 'react-icons/fa6';
import Link from 'next/link';
function Header() {
  return (
    <div className='flex  flex-col z[10]'>
 <div className="bg-indigo-800 py-2 px-4 flex items-center justify-between">
  {/* Left side: Call us */}
  <div className="flex items-center space-x-2">
    <FaPhoneAlt className="text-white text-sm" />
    <span className="text-white text-sm whitespace-nowrap">Call us now!07930 534655
</span>
  </div>

  {/* Middle: Social Media Icons - centered */}
  <div className="flex items-center space-x-4">
    <a href="#" className="text-white hover:text-blue-400 transition-colors" aria-label="Facebook">
      <FaFacebook className="w-4 h-4 md:w-5 md:h-5" />
    </a>
    <a href="#" className="text-white hover:text-pink-500 transition-colors" aria-label="Instagram">
      <FaInstagram className="w-4 h-4 md:w-5 md:h-5" />
    </a>
    <a href="#" className="text-white hover:text-blue-300 transition-colors" aria-label="Twitter">
      <FaTwitter className="w-4 h-4 md:w-5 md:h-5" />
    </a>
    <a href="#" className="text-white hover:text-blue-600 transition-colors" aria-label="LinkedIn">
      <FaLinkedin className="w-4 h-4 md:w-5 md:h-5" />
    </a>
    <a href="#" className="text-white hover:text-red-500 transition-colors" aria-label="YouTube">
      <FaYoutube className="w-4 h-4 md:w-5 md:h-5" />
    </a>
  </div>

  {/* Right side: Contact section */}
  <div className="flex items-center space-x-4">
    <span className="text-white text-sm hidden md:inline whitespace-nowrap">For security, contact us</span>
    <Link href="/ContactUs">
    <button className="bg-pink-500 hover:bg-blue-700 text-white px-4 py-1 rounded text-sm font-medium transition-colors whitespace-nowrap">
      Contact Us
    </button>
    </Link>
  </div>
</div>
    <div className='flex items-center h-24 w-full bg-white md:justify-between px-4 md:px-8'>
       <div className='flex flex-col md:flex-row items-center  h-auto md:h-24 w-full bg-white py-4 md:py-0'>
  {/* Logo */}
  <div className='w-full md:w-auto mb-4 md:mb-0'>
    <Image 
      src="/corp.png"  
      alt="My Image"
      width={900}   
      height={900}  
      className='h-36 w-auto object-contain'
    />
  </div>
  
  {/* Contact Information with Icons */}
  <div className='flex flex-col md:flex-row items-center pl-16 w-full'>
    
    {/* Email Section */}
    <div className='flex items-center space-x-3 md:px-4'>
      <div className='bg-gray-400 p-2 rounded-full'>
        <FaEnvelope className='text-white w-4 h-4' />
      </div>
      <div>
        <p className='text-sm text-gray-600'>Drop an Email</p>
        <a href="mailto:info@corpplusumbrella.co.uk" className='text-purple-600 font-medium hover:text-red-600 transition-colors'>
          info@corpplusumbrella.co.uk
        </a>
      </div>
    </div>
    
    {/* Phone Section */}
    <div className='flex items-center space-x-8'>
      <div className='bg-gray-400 p-2 rounded-full'>
        <FaPhoneAlt className='text-white w-4 h-4' />
      </div>
      <div>
        <p className='text-sm text-gray-600'>Get in Touch</p>
        <a href="tel:01708981078" className='text-purple-500 font-medium hover:text-red-600 transition-colors'>
          07930534655
        </a>
      </div>
    </div>
    
    {/* Address Section */}
    <div className='flex items-center space-x-3 md:px-8'>
      <div className='bg-gray-400 p-2 rounded-full'>
        <FaMapMarkerAlt className='text-white w-4 h-4' />
      </div>
      <div>
        <p className='text-sm text-gray-600'>Address</p>
        <p className='text-purple-600 font-medium'>
          
Office 77, 321-323 High Road, Chadwell Heath, Romford RM6 6AX
        </p>
      </div>
    </div>
    
  </div>
</div>
      
      </div>
      <Navbar />
    </div>
  )
}

export default Header
