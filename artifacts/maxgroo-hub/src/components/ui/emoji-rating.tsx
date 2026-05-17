"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

interface RatingInteractionProps {
  onChange?: (rating: number) => void
  className?: string
}

declare global {
  interface Window {
    confetti?: (options?: {
      particleCount?: number
      spread?: number
      startVelocity?: number
      decay?: number
      gravity?: number
      drift?: number
      ticks?: number
      origin?: { x?: number; y?: number }
      colors?: string[]
      shapes?: string[]
      scalar?: number
      zIndex?: number
      disableForReducedMotion?: boolean
    }) => void
  }
}

const ratingData = [
  { emoji: "😔", label: "Terrible", color: "from-red-400 to-red-500", shadowColor: "shadow-red-500/30" },
  { emoji: "😕", label: "Poor", color: "from-orange-400 to-orange-500", shadowColor: "shadow-orange-500/30" },
  { emoji: "😐", label: "Okay", color: "from-yellow-400 to-yellow-500", shadowColor: "shadow-yellow-500/30" },
  { emoji: "🙂", label: "Good", color: "from-lime-400 to-lime-500", shadowColor: "shadow-lime-500/30" },
  { emoji: "😍", label: "Amazing", color: "from-emerald-400 to-emerald-500", shadowColor: "shadow-emerald-500/30" },
]

export function RatingInteraction({ onChange, className }: RatingInteractionProps) {
  const [rating, setRating] = useState(0)
  const [hoverRating, setHoverRating] = useState(0)
  const [scriptLoaded, setScriptLoaded] = useState(false)

  const loadConfettiScript = () => {
    if (!window.confetti && !scriptLoaded) {
      const script = document.createElement("script")
      script.src = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.4.0/dist/confetti.browser.min.js"
      script.async = true
      script.onload = () => setScriptLoaded(true)
      document.body.appendChild(script)
    }
  }

  const triggerConfetti = (button: HTMLButtonElement) => {
    loadConfettiScript()
    
    if (!window.confetti) return

    const rect = button.getBoundingClientRect()
    const origin = {
      x: (rect.left + rect.width / 2) / window.innerWidth,
      y: (rect.top + rect.height / 2) / window.innerHeight,
    }

    window.confetti({
      particleCount: 70,
      spread: 65,
      startVelocity: 28,
      origin,
      colors: ["#ffffff", "#cbd5e1", "#60a5fa", "#f472b6", "#facc15"],
    })

    window.confetti({
      particleCount: 30,
      spread: 110,
      startVelocity: 18,
      origin,
      colors: ["#ffffff", "#cbd5e1"],
    })
  }

  const handleClick = (value: number, button: HTMLButtonElement) => {
    setRating(value)
    onChange?.(value)
    triggerConfetti(button)
  }

  const displayRating = hoverRating || rating
  const activeData = displayRating > 0 ? ratingData[displayRating - 1] : null

  return (
    <div className={cn("flex flex-col items-center gap-6", className)}>
      {/* Emoji rating buttons */}
      <div className="flex items-center gap-3">
        {ratingData.map((item, i) => {
          const value = i + 1
          const isActive = value <= displayRating
          const isExact = value === displayRating

          return (
            <button
              key={value}
              onClick={(event) => handleClick(value, event.currentTarget)}
              onMouseEnter={() => setHoverRating(value)}
              onMouseLeave={() => setHoverRating(0)}
              className="group relative focus:outline-none"
              aria-label={`Rate ${value}: ${item.label}`}
            >
              <div
                className={cn(
                  "relative flex h-14 w-14 items-center justify-center rounded-2xl transition-all duration-300 ease-out",
                  isActive ? "scale-110" : "scale-100 group-hover:scale-105",
                )}
              >
                {/* Emoji with smooth grayscale transition */}
                <span
                  className={cn(
                    "text-3xl transition-all duration-300 ease-out select-none",
                    isActive
                      ? "grayscale-0 drop-shadow-lg"
                      : "grayscale opacity-40 group-hover:opacity-70 group-hover:grayscale-[0.3]",
                  )}
                >
                  {item.emoji}
                </span>
              </div>
            </button>
          )
        })}
      </div>

      <div className="relative h-7 w-32">
        {/* Default "Rate us" text */}
        <div
          className={cn(
            "absolute inset-0 flex items-center justify-center transition-all duration-300 ease-out",
            displayRating > 0 ? "opacity-0 blur-md scale-95" : "opacity-100 blur-0 scale-100",
          )}
        >
          <span className="text-sm font-medium text-white/70">Rate us</span>
        </div>

        {/* Rating labels with blur in/out effect */}
        {ratingData.map((item, i) => (
          <div
            key={i}
            className={cn(
              "absolute inset-0 flex items-center justify-center transition-all duration-300 ease-out",
              displayRating === i + 1 ? "opacity-100 blur-0 scale-100" : "opacity-0 blur-md scale-105",
            )}
          >
            <span className="text-sm font-semibold tracking-wide text-white">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
