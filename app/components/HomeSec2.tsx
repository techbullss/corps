"use client"
import React, { useState } from 'react'
import { ChevronDown, ChevronUp, HelpCircle, FileText, Calculator, Shield, Users, CreditCard } from 'lucide-react'

const HomeSec2 = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const faqs = [
    {
      question: "What option is better - Umbrella PAYE or Limited Company?",
      answer: "Can't decide which path to take, we look at both below: It can be daunting for a contract worker when choosing which path to take since there are benefits for both being employed and self-employed. Here at Corporate Plus Umbrella we can offer advice on which solution is the most suitable. We need to determine first the status of the worker to confirm the SDC (supervision, direction & control) position, which is a set of questions that help us decide whether the worker can be self-employed or not. If we determine the worker should be employed, we make the process as smooth as possible.",
      icon: <HelpCircle className="w-6 h-6" />,
      color: "bg-blue-100 text-blue-600",
      borderColor: "border-blue-200"
    },
    {
      question: "How does an Umbrella Company work?",
      answer: "Wondering what is the process? It's a very easy process. Here's how it works:",
      steps: [
        "You choose and register with the Umbrella company.",
        "The umbrella company contacts the end client for a B2B contract.",
        "The worker submits Hours and expenses to the Agency forwarding a copy to the Umbrella Company.",
        "The Agency makes payment to the umbrella company's bank account.",
        "Umbrella Company deducts Taxes and their fees and pays the balance to the worker."
      ],
      icon: <FileText className="w-6 h-6" />,
      color: "bg-purple-100 text-purple-600",
      borderColor: "border-purple-200"
    },
    {
      question: "What is an Umbrella Payment Solution?",
      answer: "An umbrella payment company acts as the employer, managing the freelancer's or contract worker's payments to ensure they remain fully compliant, while helping them to pay less tax and national insurance. The payroll company is responsible for paying the worker and submitting Taxes on their behalf.",
      icon: <CreditCard className="w-6 h-6" />,
      color: "bg-green-100 text-green-600",
      borderColor: "border-green-200"
    },
    {
      question: "What are the benefits of using an Umbrella Company?",
      answer: "Using an umbrella company offers several advantages for contractors and freelancers:",
      benefits: [
        "Full compliance with HMRC regulations",
        "Simplified tax and NI calculations",
        "No need to set up and maintain a limited company",
        "Employment rights including holiday pay",
        "Pension contributions managed",
        "Professional insurance coverage",
        "Time-saving administration",
        "Expert payroll management"
      ],
      icon: <Shield className="w-6 h-6" />,
      color: "bg-amber-100 text-amber-600",
      borderColor: "border-amber-200"
    },
    {
      question: "Who should use an Umbrella Company?",
      answer: "An umbrella company is ideal for various professionals including:",
      audience: [
        "Contractors working through recruitment agencies",
        "Freelancers with multiple short-term contracts",
        "IT consultants on fixed-term projects",
        "Healthcare professionals (nurses, locum doctors)",
        "Education professionals (supply teachers)",
        "Construction workers under CIS",
        "Interim managers and executives",
        "Any professional working under SDC (Supervision, Direction & Control)"
      ],
      icon: <Users className="w-6 h-6" />,
      color: "bg-indigo-100 text-indigo-600",
      borderColor: "border-indigo-200"
    },
    {
      question: "What expenses can I claim through an Umbrella Company?",
      answer: "When working through an umbrella company, you can claim certain allowable expenses in line with HMRC guidelines. These may include:",
      expenses: [
        "Travel expenses to temporary workplaces",
        "Subsistence (meals during work travel)",
        "Professional subscriptions and memberships",
        "Training and professional development",
        "Home office expenses (if applicable)",
        "Business mileage (using approved rates)",
        "Certain equipment purchases",
        "Accommodation for work assignments"
      ],
      note: "All expense claims must be genuine, necessary for your work, and supported by receipts. Our team can provide detailed guidance on what you can claim.",
      icon: <Calculator className="w-6 h-6" />,
      color: "bg-rose-100 text-rose-600",
      borderColor: "border-rose-200"
    }
  ]

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <div className="w-full max-w-6xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      {/* Header Section */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center mb-4">
          <div className="w-12 h-1 bg-blue-500 rounded-full"></div>
          <span className="mx-4 text-purple-600 font-semibold uppercase tracking-wider text-sm">FAQ</span>
          <div className="w-12 h-1 bg-purple-500 rounded-full"></div>
        </div>
        <h2 className="text-xl md:text-4xl font-bold text-gray-900 mb-4">
          Frequently Asked Questions
        </h2>
       
      </div>

      {/* FAQ Accordion */}
      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <div 
            key={index} 
            className={`border rounded-2xl transition-all duration-300 ${faq.borderColor} hover:shadow-lg ${
              openIndex === index ? 'shadow-md' : ''
            }`}
          >
            <button
              className="w-full px-6 py-5 text-left focus:outline-none focus:ring-2 focus:ring-blue-300 focus:ring-opacity-50 rounded-2xl"
              onClick={() => toggleFAQ(index)}
              aria-expanded={openIndex === index}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className={`p-2 rounded-lg ${faq.color}`}>
                    {faq.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {faq.question}
                  </h3>
                </div>
                <div className={`p-1 rounded-full ${faq.color}`}>
                  {openIndex === index ? (
                    <ChevronUp className="w-5 h-5" />
                  ) : (
                    <ChevronDown className="w-5 h-5" />
                  )}
                </div>
              </div>
            </button>
            
            <div 
              className={`px-6 overflow-hidden transition-all duration-300 ${
                openIndex === index ? 'pb-6 pt-2' : 'h-0 py-0'
              }`}
            >
              <div className="pl-12">
                <p className="text-gray-700 mb-4">{faq.answer}</p>
                
                {/* Steps for Q2 */}
                {faq.steps && (
                  <div className="space-y-3 mb-4">
                    {faq.steps.map((step, stepIndex) => (
                      <div key={stepIndex} className="flex items-start">
                        <div className={`flex-shrink-0 w-6 h-6 flex items-center justify-center rounded-full ${faq.color} mr-3 mt-1`}>
                          <span className="text-xs font-bold">{stepIndex + 1}</span>
                        </div>
                        <p className="text-gray-700">{step}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Benefits list for Q4 */}
                {faq.benefits && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
                    {faq.benefits.map((benefit, benefitIndex) => (
                      <div key={benefitIndex} className="flex items-center space-x-3">
                        <div className={`w-2 h-2 rounded-full ${faq.color.replace('100', '500').replace('text', 'bg')}`}></div>
                        <span className="text-gray-700">{benefit}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Audience list for Q5 */}
                {faq.audience && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {faq.audience.map((item, itemIndex) => (
                      <span 
                        key={itemIndex} 
                        className={`px-3 py-1 text-sm font-medium rounded-full ${faq.color} border ${faq.borderColor}`}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                )}

                {/* Expenses list for Q6 */}
                {faq.expenses && (
                  <div className="space-y-3 mb-4">
                    {faq.expenses.map((expense, expenseIndex) => (
                      <div key={expenseIndex} className="flex items-center space-x-3">
                        <div className={`p-1 rounded ${faq.color}`}>
                          <CheckIcon className="w-4 h-4" />
                        </div>
                        <span className="text-gray-700">{expense}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Note for Q6 */}
                {faq.note && (
                  <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <p className="text-gray-600 text-sm italic">{faq.note}</p>
                  </div>
                )}

                {/* Additional resources for specific FAQs */}
                {index === 0 && (
                  <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                    <p className="text-sm text-blue-800 font-medium mb-2">Need personalized advice?</p>
                    <a 
                      href="/contact" 
                      className="inline-flex items-center text-blue-600 hover:text-blue-800 font-semibold text-sm"
                    >
                      Contact our experts for a free consultation
                      <ChevronRight className="w-4 h-4 ml-1" />
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* CTA Section */}
      <div className="mt-12 text-center">
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 border border-blue-100">
          <h3 className="text-2xl font-bold text-gray-900 mb-3">
            Still have questions?
          </h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Our team of experts is ready to help you navigate the world of umbrella companies and find the best solution for your needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/ContactUs" 
              className="inline-flex items-center justify-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-full hover:bg-blue-700 transition-colors duration-300 shadow-lg hover:shadow-xl"
            >
              Contact Us Today
            </a>
            <a 
              href="/Services" 
              className="inline-flex items-center justify-center px-6 py-3 bg-white text-blue-600 font-semibold rounded-full border-2 border-blue-200 hover:border-blue-300 hover:bg-blue-50 transition-colors duration-300"
            >
              View All Services
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

// Simple check icon component
const CheckIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
  </svg>
)

// Chevron right icon
const ChevronRight = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
  </svg>
)

export default HomeSec2