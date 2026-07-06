// src/app/data/products.ts

export interface Product {
  name: string;
  image: string;
  description: string;
  features: string[];
  weights: string[];
}

export const productsData: Product[] = [
  {
    name: "PANDA Aquaproof",
    image: "/products/Aquaproof.png",
    description:
      "Premium liquid waterproofing membrane for roofs and decks with superior weather protection.",
    features: [
      "Easy application",
      "Weather resistant",
      "Flexible coating",
      "Long lasting",
      "UV resistant",
    ],
    weights: ["20kg"],
  },
  {
    name: "PANDA Skim Coat Indoor",
    image: "/products/SkimcoatIndoor.png",
    description:
      "Premium interior wall finishing solution for smooth, flawless surfaces.",
    features: [
      "Easy application",
      "Excellent adhesion",
      "Smooth finish",
      "Durable",
      "Quick drying",
    ],
    weights: ["20kg", "25kg"],
  },
  {
    name: "PANDA Skim Coat Indoor & Outdoor",
    image: "/products/skimcoatIndoorAndOutdoor.png",
    description:
      "Versatile wall finishing compound for both interior and exterior applications.",
    features: [
      "Versatile use",
      "Weather resistant",
      "Easy sanding",
      "Crack resistant",
      "Paintable",
    ],
    weights: ["20kg", "25kg"],
  },
  {
    name: "PANDA Skim Coat Outdoor",
    image: "/products/skimcoatOutdoor.png",
    description:
      "Durable exterior wall finishing compound for harsh weather conditions.",
    features: [
      "Weather resistant",
      "UV protected",
      "Durable finish",
      "Easy application",
      "Crack resistant",
    ],
    weights: ["20kg", "25kg"],
  },
  {
    name: "PANDA Tile Adhesive",
    image: "/products/tileAdhesive.png",
    description:
      "High-strength adhesive for all types of ceramic and porcelain tiles.",
    features: [
      "Superior bonding",
      "Water resistant",
      "Flexible",
      "Fast setting",
      "Non-slip",
    ],
    weights: ["20kg", "25kg"],
  },
  {
    name: "PANDA PT-K11 Waterproof Slurry",
    image: "/products/waterProofSlurry.png",
    description:
      "Advanced waterproofing solution for lasting protection against moisture and water ingress.",
    features: [
      "Crack resistant",
      "Elastic",
      "Breathable",
      "UV resistant",
      "Easy application",
    ],
    weights: ["20kg"],
  },
];

// Helper function to get a product by slug
export function getProductBySlug(slug: string): Product | undefined {
  return productsData.find(
    (product) => product.name.toLowerCase().replace(/\s+/g, "-") === slug,
  );
}

// Helper function to get all product slugs (for static generation)
export function getAllProductSlugs(): string[] {
  return productsData.map((product) =>
    product.name.toLowerCase().replace(/\s+/g, "-"),
  );
}
