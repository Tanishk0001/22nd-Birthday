"use client"

import { loveReasons } from "@/lib/love-reasons"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { useState } from "react"
import BookPage from "./book-page"
import CelebrationFinale from "./celebration-finale"

export default function LoveBook() {
  const [currentPage, setCurrentPage] = useState(0)
  const [isFlipping, setIsFlipping] = useState(false)
  const totalPages = Math.ceil(loveReasons.length / 2)
  const isCelebration = currentPage >= totalPages

  const handleNextPage = () => {
    if (currentPage < totalPages && !isFlipping) {
      setIsFlipping(true)
      setTimeout(() => {
        setCurrentPage(currentPage + 1)
        setIsFlipping(false)
      }, 600)
    }
  }

  const handlePrevPage = () => {
    if (currentPage > 0 && !isFlipping) {
      setIsFlipping(true)
      setTimeout(() => {
        setCurrentPage(currentPage - 1)
        setIsFlipping(false)
      }, 600)
    }
  }

  // Show celebration finale
  if (isCelebration) {
    return (
      <div className="w-full">
        <CelebrationFinale />
        <div className="flex items-center justify-between mt-8 gap-4 flex-wrap px-4 pb-8 bg-gradient-to-br from-rose-50 via-pink-50 to-rose-100">
          <button
            onClick={handlePrevPage}
            disabled={isFlipping}
            className="flex items-center gap-2 px-6 py-3 bg-rose-200 hover:bg-rose-300 text-rose-900 rounded-full font-serif font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 hover:shadow-lg"
          >
            <ChevronLeft size={20} />
            Previous
          </button>

          <div className="text-center">
            <p className="font-serif text-rose-900 text-lg font-semibold">
              🎉 Celebration Page 🎉
            </p>
          </div>

          <div className="w-24"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 py-8">
      {/* Book Container */}
      <div className="w-full max-w-4xl perspective">
        <div className="relative">
          {/* Book Shadow */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/10 to-transparent rounded-2xl blur-xl -z-10"></div>

          {/* Book Pages Container */}
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
            <div className="grid grid-cols-2 min-h-96 md:min-h-screen">
              {/* Left Page */}
              <div
                className={`border-r border-rose-200 transition-all duration-600 ${isFlipping ? "opacity-50 scale-95" : "opacity-100 scale-100"}`}
              >
                <BookPage pageIndex={currentPage * 2} />
              </div>

              {/* Right Page */}
              <div
                className={`transition-all duration-600 ${isFlipping ? "opacity-50 scale-95" : "opacity-100 scale-100"}`}
              >
                <BookPage pageIndex={currentPage * 2 + 1} />
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Controls */}
        <div className="flex items-center justify-between mt-8 gap-4 flex-wrap">
          <button
            onClick={handlePrevPage}
            disabled={currentPage === 0 || isFlipping}
            className="flex items-center gap-2 px-6 py-3 bg-rose-200 hover:bg-rose-300 text-rose-900 rounded-full font-serif font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 hover:shadow-lg"
          >
            <ChevronLeft size={20} />
            Previous
          </button>

          {/* Page Counter */}
          <div className="text-center">
            <p className="font-serif text-rose-900 text-lg font-semibold">
              Page {currentPage + 1} of {totalPages + 1}
            </p>
          </div>

          <button
            onClick={handleNextPage}
            disabled={currentPage >= totalPages || isFlipping}
            className="flex items-center gap-2 px-6 py-3 bg-rose-200 hover:bg-rose-300 text-rose-900 rounded-full font-serif font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 hover:shadow-lg"
          >
            Next
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Page Indicator Dots */}
        <div className="flex justify-center gap-2 mt-6 flex-wrap">
          {Array.from({ length: totalPages + 1 }).map((_, i) => (
            <button
              key={i}
              onClick={() => {
                if (!isFlipping && i !== currentPage) {
                  setCurrentPage(i)
                }
              }}
              className={`transition-all duration-300 rounded-full ${i === currentPage ? "bg-rose-500 w-8 h-2" : "bg-rose-200 w-2 h-2 hover:bg-rose-300"}`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

