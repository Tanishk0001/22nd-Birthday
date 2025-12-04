"use client"

import { useEffect, useRef, useState } from "react"

export default function BackgroundMusic() {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const playAudio = () => {
      audio.volume = 0.36
      audio.play().catch((error) => {
        console.log("Audio playback failed:", error)
      })
      setIsPlaying(true)
    }

    // Try to start once on first user interaction for better UX
    const handleUserInteraction = () => {
      if (!isPlaying) {
        playAudio()
      }
      document.removeEventListener("click", handleUserInteraction)
      document.removeEventListener("touchstart", handleUserInteraction)
    }

    document.addEventListener("click", handleUserInteraction)
    document.addEventListener("touchstart", handleUserInteraction)

    return () => {
      document.removeEventListener("click", handleUserInteraction)
      document.removeEventListener("touchstart", handleUserInteraction)
    }
  }, [isPlaying])

  const togglePlay = () => {
    const audio = audioRef.current
    if (!audio) return
    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
    } else {
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch((err) => console.log("Play failed:", err))
    }
  }

  return (
    <>
      <audio ref={audioRef} src="/Perfect-(Mr-Jat.in).mp3" loop preload="auto" playsInline />

      <div className="music-control">
        <button
          aria-label={isPlaying ? "Pause background music" : "Play background music"}
          className={`music-btn ${!isPlaying ? "music-btn--paused" : ""}`}
          onClick={togglePlay}
          title={isPlaying ? "Pause" : "Play"}
        >
          {isPlaying ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="6" y="5" width="4" height="14" fill="currentColor" />
              <rect x="14" y="5" width="4" height="14" fill="currentColor" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M5 3v18l15-9L5 3z" fill="currentColor" />
            </svg>
          )}
        </button>
      </div>
    </>
  )
}
