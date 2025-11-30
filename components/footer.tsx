import { Facebook, Twitter, Instagram, Youtube } from "lucide-react"

const footerLinks = {
  about: [
    { label: "About Us", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Press Center", href: "#" },
    { label: "Investor Relations", href: "#" },
  ],
  customerService: [
    { label: "Help Center", href: "#" },
    { label: "Track Order", href: "#" },
    { label: "Returns", href: "#" },
    { label: "Shipping Info", href: "#" },
  ],
  policies: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Cookie Policy", href: "#" },
    { label: "Accessibility", href: "#" },
  ],
  connect: [
    { label: "Facebook", href: "#", icon: Facebook },
    { label: "Twitter", href: "#", icon: Twitter },
    { label: "Instagram", href: "#", icon: Instagram },
    { label: "YouTube", href: "#", icon: Youtube },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-[#232F3E] text-white" role="contentinfo">
      <div className="container mx-auto px-6 py-12 md:py-16">
        {/* Main Footer Content */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 mb-8">
          {/* About Column */}
          <div>
            <h3 className="font-bold text-[14px] mb-4 text-white">About</h3>
            <ul className="space-y-2" role="list">
              {footerLinks.about.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[12px] text-gray-300 hover:text-[#FF9900] transition-colors duration-200 focus:outline-none focus:underline focus:underline-offset-4"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service Column */}
          <div>
            <h3 className="font-bold text-[14px] mb-4 text-white">Customer Service</h3>
            <ul className="space-y-2" role="list">
              {footerLinks.customerService.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[12px] text-gray-300 hover:text-[#FF9900] transition-colors duration-200 focus:outline-none focus:underline focus:underline-offset-4"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies Column */}
          <div>
            <h3 className="font-bold text-[14px] mb-4 text-white">Policies</h3>
            <ul className="space-y-2" role="list">
              {footerLinks.policies.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[12px] text-gray-300 hover:text-[#FF9900] transition-colors duration-200 focus:outline-none focus:underline focus:underline-offset-4"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect Column */}
          <div>
            <h3 className="font-bold text-[14px] mb-4 text-white">Connect</h3>
            <div className="flex gap-4">
              {footerLinks.connect.map((link) => {
                const Icon = link.icon
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    className="w-10 h-10 flex items-center justify-center rounded-full bg-[#37475A] hover:bg-[#FF9900] transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#FF9900] focus:ring-offset-2 focus:ring-offset-[#232F3E]"
                    aria-label={link.label}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </a>
                )
              })}
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <div className="text-[12px] text-gray-400">© {new Date().getFullYear()} ShopHub. All rights reserved.</div>

            {/* Language & Currency Selectors */}
            <div className="flex gap-4">
              <select
                className="bg-[#37475A] text-white text-[12px] px-3 py-2 rounded border border-gray-600 focus:outline-none focus:ring-2 focus:ring-[#FF9900] focus:ring-offset-2 focus:ring-offset-[#232F3E]"
                aria-label="Select language"
              >
                <option value="en">English</option>
                <option value="es">Español</option>
                <option value="fr">Français</option>
                <option value="de">Deutsch</option>
              </select>

              <select
                className="bg-[#37475A] text-white text-[12px] px-3 py-2 rounded border border-gray-600 focus:outline-none focus:ring-2 focus:ring-[#FF9900] focus:ring-offset-2 focus:ring-offset-[#232F3E]"
                aria-label="Select currency"
              >
                <option value="usd">$ USD</option>
                <option value="eur">€ EUR</option>
                <option value="gbp">£ GBP</option>
                <option value="jpy">¥ JPY</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
