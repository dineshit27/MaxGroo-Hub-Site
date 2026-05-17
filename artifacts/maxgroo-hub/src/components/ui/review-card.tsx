"use client"

import { useState } from "react"

import { cn } from "@/lib/utils"

const emojis = [
  { value: 1, emoji: "😞", label: "Terrible" },
  { value: 2, emoji: "😕", label: "Bad" },
  { value: 3, emoji: "😐", label: "Okay" },
  { value: 4, emoji: "😊", label: "Good" },
  { value: 5, emoji: "🤩", label: "Amazing" },
]

export function ReviewCard() {
  const [selected, setSelected] = useState<number | null>(null)

  return (
    <div className="mx-auto flex w-full max-w-xs flex-col items-center gap-3">
      <p className="text-sm font-medium text-white">How was your experience?</p>
      <div className="flex gap-2">
        {emojis.map((item) => (
          <button
            key={item.value}
            type="button"
            onClick={() => setSelected(item.value)}
            className={cn(
              "rounded-lg flex size-10 items-center justify-center border-2 text-2xl transition-all",
              selected === item.value
                ? "border-neutral-700 bg-neutral-800 scale-110 shadow-lg"
                : "hover:bg-neutral-800/50 border-transparent text-white/80"
            )}
          >
            {item.emoji}
          </button>
        ))}
      </div>
      {selected && (
        <p className="text-zinc-400 text-sm font-medium">
          {emojis.find((e) => e.value === selected)?.label}
        </p>
      )}
    </div>
  )
}
