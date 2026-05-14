import dynamic from "next/dynamic"
import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"

// Lazy load sections below the fold
const ProductSection = dynamic(() => import("@/components/product-section").then(mod => ({ default: mod.ProductSection })), {
  loading: () => <div className="min-h-screen bg-[#0A0A0A]" />,
})

const StorySection = dynamic(() => import("@/components/story-section").then(mod => ({ default: mod.StorySection })), {
  loading: () => <div className="min-h-[50vh] bg-[#0A0A0A]" />,
})

const CodesSection = dynamic(() => import("@/components/codes-section").then(mod => ({ default: mod.CodesSection })), {
  loading: () => <div className="min-h-[50vh] bg-[#0A0A0A]" />,
})

const Footer = dynamic(() => import("@/components/footer").then(mod => ({ default: mod.Footer })), {
  loading: () => <div className="h-64 bg-[#0A0A0A]" />,
})

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0A0A0A]">
      <Navigation />
      <HeroSection />
      <ProductSection />
      <StorySection />
      <CodesSection />
      <Footer />
    </main>
  )
}
