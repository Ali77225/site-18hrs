"use client"

import { ProductCard } from "./product-card"
import Image from "next/image"
import Link from "next/link"
import { useCartStore } from "@/lib/cart-store"

const products = [
  {
    id: "doudoune-transit",
    name: "DOUDOUNE TRANSIT",
    subtitle: "18HRS - NOCTURNE 84",
    price: 1380,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/doudoune.png-jEt3BFTIVViBCwiakk9CtX5Ajgtb3R.jpeg",
    colorVariants: [
      { id: "marron-nuit", name: "Marron Nuit", colorCode: "#3D2B1F", image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/doudoune.png-jEt3BFTIVViBCwiakk9CtX5Ajgtb3R.jpeg" },
      { id: "stealth-onyx", name: "Stealth Onyx", colorCode: "#1A1A1A", image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-pnqU8agTMTLG83LvYjmbvYU7XpUQUl.png" },
      { id: "tactical-olive", name: "Tactical Olive", colorCode: "#556B2F", image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image.png-glF6od53oy3GObTVuVvvHxrqyM75f9.jpeg" },
      { id: "deep-navy", name: "Deep Navy", colorCode: "#1C2331", image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-bR9nxfMKidMQRsQO0Xq5CjnineU5Cp.png" },
    ],
    techCodes: [
      { code: "CODE 04", title: "Nylon Ripstop Haute Densité", description: "Couture Brisée - Résistance maximale aux conditions extrêmes" },
      { code: "CODE 01", title: "Fermeture Gravée", description: "Tirette robuste personnalisée avec marquage 2H00" },
      { code: "CODE 07", title: "Col Carbonisé", description: "Col discret marron, effet thermique brûlé - Signature Nuit" },
    ],
    materials: ["Nylon Ripstop", "Duvet Recyclé", "Haute Densité"],
    description: "Inspiré des conditions de froid intense, montagnes turques décembre 1984. Symbole de résilience et d'exil.",
    sizes: ["XS", "S", "M", "L", "XL"],
  },
  {
    id: "pantalon-passage",
    name: "PANTALON PASSAGE",
    subtitle: "18HRS - NOCTURNE 84",
    price: 195,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/pantalon_de_randonn%C3%A9e-dJFHBvXxYrQ7jmNOqe0GrmZyPDoXaz.png",
    colorVariants: [
      { id: "gris-montagne", name: "Gris Montagne", colorCode: "#4A4A4A", image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/pantalon_de_randonn%C3%A9e-dJFHBvXxYrQ7jmNOqe0GrmZyPDoXaz.png" },
      { id: "shadow-runner", name: "Shadow Runner", colorCode: "#1A1A1A", image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image.png-LAXFOYadLT0KjeuBgWZJWeTEEfau5u.jpeg" },
      { id: "navy-operative", name: "Navy Operative", colorCode: "#1C2541", image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image.png-N9uelGBohQOtQcrkOAnxoLIeaxVItI.jpeg" },
      { id: "wilderness-guard", name: "Wilderness Guard", colorCode: "#4A5D23", image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image.png-CfhSLdiYGBnKOPw6XbOsqOhL6m4Mgk.jpeg" },
    ],
    techCodes: [
      { code: "CODE 04", title: "La Couture Brisée", description: "Design technique asymétrique pour liberté de mouvement" },
      { code: "CODE 02", title: "La Frontière", description: "Détails de finition inspirés du passage de frontières" },
      { code: "CODE 06", title: "Le Sol", description: "Renforts aux genoux inspirés du terrain rocheux" },
    ],
    materials: ["Nylon Ripstop", "Gris Montagne", "Split Mountain"],
    description: "Leader produit de la collection. Nylon Ripstop Haute Densité, couleur Gris Montagne.",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
  },
  {
    id: "collant-veille",
    name: "COLLANT VEILLE",
    subtitle: "18HRS - NOCTURNE 84",
    price: 89,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/collant_thermique.png-8aVY16omvE578jmMkCoWG3rea8bTPj.jpeg",
    techCodes: [
      { code: "CODE 01", title: "2H00 - L'Heure du Départ", description: "Gravée en relief sur l'élastique de ceinture" },
      { code: "CODE 03", title: "La Peau", description: "Coutures plates intérieures thermo-soudées, zéro frottement" },
      { code: "CODE 05", title: "Le Feu", description: "Fibres réfléchissantes intégrées dans la maille" },
    ],
    materials: ["Polyamide Recyclé 80%", "Élasthanne 20%", "Grattage Polaire"],
    description: "Conçu pour rappeler la chaleur du corps comme unique ressource dans l'attente nocturne.",
    sizes: ["XS", "S", "M", "L", "XL"],
  },
  {
    id: "ensemble-code",
    name: "ENSEMBLE RENAISSANCE",
    subtitle: "18HRS - NOCTURNE 84",
    price: 195,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Nocturne%2084%20_ensemble-xIMO2MzlO8RqPuawUkQGVLThtaRQHx.png",
    colorVariants: [
      { id: "noir-or", name: "Noir & Or", colorCode: "#0A0A0A", image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Nocturne%2084%20_ensemble-xIMO2MzlO8RqPuawUkQGVLThtaRQHx.png" },
      { id: "imperial-wine", name: "Imperial Wine", colorCode: "#4A1C2B", image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-gPeNOk0LyLOveCVrdT7HQsK9dNkLNz.png" },
      { id: "obsidian-rose", name: "Obsidian Rose", colorCode: "#2D2D2D", image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-Bf1F7RQAE1r00r5Z3rLIN4UHeDAPYL.png" },
      { id: "desert-dune", name: "Desert Dune", colorCode: "#D4C4A8", image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-znv9a1MdifU8nF9gI5mZH3I4BgYbCS.png" },
    ],
    techCodes: [
      { code: "CODE 03-10", title: "Signature Or", description: "Broderie dorée du dromadaire - Symbole de l'endurance" },
      { code: "CODE 01", title: "Fermetures Dorées", description: "Zips personnalisés avec finition or sablé" },
    ],
    materials: ["Coton Premium", "Finitions Or", "Broderie Main"],
    description: "Sweat à capuche et pantalon coordonnés. Broderie signature du dromadaire en fil doré.",
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: "softshell-abri",
    name: "K-WAY CAP",
    subtitle: "18HRS - NOCTURNE 84",
    price: 344,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-BsiApNQAFgU0c5ABOcl9MgDT0Xno96.png",
    colorVariants: [
      { id: "navy-cap", name: "Navy Cap", colorCode: "#1C3A5F", image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-BsiApNQAFgU0c5ABOcl9MgDT0Xno96.png" },
      { id: "apex-amber", name: "Apex Amber", colorCode: "#E67E22", image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image.png-WZ9Ut7ocplm4rIJr9L1tSA3u3HEoQk.jpeg" },
      { id: "arctic-frost", name: "Arctic Frost", colorCode: "#E8E8E8", image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image.png-aS8T1uPcqadYQLIRTTsFA4npq0oy6n.jpeg" },
      { id: "urban-phantom", name: "Urban Phantom", colorCode: "#1A1A1A", image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image.png-BBUpru9Aofj9JJAsXfsnjfWRattK5e.jpeg" },
    ],
    techCodes: [
      { code: "CODE 08", title: "Membrane Imperméable", description: "Protection totale contre la pluie - Colonne d'eau 20000mm" },
      { code: "CODE 05", title: "Le Feu", description: "Logo flamme signature brodé - Symbole de chaleur et survie" },
      { code: "CODE 09", title: "Bandes Réfléchissantes", description: "Visibilité nocturne optimale" },
    ],
    materials: ["Softshell 3 couches", "Membrane respirante", "Doublure polaire"],
    description: "Conçue pour les conditions urbaines extrêmes avec protection imperméable totale.",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
  },
]

export function ProductSection() {
  return (
    <section id="collection" className="relative py-32 bg-[#0A0A0A]">
      {/* Section Header */}
      <div className="max-w-[1800px] mx-auto px-4 sm:px-6 md:px-12 mb-12 sm:mb-16 md:mb-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 sm:gap-8">
          <div>
            <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
              <div className="w-8 sm:w-12 h-[1px] bg-[#D4AF37]" />
              <span className="text-[#D4AF37] text-[10px] sm:text-xs tracking-[0.3em] sm:tracking-[0.4em] uppercase">
                Collection
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-light tracking-tight text-[#F5F5F5]">
              NOCTURNE 84
            </h2>
            <p className="text-[#8E8E8E] text-xs sm:text-sm md:text-base mt-3 sm:mt-4 max-w-lg leading-relaxed">
              Pièces techniques conçues pour affronter l&apos;adversité.
            </p>
          </div>
          
          <div className="hidden sm:flex items-center gap-3 sm:gap-4">
            <button className="w-10 h-10 sm:w-12 sm:h-12 border border-[#3A3A3A] flex items-center justify-center hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors duration-200">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
            </button>
            <button className="w-10 h-10 sm:w-12 sm:h-12 border border-[#3A3A3A] flex items-center justify-center hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors duration-200">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Products Grid - Asymmetric Layout */}
      <div className="max-w-[1800px] mx-auto px-4 sm:px-6 md:px-12">
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
          {products.map((product, index) => (
            <div
              key={product.id}
              className={`${
                index === 0 ? "col-span-2 sm:col-span-2 lg:col-span-2" : ""
              }`}
            >
              <ProductCard {...product} />
            </div>
          ))}
        </div>
      </div>

      {/* Featured Product - Large Display */}
      <div className="max-w-[1800px] mx-auto px-6 md:px-12 mt-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_yc1i2iyc1i2iyc1i.png-tnw4RXUlZQ51ySmD4slI2v6I25231o.jpeg"
              alt="18HRS Technical Jacket"
              fill
              loading="lazy"
              quality={70}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0A0A0A]/60" />
            
            {/* Floating Labels */}
            <div className="absolute top-1/4 right-8 flex items-center gap-4">
              <div className="w-24 h-[1px] bg-[#D4AF37]" />
              <div className="glass px-4 py-2">
                <p className="text-[10px] tracking-wider text-[#D4AF37]">CODE 04</p>
                <p className="text-xs text-[#F5F5F5]">Nylon Ripstop</p>
              </div>
            </div>
            
            <div className="absolute top-1/2 right-12 flex items-center gap-4">
              <div className="w-16 h-[1px] bg-[#D4AF37]" />
              <div className="glass px-4 py-2">
                <p className="text-[10px] tracking-wider text-[#D4AF37]">CODE 05</p>
                <p className="text-xs text-[#F5F5F5]">Le Feu</p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="lg:pl-12">
            <span className="text-[#D4AF37] text-xs tracking-[0.4em] uppercase">
              Pièce Signature
            </span>
            <h3 className="text-4xl md:text-5xl font-light tracking-tight text-[#F5F5F5] mt-4 mb-6">
              VESTE TECHNIQUE
              <br />
              <span className="text-[#8E8E8E]">NUIT URBAINE</span>
            </h3>
            
            <div className="w-20 h-[1px] bg-[#D4AF37] mb-8" />
            
            <p className="text-[#8E8E8E] leading-relaxed mb-8">
              La veste technique 18HRS incarne la philosophie de la marque : 
              créer des vêtements qui protègent et accompagnent dans les moments 
              les plus difficiles. Chaque détail a été pensé pour la performance 
              et le style.
            </p>
            
            <div className="grid grid-cols-2 gap-6 mb-8">
              <div>
                <p className="text-[#D4AF37] text-2xl mb-1">-45°C</p>
                <p className="text-[#8E8E8E] text-xs uppercase tracking-wider">Résistance</p>
              </div>
              <div>
                <p className="text-[#D4AF37] text-2xl mb-1">18H</p>
                <p className="text-[#8E8E8E] text-xs uppercase tracking-wider">Endurance</p>
              </div>
              <div>
                <p className="text-[#D4AF37] text-2xl mb-1">100%</p>
                <p className="text-[#8E8E8E] text-xs uppercase tracking-wider">Étanche</p>
              </div>
              <div>
                <p className="text-[#D4AF37] text-2xl mb-1">7</p>
                <p className="text-[#8E8E8E] text-xs uppercase tracking-wider">Codes</p>
              </div>
            </div>
            
            <Link 
              href="/product/doudoune-transit"
              className="inline-flex items-center gap-4 px-8 py-4 bg-[#D4AF37] text-[#0A0A0A] hover:bg-[#F5F5F5] transition-colors duration-300"
            >
              <span className="text-sm tracking-[0.2em] uppercase font-medium">
                Découvrir
              </span>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
