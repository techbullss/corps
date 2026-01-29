import { FaPhone, FaEnvelope, FaGlobe, FaMapMarkerAlt, FaClock} from 'react-icons/fa';
import Image from 'next/image';

const ContactPage = () => {
  return (
    <div className="">
      <div className="max-w-7xl mx-auto">
        {/* Page Heading with Image */}
        <div className="relative h-64 md:h-66 mb-12">
          {/* Background Image */}
          <div className="absolute inset-0">
            <Image
              src="/corpsimg2.jpg" // Updated to a more professional image
              alt="Contact Us Background"
              fill
              className="object-cover"
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-900/60 to-purple-900/60"></div>
          </div>

          {/* Heading Text */}
          <div className="relative flex flex-col items-center justify-center h-full">
            <h1 className="text-4xl md:text-5xl font-bold text-white text-center mb-4">
              CONTACT US
            </h1>
            <p className="text-lg text-blue-100 text-center max-w-2xl px-4">
              Get in touch with Corporate Plus Umbrella for professional payroll solutions
            </p>
          </div>
        </div>

        {/* Contact Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 px-4 md:px-6">
          {/* Left Side: Google Map */}
          <div className="w-full h-full pb-8 rounded-xl overflow-hidden shadow-xl order-1 md:col-span-2">
            {/* Updated with correct address for Corporate Plus Umbrella */}
            <div className="bg-gray-100 p-4 rounded-t-xl">
              <h3 className="text-lg font-semibold text-gray-800">Our Office Location</h3>
              <p className="text-gray-600">Office 77, 321-323 High Road, Chadwell Heath, Romford RM6 6AX</p>
            </div>
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2479.876458724154!2d0.13283347662266772!3d51.57008397181901!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47d8a3d0e0e0e0e1%3A0x1c1c1c1c1c1c1c1c!2s321-323%20High%20Rd%2C%20Chadwell%20Heath%2C%20Romford%20RM6%206AX%2C%20UK!5e0!3m2!1sen!2suk!4v1699999999999!5m2!1sen!2suk" 
              width="100%" 
              height="450" 
              style={{ border: "0" }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Corporate Plus Umbrella Office Location"
            ></iframe>
          </div>

          {/* Right Side: Contact Info */}
          <div className="space-y-8 pb-8 order-2 md:order-2">
            {/* Get in Touch Section */}
            <div className="space-y-6 bg-white p-6 rounded-xl shadow-lg">
              <h2 className="text-2xl font-bold text-gray-800 border-b pb-3">Get in contact with us</h2>
              <div className="space-y-4">
                {/* Phone Numbers */}
                <div className="flex items-start space-x-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <FaPhone className="text-blue-600 w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-gray-700 font-medium">Telephone Number:</p>
                    <a href="tel:07930534655" className="text-blue-600 hover:text-blue-800 text-lg font-semibold">
                      07930 534655
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <FaPhone className="text-green-600 w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-gray-700 font-medium">Mobile Number:</p>
                    <a href="tel:07930534655" className="text-green-600 hover:text-green-800 text-lg font-semibold">
                      07930 534655
                    </a>
                  </div>
                </div>
                
                {/* Email */}
                <div className="flex items-start space-x-3">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <FaEnvelope className="text-purple-600 w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-gray-700 font-medium">Email:</p>
                    <a href="mailto:info@corpplusumbrella.co.uk" className="text-purple-600 hover:text-purple-800 text-lg font-semibold break-all">
                      info@corpplusumbrella.co.uk
                    </a>
                  </div>
                </div>
                
                {/* Website */}
                <div className="flex items-start space-x-3">
                  <div className="p-2 bg-amber-100 rounded-lg">
                    <FaGlobe className="text-amber-600 w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-gray-700 font-medium">Website:</p>
                    <a href="https://corpplusumbrella.co.uk" target="_blank" rel="noopener noreferrer" className="text-amber-600 hover:text-amber-800 text-lg font-semibold">
                      corpplusumbrella.co.uk
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Office Address */}
            <div className="space-y-6 bg-white p-6 rounded-xl shadow-lg">
              <h2 className="text-2xl font-bold text-gray-800 border-b pb-3">Our Office Address</h2>
              <div className="flex items-start space-x-3">
                <div className="p-2 bg-red-100 rounded-lg">
                  <FaMapMarkerAlt className="text-red-600 w-5 h-5 mt-1" />
                </div>
                <div>
                  <p className="text-gray-700 font-semibold text-lg">Corporate Plus Umbrella Ltd</p>
                  <p className="text-gray-600">Office 77</p>
                  <p className="text-gray-600">321-323 High Road</p>
                  <p className="text-gray-600">Chadwell Heath</p>
                  <p className="text-gray-600">Romford RM6 6AX</p>
                  <p className="text-gray-600 mt-2">United Kingdom</p>
                </div>
              </div>
            </div>

            {/* Opening Hours */}
            <div className="space-y-6 bg-white p-6 rounded-xl shadow-lg">
              <h2 className="text-2xl font-bold text-gray-800 border-b pb-3">Business Hours</h2>
              <div className="flex items-start space-x-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <FaClock className="text-green-600 w-5 h-5" />
                </div>
                <div>
                  <p className="text-gray-700 font-semibold">Monday - Friday: 9:00 AM - 5:30 PM</p>
                  <p className="text-gray-600">Saturday: By appointment only</p>
                  <p className="text-gray-600">Sunday: Closed</p>
                  <p className="text-gray-500 text-sm mt-2">Email support available outside business hours</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Additional CTA Section */}
        <div className="mt-16 px-4 md:px-6">
          <div className="bg-gradient-to-r from-blue-600 to-purple-700 rounded-2xl p-8 text-center text-white shadow-xl">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Ready to Simplify Your Payroll?</h2>
            <p className="text-lg text-blue-100 mb-6 max-w-2xl mx-auto">
              Contact us today for a free consultation about our umbrella company services for contractors and freelancers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:07930534655" className="bg-white text-blue-700 px-6 py-3 rounded-full font-bold hover:bg-blue-50 transition-all">
                <span className="flex items-center justify-center gap-2">
                  <FaPhone /> Call Now: 07930 534655
                </span>
              </a>
              <a href="mailto:info@corpplusumbrella.co.uk" className="border-2 border-white text-white px-6 py-3 rounded-full font-bold hover:bg-white/10 transition-all">
                <span className="flex items-center justify-center gap-2">
                  <FaEnvelope /> Email Us
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;