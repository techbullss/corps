'use client'

import Link from 'next/link'
import React, { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react' // or use react-icons

const HomeSec1 = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  
  // Carousel slides data - add your own image URLs
  const slides = [
    {
      image: '/corpsimg.jpg', // Replace with your image paths
      text: 'hassle-free payroll processing service, get in touch',
      bgColor: 'bg-[rgb(14,181,21)]',
    },
    {
      image: '/corpsimg2.jpg',
      text: 'Payroll solutions for your business',
      bgColor: 'bg-[rgb(14,181,21)]',
    },
  
  ]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1))
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1))
  }

  // Auto slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide()
    }, 5000)
    return () => clearInterval(interval)
  }, [currentSlide])

  return (
    <div className="relative w-full min-h-[50vh] sm:min-h-[60vh] overflow-hidden">
      {/* Carousel slides */}
      <div 
        className="flex transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {slides.map((slide, index) => (
          <div 
            key={index}
            className="relative w-full flex-shrink-0 min-h-[50vh] sm:min-h-[60vh]"
          >
            {/* Background Image with Overlay */}
            <div 
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              {/* Dark overlay for better text visibility */}
              <div className="absolute inset-0 bg-black/40" />
            </div>
            
            {/* Content */}
            <div className="relative h-full flex items-center px-6 sm:px-12 lg:px-24">
              <div className="max-w-screen-xl mx-auto flex flex-col sm:flex-row justify-between items-center w-full">
                {/* Text Section */}
                <div className="text-center sm:text-left max-w-2xl">
                  <p className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-6">
                    {slide.text}
                  </p>
                  
                  {/* Button Section */}
                  <button className="border-4 border-white text-lg rounded-full px-6 py-3 text-white hover:bg-white/10 transition-all duration-300">
                    <Link href="/ContactUs" className="flex items-center gap-2">
                      Contact Us
                    </Link>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white p-2 rounded-full transition-all duration-300"
        aria-label="Previous slide"
      >
        <ChevronLeft size={24} />
      </button>
      
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white p-2 rounded-full transition-all duration-300"
        aria-label="Next slide"
      >
        <ChevronRight size={24} />
      </button>

      {/* Indicators/Dots */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide ? 'bg-white' : 'bg-white/50'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}

export default HomeSec1