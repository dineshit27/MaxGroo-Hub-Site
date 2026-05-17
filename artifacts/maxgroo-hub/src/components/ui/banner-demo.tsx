"use client"

import { Banner } from "@/components/ui/banner"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"
import { useState } from "react"

function BannerWithButtons() {
  const [isVisible, setIsVisible] = useState(true)

  if (!isVisible) return null

  return (
    <Banner variant="default" className="bg-neutral-950 text-white border-b border-neutral-800 md:py-2">
      <div className="flex items-center gap-2 w-full">
        <div className="flex grow items-center justify-between gap-2">
          <p className="text-sm truncate">
            🚀 <strong className="font-semibold text-white">We're Hiring Interns!</strong>
          </p>
          <Button size="sm" className="h-7 px-3 text-xs sm:h-8 sm:text-sm bg-white text-black hover:bg-neutral-200 whitespace-nowrap" onClick={() => window.location.href = '/internships'}>
            Apply Now
          </Button>
        </div>
        <Button
          variant="ghost"
          className="group -my-1.5 -me-2 size-8 shrink-0 p-0 hover:bg-transparent"
          onClick={() => setIsVisible(false)}
          aria-label="Close banner"
        >
          <X
            size={16}
            strokeWidth={2}
            className="opacity-60 transition-opacity group-hover:opacity-100"
            aria-hidden="true"
          />
        </Button>
      </div>
    </Banner>
  )
}

export { BannerWithButtons }
