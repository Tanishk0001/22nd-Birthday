"use client"

import { loveReasons } from "@/lib/love-reasons"
import Image from "next/image"

interface BookPageProps {
  pageIndex: number
}

export default function BookPage({ pageIndex }: BookPageProps) {
  const reason = loveReasons[pageIndex]

  if (!reason) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-rose-50 to-pink-50">
        <p className="font-serif text-2xl text-rose-400 text-center mb-4">✨</p>
        <p className="font-serif text-rose-300 text-center text-lg italic">The End of my love letter</p>
        <p className="font-sans text-sm text-rose-300 text-center mt-4">But the beginning of forever</p>
      </div>
    )
  }

  return (
    <div className="h-full flex flex-col justify-between p-6 md:p-10 bg-gradient-to-br from-white via-rose-50 to-pink-50 overflow-hidden group relative">
      {/* Decorative Corner Elements */}
      <div className="absolute top-3 left-3 w-8 h-8 border-t-2 border-l-2 border-rose-200 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      <div className="absolute bottom-3 right-3 w-8 h-8 border-b-2 border-r-2 border-rose-200 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

      {/* Page Number */}
      <div className="text-xs text-rose-300 font-serif mb-4 font-semibold">#{pageIndex + 1}</div>

      {/* Photo Container */}
      <div className="flex-1 mb-6 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300">
        <div className="relative w-full h-full bg-gradient-to-br from-rose-100 to-pink-100">
          <Image
            src={reason.photo || "/placeholder.svg"}
            alt={reason.title}
            fill
            className="object-cover hover:scale-105 transition-transform duration-500"
            priority={pageIndex < 2}
          />
        </div>
      </div>

      {/* Reason Text */}
      <div className="flex-shrink-0">
        <h3 className="font-serif text-2xl md:text-3xl text-rose-900 mb-3 leading-tight text-balance">
          {reason.title}
        </h3>
        <p className="font-sans text-sm md:text-base text-rose-700 leading-relaxed italic text-pretty">
          {reason.reason}
        </p>
      </div>

      {/* Decorative Line */}
      <div className="mt-4 h-1 w-16 bg-gradient-to-r from-rose-300 to-transparent rounded-full"></div>
    </div>
  )
}
