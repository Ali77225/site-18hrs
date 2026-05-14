"use client"

import Image from "next/image"

export function StorySection() {
  return (
    <section id="histoire" className="relative py-32 bg-[#0A0A0A] overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 tech-grid opacity-30" />
      
      {/* Main Content */}
      <div className="relative max-w-[1800px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="mb-20 max-w-3xl">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-[1px] bg-[#D4AF37]" />
            <span className="text-[#D4AF37] text-xs tracking-[0.4em] uppercase">
              L&apos;Histoire
            </span>
          </div>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-light tracking-tight text-[#F5F5F5] leading-tight">
            De l&apos;Ombre
            <br />
            <span className="text-[#8E8E8E]">à la Lumière</span>
          </h2>
        </div>

        {/* Story Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Timeline - Left */}
          <div className="lg:col-span-4">
            <div className="sticky top-32">
              {/* Year Marker */}
              <div className="relative">
                <span className="text-[80px] sm:text-[120px] md:text-[180px] font-light text-[#1A1A1A] leading-none">
                  84
                </span>
                <span className="absolute top-2 sm:top-4 left-0 text-[#D4AF37] text-[10px] sm:text-xs tracking-[0.4em] uppercase">
                  Décembre
                </span>
              </div>
              
              {/* Timeline Events */}
              <div className="mt-12 space-y-8 border-l border-[#2A2A2A] pl-6">
                <div className="relative">
                  <div className="absolute -left-[25px] w-3 h-3 bg-[#D4AF37]" />
                  <p className="text-[#D4AF37] text-xs tracking-wider mb-1">2H00</p>
                  <p className="text-[#F5F5F5] text-sm">Le départ</p>
                  <p className="text-[#8E8E8E] text-xs mt-1">Montagnes turques</p>
                </div>
                
                <div className="relative">
                  <div className="absolute -left-[25px] w-3 h-3 border border-[#8E8E8E]" />
                  <p className="text-[#8E8E8E] text-xs tracking-wider mb-1">08H00</p>
                  <p className="text-[#F5F5F5] text-sm">La traversée</p>
                  <p className="text-[#8E8E8E] text-xs mt-1">-45°C, blizzard</p>
                </div>
                
                <div className="relative">
                  <div className="absolute -left-[25px] w-3 h-3 border border-[#8E8E8E]" />
                  <p className="text-[#8E8E8E] text-xs tracking-wider mb-1">14H00</p>
                  <p className="text-[#F5F5F5] text-sm">La frontière</p>
                  <p className="text-[#8E8E8E] text-xs mt-1">Passage clandestin</p>
                </div>
                
                <div className="relative">
                  <div className="absolute -left-[25px] w-3 h-3 bg-[#D4AF37]" />
                  <p className="text-[#D4AF37] text-xs tracking-wider mb-1">20H00</p>
                  <p className="text-[#F5F5F5] text-sm">L&apos;arrivée</p>
                  <p className="text-[#8E8E8E] text-xs mt-1">18 heures plus tard</p>
                </div>
              </div>
            </div>
          </div>

          {/* Main Story Content - Right */}
          <div className="lg:col-span-8">
            {/* Quote Block */}
            <blockquote className="text-2xl md:text-3xl lg:text-4xl font-light text-[#F5F5F5] leading-relaxed mb-16 border-l-2 border-[#D4AF37] pl-8">
              &ldquo;Dans le froid mordant des montagnes, seule la chaleur du corps
              devient ressource de survie. 18 heures de marche pour atteindre
              la liberté.&rdquo;
            </blockquote>

            {/* Story Text */}
            <div className="space-y-8 text-[#8E8E8E] leading-relaxed">
              <p>
                En décembre 1984, une famille entreprend une traversée clandestine 
                à travers les montagnes gelées de Turquie. 18 heures de marche dans 
                des conditions extrêmes, à -45°C, à travers le blizzard et l&apos;obscurité.
              </p>
              
              <p>
                Cette histoire de résilience et d&apos;exil est devenue le fondement de 
                la marque 18HRS. Chaque vêtement de la collection NOCTURNE 84 porte 
                en lui les codes de cette traversée : résistance au froid, discrétion, 
                fonctionnalité absolue.
              </p>
              
              <p>
                Les codes techniques intégrés dans chaque pièce racontent cette histoire : 
                CODE 01 marque l&apos;heure du départ (2H00), CODE 03 évoque la peau comme 
                dernière protection, CODE 05 symbolise le feu intérieur qui maintient 
                en vie.
              </p>
            </div>

            {/* Image Grid */}
            <div className="grid grid-cols-2 gap-4 mt-16">
              <div className="aspect-square relative overflow-hidden">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/collant_thermique.png-8aVY16omvE578jmMkCoWG3rea8bTPj.jpeg"
                  alt="Technical Detail"
                  fill
                  loading="lazy"
                  quality={60}
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover grayscale hover:grayscale-0 transition-[filter] duration-500"
                />
              </div>
              <div className="aspect-square relative overflow-hidden mt-8 md:mt-12">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/pantalon_de_randonn%C3%A9e-dJFHBvXxYrQ7jmNOqe0GrmZyPDoXaz.png"
                  alt="Technical Detail"
                  fill
                  loading="lazy"
                  quality={60}
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover grayscale hover:grayscale-0 transition-[filter] duration-500"
                />
              </div>
            </div>

            {/* Values */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 pt-16 border-t border-[#2A2A2A]">
              <div>
                <p className="text-[#D4AF37] text-4xl font-light mb-2">Résilience</p>
                <p className="text-[#8E8E8E] text-sm">
                  Née de l&apos;adversité, forgée pour durer
                </p>
              </div>
              <div>
                <p className="text-[#D4AF37] text-4xl font-light mb-2">Mémoire</p>
                <p className="text-[#8E8E8E] text-sm">
                  Chaque code raconte une partie de l&apos;histoire
                </p>
              </div>
              <div>
                <p className="text-[#D4AF37] text-4xl font-light mb-2">Liberté</p>
                <p className="text-[#8E8E8E] text-sm">
                  Le voyage vers un nouveau départ
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
