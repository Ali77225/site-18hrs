"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useCartStore } from "@/lib/cart-store"

type Step = "shipping" | "payment" | "confirmation"

export default function CheckoutPage() {
  const router = useRouter()
  const { items, getTotalPrice, clearCart } = useCartStore()
  const [step, setStep] = useState<Step>("shipping")
  const [isProcessing, setIsProcessing] = useState(false)

  const [shippingInfo, setShippingInfo] = useState({
    email: "",
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    postalCode: "",
    country: "France",
    phone: "",
  })

  const [paymentInfo, setPaymentInfo] = useState({
    cardNumber: "",
    cardName: "",
    expiry: "",
    cvc: "",
  })

  const [errors, setErrors] = useState<Record<string, string>>({})

  const shipping = getTotalPrice() >= 200 ? 0 : 15
  const total = getTotalPrice() + shipping

  const validateShipping = () => {
    const newErrors: Record<string, string> = {}
    
    if (!shippingInfo.email) newErrors.email = "Email requis"
    else if (!/\S+@\S+\.\S+/.test(shippingInfo.email)) newErrors.email = "Email invalide"
    
    if (!shippingInfo.firstName) newErrors.firstName = "Prénom requis"
    if (!shippingInfo.lastName) newErrors.lastName = "Nom requis"
    if (!shippingInfo.address) newErrors.address = "Adresse requise"
    if (!shippingInfo.city) newErrors.city = "Ville requise"
    if (!shippingInfo.postalCode) newErrors.postalCode = "Code postal requis"
    if (!shippingInfo.phone) newErrors.phone = "Téléphone requis"

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const validatePayment = () => {
    const newErrors: Record<string, string> = {}
    
    if (!paymentInfo.cardNumber) newErrors.cardNumber = "Numéro de carte requis"
    else if (paymentInfo.cardNumber.replace(/\s/g, "").length < 16) 
      newErrors.cardNumber = "Numéro de carte invalide"
    
    if (!paymentInfo.cardName) newErrors.cardName = "Nom du titulaire requis"
    if (!paymentInfo.expiry) newErrors.expiry = "Date d'expiration requise"
    if (!paymentInfo.cvc) newErrors.cvc = "CVC requis"
    else if (paymentInfo.cvc.length < 3) newErrors.cvc = "CVC invalide"

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validateShipping()) {
      setStep("payment")
    }
  }

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (validatePayment()) {
      setIsProcessing(true)
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000))
      setIsProcessing(false)
      setStep("confirmation")
      clearCart()
    }
  }

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "")
    const matches = v.match(/\d{4,16}/g)
    const match = (matches && matches[0]) || ""
    const parts = []
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4))
    }
    return parts.length ? parts.join(" ") : value
  }

  const formatExpiry = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "")
    if (v.length >= 2) {
      return v.substring(0, 2) + "/" + v.substring(2, 4)
    }
    return v
  }

  if (items.length === 0 && step !== "confirmation") {
    return (
      <main className="min-h-screen bg-[#0A0A0A] flex items-center justify-center">
        <div className="text-center">
          <p className="text-[#8E8E8E] mb-6">Votre panier est vide</p>
          <Link
            href="/#collection"
            className="inline-flex items-center gap-3 px-8 py-4 bg-[#D4AF37] text-[#0A0A0A] text-sm tracking-[0.2em] uppercase font-medium hover:bg-[#F5F5F5] transition-colors"
          >
            Voir la collection
          </Link>
        </div>
      </main>
    )
  }

  if (step === "confirmation") {
    return (
      <main className="min-h-screen bg-[#0A0A0A] flex items-center justify-center px-6">
        <div className="max-w-md w-full text-center">
          <div className="w-20 h-20 mx-auto mb-8 border-2 border-[#D4AF37] flex items-center justify-center">
            <svg
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#D4AF37"
              strokeWidth="2"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          
          <h1 className="text-3xl font-light text-[#F5F5F5] mb-4">
            Commande Confirmée
          </h1>
          
          <p className="text-[#8E8E8E] mb-8">
            Merci pour votre commande. Un email de confirmation a été envoyé à{" "}
            <span className="text-[#D4AF37]">{shippingInfo.email}</span>
          </p>

          <div className="glass p-6 mb-8">
            <p className="text-xs tracking-[0.2em] uppercase text-[#8E8E8E] mb-2">
              Numéro de commande
            </p>
            <p className="text-[#F5F5F5] text-lg">
              18HRS-{Date.now().toString().slice(-8)}
            </p>
          </div>

          <Link
            href="/"
            className="inline-flex items-center gap-3 px-8 py-4 bg-[#D4AF37] text-[#0A0A0A] text-sm tracking-[0.2em] uppercase font-medium hover:bg-[#F5F5F5] transition-colors"
          >
            Retour à l&apos;accueil
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-[#0A0A0A]">
      {/* Header */}
      <header className="border-b border-[#2A2A2A]">
        <div className="max-w-[1400px] mx-auto px-6 py-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-UT4VXXnwSmzyg40dAJm8GeWzNVZqlW.jpeg"
              alt="18HRS Logo"
              width={60}
              height={60}
              className="w-12 h-12 object-contain invert"
            />
          </Link>

          {/* Steps */}
          <div className="hidden md:flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div
                className={`w-8 h-8 flex items-center justify-center text-xs ${
                  step === "shipping"
                    ? "bg-[#D4AF37] text-[#0A0A0A]"
                    : "border border-[#D4AF37] text-[#D4AF37]"
                }`}
              >
                1
              </div>
              <span
                className={`text-xs tracking-wider ${
                  step === "shipping" ? "text-[#F5F5F5]" : "text-[#8E8E8E]"
                }`}
              >
                Livraison
              </span>
            </div>
            <div className="w-8 h-[1px] bg-[#3A3A3A]" />
            <div className="flex items-center gap-2">
              <div
                className={`w-8 h-8 flex items-center justify-center text-xs ${
                  step === "payment"
                    ? "bg-[#D4AF37] text-[#0A0A0A]"
                    : "border border-[#3A3A3A] text-[#8E8E8E]"
                }`}
              >
                2
              </div>
              <span
                className={`text-xs tracking-wider ${
                  step === "payment" ? "text-[#F5F5F5]" : "text-[#8E8E8E]"
                }`}
              >
                Paiement
              </span>
            </div>
          </div>

          <Link
            href="/cart"
            className="text-xs tracking-[0.2em] uppercase text-[#8E8E8E] hover:text-[#D4AF37] transition-colors"
          >
            Retour au panier
          </Link>
        </div>
      </header>

      <div className="max-w-[1400px] mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Form */}
          <div>
            {step === "shipping" && (
              <form onSubmit={handleShippingSubmit} className="space-y-6">
                <h2 className="text-xl font-light text-[#F5F5F5] mb-6">
                  Informations de livraison
                </h2>

                {/* Email */}
                <div>
                  <label className="block text-xs tracking-[0.2em] uppercase text-[#8E8E8E] mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    value={shippingInfo.email}
                    onChange={(e) =>
                      setShippingInfo({ ...shippingInfo, email: e.target.value })
                    }
                    className={`w-full px-4 py-3 bg-[#111111] border text-[#F5F5F5] placeholder-[#8E8E8E] focus:outline-none transition-colors ${
                      errors.email ? "border-red-500" : "border-[#2A2A2A] focus:border-[#D4AF37]"
                    }`}
                    placeholder="votre@email.com"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-500">{errors.email}</p>
                  )}
                </div>

                {/* Name */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs tracking-[0.2em] uppercase text-[#8E8E8E] mb-2">
                      Prénom *
                    </label>
                    <input
                      type="text"
                      value={shippingInfo.firstName}
                      onChange={(e) =>
                        setShippingInfo({ ...shippingInfo, firstName: e.target.value })
                      }
                      className={`w-full px-4 py-3 bg-[#111111] border text-[#F5F5F5] placeholder-[#8E8E8E] focus:outline-none transition-colors ${
                        errors.firstName ? "border-red-500" : "border-[#2A2A2A] focus:border-[#D4AF37]"
                      }`}
                    />
                    {errors.firstName && (
                      <p className="mt-1 text-xs text-red-500">{errors.firstName}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-xs tracking-[0.2em] uppercase text-[#8E8E8E] mb-2">
                      Nom *
                    </label>
                    <input
                      type="text"
                      value={shippingInfo.lastName}
                      onChange={(e) =>
                        setShippingInfo({ ...shippingInfo, lastName: e.target.value })
                      }
                      className={`w-full px-4 py-3 bg-[#111111] border text-[#F5F5F5] placeholder-[#8E8E8E] focus:outline-none transition-colors ${
                        errors.lastName ? "border-red-500" : "border-[#2A2A2A] focus:border-[#D4AF37]"
                      }`}
                    />
                    {errors.lastName && (
                      <p className="mt-1 text-xs text-red-500">{errors.lastName}</p>
                    )}
                  </div>
                </div>

                {/* Address */}
                <div>
                  <label className="block text-xs tracking-[0.2em] uppercase text-[#8E8E8E] mb-2">
                    Adresse *
                  </label>
                  <input
                    type="text"
                    value={shippingInfo.address}
                    onChange={(e) =>
                      setShippingInfo({ ...shippingInfo, address: e.target.value })
                    }
                    className={`w-full px-4 py-3 bg-[#111111] border text-[#F5F5F5] placeholder-[#8E8E8E] focus:outline-none transition-colors ${
                      errors.address ? "border-red-500" : "border-[#2A2A2A] focus:border-[#D4AF37]"
                    }`}
                    placeholder="123 Rue de la Paix"
                  />
                  {errors.address && (
                    <p className="mt-1 text-xs text-red-500">{errors.address}</p>
                  )}
                </div>

                {/* City / Postal */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs tracking-[0.2em] uppercase text-[#8E8E8E] mb-2">
                      Ville *
                    </label>
                    <input
                      type="text"
                      value={shippingInfo.city}
                      onChange={(e) =>
                        setShippingInfo({ ...shippingInfo, city: e.target.value })
                      }
                      className={`w-full px-4 py-3 bg-[#111111] border text-[#F5F5F5] placeholder-[#8E8E8E] focus:outline-none transition-colors ${
                        errors.city ? "border-red-500" : "border-[#2A2A2A] focus:border-[#D4AF37]"
                      }`}
                    />
                    {errors.city && (
                      <p className="mt-1 text-xs text-red-500">{errors.city}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-xs tracking-[0.2em] uppercase text-[#8E8E8E] mb-2">
                      Code postal *
                    </label>
                    <input
                      type="text"
                      value={shippingInfo.postalCode}
                      onChange={(e) =>
                        setShippingInfo({ ...shippingInfo, postalCode: e.target.value })
                      }
                      className={`w-full px-4 py-3 bg-[#111111] border text-[#F5F5F5] placeholder-[#8E8E8E] focus:outline-none transition-colors ${
                        errors.postalCode ? "border-red-500" : "border-[#2A2A2A] focus:border-[#D4AF37]"
                      }`}
                    />
                    {errors.postalCode && (
                      <p className="mt-1 text-xs text-red-500">{errors.postalCode}</p>
                    )}
                  </div>
                </div>

                {/* Country */}
                <div>
                  <label className="block text-xs tracking-[0.2em] uppercase text-[#8E8E8E] mb-2">
                    Pays
                  </label>
                  <select
                    value={shippingInfo.country}
                    onChange={(e) =>
                      setShippingInfo({ ...shippingInfo, country: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-[#111111] border border-[#2A2A2A] text-[#F5F5F5] focus:border-[#D4AF37] focus:outline-none transition-colors"
                  >
                    <option value="France">France</option>
                    <option value="Belgique">Belgique</option>
                    <option value="Suisse">Suisse</option>
                    <option value="Luxembourg">Luxembourg</option>
                  </select>
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-xs tracking-[0.2em] uppercase text-[#8E8E8E] mb-2">
                    Téléphone *
                  </label>
                  <input
                    type="tel"
                    value={shippingInfo.phone}
                    onChange={(e) =>
                      setShippingInfo({ ...shippingInfo, phone: e.target.value })
                    }
                    className={`w-full px-4 py-3 bg-[#111111] border text-[#F5F5F5] placeholder-[#8E8E8E] focus:outline-none transition-colors ${
                      errors.phone ? "border-red-500" : "border-[#2A2A2A] focus:border-[#D4AF37]"
                    }`}
                    placeholder="+33 6 00 00 00 00"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-red-500">{errors.phone}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-[#D4AF37] text-[#0A0A0A] text-sm tracking-[0.2em] uppercase font-medium hover:bg-[#F5F5F5] transition-colors"
                >
                  Continuer vers le paiement
                </button>
              </form>
            )}

            {step === "payment" && (
              <form onSubmit={handlePaymentSubmit} className="space-y-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-light text-[#F5F5F5]">Paiement</h2>
                  <button
                    type="button"
                    onClick={() => setStep("shipping")}
                    className="text-xs text-[#8E8E8E] hover:text-[#D4AF37] transition-colors"
                  >
                    Modifier la livraison
                  </button>
                </div>

                {/* Shipping summary */}
                <div className="glass p-4 mb-6">
                  <p className="text-xs text-[#8E8E8E] mb-1">Livraison à</p>
                  <p className="text-sm text-[#F5F5F5]">
                    {shippingInfo.firstName} {shippingInfo.lastName}
                  </p>
                  <p className="text-sm text-[#8E8E8E]">
                    {shippingInfo.address}, {shippingInfo.postalCode} {shippingInfo.city}
                  </p>
                </div>

                {/* Card Number */}
                <div>
                  <label className="block text-xs tracking-[0.2em] uppercase text-[#8E8E8E] mb-2">
                    Numéro de carte *
                  </label>
                  <input
                    type="text"
                    value={paymentInfo.cardNumber}
                    onChange={(e) =>
                      setPaymentInfo({
                        ...paymentInfo,
                        cardNumber: formatCardNumber(e.target.value),
                      })
                    }
                    maxLength={19}
                    className={`w-full px-4 py-3 bg-[#111111] border text-[#F5F5F5] placeholder-[#8E8E8E] focus:outline-none transition-colors ${
                      errors.cardNumber ? "border-red-500" : "border-[#2A2A2A] focus:border-[#D4AF37]"
                    }`}
                    placeholder="1234 5678 9012 3456"
                  />
                  {errors.cardNumber && (
                    <p className="mt-1 text-xs text-red-500">{errors.cardNumber}</p>
                  )}
                </div>

                {/* Card Name */}
                <div>
                  <label className="block text-xs tracking-[0.2em] uppercase text-[#8E8E8E] mb-2">
                    Nom du titulaire *
                  </label>
                  <input
                    type="text"
                    value={paymentInfo.cardName}
                    onChange={(e) =>
                      setPaymentInfo({ ...paymentInfo, cardName: e.target.value.toUpperCase() })
                    }
                    className={`w-full px-4 py-3 bg-[#111111] border text-[#F5F5F5] placeholder-[#8E8E8E] focus:outline-none transition-colors ${
                      errors.cardName ? "border-red-500" : "border-[#2A2A2A] focus:border-[#D4AF37]"
                    }`}
                    placeholder="JEAN DUPONT"
                  />
                  {errors.cardName && (
                    <p className="mt-1 text-xs text-red-500">{errors.cardName}</p>
                  )}
                </div>

                {/* Expiry / CVC */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs tracking-[0.2em] uppercase text-[#8E8E8E] mb-2">
                      Date d&apos;expiration *
                    </label>
                    <input
                      type="text"
                      value={paymentInfo.expiry}
                      onChange={(e) =>
                        setPaymentInfo({
                          ...paymentInfo,
                          expiry: formatExpiry(e.target.value),
                        })
                      }
                      maxLength={5}
                      className={`w-full px-4 py-3 bg-[#111111] border text-[#F5F5F5] placeholder-[#8E8E8E] focus:outline-none transition-colors ${
                        errors.expiry ? "border-red-500" : "border-[#2A2A2A] focus:border-[#D4AF37]"
                      }`}
                      placeholder="MM/YY"
                    />
                    {errors.expiry && (
                      <p className="mt-1 text-xs text-red-500">{errors.expiry}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-xs tracking-[0.2em] uppercase text-[#8E8E8E] mb-2">
                      CVC *
                    </label>
                    <input
                      type="text"
                      value={paymentInfo.cvc}
                      onChange={(e) =>
                        setPaymentInfo({
                          ...paymentInfo,
                          cvc: e.target.value.replace(/\D/g, "").slice(0, 4),
                        })
                      }
                      maxLength={4}
                      className={`w-full px-4 py-3 bg-[#111111] border text-[#F5F5F5] placeholder-[#8E8E8E] focus:outline-none transition-colors ${
                        errors.cvc ? "border-red-500" : "border-[#2A2A2A] focus:border-[#D4AF37]"
                      }`}
                      placeholder="123"
                    />
                    {errors.cvc && (
                      <p className="mt-1 text-xs text-red-500">{errors.cvc}</p>
                    )}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full py-4 bg-[#D4AF37] text-[#0A0A0A] text-sm tracking-[0.2em] uppercase font-medium hover:bg-[#F5F5F5] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                >
                  {isProcessing ? (
                    <>
                      <svg
                        className="animate-spin h-5 w-5"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                      </svg>
                      Traitement en cours...
                    </>
                  ) : (
                    `Payer ${total} €`
                  )}
                </button>

                <p className="text-xs text-[#8E8E8E] text-center flex items-center justify-center gap-2">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                  Paiement sécurisé et crypté
                </p>
              </form>
            )}
          </div>

          {/* Order Summary */}
          <div>
            <div className="glass p-8 sticky top-8">
              <h2 className="text-sm tracking-[0.3em] uppercase text-[#F5F5F5] mb-8">
                Votre commande
              </h2>

              {/* Items */}
              <div className="space-y-4 pb-6 border-b border-[#2A2A2A]">
                {items.map((item, index) => (
                  <div
                    key={`${item.id}-${item.size}-${index}`}
                    className="flex gap-4"
                  >
                    <div className="relative w-16 h-20 bg-[#111111] shrink-0">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                      <div className="absolute -top-2 -right-2 w-5 h-5 bg-[#D4AF37] text-[#0A0A0A] text-xs flex items-center justify-center">
                        {item.quantity}
                      </div>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-[#F5F5F5]">{item.name}</p>
                      {item.size && (
                        <p className="text-xs text-[#8E8E8E]">Taille: {item.size}</p>
                      )}
                    </div>
                    <p className="text-sm text-[#F5F5F5]">
                      {item.price * item.quantity} €
                    </p>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="space-y-3 py-6 border-b border-[#2A2A2A]">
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
              </div>

              <div className="flex justify-between pt-6">
                <span className="text-[#F5F5F5]">Total</span>
                <span className="text-xl text-[#D4AF37]">{total} €</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
