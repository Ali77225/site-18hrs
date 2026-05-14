"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"

export function Footer() {
  const [email, setEmail] = useState("")
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubscribed(true)
      setEmail("")
      setTimeout(() => setSubscribed(false), 3000)
    }
  }

  return (
    <footer className="relative bg-[#0A0A0A] border-t border-[#2A2A2A]">
      {/* Newsletter Section */}
      <div className="max-w-[1800px] mx-auto px-6 md:px-12 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-3xl md:text-4xl font-light text-[#F5F5F5] mb-4">
              Rejoindre le Cercle
            </h3>
            <p className="text-[#8E8E8E] text-sm leading-relaxed max-w-md">
              Accès anticipé aux nouvelles collections, histoires exclusives
              et codes secrets de la marque.
            </p>
          </div>
          <div>
            {subscribed ? (
              <div className="flex items-center gap-3 px-4 sm:px-6 py-4 border border-[#D4AF37] bg-[#D4AF37]/10">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#D4AF37"
                  strokeWidth="2"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span className="text-[#D4AF37] text-sm">Merci pour votre inscription !</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Votre email"
                  required
                  className="flex-1 px-4 sm:px-6 py-3 sm:py-4 bg-[#111111] border border-[#2A2A2A] text-[#F5F5F5] placeholder-[#8E8E8E] focus:border-[#D4AF37] focus:outline-none transition-colors duration-300"
                />
                <button 
                  type="submit"
                  className="px-6 sm:px-8 py-3 sm:py-4 bg-[#D4AF37] text-[#0A0A0A] hover:bg-[#F5F5F5] transition-colors duration-300"
                >
                  <span className="text-sm tracking-[0.2em] uppercase font-medium">
                    S&apos;inscrire
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="border-t border-[#2A2A2A]">
        <div className="max-w-[1800px] mx-auto px-6 md:px-12 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
            {/* Logo & Description */}
            <div className="lg:col-span-2">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-UT4VXXnwSmzyg40dAJm8GeWzNVZqlW.jpeg"
                alt="18HRS Logo"
                width={96}
                height={96}
                loading="lazy"
                className="w-20 h-20 sm:w-24 sm:h-24 object-contain invert mb-6"
              />
              <p className="text-[#8E8E8E] text-sm leading-relaxed max-w-sm">
                18HRS - De l&apos;Ombre à la Lumière. Vêtements techniques
                inspirés d&apos;une histoire de résilience et d&apos;exil.
                Collection NOCTURNE 84.
              </p>
              <div className="flex gap-4 mt-6">
                {/* Social Icons */}
                <a
                  href="#"
                  className="w-10 h-10 border border-[#3A3A3A] flex items-center justify-center hover:border-[#D4AF37] hover:text-[#D4AF37] text-[#8E8E8E] transition-colors duration-300"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="w-10 h-10 border border-[#3A3A3A] flex items-center justify-center hover:border-[#D4AF37] hover:text-[#D4AF37] text-[#8E8E8E] transition-colors duration-300"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Navigation */}
            <div>
              <h4 className="text-[#F5F5F5] text-sm tracking-[0.2em] uppercase mb-6">
                Navigation
              </h4>
              <ul className="space-y-3">
                <li>
                  <Link
                    href="#collection"
                    className="text-[#8E8E8E] text-sm hover:text-[#D4AF37] transition-colors duration-300"
                  >
                    Collection
                  </Link>
                </li>
                <li>
                  <Link
                    href="#histoire"
                    className="text-[#8E8E8E] text-sm hover:text-[#D4AF37] transition-colors duration-300"
                  >
                    Histoire
                  </Link>
                </li>
                <li>
                  <Link
                    href="#codes"
                    className="text-[#8E8E8E] text-sm hover:text-[#D4AF37] transition-colors duration-300"
                  >
                    Codes
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="text-[#8E8E8E] text-sm hover:text-[#D4AF37] transition-colors duration-300"
                  >
                    Lookbook
                  </Link>
                </li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h4 className="text-[#F5F5F5] text-sm tracking-[0.2em] uppercase mb-6">
                Support
              </h4>
              <ul className="space-y-3">
                <li>
                  <Link
                    href="#"
                    className="text-[#8E8E8E] text-sm hover:text-[#D4AF37] transition-colors duration-300"
                  >
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="text-[#8E8E8E] text-sm hover:text-[#D4AF37] transition-colors duration-300"
                  >
                    Livraison
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="text-[#8E8E8E] text-sm hover:text-[#D4AF37] transition-colors duration-300"
                  >
                    Retours
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="text-[#8E8E8E] text-sm hover:text-[#D4AF37] transition-colors duration-300"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="text-[#F5F5F5] text-sm tracking-[0.2em] uppercase mb-6">
                Légal
              </h4>
              <ul className="space-y-3">
                <li>
                  <Link
                    href="#"
                    className="text-[#8E8E8E] text-sm hover:text-[#D4AF37] transition-colors duration-300"
                  >
                    CGV
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="text-[#8E8E8E] text-sm hover:text-[#D4AF37] transition-colors duration-300"
                  >
                    Confidentialité
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="text-[#8E8E8E] text-sm hover:text-[#D4AF37] transition-colors duration-300"
                  >
                    Mentions Légales
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#2A2A2A]">
        <div className="max-w-[1800px] mx-auto px-6 md:px-12 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-[#8E8E8E] text-xs">
              © 2027 18HRS. Tous droits réservés. Collection NOCTURNE 84.
            </p>
            <p className="text-[#8E8E8E] text-xs tracking-wider">
              <span className="text-[#D4AF37]">DE L&apos;OMBRE</span> À LA LUMIÈRE
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
