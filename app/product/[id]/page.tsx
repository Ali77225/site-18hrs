"use client"

import { use, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { getProductById } from "@/lib/products"
import { useCartStore } from "@/lib/cart-store"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const product = getProductById(id)
  
  const [selectedSize, setSelectedSize] = useState<string>("")
  const [quantity, setQuantity] = useState(1)
  const [activeTab, setActiveTab] = useState<"details" | "codes" | "care">("details")
  const [showSizeError, setShowSizeError] = useState(false)
  
  const { addItem, openCart } = useCartStore()

  if (!product) {
    notFound()
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      setShowSizeError(true)
      return
    }
    
    addItem({
      id: product.id,
      name: product.name,
      subtitle: product.subtitle,
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.image,
      size: selectedSize,
    }, quantity)
    
    openCart()
  }

  const handleSizeSelect = (size: string) => {
    setSelectedSize(size)
    setShowSizeError(false)
  }

  return (
    <main className="min-h-screen bg-[#0A0A0A]">
      <Navigation />
      
      {/* Breadcrumb */}
      <div className="pt-28 pb-8 px-6 md:px-12 max-w-[1800px] mx-auto">
        <div className="flex items-center gap-2 text-xs text-[#8E8E8E]">
          <Link href="/" className="hover:text-[#D4AF37] transition-colors">
            Accueil
          </Link>
          <span>/</span>
          <Link href="/#collection" className="hover:text-[#D4AF37] transition-colors">
            Collection
          </Link>
          <span>/</span>
          <span className="text-[#F5F5F5]">{product.name}</span>
        </div>
      </div>

      {/* Product Content */}
      <div className="px-6 md:px-12 pb-20 max-w-[1800px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Image */}
          <div className="relative aspect-[3/4] bg-[#111111]">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
              priority
            />
            
            {/* Sale Badge */}
            {product.originalPrice && (
              <div className="absolute top-6 left-6 px-4 py-2 bg-[#D4AF37] text-[#0A0A0A]">
                <span className="text-xs tracking-[0.2em] uppercase font-medium">
                  -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                </span>
              </div>
            )}

            {/* Tech Code Indicators */}
            <div className="absolute top-6 right-6 flex flex-col gap-2">
              {product.techCodes.slice(0, 3).map((tech, index) => (
                <div
                  key={index}
                  className="w-8 h-8 border border-[#D4AF37]/50 bg-[#0A0A0A]/80 flex items-center justify-center"
                >
                  <span className="text-[10px] font-medium text-[#D4AF37]">{index + 1}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="lg:py-8">
            {/* Title */}
            <div className="flex items-center gap-4 mb-4">
              <div className="w-8 h-[1px] bg-[#D4AF37]" />
              <span className="text-[#D4AF37] text-xs tracking-[0.4em] uppercase">
                {product.subtitle}
              </span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-light tracking-tight text-[#F5F5F5] mb-6">
              {product.name}
            </h1>

            {/* Price */}
            <div className="flex items-center gap-4 mb-8">
              <span className="text-2xl text-[#D4AF37]">{product.price} €</span>
              {product.originalPrice && (
                <span className="text-lg text-[#8E8E8E] line-through">
                  {product.originalPrice} €
                </span>
              )}
            </div>

            <div className="w-16 h-[1px] bg-[#2A2A2A] mb-8" />

            {/* Description */}
            <p className="text-[#8E8E8E] leading-relaxed mb-8">
              {product.description}
            </p>

            {/* Size Selection */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm tracking-[0.2em] uppercase text-[#F5F5F5]">
                  Taille
                </span>
                <button className="text-xs text-[#8E8E8E] hover:text-[#D4AF37] transition-colors underline">
                  Guide des tailles
                </button>
              </div>
              
              <div className="flex flex-wrap gap-3">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => handleSizeSelect(size)}
                    className={`w-14 h-14 border flex items-center justify-center text-sm transition-all duration-300 ${
                      selectedSize === size
                        ? "border-[#D4AF37] bg-[#D4AF37] text-[#0A0A0A]"
                        : "border-[#3A3A3A] text-[#F5F5F5] hover:border-[#D4AF37]"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
              
              {showSizeError && (
                <p className="mt-3 text-sm text-red-500">
                  Veuillez sélectionner une taille
                </p>
              )}
            </div>

            {/* Quantity */}
            <div className="mb-8">
              <span className="text-sm tracking-[0.2em] uppercase text-[#F5F5F5] block mb-4">
                Quantité
              </span>
              <div className="flex items-center border border-[#3A3A3A] w-fit">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-12 h-12 flex items-center justify-center text-[#8E8E8E] hover:text-[#D4AF37] transition-colors"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M5 12h14" />
                  </svg>
                </button>
                <span className="w-16 text-center text-[#F5F5F5]">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-12 h-12 flex items-center justify-center text-[#8E8E8E] hover:text-[#D4AF37] transition-colors"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Add to Cart */}
            <div className="space-y-4 mb-12">
              <button
                onClick={handleAddToCart}
                className="w-full py-4 bg-[#D4AF37] text-[#0A0A0A] text-sm tracking-[0.2em] uppercase font-medium hover:bg-[#F5F5F5] transition-colors flex items-center justify-center gap-3"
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
                Ajouter au panier
              </button>
            </div>

            {/* Materials */}
            <div className="flex flex-wrap gap-2 mb-8">
              {product.materials.map((material, index) => (
                <span
                  key={index}
                  className="px-3 py-1.5 text-[10px] tracking-wider uppercase border border-[#3A3A3A] text-[#8E8E8E]"
                >
                  {material}
                </span>
              ))}
            </div>

            {/* Tabs */}
            <div className="border-t border-[#2A2A2A] pt-8">
              <div className="flex gap-8 mb-6">
                {(["details", "codes", "care"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`text-xs tracking-[0.2em] uppercase pb-2 border-b-2 transition-colors ${
                      activeTab === tab
                        ? "border-[#D4AF37] text-[#D4AF37]"
                        : "border-transparent text-[#8E8E8E] hover:text-[#F5F5F5]"
                    }`}
                  >
                    {tab === "details" && "Détails"}
                    {tab === "codes" && "Codes"}
                    {tab === "care" && "Entretien"}
                  </button>
                ))}
              </div>

              <div className="text-[#8E8E8E] text-sm leading-relaxed">
                {activeTab === "details" && (
                  <div className="space-y-4">
                    <p>{product.description}</p>
                    <ul className="space-y-2">
                      <li className="flex items-center gap-2">
                        <div className="w-1 h-1 bg-[#D4AF37]" />
                        Fabriqué en Europe
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1 h-1 bg-[#D4AF37]" />
                        Matériaux recyclés
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-1 h-1 bg-[#D4AF37]" />
                        Livraison gratuite dès 200€
                      </li>
                    </ul>
                  </div>
                )}
                
                {activeTab === "codes" && (
                  <div className="space-y-4">
                    {product.techCodes.map((code, index) => (
                      <div key={index} className="border-l-2 border-[#D4AF37] pl-4">
                        <p className="text-[10px] tracking-[0.2em] text-[#D4AF37] mb-1">
                          {code.code}
                        </p>
                        <p className="text-[#F5F5F5] text-sm mb-1">{code.title}</p>
                        <p className="text-xs">{code.description}</p>
                      </div>
                    ))}
                  </div>
                )}
                
                {activeTab === "care" && (
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2">
                      <div className="w-1 h-1 bg-[#D4AF37]" />
                      Lavage machine 30°C
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1 h-1 bg-[#D4AF37]" />
                      Ne pas utiliser de sèche-linge
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1 h-1 bg-[#D4AF37]" />
                      Repassage à basse température
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1 h-1 bg-[#D4AF37]" />
                      Ne pas blanchir
                    </li>
                  </ul>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
