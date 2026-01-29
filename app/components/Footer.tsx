
import Image from "next/image"
import Link from "next/link"
import { FaPhone, FaEnvelope, FaGlobe, FaMapMarkerAlt, FaClock } from 'react-icons/fa'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-8 right-0 left-0 w-[93.2%] mx-auto md:z-0  md:h-3/3 lg:2/3 md:fixed md:bottom-0">
      <div className="container px-2 mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 justfy-between md:gap-12">
          {/* Column 1: About Us */}
          <div>
            <h3 className="text-lg text-gray-400 font-semibold mb-1">About Us</h3>
            <div className='w-60% mx-auto pt-0'>
                    <Image 
                    src="/corp.png"  
                    alt="My Image"
                    width={200}   
                    height={200}  
                    
                  />
                    </div>
            <p className="text-[14px] pt-2 text-gray-400">
            Corp Plus Umbrella provides a Gross Payment solution (GPS) for sole traders and freelancers that work in the UK or Overseas. With this solution, the worker will be paid in full without any tax or National Insurance deductions upfront. The worker will however need to file a Personal Tax return at the end of the Tax Year.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-gray-400 mb-4">Quick Links</h3>
            <ul className="space-y-2 pl-5 text-[14px]">
  <li className="relative border-b border-gray-600 pt-4 before:content-['>'] before:text-green-500 before:absolute before:-left-5">
   
    <Link href="/" className="text-xl text-gray-400 hover:text-white transition duration-300">
     Home 
    </Link>
  </li>
  <li className="relative border-b border-gray-600 pb-2 before:content-['>'] before:text-green-500 before:absolute before:-left-6">
    <Link href="/Services" className="text-xl text-gray-400 hover:text-white transition duration-300">
      Services
    </Link>
  </li>
  <li className="relative border-b border-gray-600 pb-2 before:content-['>'] before:text-green-500 before:absolute before:-left-5">
    <Link href="/News" className="text-xl text-gray-400 hover:text-white transition duration-300">
      News
    </Link>
  </li>
  <li className="relative border-b border-gray-600 pb-2 before:content-['>'] before:text-green-500 before:absolute before:-left-5">
    <Link href="/CareerOpportunities" className="text-xl text-gray-400 hover:text-white transition duration-300">
      Career Opportunities
    </Link>
  </li>
  <li className="relative border-b border-gray-600 pb-2 before:content-['>'] before:text-green-500 before:absolute before:-left-5">
    <Link href="/ContactUs" className="text-xl text-gray-400 hover:text-white transition duration-300">
      Contact Us
    </Link>
  </li>
</ul>

          </div>
          

          {/* Column 3: Contact Info */}
          <div className="space-y-4">
      {/* Heading */}
      <h3 className="text-lg font-semibold text-gray-400">CONTACT INFO</h3>

      {/* Phone Number */}
      <div className="flex items-center space-x-3">
        <FaPhone className="text-gray-400" />
        <p className="text-sm text-gray-400">07930 534655</p>
      </div>
      <div className="flex items-center space-x-3">
        <FaPhone className="text-gray-400" />
        <p className="text-sm text-gray-400">07930 534655</p>
      </div>

      {/* Email */}
      <div className="flex items-center space-x-3">
        <FaEnvelope className="text-gray-400" />
        <Link
          href="mailto:info@toptechsecurity.co.uk"
          className="text-sm text-gray-400 hover:text-blue-500 transition duration-300"
        >
         info@corpplusumbrella.co.uk
        </Link>
      </div>

      {/* Website */}
      <div className="flex items-center space-x-3">
        <FaGlobe className="text-gray-400" />
        <Link
          href="https://corpplusumbrella.co.uk/contact-us"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-gray-400 hover:text-blue-500 transition duration-300"
        >
https://corpplusumbrella.co.uk</Link>
      </div>

      {/* Address */}
      <div className="flex items-start space-x-3">
        <FaMapMarkerAlt className="text-gray-400 mt-1" />
        <p className="text-sm text-gray-400">
          Office 77, 321-323 High Road, Chadwell Heath, Romford RM6 6AX.
        </p>
      </div>

      {/* Opening Hours */}
      <div className="flex items-center space-x-3">
        <FaClock className="text-gray-400" />
        <p className="text-sm text-gray-400">Open 24 hours a day / 7 days a week</p>
      </div>
    </div>

         
        </div>

        {/* Bottom Section */}
        <div className="border-t flex w-[70%] mx-auto border-gray-800   text-center">
          <div className=" mb-8 pt-2 px-12 flex items-end"><p className=" text-sm text-gray-400">
            &copy; {new Date().getFullYear()} 
            Copyrights © 2025 All Rights Reserved. Corporate Plus Umbrella Ltd | Company Registration number: 09946618 | Vat Number: 265024815
          </p>
          </div>
          
        </div>
      </div>
    </footer>
  );
};

export default Footer;