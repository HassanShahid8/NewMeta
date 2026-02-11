import React from "react"
import { Bookmark, MapPin, Briefcase, DollarSign, Clock } from "lucide-react"

interface JobCardProps {
  logo: React.ReactNode
  company: string
  subCompany?: string
  title: string
  location: string
  type: string
  salary: string
  timeAgo: string
  isHighlighted?: boolean
}

export function JobCard({
  logo,
  company,
  subCompany,
  title,
  location,
  type,
  salary,
  timeAgo,
  isHighlighted = false,
}: JobCardProps) {
  return (
    <div
      className={`rounded-xl p-4 sm:p-5 ${
        isHighlighted ? "bg-[#2d2d2d] text-white" : "bg-[#f5f5f5]"
      }`}
    >
      <div className="flex items-start justify-between mb-3 sm:mb-4">
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center shrink-0">{logo}</div>
          <div className="min-w-0">
            <h3 className="font-bold text-sm sm:text-base truncate">{title}</h3>
            <p className={`text-xs sm:text-sm ${isHighlighted ? "text-gray-400" : "text-gray-500"} truncate`}>
              {company}
              {subCompany && ` · ${subCompany}`}
            </p>
          </div>
        </div>
        <button type="button" className={`${isHighlighted ? "text-gray-400" : "text-gray-400"} hover:text-gray-600 shrink-0`}>
          <Bookmark className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>
      </div>

      <div className="space-y-1.5 sm:space-y-2 mb-3 sm:mb-4">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-orange-500 shrink-0" />
          <span className={`text-xs sm:text-sm ${isHighlighted ? "text-gray-300" : "text-gray-600"} truncate`}>{location}</span>
        </div>
        <div className="flex items-center gap-2">
          <Briefcase className={`w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 ${isHighlighted ? "text-gray-400" : "text-gray-500"}`} />
          <span className={`text-xs sm:text-sm ${isHighlighted ? "text-gray-300" : "text-gray-600"}`}>{type}</span>
        </div>
        <div className="flex items-center gap-2">
          <DollarSign className={`w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 ${isHighlighted ? "text-gray-400" : "text-gray-500"}`} />
          <span className={`text-xs sm:text-sm ${isHighlighted ? "text-gray-300" : "text-gray-600"}`}>{salary}</span>
        </div>
      </div>

      <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
        <span
          className={`px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-xs ${
            isHighlighted ? "bg-[#3d3d3d] text-gray-300" : "bg-white text-gray-600 border border-gray-200"
          }`}
        >
          Remote
        </span>
        <span
          className={`px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-xs hidden sm:inline-block ${
            isHighlighted ? "bg-[#3d3d3d] text-gray-300" : "bg-white text-gray-600 border border-gray-200"
          }`}
        >
          Priority slots available
        </span>
        <span
          className={`px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-xs sm:hidden ${
            isHighlighted ? "bg-[#3d3d3d] text-gray-300" : "bg-white text-gray-600 border border-gray-200"
          }`}
        >
          Priority
        </span>
        <span className={`flex items-center gap-1 text-xs ${isHighlighted ? "text-gray-400" : "text-gray-500"}`}>
          <Clock className="w-3 h-3" />
          {timeAgo}
        </span>
      </div>
    </div>
  )
}
