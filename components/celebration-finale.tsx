"use client"

import { useEffect, useState } from "react";

export default function CelebrationFinale() {
  const [confetti, setConfetti] = useState<Array<{ id: number; left: number; delay: number }>>([])

  useEffect(() => {
    // Generate random confetti/balloon positions
    const items = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 0.5,
    }))
    setConfetti(items)
  }, [])

  return (
    <div className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-rose-100 via-pink-50 to-red-100">
      {/* Crackers/Confetti Animation */}
      {confetti.map((item) => (
        <div
          key={item.id}
          className="absolute animate-floating-confetti"
          style={{
            left: `${item.left}%`,
            top: "100%",
            animation: `floatingConfetti 3s ease-in forwards`,
            animationDelay: `${item.delay}s`,
          }}
        >
          {item.id % 3 === 0 ? (
            <span className="text-4xl">🎈</span>
          ) : item.id % 3 === 1 ? (
            <span className="text-3xl">✨</span>
          ) : (
            <span className="text-3xl">🎉</span>
          )}
        </div>
      ))}

      {/* Flying Balloons */}
      <div className="absolute inset-0 pointer-events-none">
        {[
          { emoji: "🎈", left: "10%", delay: "0s" },
          { emoji: "🎈", left: "20%", delay: "0.3s" },
          { emoji: "🎈", left: "30%", delay: "0.6s" },
          { emoji: "🎈", left: "70%", delay: "0.2s" },
          { emoji: "🎈", left: "80%", delay: "0.5s" },
          { emoji: "🎈", left: "90%", delay: "0.8s" },
        ].map((balloon, i) => (
          <div
            key={i}
            className="absolute text-6xl animate-float-up"
            style={{
              left: balloon.left,
              bottom: "-100px",
              animation: `floatUp 4s ease-in infinite`,
              animationDelay: balloon.delay,
            }}
          >
            {balloon.emoji}
          </div>
        ))}
      </div>

      {/* Main Message */}
      <div className="relative z-10 text-center px-4 md:px-8">
        <h1
          style={{ fontFamily: "Great Vibes, cursive" }}
          className="text-6xl md:text-8xl font-bold bg-gradient-to-r from-rose-600 via-pink-500 to-red-600 bg-clip-text text-transparent mb-6 drop-shadow-xl animate-bounce"
        >
          Happy Birthday
        </h1>
        <p
          style={{ fontFamily: "Great Vibes, cursive" }}
          className="text-4xl md:text-6xl font-bold text-rose-600 drop-shadow-lg animate-pulse"
        >
          My Love ❤️
        </p>
        <p
          style={{ fontFamily: "Great Vibes, cursive" }}
          className="text-2xl md:text-4xl font-semibold text-rose-500 drop-shadow-lg mt-2"
        >
          In Advance
        </p>

        {/* Decorative Hearts */}
        <div className="flex justify-center gap-4 mt-12 text-5xl animate-pulse">
          <span>💕</span>
          <span>💖</span>
          <span>💗</span>
          <span>💝</span>
          <span>💕</span>
        </div>

        {/* Wish Text */}
        <p className="mt-12 text-xl md:text-2xl text-rose-800 font-serif max-w-2xl">
          Wishing you the most beautiful day filled with love, joy, and endless happiness. You deserve all the best today and every day.
        </p>

        {/* Letter Closing */}
        <p className="font-serif text-rose-300 text-center mt-8 italic">The End of my love letter</p>
        <p className="font-sans text-sm text-rose-300 text-center mt-2">But the beginning of forever</p>
      </div>

      <style jsx>{`
        @keyframes floatingConfetti {
          0% {
            transform: translateY(0) rotateZ(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(-100vh) rotateZ(720deg);
            opacity: 0;
          }
        }

        @keyframes floatUp {
          0% {
            transform: translateY(0) translateX(0);
            opacity: 1;
          }
          100% {
            transform: translateY(-120vh) translateX(100px);
            opacity: 0;
          }
        }

        .animate-floating-confetti {
          animation: floatingConfetti 3s ease-in forwards;
        }

        .animate-float-up {
          animation: floatUp 4s ease-in infinite;
        }
      `}</style>
    </div>
  )
}
