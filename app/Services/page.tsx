"use client"
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  Building, 
  Calculator, 
  Shield, 
  Users, 
  CreditCard, 
  Briefcase,
  CheckCircle,
  ArrowRight,
  HelpCircle,
  BanknoteIcon,
  Globe,
  Clock,
  Award,
  HeartHandshake
} from 'lucide-react'

interface Service {
  title: string;
  description: string;
  details: string;
  image: string;
  icon: React.ReactNode;
  features: string[];
  color: string;
  gradient: string;
}

const services: Service[] = [
  {
    title: "Umbrella PAYE Services",
    description: "Fully compliant PAYE payroll solutions for contractors",
    details: `Corporate Plus Umbrella offers comprehensive PAYE (Pay As You Earn) services designed for contractors, freelancers, and consultants who work under supervision, direction, or control (SDC). We act as your employer, handling all tax calculations, National Insurance contributions, and HMRC compliance on your behalf.\n\nOur PAYE solution is perfect for professionals who prefer the simplicity of employment without the administrative burden. We manage all payroll processing, provide employment rights including holiday pay and pension contributions, and ensure full compliance with HMRC regulations. With no joining or leaving fees and weekly payslips, we make contractor payroll hassle-free.`,
    image: "/key.jpg",
    icon: <Building className="w-8 h-8" />,
    features: [
      "Full HMRC compliance",
      "Weekly payslips",
      "Holiday pay management",
      "Pension contributions",
      "Employment rights",
      "No joining/leaving fees"
    ],
    color: "bg-blue-100 text-blue-600",
    gradient: "from-blue-500 to-blue-700"
  },
  {
    title: "SDC Assessment & Compliance",
    description: "Determine your employment status and ensure compliance",
    details: `Navigating the complexities of employment status can be challenging. Our expert team conducts thorough SDC (Supervision, Direction & Control) assessments to determine whether you should be employed or self-employed.\n\nWe provide clear guidance on your status based on HMRC guidelines, helping you avoid potential compliance issues. If SDC applies to your working arrangements, we recommend our umbrella PAYE solution. If not, we can guide you toward self-employment options. Our assessment ensures you remain compliant while maximizing your take-home pay through allowable expense claims in line with HMRC guidelines.`,
    image: "/compliance.jpg",
    icon: <Shield className="w-8 h-8" />,
    features: [
      "Expert SDC assessment",
      "HMRC compliance guidance",
      "Status determination",
      "Compliance audits",
      "Risk management",
      "Regular updates"
    ],
    color: "bg-green-100 text-green-600",
    gradient: "from-green-500 to-green-700"
  },
  {
    title: "Limited Company Setup & Support",
    description: "Complete solutions for personal service companies",
    details: `For contractors who pass our SDC assessment, we offer comprehensive limited company setup and management services through our sister company, Corporate Plus Accountancy Ltd.\n\nWe handle everything from company formation and registration with Companies House to ongoing accounting, VAT registration, payroll management, and annual returns. Our experts provide tailored advice on whether a limited company structure is right for you, considering factors like contract length, income level, and future plans. We ensure full compliance while helping you maximize tax efficiency through legitimate business expenses and dividend planning.`,
    image: "/limited-company.jpg",
    icon: <Briefcase className="w-8 h-8" />,
    features: [
      "Company formation",
      "Accounting services",
      "VAT registration",
      "Annual returns",
      "Tax planning",
      "Dividend management"
    ],
    color: "bg-purple-100 text-purple-600",
    gradient: "from-purple-500 to-purple-700"
  },
  {
    title: "CIS Self-Employed Solutions",
    description: "Specialized payroll for construction industry workers",
    details: `We provide tailored CIS (Construction Industry Scheme) solutions for self-employed construction workers, subcontractors, and tradespeople. Our services ensure you remain compliant with CIS regulations while optimizing your take-home pay.\n\nWe handle CIS registration, verify your status with contractors, manage deductions, and prepare all necessary documentation. Our experts understand the unique challenges of the construction industry and provide solutions that work for both short-term projects and long-term contracts. We help you navigate CIS complexities while ensuring you receive your payments promptly and correctly.`,
    image: "/cis-services.jpg",
    icon: <Calculator className="w-8 h-8" />,
    features: [
      "CIS registration",
      "Gross payment status",
      "Monthly returns",
      "Deduction management",
      "Industry expertise",
      "Timely payments"
    ],
    color: "bg-amber-100 text-amber-600",
    gradient: "from-amber-500 to-amber-700"
  },
  {
    title: "Expense Management",
    description: "Maximize your legitimate expense claims",
    details: `Our expense management service helps you claim all allowable expenses in line with HMRC guidelines, maximizing your take-home pay while maintaining full compliance. We provide expert guidance on what you can and cannot claim, ensuring you make the most of legitimate business expenses.\n\nWe handle everything from mileage and travel expenses to home office costs, professional subscriptions, and equipment purchases. Our team reviews your receipts, processes your claims, and maintains comprehensive records for HMRC purposes. We stay updated with the latest HMRC guidelines to ensure your claims are always compliant and optimized.`,
    image: "/expense-management.jpg",
    icon: <CreditCard className="w-8 h-8" />,
    features: [
      "Mileage claims",
      "Travel expenses",
      "Home office costs",
      "Professional subscriptions",
      "Receipt management",
      "HMRC compliance"
    ],
    color: "bg-rose-100 text-rose-600",
    gradient: "from-rose-500 to-rose-700"
  },
  {
    title: "Contractor Support Services",
    description: "Comprehensive support for all contractor needs",
    details: `Beyond payroll and compliance, we offer a full range of support services designed specifically for contractors and freelancers. From IR35 status determinations to contract reviews and professional insurance advice, we're your one-stop solution for contractor support.\n\nOur services include professional indemnity insurance guidance, contract review services, IR35 compliance checks, and ongoing professional advice. We understand the contractor landscape and provide solutions that address your unique needs. Whether you're just starting as a contractor or are an experienced professional, we provide the support you need to succeed.`,
    image: "/dog.jpg",
    icon: <Users className="w-8 h-8" />,
    features: [
      "IR35 assessments",
      "Contract reviews",
      "Insurance guidance",
      "Professional advice",
      "Industry networking",
      "Ongoing support"
    ],
    color: "bg-indigo-100 text-indigo-600",
    gradient: "from-indigo-500 to-indigo-700"
  }
];

