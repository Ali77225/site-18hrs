"use client"

import Image from "next/image"
import Link from "next/link"
import { useCartStore } from "@/lib/cart-store"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export default function CartPage() {
  const { items, removeItem, updateQuantity, getTotalPrice, clearCart } = useCartStore()

  const shipping = getTotalPrice() >= 200 ? 0 : 15
  const total = getTotalPrice() + shipping

  return (
    <main className="min-h-screen bg-[#0A0A0A]">
      <Navigation />

      <div className="pt-28 pb-20 px-6 md:px-12 max-w-[1800px] mx-auto">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-[1px] bg-[#D4AF37]" />
            <span className="text-[#D4AF37] text-xs tracking-[0.4em] uppercase">
              Panier
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-light tracking-tight text-[#F5F5F5]">
            Votre Panier
          </h1>
        </div>

        {items.length === 0 ? (
          <div className="text-center py-20">
            <svg
              width="64"
              height="64"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              className="text-[#3A3A3A] mx-auto mb-6"
            >
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            <p className="text-[#8E8E8E] text-lg mb-8">Votre panier est vide</p>
            <Link
              href="/#collection"
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#D4AF37] text-[#0A0A0A] text-sm tracking-[0.2em] uppercase font-medium hover:bg-[#F5F5F5] transition-colors"
            >
              Voir la collection
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              {/* Table Header */}
              <div className="hidden md:grid grid-cols-12 gap-4 pb-4 border-b border-[#2A2A2A] text-xs tracking-[0.2em] uppercase text-[#8E8E8E]">
                <div className="col-span-6">Produit</div>
                <div className="col-span-2 text-center">Prix</div>
                <div className="col-span-2 text-center">Quantité</div>
                <div className="col-span-2 text-right">Total</div>
              </div>

              {/* Items */}
              <div className="divide-y divide-[#2A2A2A]">
                {items.map((item, index) => (
                  <div
                    key={`${item.id}-${item.size}-${index}`}
                    className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
                  >
                    {/* Product */}
                    <div className="md:col-span-6 flex gap-4">
                      <Link
                        href={`/product/${item.id}`}
                        className="relative w-24 h-32 bg-[#111111] shrink-0"
                      >
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover"
                        />
                      </Link>
                      <div className="flex flex-col justify-center">
                        <Link
                          href={`/product/${item.id}`}
                          className="text-[#F5F5F5] hover:text-[#D4AF37] transition-colors"
                        >
                          {item.name}
                        </Link>
                        <p className="text-xs text-[#8E8E8E] mt-1">{item.subtitle}</p>
                        {item.size && (
                          <p className="text-xs text-[#8E8E8E] mt-1">
                            Taille: {item.size}
                          </p>
                        )}
                        <button
                          onClick={() => removeItem(item.id, item.size)}
                          className="text-xs text-[#8E8E8E] hover:text-[#D4AF37] transition-colors mt-2 text-left"
                        >
                          Supprimer
                        </button>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="md:col-span-2 text-center">
                      <span className="md:hidden text-xs text-[#8E8E8E] mr-2">Prix:</span>
                      <span className="text-[#F5F5F5]">{item.price} €</span>
                    </div>

                    {/* Quantity */}
                    <div className="md:col-span-2 flex justify-center">
                      <div className="flex items-center border border-[#3A3A3A]">
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.size, item.quantity - 1)
                          }
                          className="w-10 h-10 flex items-center justify-center text-[#8E8E8E] hover:text-[#D4AF37] transition-colors"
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
                        <span className="w-10 text-center text-[#F5F5F5]">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.size, item.quantity + 1)
                          }
                          className="w-10 h-10 flex items-center justify-center text-[#8E8E8E] hover:text-[#D4AF37] transition-colors"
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
                    </div>

                    {/* Total */}
                    <div className="md:col-span-2 text-right">
                      <span className="md:hidden text-xs text-[#8E8E8E] mr-2">Total:</span>
                      <span className="text-[#D4AF37]">{item.price * item.quantity} €</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Actions */}
              <div className="flex flex-wrap gap-4 pt-8 border-t border-[#2A2A2A]">
                <Link
                  href="/#collection"
                  className="text-xs tracking-[0.2em] uppercase text-[#8E8E8E] hover:text-[#D4AF37] transition-colors flex items-center gap-2"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M19 12H5M12 19l-7-7 7-7" />
                  </svg>
                  Continuer mes achats
                </Link>
                <button
                  onClick={clearCart}
                  className="text-xs tracking-[0.2em] uppercase text-[#8E8E8E] hover:text-red-500 transition-colors ml-auto"
                >
                  Vider le panier
                </button>
              </div>
            </div>

            {/* Summary */}
            <div className="lg:col-span-1">
              <div className="glass p-8">
                <h2 className="text-sm tracking-[0.3em] uppercase text-[#F5F5F5] mb-8">
                  Récapitulatif
                </h2>

                <div className="space-y-4 pb-6 border-b border-[#2A2A2A]">
                  <div className="flex justify-between text-sm">
                    <span className="text-[#8E8E8E]">Sous-total</span>
                    <span className="text-[#F5F5F5]">{getTotalPrice()} €</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-[#8E8E8E]">Livraison</span>
                    <span className="text-[#F5F5F5]">
                      {shipping === 0 ? "Gratuite" : `${shipping} €`}
                    </span>
                  </div>
                  {getTotalPrice() < 200 && (
                    <p className="text-xs text-[#8E8E8E]">
                      Plus que {200 - getTotalPrice()} € pour la livraison gratuite
                    </p>
                  )}
                </div>

                <div className="flex justify-between py-6 border-b border-[#2A2A2A]">
                  <span className="text-[#F5F5F5]">Total</span>
                  <span className="text-xl text-[#D4AF37]">{total} €</span>
                </div>

                <Link
                  href="/checkout"
                  className="block w-full py-4 mt-8 bg-[#D4AF37] text-[#0A0A0A] text-center text-sm tracking-[0.2em] uppercase font-medium hover:bg-[#F5F5F5] transition-colors"
                >
                  Passer à la caisse
                </Link>

                {/* Trust badges */}
                <div className="mt-8 pt-6 border-t border-[#2A2A2A] space-y-3">
                  <div className="flex items-center gap-3 text-xs text-[#8E8E8E]">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                    </svg>
                    Paiement sécurisé
                  </div>
                  <div className="flex items-center gap-3 text-xs text-[#8E8E8E]">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    Livraison en 3-5 jours
                  </div>
                  <div className="flex items-center gap-3 text-xs text-[#8E8E8E]">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <polyline points="20 12 20 22 4 22 4 12" />
                      <rect x="2" y="7" width="20" height="5" />
                      <line x1="12" y1="22" x2="12" y2="7" />
                      <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
                      <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
                    </svg>
                    Retours gratuits sous 30 jours
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </main>
  )
}
