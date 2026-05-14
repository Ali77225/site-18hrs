"use client"

import { useState } from "react"

const codes = [
  {
    code: "CODE 01",
    name: "2H00 - L'Heure du Départ",
    description: "Gravée en relief sur chaque pièce, 2H00 marque l'heure exacte du départ dans la nuit glacée de décembre 1984.",
    location: "Tirettes, élastiques intérieurs",
  },
  {
    code: "CODE 02",
    name: "La Frontière",
    description: "Lignes de couture asymétriques symbolisant le passage entre deux mondes, deux vies.",
    location: "Coutures latérales",
  },
  {
    code: "CODE 03",
    name: "La Peau",
    description: "Coutures plates thermo-soudées, zéro frottement. La peau comme dernière protection contre le froid.",
    location: "Face intérieure",
  },
  {
    code: "CODE 04",
    name: "La Couture Brisée",
    description: "Motif de couture inspiré des traces dans la neige, des chemins qui bifurquent.",
    location: "Épaules, genoux",
  },
  {
    code: "CODE 05",
    name: "Le Feu",
    description: "Fibres réfléchissantes intégrées, brillant sous lumière nocturne. Le feu intérieur qui maintient en vie.",
    location: "Maille technique",
  },
  {
    code: "CODE 06",
    name: "Le Sol",
    description: "Renforts inspirés du terrain rocheux traversé. Résistance à l'abrasion maximale.",
    location: "Genoux, assise",
  },
  {
    code: "CODE 07",
    name: "Carbonisé",
    description: "Effet thermique brûlé sur certains éléments. Trace visible du froid extrême.",
    location: "Col, poignets",
  },
]

export function CodesSection() {
  const [activeCode, setActiveCode] = useState(0)

  return (
    <section id="codes" className="relative py-32 bg-[#111111]">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="mb-20">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-[1px] bg-[#D4AF37]" />
            <span className="text-[#D4AF37] text-xs tracking-[0.4em] uppercase">
              Design System
            </span>
          </div>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-light tracking-tight text-[#F5F5F5]">
            LES CODES
          </h2>
          <p className="text-[#8E8E8E] text-sm md:text-base mt-4 max-w-2xl leading-relaxed">
            Chaque détail technique porte un code. Chaque code raconte une partie
            de l&apos;histoire. Découvrez le langage secret de la collection NOCTURNE 84.
          </p>
        </div>

        {/* Codes Display */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Code List - Left */}
          <div className="lg:col-span-4">
            <div className="space-y-2">
              {codes.map((code, index) => (
                <button
                  key={index}
                  className={`w-full text-left px-6 py-4 border transition-all duration-300 ${
                    activeCode === index
                      ? "border-[#D4AF37] bg-[#D4AF37]/10"
                      : "border-[#2A2A2A] hover:border-[#3A3A3A]"
                  }`}
                  onClick={() => setActiveCode(index)}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-sm tracking-[0.2em] ${
                        activeCode === index ? "text-[#D4AF37]" : "text-[#8E8E8E]"
                      }`}
                    >
                      {code.code}
                    </span>
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      className={`transition-transform duration-300 ${
                        activeCode === index
                          ? "text-[#D4AF37] rotate-45"
                          : "text-[#8E8E8E]"
                      }`}
                    >
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Code Detail - Right */}
          <div className="lg:col-span-8">
            <div className="glass p-6 sm:p-8 md:p-12 h-full relative overflow-hidden">
              {/* Code Number */}
              <div className="mb-6 sm:mb-8">
                <span className="text-[60px] sm:text-[80px] md:text-[120px] font-light text-[#1A1A1A] leading-none">
                  {codes[activeCode].code.split(" ")[1]}
                </span>
              </div>

              {/* Code Info */}
              <div className="space-y-4 sm:space-y-6">
                <div>
                  <p className="text-[#D4AF37] text-[10px] sm:text-xs tracking-[0.3em] uppercase mb-2">
                    {codes[activeCode].code}
                  </p>
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-light text-[#F5F5F5]">
                    {codes[activeCode].name}
                  </h3>
                </div>

                <div className="w-16 sm:w-20 h-[1px] bg-[#D4AF37]" />

                <p className="text-[#8E8E8E] leading-relaxed text-sm sm:text-base md:text-lg">
                  {codes[activeCode].description}
                </p>

                <div className="pt-4 sm:pt-6 border-t border-[#2A2A2A]">
                  <p className="text-[#8E8E8E] text-[10px] sm:text-xs uppercase tracking-wider mb-1">
                    Emplacement
                  </p>
                  <p className="text-[#F5F5F5] text-sm sm:text-base">{codes[activeCode].location}</p>
                </div>
              </div>

              {/* Decorative Element - Hidden on mobile */}
              <div className="hidden sm:flex absolute bottom-6 sm:bottom-8 right-6 sm:right-8 w-16 sm:w-24 h-16 sm:h-24 border border-[#D4AF37]/20 items-center justify-center">
                <div className="w-8 sm:w-12 h-8 sm:h-12 border border-[#D4AF37]/40" />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Stats */}
        <div className="mt-20 pt-20 border-t border-[#2A2A2A]">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <p className="text-[#D4AF37] text-4xl md:text-5xl font-light mb-2">7</p>
              <p className="text-[#8E8E8E] text-xs uppercase tracking-wider">
                Codes Techniques
              </p>
            </div>
            <div>
              <p className="text-[#D4AF37] text-4xl md:text-5xl font-light mb-2">18</p>
              <p className="text-[#8E8E8E] text-xs uppercase tracking-wider">
                Heures de Traversée
              </p>
            </div>
            <div>
              <p className="text-[#D4AF37] text-4xl md:text-5xl font-light mb-2">84</p>
              <p className="text-[#8E8E8E] text-xs uppercase tracking-wider">
                Année de l&apos;Exil
              </p>
            </div>
            <div>
              <p className="text-[#D4AF37] text-4xl md:text-5xl font-light mb-2">∞</p>
              <p className="text-[#8E8E8E] text-xs uppercase tracking-wider">
                Résilience
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