const ServicesPage = () => {
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [activeTab, setActiveTab] = useState<string>("all");

  const openDialog = (service: Service) => {
    setSelectedService(service);
  };

  const closeDialog = () => {
    setSelectedService(null);
  };

  const serviceTypes = [
    { id: "all", label: "All Services", icon: <Globe className="w-5 h-5" /> },
    { id: "payroll", label: "Payroll Services", icon: <BanknoteIcon className="w-5 h-5" /> },
    { id: "compliance", label: "Compliance", icon: <Shield className="w-5 h-5" /> },
    { id: "support", label: "Support Services", icon: <Users className="w-5 h-5" /> }
  ];

  const filteredServices = activeTab === "all" 
    ? services 
    : services.filter(service => 
        (activeTab === "payroll" && ["Umbrella PAYE Services", "CIS Self-Employed Solutions"].includes(service.title)) ||
        (activeTab === "compliance" && ["SDC Assessment & Compliance", "Expense Management"].includes(service.title)) ||
        (activeTab === "support" && ["Limited Company Setup & Support", "Contractor Support Services"].includes(service.title))
      );

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <div className="relative h-96 overflow-hidden">
       <div className="relative h-96 overflow-hidden">
  <div className="absolute inset-0 z-0">
    {/* Background Image */}
    <div className="absolute inset-0">
      <Image
        src="/corpsimg2.jpg" // You can use: /umbrella-bg.jpg, /office-bg.jpg, /business-bg.jpg, etc.
        alt="Corporate Plus Umbrella Services Background"
        fill
        className="object-cover"
        priority
      />
    </div>
    
    {/* Gradient Overlay */}
    <div className="absolute inset-0 bg-gradient-to-r from-blue-600/90 via-blue-600/80 to-purple-600/90"></div>
    
    {/* Pattern Overlay */}
    <div className="absolute inset-0" style={{
      backgroundImage: "radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 50%, transparent 100%)"
    }}></div>
    
    {/* Optional: Subtle texture or pattern */}
    <div className="absolute inset-0 opacity-10 bg-[url('/grid-pattern.svg')] bg-repeat"></div>
  </div>
  
  {/* Hero Content */}
  <div className="relative container mx-auto px-4 h-full flex flex-col justify-center">
    <div className="max-w-3xl">
      <div className="inline-flex items-center mb-4">
        <div className="w-12 h-1 bg-white rounded-full"></div>
        <span className="mx-4 text-white font-semibold uppercase tracking-wider text-sm">OUR SERVICES</span>
        <div className="w-12 h-1 bg-white rounded-full"></div>
      </div>
      <h1 className="text-4xl font-bold text-white mb-6">
        Comprehensive Payroll & Compliance Solutions
      </h1>
      <p className="text-xl text-blue-100 mb-8">
        Professional umbrella company services designed for contractors, freelancers, and consultants across the UK
      </p>
      <div className="flex flex-wrap gap-4">
        <Link href="/contact">
          <button className="bg-white text-blue-600 px-8 py-3 rounded-full font-bold hover:bg-blue-50 transition-all duration-300 hover:scale-105 shadow-lg">
            Get Started Today
          </button>
        </Link>
        <button onClick={() => document.getElementById('services-grid')?.scrollIntoView({ behavior: 'smooth' })} className="border-2 border-white text-white px-8 py-3 rounded-full font-bold hover:bg-white/10 transition-all duration-300">
          Explore Services
        </button>
      </div>
    </div>
  </div>
</div>
        
        <div className="relative container mx-auto px-4 h-full flex flex-col justify-center">
          <div className="max-w-3xl">
            <div className="inline-flex items-center mb-4">
              <div className="w-12 h-1 bg-white rounded-full"></div>
              <span className="mx-4 text-white font-semibold uppercase tracking-wider text-sm">OUR SERVICES</span>
              <div className="w-12 h-1 bg-white rounded-full"></div>
            </div>
            <h1 className="text-5xl font-bold text-white mb-6">
              Comprehensive Payroll & Compliance Solutions
            </h1>
            <p className="text-xl text-blue-100 mb-8">
              Professional umbrella company services designed for contractors, freelancers, and consultants across the UK
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact">
                <button className="bg-white text-blue-600 px-8 py-3 rounded-full font-bold hover:bg-blue-50 transition-all duration-300 hover:scale-105 shadow-lg">
                  Get Started Today
                </button>
              </Link>
              <button onClick={() => document.getElementById('services-grid')?.scrollIntoView({ behavior: 'smooth' })} className="border-2 border-white text-white px-8 py-3 rounded-full font-bold hover:bg-white/10 transition-all duration-300">
                Explore Services
              </button>
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="absolute bottom-0 left-0 right-0 bg-white/90 backdrop-blur-sm">
          <div className="container mx-auto px-4 py-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { value: "24/7", label: "Support Available" },
                { value: "100%", label: "HMRC Compliant" },
                { value: "0%", label: "Joining Fees" },
                { value: "99%", label: "Client Satisfaction" }
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-2xl font-bold text-blue-600 mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Services Filter */}
      <div className="sticky top-0 z-50 bg-white shadow-md py-4">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-2 md:gap-4">
            {serviceTypes.map((type) => (
              <button
                key={type.id}
                onClick={() => setActiveTab(type.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-full transition-all duration-300 ${
                  activeTab === type.id
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {type.icon}
                <span className="font-medium">{type.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <div id="services-grid" className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              {/* Service Header */}
              <div className="relative h-48 overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-r ${service.gradient}`}>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className={`p-4 rounded-2xl ${service.color} bg-white/20 backdrop-blur-sm`}>
                      {service.icon}
                    </div>
                  </div>
                </div>
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-all duration-300"></div>
              </div>

              {/* Service Content */}
              <div className="p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                  {service.title}
                </h2>
                <p className="text-gray-600 mb-4">
                  {service.description}
                </p>
                
                {/* Features List */}
                <div className="mb-6">
                  <div className="text-sm font-semibold text-gray-700 mb-2">Key Features:</div>
                  <div className="space-y-2">
                    {service.features.slice(0, 3).map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                        <span className="text-sm text-gray-600">{feature}</span>
                      </div>
                    ))}
                    {service.features.length > 3 && (
                      <div className="text-sm text-gray-500">+ {service.features.length - 3} more features</div>
                    )}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <button
                    onClick={() => openDialog(service)}
                    className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 py-2 rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-300 flex items-center justify-center gap-2 group/btn"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                  <Link href="/ContactUs">
                    <button className="px-4 py-2 border border-blue-500 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors">
                      Enquire
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 py-16">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <Award className="w-16 h-16 text-white mb-6 mx-auto" />
            <h2 className="text-3xl font-bold text-white mb-4">
              Not Sure Which Service You Need?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Our experts are here to help you choose the right solution for your specific situation.
              Get a free, no-obligation consultation today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/ContactUs">
                <button className="bg-white text-blue-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-all duration-300 hover:scale-105 shadow-xl flex items-center gap-3">
                  <HeartHandshake className="w-6 h-6" />
                  Book Free Consultation
                </button>
              </Link>
              <a href="tel:+441234567890" className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-all duration-300 flex items-center gap-3">
                <Clock className="w-6 h-6" />
                Call Us Now
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Popup Dialog */}
      {selectedService && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden shadow-2xl">
            {/* Dialog Header */}
            <div className={`bg-gradient-to-r ${selectedService.gradient} p-6 relative`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-xl ${selectedService.color} bg-white/20 backdrop-blur-sm`}>
                    {selectedService.icon}
                  </div>
                  <h2 className="text-2xl font-bold text-white">{selectedService.title}</h2>
                </div>
                <button
                  onClick={closeDialog}
                  className="text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <p className="text-blue-100 mt-4 ml-16">{selectedService.description}</p>
            </div>

            {/* Dialog Content */}
            <div className="p-8 overflow-y-auto max-h-[60vh]">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Service Overview</h3>
                  <div className="text-gray-600 space-y-4">
                    {selectedService.details.split("\n\n").map((paragraph, index) => (
                      <p key={index} className="leading-relaxed">{paragraph}</p>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Complete Features</h3>
                  <div className="space-y-3">
                    {selectedService.features.map((feature, index) => (
                      <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <div className={`p-2 rounded-lg ${selectedService.color}`}>
                          <CheckCircle className="w-5 h-5" />
                        </div>
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-8 p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-100">
                    <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                      <HelpCircle className="w-5 h-5 text-blue-600" />
                      Who This Service Is For:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {["Contractors", "Freelancers", "Consultants", "Interim Managers", "Project Workers"].map((role, index) => (
                        <span key={index} className="px-3 py-1 bg-white text-blue-700 text-sm font-medium rounded-full border border-blue-200">
                          {role}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Dialog Footer */}
            <div className="border-t border-gray-200 p-6">
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                <div>
                  <p className="text-sm text-gray-600">
                    Ready to get started with {selectedService.title}?
                  </p>
                </div>
                <div className="flex gap-4">
                  <button
                    onClick={closeDialog}
                    className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Close
                  </button>
                  <Link href="/ContactUs">
                    <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl">
                      Get Started Now
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ServicesPage;