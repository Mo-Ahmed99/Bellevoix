import { StaticImageData } from "next/image";

export interface Product {
  id: number;
  slug: string;
  image: StaticImageData;
  gallery: StaticImageData[];
  name: string;
  description: string;
  price: number;
  category: string;
  discountedPrice?: number;
  percentage?: number;
}

export interface CustomizedProduct {
  category: string;
  features: {
    material?: string;
    size?: string;
    colorsType?: string;
  };
  inspirationImages?: string[];
}
