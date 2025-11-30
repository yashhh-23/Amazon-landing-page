"use client"

import { Check } from "lucide-react"
import { useInView } from "@/hooks/use-in-view"

const pricingTiers = [
  {
    name: "Basic",
    price: 0,
    period: "month",
    features: [
      "Free standard shipping",
      "Access to daily deals",
      "Customer support",
      "Secure checkout",
      "Order tracking",
      "30-day returns",
    ],
    featured: false,
  },
  {
    name: "Prime",
    price: 14.99,
    period: "month",
    features: [
      "Free 2-day shipping",
      "Exclusive Prime deals",
      "Priority customer support",
      "Early access to sales",
      "Prime Video access",
      "Unlimited returns",
    ],
    featured: true,
    badge: "Most Popular",
  },
  {
    name: "Business",
    price: 69,
    period: "year",
    features: [
      "Bulk order discounts",
      "Dedicated account manager",
      "Business-only pricing",
      "Multi-user accounts",
      "Purchase orders",
      "Flexible payment terms",
    ],
    featured: false,
  },
]

function PricingCard({ tier, index }: { tier: (typeof pricingTiers)[0]; index: number }) {
  const [ref, isInView] = useInView({ threshold: 0.1 })

  return (
    <div
      ref={ref}
      className={`relative bg-white rounded-lg border ${
        tier.featured ? "border-l-4 border-l-[#FF9900] shadow-lg" : "border-[#DDD]"
      } p-8 transition-all duration-300 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      {/* Badge */}
      {tier.badge && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#FF9900] text-white text-[12px] font-bold px-4 py-1 rounded-full">
          {tier.badge}
        </div>
      )}

      {/* Plan Name */}
      <h3 className="text-[18px] font-bold text-[#232F3E] mb-4 text-center">{tier.name}</h3>

      {/* Price */}
      <div className="text-center mb-6">
        <span className="text-[36px] font-bold text-[#232F3E]">${tier.price}</span>
        <span className="text-gray-600 text-[14px]"> / {tier.period}</span>
      </div>

      {/* Features List */}
      <ul className="space-y-3 mb-8" role="list">
        {tier.features.map((feature, featureIndex) => (
          <li key={featureIndex} className="flex items-start gap-3">
            <Check className="w-5 h-5 text-[#FF9900] flex-shrink-0 mt-0.5" aria-hidden="true" />
            <span className="text-[14px] text-gray-700">{feature}</span>
          </li>
        ))}
      </ul>

      {/* CTA Button */}
      <button
        className={`w-full font-bold text-[14px] px-6 py-3 rounded-lg transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-[#FF9900] focus:ring-offset-2 min-h-[48px] ${
          tier.featured
            ? "bg-[#FF9900] text-white hover:bg-[#ec8f00]"
            : "bg-white text-[#146EB4] border-2 border-[#146EB4] hover:bg-[#146EB4] hover:text-white"
        }`}
        aria-label={`Get started with ${tier.name} plan`}
      >
        Get Started
      </button>
    </div>
  )
}

export default function Pricing() {
  return (
    <section className="py-16 px-6 md:py-24 bg-white" aria-labelledby="pricing-heading">
      <div className="container mx-auto max-w-6xl">
        <h2 id="pricing-heading" className="text-3xl font-bold text-center text-[#232F3E] mb-4">
          Choose Your Plan
        </h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Select the perfect plan for your shopping needs. Upgrade or cancel anytime.
        </p>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
          {pricingTiers.map((tier, index) => (
            <PricingCard key={tier.name} tier={tier} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
