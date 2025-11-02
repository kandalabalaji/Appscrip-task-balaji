"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

const filterCategories = [
  {
    title: "CUSTOMIZABLE",
    options: [],
  },
  {
    title: "IDEAL FOR",
    options: ["All", "Men", "Women", "Unisex"],
  },
  {
    title: "OCCASION",
    options: ["All", "Casual", "Formal", "Wedding"],
  },
  {
    title: "WORK",
    options: ["All", "Office", "Outdoor", "Travel"],
  },
  {
    title: "FABRIC",
    options: ["All", "Cotton", "Wool", "Leather", "Silk"],
  },
  {
    title: "SEGMENT",
    options: ["All", "Premium", "Standard", "Budget"],
  },
  {
    title: "SUITABLE FOR",
    options: ["All", "Daily Use", "Special Occasion", "Travel"],
  },
  {
    title: "RAW MATERIALS",
    options: ["All", "Organic", "Recycled", "Natural"],
  },
  {
    title: "PATTERN",
    options: ["All", "Solid", "Striped", "Printed", "Embroidered"],
  },
]

export default function Filters() {
  const [expandedFilter, setExpandedFilter] = useState<string | null>("IDEAL FOR")
  const [selectedFilters, setSelectedFilters] = useState<Record<string, Set<string>>>({})

  const toggleFilter = (category: string) => {
    setExpandedFilter(expandedFilter === category ? null : category)
  }

  const toggleOption = (category: string, option: string) => {
    const current = selectedFilters[category] || new Set()
    const newSet = new Set(current)
    if (newSet.has(option)) {
      newSet.delete(option)
    } else {
      newSet.add(option)
    }
    setSelectedFilters({
      ...selectedFilters,
      [category]: newSet,
    })
  }

  return (
    <div className="space-y-6">
      {filterCategories.map((filter) => (
        <div key={filter.title}>
          <button
            onClick={() => toggleFilter(filter.title)}
            className="w-full flex items-center justify-between py-3 hover:text-gray-600"
          >
            <span className="text-xs font-semibold uppercase tracking-wide">{filter.title}</span>
            <ChevronDown
              size={16}
              className={`transition-transform ${expandedFilter === filter.title ? "rotate-180" : ""}`}
            />
          </button>

          {expandedFilter === filter.title && filter.options.length > 0 && (
            <div className="space-y-2 pt-2">
              {filter.options.map((option) => (
                <label key={option} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedFilters[filter.title]?.has(option) || false}
                    onChange={() => toggleOption(filter.title, option)}
                    className="w-4 h-4 rounded"
                  />
                  <span className="text-sm text-gray-600">{option}</span>
                </label>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
