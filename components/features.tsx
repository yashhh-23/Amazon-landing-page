"use client"

import { Shield, Truck, DollarSign, Headphones } from "lucide-react"
import { useInView } from "@/hooks/use-in-view"

const features = [
  {
    icon: Shield,
    title: "Secure Shopping",
    description: "Your data is protected with bank-level encryption and secure payment processing.",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    description: "Free shipping on orders over $25 with delivery in 2-5 business days.",
  },
  {
    icon: DollarSign,
    title: "Best Prices",
    description: "Price match guarantee ensures you always get the best deals available.",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Our customer service team is always ready to help with any questions.",
  },
]

function FeatureCard({ feature, index }: { feature: (typeof features)[0]; index: number }) {
  const [ref, isInView] = useInView({ threshold: 0.1 })
  const Icon = feature.icon

  return (
    <div
      ref={ref}
      className={`bg-white rounded-lg p-6 shadow-sm border border-gray-200 transition-all duration-300 hover:shadow-lg hover:scale-105 hover:-translate-y-1 group ${
        isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="flex items-center justify-center w-12 h-12 mb-4 bg-[#146EB4] bg-opacity-10 rounded-lg group-hover:bg-[#FF9900] group-hover:bg-opacity-20 transition-colors duration-200">
        <Icon
          className="w-6 h-6 text-[#146EB4] group-hover:text-[#FF9900] transition-colors duration-200"
          aria-hidden="true"
        />
      </div>
      <h3 className="text-[18px] font-bold text-[#232F3E] mb-3 group-hover:text-[#FF9900] transition-colors duration-200">
        {feature.title}
      </h3>
      <p className="text-[14px] text-gray-600 leading-relaxed">{feature.description}</p>
    </div>
  )
}

export default function Features() {
  return (
    <section className="py-16 px-6 md:py-24 bg-gray-50" aria-labelledby="features-heading">
      <div className="container mx-auto max-w-6xl">
        <h2 id="features-heading" className="sr-only">
          Our Features
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <FeatureCard key={feature.title} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
