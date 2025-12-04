"use client"

import { useState, useEffect } from "react"

export default function PhotoReveal() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <div className="fixed inset-0 flex items-center justify-center z-30 pointer-events-none">
      <div
        className={`relative w-96 h-96 rounded-3xl overflow-hidden transform transition-all duration-1000 ${
          isVisible ? "animate-photo-fade" : "opacity-0"
        }`}
      >
        {/* Photo Container with Soft Glow */}
        <div className="absolute inset-0 animate-soft-glow">
          <div className="w-full h-full bg-gradient-to-br from-rose-200 via-pink-100 to-rose-100 flex items-center justify-center">
            {/* Placeholder for romantic photo - replace with actual image */}
            <div className="text-center">
              <div className="text-8xl mb-4">💕</div>
              <p className="font-serif text-3xl text-rose-700 font-bold">Happy Birthday</p>
              <p className="text-rose-600 mt-2">My Love</p>
            </div>
          </div>
        </div>

        {/* Decorative Frame */}
        <div className="absolute inset-0 rounded-3xl border-8 border-rose-300 opacity-50"></div>
      </div>
    </div>
  )
}
