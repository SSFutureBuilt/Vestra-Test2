export type Category = "Shirts" | "Knitwear" | "T-Shirts" | "Trousers";

export type Product = {
  slug: string;
  name: string;
  category: Category;
  color: string;
  price: number;
  compareAt?: number;
  image: string;
  tagline: string;
  description: string;
  details: string[];
  sizes: string[];
  bestSeller?: boolean;
};

export const CATEGORIES: Category[] = [
  "Shirts",
  "Knitwear",
  "T-Shirts",
  "Trousers",
];

export const products: Product[] = [
  {
    slug: "vanguard-chino-beige",
    name: "Vanguard Chino",
    category: "Trousers",
    color: "Beige",
    price: 49.97,
    compareAt: 85,
    image: "/images/beige-chino.jpg",
    tagline: "Smart, comfortable and built to move.",
    description:
      "A tapered stretch chino cut from a refined cotton-twill that holds its shape from morning to midnight. The Vanguard sits clean at the waist with a tailored leg that works as easily with loafers as it does with trainers.",
    details: [
      "97% cotton, 3% elastane stretch twill",
      "Tapered slim fit, mid-rise",
      "Hidden hook closure & belt loops",
      "Designed in Europe",
    ],
    sizes: ["28", "30", "32", "34", "36"],
    bestSeller: true,
  },
  {
    slug: "vanguard-chino-black",
    name: "Vanguard Chino",
    category: "Trousers",
    color: "Black",
    price: 49.97,
    compareAt: 85,
    image: "/images/black-chino.jpg",
    tagline: "The everyday trouser, perfected in black.",
    description:
      "The same precision-tapered Vanguard cut in a deep, true black. A versatile foundation piece engineered with just enough stretch to move with you through any occasion.",
    details: [
      "97% cotton, 3% elastane stretch twill",
      "Tapered slim fit, mid-rise",
      "Hidden hook closure & belt loops",
      "Designed in Europe",
    ],
    sizes: ["28", "30", "32", "34", "36"],
    bestSeller: true,
  },
  {
    slug: "prime-knit-polo",
    name: "Prime Knit Polo",
    category: "Knitwear",
    color: "Black",
    price: 39.97,
    compareAt: 60,
    image: "/images/prime-sweater.jpg",
    tagline: "Lightweight & breathable, for cool evenings.",
    description:
      "A fine-gauge knit polo with a quarter-zip collar that elevates any look. Soft, structured and endlessly wearable — layer it under tailoring or wear it on its own.",
    details: [
      "Fine-gauge cotton-modal blend",
      "Quarter-zip ribbed collar",
      "Slim, body-skimming fit",
      "Designed in Europe",
    ],
    sizes: ["S", "M", "L", "XL"],
    bestSeller: true,
  },
  {
    slug: "ocean-mariner-shirt",
    name: "Ocean Mariner Shirt",
    category: "Shirts",
    color: "Blue Stripe",
    price: 49.97,
    compareAt: 80,
    image: "/images/ocean-shirt.jpg",
    tagline: "Effortless style, premium feel.",
    description:
      "A crisp poplin shirt in a classic blue pinstripe with a cutaway collar. Tailored through the body for a sharp silhouette that transitions seamlessly from desk to dinner.",
    details: [
      "100% long-staple cotton poplin",
      "Cutaway collar, mother-of-pearl buttons",
      "Tailored fit",
      "Designed in Europe",
    ],
    sizes: ["S", "M", "L", "XL"],
    bestSeller: true,
  },
  {
    slug: "apex-t-shirt",
    name: "Apex T-Shirt",
    category: "T-Shirts",
    color: "White",
    price: 24.97,
    compareAt: 40,
    image: "/images/apex-tee.jpg",
    tagline: "The heavyweight tee, structured to last.",
    description:
      "A premium heavyweight crew-neck cut from dense compact cotton that keeps its structure wash after wash. The Apex is the building block of the modern wardrobe.",
    details: [
      "240gsm compact cotton jersey",
      "Reinforced ribbed neckline",
      "Structured regular fit",
      "Designed in Europe",
    ],
    sizes: ["S", "M", "L", "XL"],
  },
  {
    slug: "laguna-linen-shirt",
    name: "Laguna Linen Shirt",
    category: "Shirts",
    color: "Sand",
    price: 54.97,
    compareAt: 90,
    image: "/images/linen-shirt.jpg",
    tagline: "Your go-to for warmer days.",
    description:
      "A relaxed pure-linen overshirt in a natural sand tone. Breathable, lived-in and effortless — equally at home over a tee or buttoned for the evening.",
    details: [
      "100% European linen",
      "Single chest pocket",
      "Relaxed fit",
      "Designed in Europe",
    ],
    sizes: ["S", "M", "L", "XL"],
  },
  {
    slug: "ribbed-knit-vest",
    name: "Ribbed Knit Vest",
    category: "Knitwear",
    color: "Cream",
    price: 44.97,
    compareAt: 70,
    image: "/images/ribbed-vest.jpg",
    tagline: "Sculpted layers with rich texture.",
    description:
      "A ribbed sleeveless knit that adds depth to any look. Layer it over a crisp tee for an elevated take on off-duty dressing.",
    details: [
      "Ribbed cotton-blend knit",
      "Crew neckline, sleeveless",
      "Regular fit",
      "Designed in Europe",
    ],
    sizes: ["S", "M", "L", "XL"],
  },
  {
    slug: "merino-polo-olive",
    name: "Merino Polo",
    category: "Knitwear",
    color: "Olive",
    price: 59.97,
    compareAt: 95,
    image: "/images/merino-polo.jpg",
    tagline: "Refined knitwear in seasonal olive.",
    description:
      "A short-sleeve polo knitted from fine merino wool for natural temperature regulation and a luxuriously soft hand. A considered alternative to the everyday tee.",
    details: [
      "100% extra-fine merino wool",
      "Two-button placket",
      "Slim fit",
      "Designed in Europe",
    ],
    sizes: ["S", "M", "L", "XL"],
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getBestSellers(): Product[] {
  return products.filter((p) => p.bestSeller);
}

export function formatPrice(value: number): string {
  return `$${value.toFixed(2)}`;
}
