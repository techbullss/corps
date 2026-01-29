import Link from 'next/link'
import React from 'react'
import { 
  Shield, 
  
  Star, 
  
  CheckCircle,
  Award,
 
  Briefcase,
  FileText,
  BanknoteIcon,
  Calculator,
  Building,
  TrendingUp,
  HeartHandshake
} from 'lucide-react'

const HomeSec3 = () => {
  return (
    <div className='relative bg-gradient-to-b from-white to-gray-50 py-12 md:py-2'>
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-green-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -translate-x-32 -translate-y-32"></div>
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 translate-x-32 translate-y-32"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center justify-center mb-4">
            <div className="w-12 h-1 bg-blue-500 rounded-full"></div>
            <span className="mx-4 text-blue-600 font-semibold uppercase tracking-wider text-sm"> CORPORATE PLUS UMBRELLA </span>
            <div className="w-12 h-1 bg-blue-500 rounded-full"></div>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Your Trusted Umbrella Company Partner
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Providing compliant, hassle-free payroll services for contractors and freelancers across the UK
          </p>
        </div>

        {/* Main content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12 mb-12 md:mb-16">
          
          {/* ABOUT US */}
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10 transform transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl border border-gray-100">
            <div className="flex items-center justify-center w-16 h-16 bg-blue-100 rounded-xl mb-6 mx-auto lg:mx-0">
              <Building className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center lg:text-left">
              About Us
            </h3>
            <p className="text-gray-600 leading-relaxed text-center lg:text-left mb-4">
              Corporate Plus Umbrella offers a compliant, hassle-free payroll processing service for contractors and freelancers in the UK. Our team will support you throughout from initial sign-up through to your contract end.
            </p>
            <p className="text-gray-600 leading-relaxed text-center lg:text-left">
              We provide an easy sign-up process, and there is no joining or leaving fees. When you sign up with Corporate Plus Umbrella, you will become our employee, and your salary is processed via PAYE (Pay as You Earn). You will receive a payslip weekly...
            </p>
            
            {/* Features list */}
            <div className="mt-6 space-y-3">
              {[
                'Compliant PAYE Processing',
                'No Joining/Leaving Fees',
                'Weekly Payslips',
                'End-to-End Support'
              ].map((item, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-blue-500 flex-shrink-0" />
                  <span className="text-gray-700">{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 text-center lg:text-left">
              <Link href="/Services" className="inline-flex items-center text-blue-600 font-semibold hover:text-blue-800 transition-colors">
                Read More
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
            </div>
          </div>

          {/* A LEADING UMBRELLA COMPANY */}
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10 transform transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl border border-gray-100">
            <div className="flex items-center justify-center w-16 h-16 bg-purple-100 rounded-xl mb-6 mx-auto lg:mx-0">
              <Award className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center lg:text-left">
              A Leading Umbrella Compliant Company
            </h3>
            <p className="text-gray-600 leading-relaxed text-center lg:text-left mb-4">
              We provide best value, secure, convenient and Compliant Umbrella Services to clients who want the flexibility of contracting PLUS all the rights of being employed.
            </p>
            <p className="text-gray-600 leading-relaxed text-center lg:text-left">
              Corporate Plus Umbrella gives you the freedom to move between contracts, agencies and clients while we handle all the necessary tax and NI calculations and payments on your behalf.
            </p>
            
            {/* Target audience */}
            <div className="mt-6 p-4 bg-purple-50 rounded-xl">
              <h4 className="font-semibold text-purple-900 mb-3 flex items-center">
                <HeartHandshake className="w-5 h-5 mr-2" />
                Ideal For:
              </h4>
              <div className="flex flex-wrap gap-2">
                {['Contractors', 'Consultants', 'Freelancers', 'Interim Managers', 'Project Workers'].map((role, index) => (
                  <span key={index} className="px-3 py-1 bg-white text-purple-700 text-sm font-medium rounded-full border border-purple-200">
                    {role}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="mt-8 text-center lg:text-left">
              <Link href="/Services" className="inline-flex items-center text-purple-600 font-semibold hover:text-purple-800 transition-colors">
                Read More
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
            </div>
          </div>

          {/* WHY CHOOSE US */}
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10 transform transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl border border-gray-100">
            <div className="flex items-center justify-center w-16 h-16 bg-green-100 rounded-xl mb-6 mx-auto lg:mx-0">
              <Star className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center lg:text-left">
              Why Choose Us
            </h3>
            <p className="text-gray-600 leading-relaxed text-center lg:text-left">
              We aim to provide contractors, consultants, and freelancers with a hassle-free alternative to traditional employment. Our comprehensive services ensure compliance while maximizing your take-home pay.
            </p>
            
            {/* Benefits grid */}
            <div className="mt-6 grid grid-cols-2 gap-3">
              {[
                { icon: Calculator, text: 'Tax Calculations', color: 'green' },
                { icon: BanknoteIcon, text: 'NI Payments', color: 'green' },
                { icon: FileText, text: 'Compliance', color: 'green' },
                { icon: TrendingUp, text: 'Maximize Earnings', color: 'green' },
                { icon: Briefcase, text: 'Flexibility', color: 'green' },
                { icon: Shield, text: 'Security', color: 'green' }
              ].map((item, index) => (
                <div key={index} className="flex flex-col items-center p-3 bg-green-50 rounded-lg">
                  <item.icon className={`w-6 h-6 text-green-600 mb-2`} />
                  <span className="text-sm font-medium text-green-900 text-center">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats section */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 md:p-12 mb-12 shadow-xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {[
              { number: '0%', label: 'Joining Fees' },
              { number: '100%', label: 'HMRC Compliant' },
              { number: '24/7', label: 'Support Available' },
              { number: '99%', label: 'Client Satisfaction' }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">{stat.number}</div>
                <div className="text-blue-100 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="mb-8">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Ready to Simplify Your Payroll?
            </h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Join hundreds of contractors who trust Corporate Plus Umbrella for compliant, hassle-free payroll processing. Get your personalized quote today.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            
            
            <Link href="/ContactUs">
              <button className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-blue-600 bg-white border-2 border-blue-200 rounded-full hover:bg-blue-50 hover:border-blue-300 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                <span>Request a Callback</span>
                <svg className="w-5 h-5 ml-3 group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </button>
            </Link>
          </div>
          
          <p className="mt-6 text-gray-500 text-sm">
            No commitment required • Free personalized consultation • Transparent pricing
          </p>
        </div>
      </div>
    </div>
  )
}

export default HomeSec3