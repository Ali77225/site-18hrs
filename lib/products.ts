export interface TechCode {
  code: string
  title: string
  description: string
}

export interface ColorVariant {
  id: string
  name: string
  colorCode: string
  image: string
}

export interface Product {
  id: string
  name: string
  subtitle: string
  price: number
  originalPrice?: number
  image: string
  images?: string[]
  colorVariants?: ColorVariant[]
  techCodes: TechCode[]
  materials: string[]
  description: string
  sizes: string[]
  stock: number
}

export const products: Product[] = [
  {
    id: "doudoune-transit",
    name: "DOUDOUNE TRANSIT",
    subtitle: "18HRS - NOCTURNE 84",
    price: 1380,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/doudoune.png-jEt3BFTIVViBCwiakk9CtX5Ajgtb3R.jpeg",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/doudoune.png-jEt3BFTIVViBCwiakk9CtX5Ajgtb3R.jpeg",
    ],
    colorVariants: [
      {
        id: "marron-nuit",
        name: "Marron Nuit",
        colorCode: "#3D2B1F",
        image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/doudoune.png-jEt3BFTIVViBCwiakk9CtX5Ajgtb3R.jpeg",
      },
      {
        id: "stealth-onyx",
        name: "Stealth Onyx",
        colorCode: "#1A1A1A",
        image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-pnqU8agTMTLG83LvYjmbvYU7XpUQUl.png",
      },
      {
        id: "tactical-olive",
        name: "Tactical Olive",
        colorCode: "#556B2F",
        image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image.png-glF6od53oy3GObTVuVvvHxrqyM75f9.jpeg",
      },
      {
        id: "deep-navy",
        name: "Deep Navy",
        colorCode: "#1C2331",
        image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-bR9nxfMKidMQRsQO0Xq5CjnineU5Cp.png",
      },
    ],
    techCodes: [
      {
        code: "CODE 04",
        title: "Nylon Ripstop Haute Densité",
        description: "Couture Brisée - Résistance maximale aux conditions extrêmes",
      },
      {
        code: "CODE 01",
        title: "Fermeture Gravée",
        description: "Tirette robuste personnalisée avec marquage 2H00",
      },
      {
        code: "CODE 07",
        title: "Col Carbonisé",
        description: "Col discret marron, effet thermique brûlé - Signature Nuit",
      },
    ],
    materials: ["Nylon Ripstop", "Duvet Recyclé", "Haute Densité"],
    description: "Inspiré des conditions de froid intense, montagnes turques décembre 1984. Symbole de résilience et d'exil. Positionnement Haute-Gamme. Cette doudoune technique offre une protection optimale contre les températures extrêmes tout en conservant une silhouette élégante et moderne.",
    sizes: ["XS", "S", "M", "L", "XL"],
    stock: 15,
  },
  {
    id: "pantalon-passage",
    name: "PANTALON PASSAGE",
    subtitle: "18HRS - NOCTURNE 84",
    price: 195,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/pantalon_de_randonn%C3%A9e-dJFHBvXxYrQ7jmNOqe0GrmZyPDoXaz.png",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/pantalon_de_randonn%C3%A9e-dJFHBvXxYrQ7jmNOqe0GrmZyPDoXaz.png",
    ],
    colorVariants: [
      {
        id: "gris-montagne",
        name: "Gris Montagne",
        colorCode: "#4A4A4A",
        image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/pantalon_de_randonn%C3%A9e-dJFHBvXxYrQ7jmNOqe0GrmZyPDoXaz.png",
      },
      {
        id: "shadow-runner",
        name: "Shadow Runner",
        colorCode: "#1A1A1A",
        image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image.png-LAXFOYadLT0KjeuBgWZJWeTEEfau5u.jpeg",
      },
      {
        id: "navy-operative",
        name: "Navy Operative",
        colorCode: "#1C2541",
        image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image.png-N9uelGBohQOtQcrkOAnxoLIeaxVItI.jpeg",
      },
      {
        id: "wilderness-guard",
        name: "Wilderness Guard",
        colorCode: "#4A5D23",
        image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image.png-CfhSLdiYGBnKOPw6XbOsqOhL6m4Mgk.jpeg",
      },
    ],
    techCodes: [
      {
        code: "CODE 04",
        title: "La Couture Brisée",
        description: "Design technique asymétrique pour liberté de mouvement",
      },
      {
        code: "CODE 02",
        title: "La Frontière",
        description: "Détails de finition inspirés du passage de frontières",
      },
      {
        code: "CODE 06",
        title: "Le Sol",
        description: "Renforts aux genoux inspirés du terrain rocheux",
      },
    ],
    materials: ["Nylon Ripstop", "Gris Montagne", "Split Mountain"],
    description: "Leader produit de la collection. Nylon Ripstop Haute Densité, couleur Gris Montagne. Profond Noir Nuit pour les détails. Conçu pour offrir une liberté de mouvement maximale tout en résistant aux conditions les plus difficiles.",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    stock: 22,
  },
  {
    id: "collant-veille",
    name: "COLLANT VEILLE",
    subtitle: "18HRS - NOCTURNE 84",
    price: 89,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/collant_thermique.png-8aVY16omvE578jmMkCoWG3rea8bTPj.jpeg",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/collant_thermique.png-8aVY16omvE578jmMkCoWG3rea8bTPj.jpeg",
    ],
    techCodes: [
      {
        code: "CODE 01",
        title: "2H00 - L'Heure du Départ",
        description: "Gravée en relief sur l'élastique de ceinture, face intérieure",
      },
      {
        code: "CODE 03",
        title: "La Peau",
        description: "Coutures plates intérieures thermo-soudées, zéro frottement, zéro bruit",
      },
      {
        code: "CODE 05",
        title: "Le Feu",
        description: "Fibres réfléchissantes intégrées dans la maille, brillant sous lumière nocturne",
      },
    ],
    materials: ["Polyamide Recyclé 80%", "Élasthanne 20%", "Grattage Polaire"],
    description: "Conçu pour rappeler la chaleur du corps comme unique ressource dans l'attente nocturne. Veille silencieuse. Corps en alerte. Ce collant thermique offre une isolation optimale tout en restant léger et confortable.",
    sizes: ["XS", "S", "M", "L", "XL"],
    stock: 35,
  },
  {
    id: "ensemble-code",
    name: "ENSEMBLE RENAISSANCE",
    subtitle: "18HRS - NOCTURNE 84",
    price: 195,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Nocturne%2084%20_ensemble-xIMO2MzlO8RqPuawUkQGVLThtaRQHx.png",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Nocturne%2084%20_ensemble-xIMO2MzlO8RqPuawUkQGVLThtaRQHx.png",
    ],
    colorVariants: [
      {
        id: "noir-or",
        name: "Noir & Or",
        colorCode: "#0A0A0A",
        image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Nocturne%2084%20_ensemble-xIMO2MzlO8RqPuawUkQGVLThtaRQHx.png",
      },
      {
        id: "imperial-wine",
        name: "Imperial Wine",
        colorCode: "#4A1C2B",
        image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-gPeNOk0LyLOveCVrdT7HQsK9dNkLNz.png",
      },
      {
        id: "obsidian-rose",
        name: "Obsidian Rose",
        colorCode: "#2D2D2D",
        image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-Bf1F7RQAE1r00r5Z3rLIN4UHeDAPYL.png",
      },
      {
        id: "desert-dune",
        name: "Desert Dune",
        colorCode: "#D4C4A8",
        image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-znv9a1MdifU8nF9gI5mZH3I4BgYbCS.png",
      },
    ],
    techCodes: [
      {
        code: "CODE 03-10",
        title: "Signature Or",
        description: "Broderie dorée du dromadaire - Symbole de l'endurance et de la traversée",
      },
      {
        code: "CODE 01",
        title: "Fermetures Dorées",
        description: "Zips personnalisés avec finition or sablé",
      },
    ],
    materials: ["Coton Premium", "Finitions Or", "Broderie Main"],
    description: "Sweat à capuche et pantalon coordonnés. Broderie signature du dromadaire en fil doré. Pièce lifestyle de la collection. Cet ensemble combine confort quotidien et détails luxueux pour un style distinctif.",
    sizes: ["S", "M", "L", "XL"],
    stock: 18,
  },
  {
    id: "softshell-abri",
    name: "K-WAY CAP",
    subtitle: "18HRS - NOCTURNE 84",
    price: 344,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-BsiApNQAFgU0c5ABOcl9MgDT0Xno96.png",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-BsiApNQAFgU0c5ABOcl9MgDT0Xno96.png",
    ],
    colorVariants: [
      {
        id: "navy-cap",
        name: "Navy Cap",
        colorCode: "#1C3A5F",
        image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-BsiApNQAFgU0c5ABOcl9MgDT0Xno96.png",
      },
      {
        id: "apex-amber",
        name: "Apex Amber",
        colorCode: "#E67E22",
        image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image.png-WZ9Ut7ocplm4rIJr9L1tSA3u3HEoQk.jpeg",
      },
      {
        id: "arctic-frost",
        name: "Arctic Frost",
        colorCode: "#E8E8E8",
        image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image.png-aS8T1uPcqadYQLIRTTsFA4npq0oy6n.jpeg",
      },
      {
        id: "urban-phantom",
        name: "Urban Phantom",
        colorCode: "#1A1A1A",
        image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image.png-BBUpru9Aofj9JJAsXfsnjfWRattK5e.jpeg",
      },
    ],
    techCodes: [
      {
        code: "CODE 08",
        title: "Membrane Imperméable",
        description: "Protection totale contre la pluie et le vent - Colonne d'eau 20000mm",
      },
      {
        code: "CODE 05",
        title: "Le Feu",
        description: "Logo flamme signature brodé sur la poitrine - Symbole de chaleur et survie",
      },
      {
        code: "CODE 09",
        title: "Bandes Réfléchissantes",
        description: "Visibilité nocturne optimale - Sécurité dans l'obscurité",
      },
    ],
    materials: ["Softshell 3 couches", "Membrane respirante", "Doublure polaire"],
    description: "Conçue pour les conditions urbaines extrêmes. La Softshell ABRI offre une protection imperméable totale tout en maintenant une respirabilité optimale. Le logo flamme rappelle que la chaleur corporelle est notre dernier refuge.",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    stock: 25,
  },
]

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id)
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.id === slug)
}
