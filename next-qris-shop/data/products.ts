// data/products.ts
export type Product = {
  id: string;
  name: string;
  price: number;      // dalam IDR
  description: string;
  image: string;      // URL atau /public/...
};

export const products: Product[] = [
  {
    id: "template-landing",
    name: "Template Landing Page",
    price: 50000,
    description: "Template landing page modern (Next.js + Tailwind).",
    image: "/images/landing.png",
  },
  {
    id: "template-portfolio",
    name: "Template Portfolio",
    price: 45000,
    description: "Portfolio elegan untuk personal branding.",
    image: "/images/portfolio.png",
  },
  {
    id: "template-shop",
    name: "Template Mini Shop",
    price: 60000,
    description: "Mini e-commerce dengan cart sederhana.",
    image: "/images/shop.png",
  },
  {
    id: "template-sampel1",
    name: "Template Landing Page",
    price: 50000,
    description: "Template landing page modern (Next.js + Tailwind).",
    image: "/images/landing.png",
  },
  {
    id: "template-sampel2",
    name: "Template Portfolio",
    price: 45000,
    description: "Portfolio elegan untuk personal branding.",
    image: "/images/portfolio.png",
  },
  {
    id: "template-sampel3",
    name: "Template Mini Shop",
    price: 60000,
    description: "Mini e-commerce dengan cart sederhana.",
    image: "/images/shop.png",
  },
];
