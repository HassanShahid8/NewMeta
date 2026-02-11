import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, ExternalLink } from "lucide-react"
import { Header } from "@/components/header"

const projects = [
  {
    id: 1,
    title: "metamorph x Mitsubishi Portal",
    category: "Web Development",
    description: "metamorph built a custom enterprise portal with AI-powered inventory management that reduced operational costs by 40%.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
    tags: ["React", "Node.js", "AI", "Enterprise"],
    stats: { improvement: "40%", metric: "Cost Reduction" },
  },
  {
    id: 2,
    title: "metamorph x Vodafone Dashboard",
    category: "Dashboard Design",
    description: "metamorph created a real-time analytics dashboard with integrated AI chatbot, improving customer satisfaction by 60%.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
    tags: ["Next.js", "Python", "ChatGPT", "Analytics"],
    stats: { improvement: "60%", metric: "Customer Satisfaction" },
  },
  {
    id: 3,
    title: "metamorph x Pepsi Marketing",
    category: "AI Solutions",
    description: "metamorph developed an AI-driven marketing platform that increased campaign engagement by 85% through smart targeting.",
    image: "https://images.unsplash.com/photo-1533750516457-a7f992034fec?w=800&h=600&fit=crop",
    tags: ["AI/ML", "Marketing", "Automation"],
    stats: { improvement: "85%", metric: "Engagement Increase" },
  },
  {
    id: 4,
    title: "metamorph x Apple DevTools",
    category: "Internal Tools",
    description: "metamorph built internal developer tools with AI documentation system that boosted team productivity by 50%.",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=600&fit=crop",
    tags: ["DevTools", "AI Docs", "Productivity"],
    stats: { improvement: "50%", metric: "Productivity Boost" },
  },
  {
    id: 5,
    title: "metamorph x Shell Energy",
    category: "AI Analytics",
    description: "metamorph created an AI-powered energy monitoring system with predictive analytics, saving millions annually.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=600&fit=crop",
    tags: ["IoT", "AI", "Analytics", "Energy"],
    stats: { improvement: "$2M+", metric: "Annual Savings" },
  },
  {
    id: 6,
    title: "metamorph x LG Commerce",
    category: "E-Commerce",
    description: "metamorph developed a next-gen e-commerce platform with AI recommendations, increasing sales conversion by 120%.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop",
    tags: ["E-Commerce", "AI", "React", "Node.js"],
    stats: { improvement: "120%", metric: "Sales Increase" },
  },
]

const categories = ["All", "Web Development", "AI Solutions", "Dashboard Design", "E-Commerce", "Internal Tools"]

export default function PortfolioPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-gray-50 to-white py-12 sm:py-16 md:py-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-block bg-[#1a1a1a] text-white text-xs sm:text-sm px-4 py-1.5 rounded-full mb-4 sm:mb-6">
            METAMORPH SUCCESS STORIES
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#1a1a1a] mb-4 sm:mb-6">
            metamorph's Work Speaks{" "}
            <span className="italic font-serif">For Itself</span>
          </h1>
          <p className="text-gray-600 text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-8">
            Explore metamorph's portfolio of successful projects. From enterprise solutions to AI-powered platforms, 
            metamorph delivers results that transform businesses.
          </p>

          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-6 sm:gap-12">
            <div className="text-center">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#1a1a1a]">500+</div>
              <div className="text-gray-500 text-sm">metamorph Projects</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#1a1a1a]">150+</div>
              <div className="text-gray-500 text-sm">Happy Clients</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#1a1a1a]">98%</div>
              <div className="text-gray-500 text-sm">Success Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-6 sm:py-8 px-4 sm:px-6 border-b border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-2 sm:gap-3 justify-center">
            {categories.map((category, index) => (
              <button
                key={category}
                className={`px-4 sm:px-6 py-2 rounded-full text-sm font-medium transition-colors ${
                  index === 0
                    ? "bg-[#1a1a1a] text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-10 sm:py-16 px-4 sm:px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {projects.map((project) => (
              <div
                key={project.id}
                className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300"
              >
                {/* Image */}
                <div className="relative h-48 sm:h-56 overflow-hidden">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                      <span className="text-white text-sm font-medium">{project.category}</span>
                      <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                        <ExternalLink className="w-5 h-5 text-[#1a1a1a]" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 sm:p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="bg-[#1a1a1a] text-white text-xs px-3 py-1 rounded-full">
                      {project.stats.improvement}
                    </span>
                    <span className="text-gray-500 text-xs">{project.stats.metric}</span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-[#1a1a1a] mb-2">{project.title}</h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{project.description}</p>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-3 py-1 bg-gray-100 text-gray-600 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Load More Button */}
          <div className="text-center mt-10 sm:mt-12">
            <Button className="bg-[#1a1a1a] hover:bg-[#333] text-white px-8 py-6 rounded-full text-base">
              Load More Projects
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#1a1a1a] py-16 sm:py-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Start Your metamorph Project?
          </h2>
          <p className="text-gray-400 text-base sm:text-lg mb-8 max-w-2xl mx-auto">
            Let metamorph transform your ideas into digital reality. metamorph's team is ready to create 
            something extraordinary for your business.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://linktr.ee/MetaMorphai1?utm_source=linktree_profile_share&ltsid=3898cba0-3428-454a-97fe-3bae20c9b39a" target="_blank" rel="noopener noreferrer">
              <Button className="bg-white text-[#1a1a1a] hover:bg-gray-100 px-8 py-6 rounded-full font-semibold w-full sm:w-auto">
                Start Your Project
              </Button>
            </a>
            <Link href="/services">
              <Button variant="outline" className="border-white text-white hover:bg-white/10 px-8 py-6 rounded-full font-semibold w-full sm:w-auto bg-transparent">
                View Our Services
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0f1117] py-8 sm:py-12 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <Link href="/" className="flex items-center gap-2">
              <Image
                src="/metamorph-logo.png"
                alt="metamorph"
                width={32}
                height={32}
                className="rounded-full"
              />
              <span className="text-white font-bold">metamorph</span>
            </Link>
            <p className="text-gray-500 text-sm">
              2024 metamorph. All Rights Reserved.
            </p>
            <div className="flex gap-4">
              <Link href="/services" className="text-gray-400 hover:text-white text-sm">Services</Link>
              <Link href="/portfolio" className="text-gray-400 hover:text-white text-sm">Portfolio</Link>
              <Link href="/signin" className="text-gray-400 hover:text-white text-sm">Sign In</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
