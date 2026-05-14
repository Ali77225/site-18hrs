"use client"

import { useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { useCartStore } from "@/lib/cart-store"

export function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, getTotalPrice } = useCartStore()

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [isOpen])

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/80 z-50 transition-opacity duration-300 ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={closeCart}
      />

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-[#0A0A0A] z-50 transform transition-transform duration-500 ease-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-[#2A2A2A]">
            <div className="flex items-center gap-4">
              <div className="w-8 h-[1px] bg-[#D4AF37]" />
              <h2 className="text-sm tracking-[0.3em] uppercase text-[#F5F5F5]">
                Panier
              </h2>
            </div>
            <button
              onClick={closeCart}
              className="text-[#8E8E8E] hover:text-[#D4AF37] transition-colors"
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
          </div>

          {/* Items */}
          <div className="flex-1 overflow-y-auto p-6">
            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <svg
                  width="48"
                  height="48"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  className="text-[#3A3A3A] mb-4"
                >
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <path d="M16 10a4 4 0 0 1-8 0" />
                </svg>
                <p className="text-[#8E8E8E] text-sm mb-6">
                  Votre panier est vide
                </p>
                <Link
                  href="/#collection"
                  onClick={closeCart}
                  className="text-xs tracking-[0.2em] uppercase text-[#D4AF37] hover:text-[#F5F5F5] transition-colors"
                >
                  Voir la collection
                </Link>
              </div>
            ) : (
              <div className="space-y-6">
                {items.map((item, index) => (
                  <div
                    key={`${item.id}-${item.size}-${index}`}
                    className="flex gap-4 pb-6 border-b border-[#2A2A2A]"
                  >
                    {/* Image */}
                    <div className="relative w-24 h-32 bg-[#111111] shrink-0">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        loading="lazy"
                        quality={60}
                        sizes="96px"
                        className="object-cover"
                      />
                    </div>

                    {/* Info */}
                    <div className="flex-1 flex flex-col">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-sm tracking-wide text-[#F5F5F5]">
                            {item.name}
                          </h3>
                          <p className="text-xs text-[#8E8E8E] mt-1">
                            {item.subtitle}
                          </p>
                          {item.size && (
                            <p className="text-xs text-[#8E8E8E] mt-1">
                              Taille: {item.size}
                            </p>
                          )}
                        </div>
                        <button
                          onClick={() => removeItem(item.id, item.size)}
                          className="text-[#8E8E8E] hover:text-[#D4AF37] transition-colors"
                        >
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                          >
                            <path d="M18 6L6 18M6 6l12 12" />
                          </svg>
                        </button>
                      </div>

                      <div className="mt-auto flex justify-between items-end">
                        {/* Quantity */}
                        <div className="flex items-center border border-[#2A2A2A]">
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.size, item.quantity - 1)
                            }
                            className="w-8 h-8 flex items-center justify-center text-[#8E8E8E] hover:text-[#D4AF37] transition-colors"
                          >
                            <svg
                              width="12"
                              height="12"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                            >
                              <path d="M5 12h14" />
                            </svg>
                          </button>
                          <span className="w-8 text-center text-sm text-[#F5F5F5]">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.size, item.quantity + 1)
                            }
                            className="w-8 h-8 flex items-center justify-center text-[#8E8E8E] hover:text-[#D4AF37] transition-colors"
                          >
                            <svg
                              width="12"
                              height="12"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                            >
                              <path d="M12 5v14M5 12h14" />
                            </svg>
                          </button>
                        </div>

                        {/* Price */}
                        <p className="text-[#D4AF37] text-sm">
                          {item.price * item.quantity} €
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <div className="p-6 border-t border-[#2A2A2A] space-y-4">
              {/* Subtotal */}
              <div className="flex justify-between items-center">
                <span className="text-sm text-[#8E8E8E]">Sous-total</span>
                <span className="text-lg text-[#F5F5F5]">{getTotalPrice()} €</span>
              </div>

              <p className="text-xs text-[#8E8E8E]">
                Livraison et taxes calculées à l&apos;étape suivante
              </p>

              {/* Actions */}
              <div className="space-y-3">
                <Link
                  href="/checkout"
                  onClick={closeCart}
                  className="block w-full py-4 bg-[#D4AF37] text-[#0A0A0A] text-center text-sm tracking-[0.2em] uppercase font-medium hover:bg-[#F5F5F5] transition-colors"
                >
                  Commander
                </Link>
                <Link
                  href="/cart"
                  onClick={closeCart}
                  className="block w-full py-4 border border-[#3A3A3A] text-center text-sm tracking-[0.2em] uppercase text-[#F5F5F5] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
                >
                  Voir le panier
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
