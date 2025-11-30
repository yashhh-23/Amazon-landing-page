"use client"

import { Star, ChevronLeft, ChevronRight } from "lucide-react"
import { useState, useEffect } from "react"
import Image from "next/image"

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Verified Buyer",
    quote:
      "Amazing service! Fast delivery and the product quality exceeded my expectations. Will definitely shop here again.",
    rating: 5,
    avatar: "/professional-woman-avatar.png",
  },
  {
    name: "Michael Chen",
    role: "Prime Member",
    quote: "Best online shopping experience I have had. Customer support was incredibly helpful when I had questions.",
    rating: 5,
    avatar: "/professional-man-avatar.png",
  },
  {
    name: "Emily Rodriguez",
    role: "Frequent Shopper",
    quote: "The prices are unbeatable and the selection is incredible. I found everything I needed in one place.",
    rating: 5,
    avatar: "/smiling-woman-avatar.png",
  },
  {
    name: "David Thompson",
    role: "Business Customer",
    quote: "Reliable service for our office supplies. Bulk ordering is easy and the discounts are fantastic.",
    rating: 5,
    avatar: "/businessman-avatar.png",
  },
]

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoPlaying])

  const goToNext = () => {
    setIsAutoPlaying(false)
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const goToPrevious = () => {
    setIsAutoPlaying(false)
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const goToSlide = (index: number) => {
    setIsAutoPlaying(false)
    setCurrentIndex(index)
  }

  return (
    <section className="py-16 px-6 md:py-24 bg-[#F3F3F3]" aria-labelledby="testimonials-heading">
      <div className="container mx-auto max-w-4xl">
        <h2 id="testimonials-heading" className="text-3xl font-bold text-center text-[#232F3E] mb-12">
          What Our Customers Say
        </h2>

        <div className="relative">
          {/* Desktop Navigation Arrows */}
          <button
            onClick={goToPrevious}
            className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12 items-center justify-center w-10 h-10 rounded-full bg-white shadow-md hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-[#FF9900] focus:ring-offset-2 z-10"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-6 h-6 text-[#232F3E]" aria-hidden="true" />
          </button>

          <button
            onClick={goToNext}
            className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 items-center justify-center w-10 h-10 rounded-full bg-white shadow-md hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-[#FF9900] focus:ring-offset-2 z-10"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-6 h-6 text-[#232F3E]" aria-hidden="true" />
          </button>

          {/* Testimonial Card */}
          <div className="bg-white rounded-lg p-8 md:p-12 shadow-md min-h-[300px] flex flex-col justify-center">
            {/* Star Rating */}
            <div className="flex gap-1 mb-6 justify-center" role="img" aria-label="5 star rating">
              {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" aria-hidden="true" />
              ))}
            </div>

            {/* Quote */}
            <blockquote className="text-[16px] text-[#333] italic text-center mb-6 leading-relaxed">
              &ldquo;{testimonials[currentIndex].quote}&rdquo;
            </blockquote>

            {/* Author */}
            <div className="flex flex-col items-center">
              <Image
                src={testimonials[currentIndex].avatar || "/placeholder.svg"}
                alt=""
                width={40}
                height={40}
                className="rounded-full mb-3"
              />
              <div className="text-center">
                <div className="font-bold text-[14px] text-[#232F3E]">{testimonials[currentIndex].name}</div>
                <div className="text-[12px] text-gray-600">{testimonials[currentIndex].role}</div>
              </div>
            </div>
          </div>

          {/* Navigation Dots */}
          <div className="flex gap-2 justify-center mt-8" role="tablist" aria-label="Testimonial navigation">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-2 h-2 rounded-full transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#FF9900] focus:ring-offset-2 ${
                  index === currentIndex ? "bg-[#FF9900] w-8" : "bg-gray-300 hover:bg-gray-400"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
                aria-selected={index === currentIndex}
                role="tab"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
