import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Code, Cpu, Palette, Smartphone, ShoppingCart, Bot, Check } from "lucide-react"
import { Header } from "@/components/header"

const services = [
  {
    icon: <Code className="w-8 h-8" />,
    title: "metamorph Web Development",
    description: "metamorph builds high-performance, scalable web applications using React, Next.js, and Node.js that drive business growth.",
    features: [
      "Custom web applications",
      "Progressive Web Apps (PWA)",
      "API development & integration",
      "Performance optimization",
      "Responsive design",
    ],
    color: "bg-blue-500",
  },
  {
    icon: <Cpu className="w-8 h-8" />,
    title: "metamorph AI Solutions",
    description: "metamorph transforms businesses with intelligent AI solutions including chatbots, predictive analytics, and smart automation.",
    features: [
      "Custom AI chatbots",
      "Machine learning models",
      "Natural language processing",
      "Predictive analytics",
      "AI automation",
    ],
    color: "bg-purple-500",
  },
  {
    icon: <Palette className="w-8 h-8" />,
    title: "metamorph Design Studio",
    description: "metamorph creates stunning, user-centric designs that drive engagement and deliver exceptional user experiences.",
    features: [
      "User research & analysis",
      "Wireframing & prototyping",
      "Visual design systems",
      "Interaction design",
      "Usability testing",
    ],
    color: "bg-pink-500",
  },
  {
    icon: <Smartphone className="w-8 h-8" />,
    title: "metamorph Mobile Apps",
    description: "metamorph builds cross-platform mobile applications that deliver native-like experiences on iOS and Android.",
    features: [
      "React Native development",
      "Flutter applications",
      "iOS & Android apps",
      "App Store optimization",
      "Mobile UI/UX design",
    ],
    color: "bg-green-500",
  },
  {
    icon: <ShoppingCart className="w-8 h-8" />,
    title: "metamorph E-Commerce",
    description: "metamorph helps you launch and scale online stores with custom e-commerce platforms and seamless payment integration.",
    features: [
      "Custom online stores",
      "Shopify development",
      "Payment integration",
      "Inventory management",
      "Analytics & reporting",
    ],
    color: "bg-orange-500",
  },
  {
    icon: <Bot className="w-8 h-8" />,
    title: "metamorph AI Bots",
    description: "metamorph implements intelligent chatbots and automation systems that enhance customer service and streamline operations.",
    features: [
      "GPT-powered chatbots",
      "Customer service bots",
      "Workflow automation",
      "Lead qualification",
      "24/7 support systems",
    ],
    color: "bg-cyan-500",
  },
]

const processSteps = [
  {
    step: "01",
    title: "Discovery",
    description: "metamorph starts by understanding your business goals, target audience, and project requirements through in-depth consultations.",
  },
  {
    step: "02",
    title: "Strategy",
    description: "metamorph team develops a comprehensive strategy and project roadmap tailored to your specific needs and objectives.",
  },
  {
    step: "03",
    title: "Design",
    description: "metamorph designers create stunning, user-centered designs with interactive prototypes for your review and feedback.",
  },
  {
    step: "04",
    title: "Development",
    description: "metamorph engineers build your solution using industry-leading technologies with regular progress updates.",
  },
  {
    step: "05",
    title: "Testing",
    description: "metamorph's rigorous quality assurance ensures your product is bug-free, secure, and performs flawlessly.",
  },
  {
    step: "06",
    title: "Launch & Support",
    description: "metamorph handles deployment and provides ongoing support to ensure long-term success of your digital product.",
  },
]

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-[#1a1a1a] to-[#2d2d2d] py-16 sm:py-20 md:py-24 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-block bg-white/10 text-white text-xs sm:text-sm px-4 py-1.5 rounded-full mb-4 sm:mb-6">
            METAMORPH DIGITAL SERVICES
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6">
            metamorph Delivers{" "}
            <span className="italic font-serif">Powerful</span> Digital Solutions
          </h1>
          <p className="text-gray-400 text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-8">
            From custom web development to AI-powered automation, metamorph is your trusted partner for 
            comprehensive digital solutions that drive growth and innovation.
          </p>
          <div className="flex justify-center">
            <a href="https://linktr.ee/MetaMorphai1?utm_source=linktree_profile_share&ltsid=3898cba0-3428-454a-97fe-3bae20c9b39a" target="_blank" rel="noopener noreferrer">
              <Button className="bg-white text-[#1a1a1a] hover:bg-gray-100 px-10 py-6 rounded-full font-semibold text-base sm:text-lg">
                Work With Us
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#1a1a1a] mb-4">
              metamorph Core Services
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Comprehensive digital solutions tailored to your business needs. Each service is delivered 
              by metamorph's team of expert developers, designers, and AI specialists.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white border border-gray-100 rounded-2xl p-6 sm:p-8 hover:shadow-xl transition-shadow"
              >
                <div className={`${service.color} w-14 h-14 rounded-xl flex items-center justify-center text-white mb-5`}>
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-3">{service.title}</h3>
                <p className="text-gray-600 text-sm mb-5">{service.description}</p>
                
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-2 text-sm text-gray-700">
                      <Check className="w-4 h-4 text-green-500 shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link href="/signup" className="inline-flex items-center gap-2 text-[#1a1a1a] font-semibold mt-6 hover:gap-3 transition-all">
                  Get Started <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="bg-gray-50 py-16 sm:py-20 px-4 sm:px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#1a1a1a] mb-4">
              The metamorph Process
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our proven 6-step process ensures every project is delivered on time, on budget, 
              and exceeds expectations.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {processSteps.map((step, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 sm:p-8">
                <span className="text-4xl sm:text-5xl font-bold text-gray-200">{step.step}</span>
                <h3 className="text-xl font-bold text-[#1a1a1a] mt-4 mb-2">{step.title}</h3>
                <p className="text-gray-600 text-sm">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#1a1a1a] mb-4">
              metamorph Tech Stack
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              metamorph leverages the latest technologies and frameworks to build robust, scalable solutions.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
            {["React", "Next.js", "Node.js", "Python", "TensorFlow", "OpenAI", "AWS", "TypeScript", "PostgreSQL", "MongoDB", "Figma", "Tailwind CSS"].map((tech) => (
              <div
                key={tech}
                className="bg-gray-100 px-5 sm:px-6 py-3 rounded-full text-sm sm:text-base font-medium text-gray-700 hover:bg-[#1a1a1a] hover:text-white transition-colors cursor-default"
              >
                {tech}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing CTA */}
      <section className="bg-[#1a1a1a] py-16 sm:py-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
            metamorph: Custom Solutions, Competitive Pricing
          </h2>
          <p className="text-gray-400 text-base sm:text-lg mb-8 max-w-2xl mx-auto">
            Every project is unique. Contact metamorph for a free consultation and custom quote 
            tailored to your specific requirements.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/signup">
              <Button className="bg-white text-[#1a1a1a] hover:bg-gray-100 px-8 py-6 rounded-full font-semibold w-full sm:w-auto">
                Get Free Consultation
              </Button>
            </Link>
            <Link href="/portfolio">
              <Button variant="outline" className="border-white text-white hover:bg-white/10 px-8 py-6 rounded-full font-semibold w-full sm:w-auto bg-transparent">
                View Case Studies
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
