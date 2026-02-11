import React from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

// Company Logos
const MitsubishiLogo = () => (
  <div className="w-12 h-12 rounded-full bg-red-500 flex items-center justify-center">
    <svg viewBox="0 0 24 24" className="w-8 h-8 text-white" fill="currentColor">
      <path d="M12 2L8 8h8l-4-6zm-4 8l-4 6h8l-4-6zm8 0l-4 6h8l-4-6z" />
    </svg>
  </div>
)

const VodafoneLogo = () => (
  <div className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center">
    <span className="text-white text-2xl font-bold">"</span>
  </div>
)

const PepsiLogo = () => (
  <div className="w-12 h-12 rounded-full overflow-hidden flex items-center justify-center border-2 border-blue-600">
    <div className="w-full h-full relative">
      <div className="absolute top-0 w-full h-1/2 bg-red-500"></div>
      <div className="absolute bottom-0 w-full h-1/2 bg-blue-600"></div>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-8 h-4 bg-white rounded-full"></div>
      </div>
    </div>
  </div>
)

const AppleLogo = () => (
  <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center">
    <svg viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
    </svg>
  </div>
)

const MicrosoftLogo = () => (
  <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center p-2">
    <div className="grid grid-cols-2 gap-0.5 w-7 h-7">
      <div className="bg-[#f25022]"></div>
      <div className="bg-[#7fba00]"></div>
      <div className="bg-[#00a4ef]"></div>
      <div className="bg-[#ffb900]"></div>
    </div>
  </div>
)

const ShellLogo = () => (
  <div className="w-12 h-12 rounded-xl bg-yellow-400 flex items-center justify-center">
    <svg viewBox="0 0 24 24" className="w-8 h-8" fill="#DD1D21">
      <path d="M12 2C8.5 2 5 6 5 12s3.5 10 7 10 7-4 7-10S15.5 2 12 2zm0 18c-2.5 0-5-3.5-5-8s2.5-8 5-8 5 3.5 5 8-2.5 8-5 8z"/>
    </svg>
  </div>
)

const LGLogo = () => (
  <div className="w-12 h-12 rounded-full bg-[#A50034] flex items-center justify-center">
    <span className="text-white text-sm font-bold">LG</span>
  </div>
)

const MetaLogo = () => (
  <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center">
    <span className="text-2xl font-black text-[#0668E1]">M</span>
  </div>
)

interface CompanyCardProps {
  logo: React.ReactNode
  name: string
  jobsAvailable: number
  description: string
  tags: string[]
}

const CompanyCard = ({ logo, name, jobsAvailable, description, tags }: CompanyCardProps) => {
  return (
    <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-5 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start gap-2 sm:gap-3 mb-2 sm:mb-3">
        <div className="shrink-0">{logo}</div>
        <div className="min-w-0">
          <h3 className="font-semibold text-gray-900 text-sm sm:text-base truncate">{name}</h3>
          <p className="text-xs text-gray-500">{jobsAvailable} Projects Completed</p>
        </div>
      </div>
      
      <p className="text-xs sm:text-sm text-gray-600 mb-3 sm:mb-4 leading-relaxed line-clamp-3">
        {description}
      </p>
      
      <div className="flex items-center justify-between gap-2">
        <div className="flex gap-1.5 sm:gap-2 flex-wrap">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-2 sm:px-3 py-0.5 sm:py-1 text-xs border border-gray-300 rounded-full text-gray-600"
            >
              {tag}
            </span>
          ))}
        </div>
        <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 shrink-0" />
      </div>
    </div>
  )
}

const companies = [
  {
    logo: <MitsubishiLogo />,
    name: "Mitsubishi",
    jobsAvailable: 12,
    description: "metamorph delivered a custom enterprise portal with AI-powered inventory management, reducing operational costs by 40%",
    tags: ["Enterprise", "AI"],
  },
  {
    logo: <VodafoneLogo />,
    name: "Vodafone",
    jobsAvailable: 8,
    description: "metamorph built a real-time analytics dashboard with integrated AI chatbot, improving customer satisfaction by 60%",
    tags: ["Dashboard", "Chatbot"],
  },
  {
    logo: <PepsiLogo />,
    name: "Pepsi",
    jobsAvailable: 15,
    description: "metamorph created an AI-driven marketing platform that increased campaign engagement by 85%",
    tags: ["Marketing", "AI"],
  },
  {
    logo: <AppleLogo />,
    name: "Apple",
    jobsAvailable: 20,
    description: "metamorph developed internal developer tools with AI documentation, boosting team productivity by 50%",
    tags: ["DevTools", "AI"],
  },
  {
    logo: <MicrosoftLogo />,
    name: "Microsoft",
    jobsAvailable: 10,
    description: "metamorph designed and built enterprise-grade UI/UX systems that improved user adoption by 70%",
    tags: ["UI/UX", "Enterprise"],
  },
  {
    logo: <ShellLogo />,
    name: "Shell",
    jobsAvailable: 6,
    description: "metamorph created an AI-powered energy monitoring system with predictive analytics, saving millions annually",
    tags: ["Analytics", "AI"],
  },
  {
    logo: <LGLogo />,
    name: "LG",
    jobsAvailable: 9,
    description: "metamorph built a next-gen e-commerce platform with AI recommendations, increasing sales by 120%",
    tags: ["E-Commerce", "AI"],
  },
  {
    logo: <MetaLogo />,
    name: "Meta",
    jobsAvailable: 14,
    description: "metamorph developed advanced social analytics tools powered by AI, processing billions of data points daily",
    tags: ["Analytics", "Scale"],
  },
]

export function DreamCompanies() {
  return (
    <section className="bg-[#e8e8e8] py-10 sm:py-16 px-4 sm:px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-8 sm:mb-10">
          <div className="mb-4 sm:mb-6 md:mb-0">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-2 sm:mb-3">
              metamorph{" "}
              <span className="italic font-serif text-gray-800">Success Stories</span>
            </h2>
            <p className="text-xs sm:text-sm text-gray-700 max-w-md leading-relaxed">
              metamorph has proudly partnered with industry leaders worldwide to deliver transformative digital solutions
            </p>
          </div>
          <Link href="/portfolio">
            <Button className="bg-gray-900 hover:bg-gray-800 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-full self-start text-sm sm:text-base w-full sm:w-auto">
              View All Case Studies
            </Button>
          </Link>
        </div>

        {/* Companies Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {companies.map((company) => (
            <CompanyCard key={company.name} {...company} />
          ))}
        </div>
      </div>
    </section>
  )
}
