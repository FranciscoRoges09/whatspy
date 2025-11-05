"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

export default function RedirectPage() {
  const [seconds, setSeconds] = useState(10)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    // Update countdown and progress
    const interval = setInterval(() => {
      setSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(interval)
          window.location.href = "https://typebot.co/whatspyy"
          return 0
        }
        return prev - 1
      })

      setProgress((prev) => {
        if (prev >= 100) return 100
        return prev + 10
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-50 to-teal-50">
      <div className="max-w-md w-full mx-4 text-center space-y-8">
        {/* Logo */}
        <div className="flex justify-center">
          <div className="relative w-32 h-32 animate-pulse">
            <Image src="/logo-whatspy.png" alt="WhatSpy Logo" fill className="object-contain" priority />
          </div>
        </div>

        {/* Message */}
        <div className="space-y-4">
          <h1 className="text-2xl font-bold text-gray-800">Redirecionando para atendente Sara do WhatSpy</h1>
          <p className="text-5xl font-bold text-emerald-600">{seconds}</p>
          <p className="text-gray-600">segundos</p>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-1000 ease-linear rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-sm text-gray-500">Preparando conexão...</p>
        </div>

        <div className="flex justify-center">
          <svg
            className="w-12 h-12 text-emerald-600 animate-bounce"
            fill="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M12 2C6.48 2 2 6.48 2 12c0 1.54.36 3 .97 4.29L2 22l5.71-.97C9 21.64 10.46 22 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2zm0 18c-1.38 0-2.68-.31-3.86-.85l-.28-.13-2.82.48.48-2.82-.13-.28C4.31 14.68 4 13.38 4 12c0-4.41 3.59-8 8-8s8 3.59 8 8-3.59 8-8 8z" />
          </svg>
        </div>
      </div>
    </div>
  )
}
