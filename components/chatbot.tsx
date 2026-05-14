"use client"

import { useState, useRef, useEffect, useCallback } from "react"
import Image from "next/image"
import Link from "next/link"

interface Message {
  id: string
  type: "user" | "bot"
  content: string
  links?: { text: string; href: string }[]
}

// FAQ Knowledge Base
const FAQ_DATA = {
  products: {
    keywords: ["produit", "article", "prix", "coût", "combien", "doudoune", "pantalon", "collant", "ensemble", "k-way", "veste"],
    response: `Voici nos produits de la collection NOCTURNE 84 :

• **DOUDOUNE TRANSIT** — 1380 €
• **PANTALON PASSAGE** — 195 €
• **COLLANT VEILLE** — 89 €
• **ENSEMBLE RENAISSANCE** — 195 €
• **K-WAY CAP** — 344 €

Chaque pièce est conçue avec des matériaux techniques haut de gamme.`,
    links: [{ text: "Voir la collection", href: "#collection" }]
  },
  delivery: {
    keywords: ["livraison", "délai", "expédition", "envoi", "recevoir", "combien de temps", "jours"],
    response: `**Délais de livraison :**

• Livraison standard : **3 jours ouvrés**
• Expédition sous 24h après validation de la commande
• Suivi de colis disponible par email

Vous recevrez un email avec le numéro de suivi dès l'expédition de votre commande.`
  },
  shipping_costs: {
    keywords: ["frais", "port", "gratuit", "coût livraison", "frais de livraison"],
    response: `**Frais de livraison :**

• Livraison standard : **15 €**
• **Livraison GRATUITE** à partir de **200 € d'achat**

Les frais sont calculés automatiquement dans votre panier.`
  },
  promo: {
    keywords: ["code", "promo", "réduction", "remise", "promotion", "coupon", "discount"],
    response: `**Codes promotionnels :**

• Des codes exclusifs sont distribués lors d'événements spéciaux et campagnes privées.
• **Avantage fidélité** : Pour toute commande supérieure à **5000 €**, vous recevez automatiquement un code promo de **10%** valable sur votre prochaine commande.

Inscrivez-vous à notre newsletter pour ne manquer aucune offre exclusive.`
  },
  returns: {
    keywords: ["retour", "rembours", "échange", "renvoyer", "annuler", "retourner"],
    response: `**Politique de retours :**

• Retours acceptés jusqu'à **7 jours** après réception
• Remboursement **intégral** sous 5 jours ouvrés après validation
• Produits dans leur état d'origine avec étiquettes

**Procédure de retour :**
1. Contactez notre service client
2. Recevez votre étiquette de retour prépayée
3. Déposez le colis en point relais
4. Remboursement dès réception et validation`
  },
  payment: {
    keywords: ["paiement", "payer", "carte", "visa", "mastercard", "sécurisé"],
    response: `**Moyens de paiement acceptés :**

• Carte bancaire (Visa, Mastercard, Amex)
• Paiement 100% sécurisé
• Cryptage SSL

Vos données bancaires ne sont jamais stockées sur nos serveurs.`
  },
  contact: {
    keywords: ["contact", "joindre", "email", "téléphone", "aide", "support"],
    response: `**Nous contacter :**

• Email : contact@18hrs.com
• Réponse sous 24h maximum
• Du lundi au vendredi, 9h-18h

Notre équipe est à votre disposition pour toute question.`
  },
  brand: {
    keywords: ["marque", "histoire", "18hrs", "nocturne", "84", "qui êtes", "concept"],
    response: `**18HRS — NOCTURNE 84**

Notre collection s'inspire des conditions extrêmes des montagnes turques en décembre 1984. Symbole de résilience et d'exil.

Chaque pièce porte les codes d'une histoire de survie : matériaux techniques, design fonctionnel, et détails significatifs.

"De l'Ombre à la Lumière" — c'est notre philosophie.`,
    links: [{ text: "Découvrir notre histoire", href: "#story" }]
  },
  sizes: {
    keywords: ["taille", "size", "guide", "mesure", "xs", "xl", "xxl"],
    response: `**Guide des tailles :**

Nos vêtements sont taillés normalement. En cas de doute, nous vous conseillons de prendre votre taille habituelle.

• XS : 34-36
• S : 36-38
• M : 38-40
• L : 40-42
• XL : 42-44
• XXL : 44-46

Pour les doudounes, vous pouvez prendre une taille au-dessus si vous souhaitez un fit plus large.`
  }
}

const WELCOME_MESSAGE: Message = {
  id: "welcome",
  type: "bot",
  content: `Bienvenue chez **18HRS** ! 👋

Je suis votre assistant virtuel. Comment puis-je vous aider ?

• Informations sur nos produits
• Livraison et suivi
• Retours et remboursements
• Codes promotionnels`,
  links: [{ text: "Voir la collection", href: "#collection" }]
}

