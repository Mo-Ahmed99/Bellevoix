import { StaticImageData } from "next/image";

export interface Category {
  name: string;
  image: StaticImageData;
  description: string;
  slug: string;
}
