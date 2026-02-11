import Link from "next/link"
import { Code, Brain, Palette, Smartphone, ShoppingCart, Bot } from "lucide-react"
import { JobCard } from "./job-card"

const WebDevIcon = () => (
  <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
    <Code className="w-5 h-5 text-blue-600" />
  </div>
)

const AIIcon = () => (
  <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center">
    <Brain className="w-5 h-5 text-purple-600" />
  </div>
)

const DesignIcon = () => (
  <div className="w-10 h-10 rounded-xl bg-pink-100 flex items-center justify-center">
    <Palette className="w-5 h-5 text-pink-600" />
  </div>
)

const MobileIcon = () => (
  <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
    <Smartphone className="w-5 h-5 text-green-600" />
  </div>
)

const ECommerceIcon = () => (
  <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center">
    <ShoppingCart className="w-5 h-5 text-orange-600" />
  </div>
)

const ChatbotIcon = () => (
  <div className="w-10 h-10 rounded-xl bg-cyan-100 flex items-center justify-center">
    <Bot className="w-5 h-5 text-cyan-600" />
  </div>
)

const services = [
  {
    logo: <WebDevIcon />,
    company: "Web",
    subCompany: "Full Stack Development",
    title: "Custom Web Applications",
    location: "React, Next.js, Node.js",
    type: "Enterprise",
    salary: "Custom Quote",
    timeAgo: "Most Popular",
  },
  {
    logo: <AIIcon />,
    company: "AI",
    title: "AI & Machine Learning",
    location: "Python, TensorFlow, OpenAI",
    type: "Advanced",
    salary: "Custom Quote",
    timeAgo: "Trending",
  },
  {
    logo: <DesignIcon />,
    company: "Design",
    title: "UI/UX Design Systems",
    location: "Figma, Adobe XD, Sketch",
    type: "Creative",
    salary: "Custom Quote",
    timeAgo: "Popular",
  },
  {
    logo: <MobileIcon />,
    company: "Mobile",
    title: "Cross-Platform Apps",
    location: "React Native, Flutter",
    type: "Mobile First",
    salary: "Custom Quote",
    timeAgo: "New Service",
  },
  {
    logo: <ECommerceIcon />,
    company: "Commerce",
    title: "E-Commerce Solutions",
    location: "Shopify, WooCommerce, Custom",
    type: "Business",
    salary: "Custom Quote",
    timeAgo: "Best Seller",
  },
  {
    logo: <ChatbotIcon />,
    company: "Bots",
    title: "AI Chatbots & Automation",
    location: "GPT, Custom LLMs, RAG",
    type: "Intelligent",
    salary: "Custom Quote",
    timeAgo: "Hot",
  },
]

export function FeaturedJobs() {
  const jobs = services; // Declare the jobs variable
  return (
    <section className="bg-white py-10 sm:py-16 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-10">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">
            <span className="inline-flex items-center gap-2">
              <svg className="w-6 h-6 sm:w-8 sm:h-8" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L14.09 8.26L20.18 8.63L15.54 12.74L16.91 18.73L12 15.27L7.09 18.73L8.46 12.74L3.82 8.63L9.91 8.26L12 2Z" fill="currentColor"/>
              </svg>
            </span>
            <span className="text-[#1a1a1a]">Services</span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto text-sm sm:text-base px-2">
            Explore our comprehensive suite of digital services designed to elevate your business to new heights
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mb-8 sm:mb-10">
          {services.map((service, index) => (
            <JobCard key={index} {...service} />
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Link
            href="/services"
            className="inline-block bg-[#1a1a1a] text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-full font-medium hover:bg-[#2d2d2d] transition-colors text-sm sm:text-base w-full sm:w-auto max-w-xs sm:max-w-none"
          >
            Explore All Services
          </Link>
        </div>
      </div>
    </section>
  )
}
