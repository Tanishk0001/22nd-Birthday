"use client"

import { useEffect, useState } from "react"

interface TimeLeft {
  days: number
  hours: number
  minutes: number
  seconds: number
}

export default function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })

  useEffect(() => {
    const calculateTimeLeft = () => {
      const targetDate = new Date("2025-12-16T00:00:00").getTime()
      const now = new Date().getTime()
      const difference = targetDate - now

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        })
      }
    }

    calculateTimeLeft()
    const timer = setInterval(calculateTimeLeft, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <div className="flex flex-col items-center justify-center py-6 px-4">
      <h2 className="font-serif text-xl md:text-2xl text-rose-700 mb-4 text-center italic">Turning 22 in...</h2>

      <div className="flex gap-3 justify-center flex-wrap">
        {/* Days */}
        <div className="flex flex-col items-center">
          <div className="relative w-16 h-16 md:w-20 md:h-20 flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-br from-pink-200 to-rose-200 rounded-full opacity-60 animate-pulse-soft"></div>
            <span className="relative font-serif text-2xl md:text-4xl font-bold text-rose-700">
              {String(timeLeft.days).padStart(2, "0")}
            </span>
          </div>
          <span className="text-xs md:text-sm text-rose-600 font-medium mt-2">Days</span>
        </div>

        {/* Heart Divider */}
        <div className="flex items-center text-2xl md:text-3xl text-rose-400">💗</div>

        {/* Hours */}
        <div className="flex flex-col items-center">
          <div className="relative w-16 h-16 md:w-20 md:h-20 flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-br from-pink-200 to-rose-200 rounded-full opacity-60 animate-pulse-soft"></div>
            <span className="relative font-serif text-2xl md:text-4xl font-bold text-rose-700">
              {String(timeLeft.hours).padStart(2, "0")}
            </span>
          </div>
          <span className="text-xs md:text-sm text-rose-600 font-medium mt-2">Hours</span>
        </div>

        {/* Heart Divider */}
        <div className="flex items-center text-2xl md:text-3xl text-rose-400">💗</div>

        {/* Minutes */}
        <div className="flex flex-col items-center">
          <div className="relative w-16 h-16 md:w-20 md:h-20 flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-br from-pink-200 to-rose-200 rounded-full opacity-60 animate-pulse-soft"></div>
            <span className="relative font-serif text-2xl md:text-4xl font-bold text-rose-700">
              {String(timeLeft.minutes).padStart(2, "0")}
            </span>
          </div>
          <span className="text-xs md:text-sm text-rose-600 font-medium mt-2">Mins</span>
        </div>

        {/* Heart Divider */}
        <div className="flex items-center text-2xl md:text-3xl text-rose-400">💗</div>

        {/* Seconds */}
        <div className="flex flex-col items-center">
          <div className="relative w-16 h-16 md:w-20 md:h-20 flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-br from-pink-200 to-rose-200 rounded-full opacity-60 animate-pulse-soft"></div>
            <span className="relative font-serif text-2xl md:text-4xl font-bold text-rose-700">
              {String(timeLeft.seconds).padStart(2, "0")}
            </span>
          </div>
          <span className="text-xs md:text-sm text-rose-600 font-medium mt-2">Secs</span>
        </div>
      </div>
    </div>
  )
}
