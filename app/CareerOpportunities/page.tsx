"use client"

import Image from "next/image";

import { 
  Users, 
  
  TrendingUp, 
  Heart, 
  CheckCircle,
  Shield,
  Sparkles,
} from 'lucide-react';

const CareerOpportunities = () => {

  const values = [
    {
      title: "Equal Opportunity",
      description: "We treat all applicants and members fairly based on ability and qualifications",
      icon: <Shield className="w-8 h-8" />,
      color: "bg-blue-100 text-blue-600",
      features: ["No discrimination", "Gender equality", "Ethnic inclusion", "Age diversity"]
    },
    {
      title: "Professional Growth",
      description: "Creating opportunities for staff to fulfil their potential",
      icon: <TrendingUp className="w-8 h-8" />,
      color: "bg-green-100 text-green-600",
      features: ["Career advancement", "Skill development", "Training programs", "Leadership paths"]
    },
    {
      title: "Make a Difference",
      description: "Chance to impact lives in your community",
      icon: <Heart className="w-8 h-8" />,
      color: "bg-purple-100 text-purple-600",
      features: ["Community impact", "Meaningful work", "Social responsibility", "Positive change"]
    }
  ];

  const benefits = [
    { icon: "💰", title: "Competitive Salary", description: "Attractive compensation packages" },
    { icon: "🏖️", title: "Holiday Entitlement", description: "Generous annual leave allowance" },
    { icon: "🏥", title: "Health Benefits", description: "Comprehensive healthcare coverage" },
    { icon: "🎓", title: "Training & Development", description: "Continuous professional growth" },
    { icon: "⚖️", title: "Work-Life Balance", description: "Flexible working arrangements" },
    { icon: "🏆", title: "Recognition", description: "Regular performance recognition" }
  ];

 

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <div className="relative h-[500px] overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/corpsimg2.jpg" // Use: /team-meeting.jpg, /office-culture.jpg, /careers-bg.jpg
            alt="Career Opportunities at Corporate Plus Umbrella"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-blue-800/80 to-purple-900/90"></div>
          <div className="absolute inset-0 opacity-20" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}></div>
        </div>
        
        <div className="relative container mx-auto px-4 h-full flex flex-col justify-center">
          <div className="max-w-4xl">
            <div className="inline-flex items-center mb-6">
              <div className="w-16 h-1 bg-white rounded-full"></div>
              <span className="mx-6 text-white font-semibold uppercase tracking-wider text-lg">CAREERS</span>
              <div className="w-16 h-1 bg-white rounded-full"></div>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Build Your Career
              <span className="block text-blue-200">With Purpose</span>
            </h1>
            <p className="text-xl text-blue-100 mb-10 max-w-2xl">
              Join a team that values your potential and helps you make a difference in your community
            </p>
            
          </div>
        </div>

        {/* Stats Bar */}
        <div className="absolute bottom-0 left-0 right-0">
          <div className="container mx-auto px-4">
            <div className="bg-white/95 backdrop-blur-sm rounded-t-2xl p-6 shadow-lg">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[
                  { value: "Equal", label: "Opportunities Employer" },
                  { value: "100%", label: "Fair Treatment" },
                  { value: "Growth", label: "Professional Development" },
                  { value: "Community", label: "Impact Driven" }
                ].map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl font-bold text-blue-600 mb-1">{stat.value}</div>
                    <div className="text-sm text-gray-600 font-medium">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* About Section */}
      <div className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left Column - Image */}
              <div className="relative">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl h-[500px]">
                  <Image
                    src="/corbsjob.jpg"
                    alt="Corporate Plus Umbrella Team"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-900/30 to-transparent"></div>
                </div>
                <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-6 shadow-xl max-w-xs">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <Users className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-gray-900">Our Team</div>
                      <div className="text-sm text-gray-600">Driving force behind success</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column - Content */}
              <div>
                <div className="inline-flex items-center mb-6">
                  <div className="w-12 h-1 bg-blue-500 rounded-full"></div>
                  <span className="mx-4 text-blue-600 font-semibold uppercase tracking-wider">ABOUT US</span>
                  <div className="w-12 h-1 bg-blue-500 rounded-full"></div>
                </div>
                <h2 className="text-4xl font-bold text-gray-900 mb-6">
                  Equal Opportunities <span className="text-blue-600">Employer</span>
                </h2>
                <div className="space-y-6 text-lg text-gray-700 mb-8">
                  <p>
                    <strong>Corporate Plus Umbrella</strong> is an equal opportunities employer. 
                    The company is committed to and operates a policy of equal opportunity.
                  </p>
                  <p>
                    A career with us offers you a chance to <strong>make a difference</strong> in your life 
                    and the lives of people in your immediate community. The team of our employees 
                    is the driving force behind our success.
                  </p>
                  <p>
                    We are helping staff to <strong>realize their dreams</strong>, while creating opportunities 
                    for them to fulfil their potential and grow professionally.
                  </p>
                  <p className="bg-blue-50 p-6 rounded-2xl border-l-4 border-blue-500">
                    All applicants and all members of the company are treated fairly on the basis of 
                    their ability and qualifications, without discrimination on the grounds of gender, 
                    ethnic origin, age, physical appearance, or any other protected characteristic.
                  </p>
                </div>
                
                <div className="flex items-center gap-4">
                  <Sparkles className="w-6 h-6 text-yellow-500" />
                  <span className="text-gray-700 font-medium">
                    We believe in creating opportunities where everyone can thrive
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div id="our-values" className="py-20 bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our <span className="text-blue-600">Core Values</span>
            </h2>
            <p className="text-xl text-gray-600">
              The principles that guide our workplace culture and hiring practices
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className={`inline-flex p-4 rounded-2xl ${value.color} mb-6`}>
                  {value.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{value.title}</h3>
                <p className="text-gray-600 mb-6">{value.description}</p>
                <div className="space-y-3">
                  {value.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Employee <span className="text-blue-600">Benefits</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                We invest in our teams wellbeing and professional development
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="group bg-white rounded-2xl p-6 border border-gray-200 hover:border-blue-300 hover:shadow-xl transition-all duration-300">
                  <div className="text-3xl mb-4">{benefit.icon}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

     

     

      {/* Final CTA */}
      
    </div>
  );
};

export default CareerOpportunities;