const QUICK_REPLIES = [
  { text: "Voir les produits", query: "produits prix" },
  { text: "Délais de livraison", query: "livraison délai" },
  { text: "Frais de port", query: "frais livraison" },
  { text: "Retours", query: "retour remboursement" },
]

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([WELCOME_MESSAGE])
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [])

  useEffect(() => {
    scrollToBottom()
  }, [messages, scrollToBottom])

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])

  const findResponse = (query: string): { response: string; links?: { text: string; href: string }[] } => {
    const normalizedQuery = query.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    
    for (const [, data] of Object.entries(FAQ_DATA)) {
      for (const keyword of data.keywords) {
        const normalizedKeyword = keyword.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
        if (normalizedQuery.includes(normalizedKeyword)) {
          return { response: data.response, links: data.links }
        }
      }
    }

    return {
      response: `Je n'ai pas trouvé d'information précise sur votre demande. Voici ce que je peux vous aider avec :

• **Produits** — prix et détails de la collection
• **Livraison** — délais et frais
• **Retours** — politique de remboursement
• **Codes promo** — offres spéciales

Vous pouvez aussi nous contacter directement à contact@18hrs.com`
    }
  }

  const handleSend = async (text?: string) => {
    const messageText = text || input.trim()
    if (!messageText) return

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: messageText
    }

    setMessages(prev => [...prev, userMessage])
    setInput("")
    setIsTyping(true)

    // Simulate typing delay
    await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 400))

    const { response, links } = findResponse(messageText)
    
    const botMessage: Message = {
      id: (Date.now() + 1).toString(),
      type: "bot",
      content: response,
      links
    }

    setIsTyping(false)
    setMessages(prev => [...prev, botMessage])
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const formatMessage = (content: string) => {
    return content
      .replace(/\*\*(.*?)\*\*/g, '<strong class="text-[#D4AF37]">$1</strong>')
      .replace(/\n/g, '<br />')
      .replace(/• /g, '<span class="text-[#D4AF37]">•</span> ')
  }

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full shadow-2xl transition-all duration-300 overflow-hidden ${
          isOpen ? "scale-0 opacity-0" : "scale-100 opacity-100 hover:scale-110"
        }`}
        aria-label="Ouvrir le chat"
      >
        <Image
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-lVokwh1sutxVc4jX0yUPDOywr3wDFi.png"
          alt="Assistant 18HRS"
          fill
          className="object-cover"
        />
        {/* Notification Pulse */}
        <span className="absolute top-0 right-0 w-4 h-4 bg-[#D4AF37] rounded-full animate-pulse" />
      </button>

      {/* Chat Window */}
      <div
        className={`fixed bottom-6 right-6 z-50 w-[380px] max-w-[calc(100vw-48px)] h-[600px] max-h-[calc(100vh-100px)] bg-[#0A0A0A] border border-[#2A2A2A] shadow-2xl flex flex-col transition-all duration-300 origin-bottom-right ${
          isOpen ? "scale-100 opacity-100" : "scale-0 opacity-0 pointer-events-none"
        }`}
      >
        {/* Header */}
        <div className="flex items-center gap-3 p-4 border-b border-[#2A2A2A] bg-[#111111]">
          <div className="relative w-10 h-10 rounded-full overflow-hidden border border-[#D4AF37]">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-lVokwh1sutxVc4jX0yUPDOywr3wDFi.png"
              alt="Assistant"
              fill
              className="object-cover"
            />
          </div>
          <div className="flex-1">
            <h3 className="text-sm font-medium text-[#F5F5F5]">Assistant 18HRS</h3>
            <p className="text-xs text-[#D4AF37] flex items-center gap-1">
              <span className="w-2 h-2 bg-[#D4AF37] rounded-full animate-pulse" />
              En ligne
            </p>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="w-8 h-8 flex items-center justify-center text-[#8E8E8E] hover:text-[#F5F5F5] transition-colors"
            aria-label="Fermer le chat"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[85%] px-4 py-3 ${
                  message.type === "user"
                    ? "bg-[#D4AF37] text-[#0A0A0A]"
                    : "bg-[#1A1A1A] text-[#F5F5F5] border border-[#2A2A2A]"
                }`}
              >
                <p 
                  className="text-sm leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: formatMessage(message.content) }}
                />
                {message.links && message.links.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {message.links.map((link, i) => (
                      <Link
                        key={i}
                        href={link.href}
                        onClick={() => setIsOpen(false)}
                        className="text-xs px-3 py-1.5 border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0A0A0A] transition-colors"
                      >
                        {link.text}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}

          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-[#1A1A1A] border border-[#2A2A2A] px-4 py-3">
                <div className="flex gap-1">
                  <span className="w-2 h-2 bg-[#D4AF37] rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                  <span className="w-2 h-2 bg-[#D4AF37] rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                  <span className="w-2 h-2 bg-[#D4AF37] rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Replies */}
        {messages.length <= 2 && (
          <div className="px-4 pb-2">
            <div className="flex flex-wrap gap-2">
              {QUICK_REPLIES.map((reply, i) => (
                <button
                  key={i}
                  onClick={() => handleSend(reply.query)}
                  className="text-xs px-3 py-1.5 border border-[#3A3A3A] text-[#8E8E8E] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
                >
                  {reply.text}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <div className="p-4 border-t border-[#2A2A2A] bg-[#111111]">
          <div className="flex gap-2">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Posez votre question..."
              className="flex-1 px-4 py-3 bg-[#0A0A0A] border border-[#2A2A2A] text-[#F5F5F5] text-sm placeholder-[#8E8E8E] focus:border-[#D4AF37] focus:outline-none transition-colors"
            />
            <button
              onClick={() => handleSend()}
              disabled={!input.trim()}
              className="w-12 h-12 bg-[#D4AF37] text-[#0A0A0A] flex items-center justify-center hover:bg-[#F5F5F5] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
