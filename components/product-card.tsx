"use client"

import Image from "next/image"
import Link from "next/link"
import { useState, memo, useCallback } from "react"
import { useCartStore } from "@/lib/cart-store"

interface TechCode {
  code: string
  title: string
  description: string
}

interface ColorVariant {
  id: string
  name: string
  colorCode: string
  image: string
}

interface ProductCardProps {
  id: string
  name: string
  subtitle: string
  price: number
  originalPrice?: number
  image: string
  colorVariants?: ColorVariant[]
  techCodes: TechCode[]
  materials: string[]
  description: string
  sizes?: string[]
}

export const ProductCard = memo(function ProductCard({
  id,
  name,
  subtitle,
  price,
  originalPrice,
  image,
  colorVariants,
  techCodes,
  materials,
  description,
  sizes = ["S", "M", "L", "XL"],
}: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [showTechPanel, setShowTechPanel] = useState(false)
  const [selectedSize, setSelectedSize] = useState("")
  const [showSizeSelector, setShowSizeSelector] = useState(false)
  const [selectedColorIndex, setSelectedColorIndex] = useState(0)
  
  const { addItem, openCart } = useCartStore()
  
  const currentImage = colorVariants && colorVariants.length > 0 
    ? colorVariants[selectedColorIndex].image 
    : image
  
  const currentColorName = colorVariants && colorVariants.length > 0 
    ? colorVariants[selectedColorIndex].name 
    : null

  const handleAddToCart = useCallback((e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    
    if (!selectedSize) {
      setShowSizeSelector(true)
      return
    }
    
    addItem({
      id: currentColorName ? `${id}-${colorVariants![selectedColorIndex].id}` : id,
      name,
      subtitle: currentColorName ? `${subtitle} - ${currentColorName}` : subtitle,
      price,
      originalPrice,
      image: currentImage,
      size: selectedSize,
    })
    
    openCart()
    setShowSizeSelector(false)
    setSelectedSize("")
  }, [selectedSize, addItem, openCart, id, name, subtitle, price, originalPrice, currentImage, currentColorName, colorVariants, selectedColorIndex])

  const handleSizeSelect = useCallback((size: string) => {
    setSelectedSize(size)
  }, [])

  const handleQuickAdd = useCallback((e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    
    if (selectedSize) {
      addItem({
        id: currentColorName ? `${id}-${colorVariants![selectedColorIndex].id}` : id,
        name,
        subtitle: currentColorName ? `${subtitle} - ${currentColorName}` : subtitle,
        price,
        originalPrice,
        image: currentImage,
        size: selectedSize,
      })
      openCart()
      setShowSizeSelector(false)
      setSelectedSize("")
    } else {
      setShowSizeSelector(true)
    }
  }, [selectedSize, addItem, openCart, id, name, subtitle, price, originalPrice, currentImage, currentColorName, colorVariants, selectedColorIndex])

  return (
    <div
      className="product-card relative group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false)
        if (!selectedSize) {
          setShowSizeSelector(false)
        }
      }}
    >
      {/* Main Product Image */}
      <Link href={`/product/${id}`} className="block">
        <div className="relative aspect-[3/4] overflow-hidden bg-[#111111]">
          <Image
            src={currentImage}
            alt={`${name}${currentColorName ? ` - ${currentColorName}` : ''}`}
            fill
            loading="lazy"
            quality={70}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            className={`product-image object-cover object-center transition-transform duration-700 ${
              isHovered ? "scale-105" : "scale-100"
            }`}
          />
          
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent opacity-60" />
          
          {/* Sale Badge */}
          {originalPrice && (
            <div className="absolute top-4 left-4 px-3 py-1.5 bg-[#D4AF37] text-[#0A0A0A]">
              <span className="text-[10px] tracking-[0.2em] uppercase font-medium">
                -{Math.round((1 - price / originalPrice) * 100)}%
              </span>
            </div>
          )}
          
          {/* Tech Code Indicators */}
          <div className="absolute top-4 right-4 flex flex-col gap-2">
            {techCodes.slice(0, 3).map((tech, index) => (
              <button
                key={index}
                className="w-8 h-8 border border-[#D4AF37]/50 bg-[#0A0A0A]/80 flex items-center justify-center cursor-pointer hover:bg-[#D4AF37] hover:text-[#0A0A0A] transition-all duration-300"
                onClick={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                  setShowTechPanel(!showTechPanel)
                }}
              >
                <span className="text-[10px] font-medium">{index + 1}</span>
              </button>
            ))}
          </div>

          {/* Size Selector Overlay */}
          {showSizeSelector && (
            <div 
              className="absolute inset-0 bg-[#0A0A0A]/90 z-10 flex flex-col items-center justify-center p-4"
              onClick={(e) => e.preventDefault()}
            >
              <p className="text-xs tracking-[0.2em] uppercase text-[#D4AF37] mb-4">
                Sélectionnez une taille
              </p>
              <div className="flex flex-wrap justify-center gap-2 mb-4">
                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={(e) => {
                      e.preventDefault()
                      e.stopPropagation()
                      handleSizeSelect(size)
                    }}
                    className={`w-12 h-12 border flex items-center justify-center text-sm transition-all duration-300 ${
                      selectedSize === size
                        ? "border-[#D4AF37] bg-[#D4AF37] text-[#0A0A0A]"
                        : "border-[#3A3A3A] text-[#F5F5F5] hover:border-[#D4AF37]"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
              {selectedSize && (
                <button
                  onClick={handleAddToCart}
                  className="px-6 py-3 bg-[#D4AF37] text-[#0A0A0A] text-xs tracking-[0.2em] uppercase font-medium hover:bg-[#F5F5F5] transition-colors"
                >
                  Ajouter - {price} €
                </button>
              )}
              <button
                onClick={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                  setShowSizeSelector(false)
                  setSelectedSize("")
                }}
                className="mt-4 text-xs text-[#8E8E8E] hover:text-[#F5F5F5] transition-colors"
              >
                Annuler
              </button>
            </div>
          )}

          {/* Quick Actions */}
          {!showSizeSelector && (
            <div
              className={`absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4 flex gap-2 transition-all duration-300 ${
                isHovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
              }`}
            >
              <button 
                onClick={handleQuickAdd}
                className="flex-1 py-2.5 sm:py-3 bg-[#D4AF37] text-[#0A0A0A] text-[10px] sm:text-xs tracking-[0.15em] sm:tracking-[0.2em] uppercase font-medium hover:bg-[#F5F5F5] transition-colors duration-200"
              >
                Ajouter
              </button>
              <button 
                onClick={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                }}
                className="w-10 h-10 sm:w-12 sm:h-12 border border-[#F5F5F5] flex items-center justify-center hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors duration-200"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
              </button>
            </div>
          )}
        </div>
      </Link>

      {/* Product Info */}
      <div className="p-4 sm:p-6 bg-[#111111] border-t border-[#2A2A2A]">
        {/* Title */}
        <div className="flex justify-between items-start gap-2 mb-2 sm:mb-3">
          <div className="min-w-0 flex-1">
            <Link href={`/product/${id}`}>
              <h3 className="text-sm sm:text-lg tracking-[0.1em] uppercase text-[#F5F5F5] mb-1 hover:text-[#D4AF37] transition-colors truncate">
                {name}
              </h3>
            </Link>
            <p className="text-[10px] sm:text-xs tracking-[0.2em] uppercase text-[#8E8E8E] truncate">
              {currentColorName || subtitle}
            </p>
          </div>
          <div className="text-right shrink-0">
            <p className="text-base sm:text-lg text-[#D4AF37]">{price} €</p>
            {originalPrice && (
              <p className="text-[10px] sm:text-xs text-[#8E8E8E] line-through">
                {originalPrice} €
              </p>
            )}
          </div>
        </div>

        {/* Color Variants */}
        {colorVariants && colorVariants.length > 1 && (
          <div className="flex items-center gap-2 mb-3 sm:mb-4">
            {colorVariants.map((variant, index) => (
              <button
                key={variant.id}
                onClick={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                  setSelectedColorIndex(index)
                }}
                className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 transition-all duration-200 ${
                  selectedColorIndex === index
                    ? "border-[#D4AF37] scale-110"
                    : "border-transparent hover:border-[#8E8E8E]"
                }`}
                style={{ backgroundColor: variant.colorCode }}
                title={variant.name}
              />
            ))}
            <span className="text-[10px] text-[#8E8E8E] ml-1 hidden sm:inline">
              {colorVariants.length} coloris
            </span>
          </div>
        )}

        {/* Materials - Hidden on mobile */}
        <div className="hidden sm:flex flex-wrap gap-2 mb-4">
          {materials.slice(0, 3).map((material, index) => (
            <span
              key={index}
              className="px-2 py-1 text-[10px] tracking-wider uppercase border border-[#3A3A3A] text-[#8E8E8E]"
            >
              {material}
            </span>
          ))}
        </div>

        {/* Description - Hidden on mobile */}
        <p className="hidden sm:block text-xs text-[#8E8E8E] leading-relaxed line-clamp-2">
          {description}
        </p>

        {/* View Details */}
        <Link 
          href={`/product/${id}`}
          className="mt-3 sm:mt-4 flex items-center gap-2 text-[#8E8E8E] hover:text-[#D4AF37] transition-colors duration-200 group/btn"
        >
          <span className="text-[10px] sm:text-xs tracking-[0.2em] uppercase">Voir Détails</span>
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="transition-transform duration-200 group-hover/btn:translate-x-1"
          >
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </Link>
      </div>

      {/* Technical Panel Overlay */}
      {showTechPanel && (
        <div className="absolute inset-0 glass z-20 p-6 flex flex-col">
          <button
            className="absolute top-4 right-4 text-[#8E8E8E] hover:text-[#D4AF37]"
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              setShowTechPanel(false)
            }}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
          
          <h4 className="text-sm tracking-[0.3em] uppercase text-[#D4AF37] mb-6">
            Codes Techniques
          </h4>
          
          <div className="flex-1 space-y-4 overflow-y-auto">
            {techCodes.map((tech, index) => (
              <div key={index} className="border-l-2 border-[#D4AF37] pl-4">
                <p className="text-xs tracking-[0.2em] text-[#D4AF37] mb-1">
                  {tech.code}
                </p>
                <p className="text-sm text-[#F5F5F5] mb-1">{tech.title}</p>
                <p className="text-xs text-[#8E8E8E] leading-relaxed">
                  {tech.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
})
