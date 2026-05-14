"use client"

import { useState, useEffect, useCallback, memo } from "react"
import Image from "next/image"
import Link from "next/link"
import { useCartStore } from "@/lib/cart-store"

export const Navigation = memo(function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { openCart, getTotalItems } = useCartStore()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    let ticking = false
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 50)
          ticking = false
        })
        ticking = true
      }
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleMenuToggle = useCallback(() => {
    setMenuOpen(prev => !prev)
  }, [])

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "glass py-4" : "py-6 bg-transparent"
        }`}
      >
        <div className="max-w-[1800px] mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="relative z-50">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-UT4VXXnwSmzyg40dAJm8GeWzNVZqlW.jpeg"
              alt="18HRS Logo"
              width={80}
              height={80}
              priority
              className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 object-contain invert"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-12">
            <Link
              href="#collection"
              className="text-sm tracking-[0.3em] uppercase text-[#8E8E8E] hover:text-[#D4AF37] transition-colors duration-300"
            >
              Collection
            </Link>
            <Link
              href="#histoire"
              className="text-sm tracking-[0.3em] uppercase text-[#8E8E8E] hover:text-[#D4AF37] transition-colors duration-300"
            >
              Histoire
            </Link>
            <Link
              href="#codes"
              className="text-sm tracking-[0.3em] uppercase text-[#8E8E8E] hover:text-[#D4AF37] transition-colors duration-300"
            >
              Codes
            </Link>
          </div>

          {/* Desktop Icons */}
          <div className="hidden md:flex items-center gap-6">
            {/* Search Icon */}
            <button className="text-[#8E8E8E] hover:text-[#D4AF37] transition-colors duration-300">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
            </button>
            {/* Cart Icon */}
            <button 
              onClick={openCart}
              className="text-[#8E8E8E] hover:text-[#D4AF37] transition-colors duration-300 relative"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#D4AF37] text-[#0A0A0A] text-[10px] flex items-center justify-center">
                {mounted ? getTotalItems() : 0}
              </span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden relative z-50 w-8 h-8 flex flex-col justify-center items-center gap-1.5"
            onClick={handleMenuToggle}
          >
            <span
              className={`w-6 h-[1px] bg-[#F5F5F5] transition-all duration-300 ${
                menuOpen ? "rotate-45 translate-y-[5px]" : ""
              }`}
            />
            <span
              className={`w-6 h-[1px] bg-[#F5F5F5] transition-all duration-300 ${
                menuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`w-6 h-[1px] bg-[#F5F5F5] transition-all duration-300 ${
                menuOpen ? "-rotate-45 -translate-y-[5px]" : ""
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 bg-[#0A0A0A] z-40 transition-all duration-500 md:hidden ${
          menuOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8">
          <Link
            href="#collection"
            className="text-2xl tracking-[0.3em] uppercase text-[#F5F5F5] hover:text-[#D4AF37] transition-colors"
            onClick={() => setMenuOpen(false)}
          >
            Collection
          </Link>
          <Link
            href="#histoire"
            className="text-2xl tracking-[0.3em] uppercase text-[#F5F5F5] hover:text-[#D4AF37] transition-colors"
            onClick={() => setMenuOpen(false)}
          >
            Histoire
          </Link>
          <Link
            href="#codes"
            className="text-2xl tracking-[0.3em] uppercase text-[#F5F5F5] hover:text-[#D4AF37] transition-colors"
            onClick={() => setMenuOpen(false)}
          >
            Codes
          </Link>
          <div className="flex gap-6 mt-8">
            <button className="text-[#8E8E8E] hover:text-[#D4AF37] transition-colors">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
            </button>
            <button 
              onClick={() => {
                setMenuOpen(false)
                openCart()
              }}
              className="text-[#8E8E8E] hover:text-[#D4AF37] transition-colors relative"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#D4AF37] text-[#0A0A0A] text-[10px] flex items-center justify-center">
                {mounted ? getTotalItems() : 0}
              </span>
            </button>
          </div>
        </div>
      </div>
    </>
  )
})
