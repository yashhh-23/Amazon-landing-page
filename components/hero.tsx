"use client"

import { ArrowRight } from "lucide-react"
import { useEffect, useState } from "react"
import Image from "next/image"

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section
      className={`relative overflow-hidden bg-gradient-to-br from-[#146EB4] to-[#232F3E] transition-opacity duration-700 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
      role="banner"
    >
      <div className="container mx-auto px-6 py-16 md:px-12 md:py-24 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            <h1 className="text-balance font-bold text-white text-[28px] leading-tight md:text-4xl lg:text-[48px] mb-6">
              Your One-Stop Shop for Everything You Need
            </h1>
            <p className="text-[18px] text-gray-200 mb-8 max-w-2xl mx-auto lg:mx-0">
              Discover millions of products at unbeatable prices
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button
                className="bg-[#FF9900] text-[#232F3E] font-bold text-[14px] px-8 py-3 rounded-lg transition-all duration-150 hover:bg-[#ec8f00] focus:outline-none focus:ring-2 focus:ring-[#FF9900] focus:ring-offset-2 focus:ring-offset-[#146EB4] min-h-[48px]"
                aria-label="Start shopping now"
              >
                Shop Now <ArrowRight className="inline-block ml-2 h-4 w-4" aria-hidden="true" />
              </button>
              <button
                className="bg-transparent text-white font-bold text-[14px] px-8 py-3 rounded-lg border-2 border-white transition-all duration-150 hover:bg-white hover:text-[#146EB4] focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#146EB4] min-h-[48px]"
                aria-label="Learn more about our services"
              >
                Learn More
              </button>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative h-[300px] md:h-[400px] lg:h-[500px]">
            <Image
              src="/ecommerce-shopping-hero-illustration-with-packages.jpg"
              alt="E-commerce shopping illustration showing packages and shopping cart"
              fill
              className="object-contain"
              priority
            />
          </div>
        </div>
      </div>

      {/* Decorative Pattern Overlay */}
      <div
        className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE2YzAtMy4zMTQgMi42ODYtNiA2LTZzNiAyLjY4NiA2IDYtMi42ODYgNi02IDYtNi0yLjY4Ni02LTZ6TTAgMTZjMC0zLjMxNCAyLjY4Ni02IDYtNnM2IDIuNjg2IDYgNi0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNnptMzYgMzZjMC0zLjMxNCAyLjY4Ni02IDYtNnM2IDIuNjg2IDYgNi0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNnpNMCA1MmMwLTMuMzE0IDIuNjg2LTYgNi02czYgMi42ODYgNiA2LTIuNjg2IDYtNiA2LTYtMi42ODYtNi02eiIvPjwvZz48L2c+PC9zdmc+')] opacity-30"
        aria-hidden="true"
      ></div>
    </section>
  )
}
