"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"

export function HeroSection() {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    setLoaded(true)
  }, [])

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_yc1i2iyc1i2iyc1i.png-tnw4RXUlZQ51ySmD4slI2v6I25231o.jpeg"
          alt="18HRS NOCTURNE 84 - Technical Jacket"
          fill
          priority
          className="object-cover object-center scale-105"
          quality={75}
          sizes="100vw"
          placeholder="blur"
          blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAUH/8QAHxAAAQQCAgMAAAAAAAAAAAAAAQACAwQRBRIhMUFR/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAZEQADAQEBAAAAAAAAAAAAAAAAAQIDESH/2gAMAwEAAhEDEEA//9oAz0oD"
        />
        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/60 via-transparent to-[#0A0A0A]/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-end pb-16 sm:pb-20 md:pb-32 px-4 sm:px-6 md:px-12 max-w-[1800px] mx-auto">
        {/* Title Block */}
        <div
          className={`transition-all duration-700 delay-200 ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* Pre-title */}
          <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
            <div className="w-8 sm:w-12 h-[1px] bg-[#D4AF37]" />
            <span className="text-[#D4AF37] text-[10px] sm:text-xs tracking-[0.3em] sm:tracking-[0.4em] uppercase">
              Collection AW 2027-2028
            </span>
          </div>

          {/* Main Title */}
          <h1 className="text-5xl sm:text-6xl md:text-8xl lg:text-[10rem] font-light tracking-tight leading-[0.9] mb-2 sm:mb-4">
            <span className="block text-[#F5F5F5]">18HRS</span>
            <span className="block text-[#8E8E8E] text-2xl sm:text-4xl md:text-6xl lg:text-7xl tracking-[0.15em] sm:tracking-[0.2em] mt-1 sm:mt-2">
              NOCTURNE 84
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-[#8E8E8E] text-xs sm:text-sm md:text-base tracking-wide max-w-sm sm:max-w-md mt-4 sm:mt-8 leading-relaxed">
            De l&apos;Ombre à la Lumière. Symbole de résilience et d&apos;exil.
          </p>
        </div>

        {/* CTA */}
        <div
          className={`mt-8 sm:mt-12 transition-all duration-700 delay-300 ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <Link
            href="#collection"
            className="inline-flex items-center gap-3 sm:gap-4 group"
          >
            <span className="text-xs sm:text-sm tracking-[0.2em] sm:tracking-[0.3em] uppercase text-[#F5F5F5] group-hover:text-[#D4AF37] transition-colors duration-200">
              Découvrir
            </span>
            <div className="w-10 h-10 sm:w-12 sm:h-12 border border-[#8E8E8E] group-hover:border-[#D4AF37] group-hover:bg-[#D4AF37] flex items-center justify-center transition-all duration-200">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="text-[#F5F5F5] group-hover:text-[#0A0A0A] transition-colors duration-200"
              >
                <path d="M12 5v14M19 12l-7 7-7-7" />
              </svg>
            </div>
          </Link>
        </div>

        {/* Scroll Indicator - Hidden on mobile */}
        <div
          className={`hidden sm:block absolute bottom-8 right-6 md:right-12 transition-all duration-700 delay-500 ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="flex flex-col items-center gap-2">
            <span className="text-[10px] tracking-[0.3em] uppercase text-[#8E8E8E] rotate-90 origin-center translate-x-8">
              Scroll
            </span>
            <div className="w-[1px] h-12 sm:h-16 bg-gradient-to-b from-[#D4AF37] to-transparent" />
          </div>
        </div>
      </div>

      {/* Technical Overlay - Grid Pattern */}
      <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 pointer-events-none">
        <div className="w-full h-full tech-grid" />
      </div>

      {/* Corner Markers */}
      <div className="absolute top-24 left-6 md:left-12 w-8 h-8 border-l border-t border-[#D4AF37]/30" />
      <div className="absolute top-24 right-6 md:right-12 w-8 h-8 border-r border-t border-[#D4AF37]/30" />
    </section>
  )
}
