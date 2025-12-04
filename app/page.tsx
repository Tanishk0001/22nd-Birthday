"use client"
import BackgroundMusic from "@/components/background-music"
import CountdownTimer from "@/components/countdown-timer"
import FloatingHearts from "@/components/floating-hearts"
import LoveBook from "@/components/love-book"
import { useEffect, useState } from "react"

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <main className="relative min-h-screen w-full overflow-x-hidden bg-gradient-to-br from-rose-50 via-pink-50 to-rose-100">
      {/* Background Music */}
      <BackgroundMusic />

      {/* Floating Hearts */}
      <FloatingHearts />

      {/* Countdown Timer - Sticky with scroll animation */}
      <div
        className={`z-50 backdrop-blur-md bg-white/20 transition-all duration-300 ease-out ${
          isScrolled
            ? "fixed top-4 right-4 w-80 rounded-lg shadow-xl border border-rose-200/50"
            : "fixed top-0 left-0 right-0 w-full"
        }`}
      >
        <div className={isScrolled ? "scale-75 origin-top-right" : ""}>
          <CountdownTimer />
        </div>
      </div>

      {/* Main Content */}
      <div className="pt-32 pb-8 flex flex-col items-center">
        <div className="mb-12 mt-20 text-center animate-fade-in relative z-40 pointer-events-none">
          <h1
            style={{ fontFamily: "Great Vibes, cursive" }}
            className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-rose-500 via-pink-400 to-rose-500 bg-clip-text text-transparent mb-4 drop-shadow-lg"
          >
            I love you baby
          </h1>
          <div className="flex justify-center gap-3">
            <span className="text-rose-400 text-2xl animate-pulse-soft">♥</span>
            <span className="text-rose-400 text-2xl animate-pulse-soft" style={{ animationDelay: "0.2s" }}>
              ♥
            </span>
            <span className="text-rose-400 text-2xl animate-pulse-soft" style={{ animationDelay: "0.4s" }}>
              ♥
            </span>
          </div>
        </div>

        {/* Love Book */}
        <LoveBook />
      </div>
    </main>
  )
}
