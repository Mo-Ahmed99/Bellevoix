"use client";

import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/common/shadcn/Carousel";

import Autoplay from "embla-carousel-autoplay";
import SectionContainer from "../../layout/containers/SectionContainer";
import home_banner_1 from "@/public/assets/home_banner_1.png";
import home_banner_2 from "@/public/assets/home_banner_2.png";
import home_banner_3 from "@/public/assets/home_banner_3.png";
import CategoryCard from "./CategoryCard";

export default function HomeSlider() {
  const categories = [
    {
      name: "Wall Paints",
      description: `At Bellevoix, we transform walls into stunning expressions of art with our luxurious, handmade drawings. 
      Fueled by passion, each piece gives your space the beautiful voice it deserves. 
      Discover the elegance of personalized wall art that speaks volumes and elevates your home’s style.
      `,
      slug: "wall-paints",

      image: home_banner_1,
    },
    {
      name: "Ship Modeling",
      description: `
        At Bellevoix, we craft timeless wooden ship models that turn any space into a voyage of elegance and history.
        Driven by passion and precision, each model brings the beauty and spirit of the sea right to your home.
        Discover the art of handcrafted ship modeling—where every detail tells a story and elevates your collection.
      `,
      slug: "ship-modeling",

      image: home_banner_2,
    },
    {
      name: "Accessories",
      description: `
        At Bellevoix, we create unique handmade accessories that transform everyday moments into stylish statements.
        Infused with care and creativity, each piece adds a touch of charm and personality to your look.
        Experience the beauty of artisan-crafted accessories designed to inspire and elevate your everyday style.`,

      image: home_banner_3,
      slug: "accessories",
    },
  ];
  return (
    <SectionContainer backgroundColor="white">
      <h1 className="flex lg:hidden">Discover Our Categories</h1>
      <Carousel
        className="w-full flex flex-row justify-center items-center gap-2 !p-0 !m-0"
        opts={{
          align: "start",
          loop: true,
          active: true,
          breakpoints: {
            "(max-width: 1024px)": { loop: false },
          },
        }}
        plugins={[
          Autoplay({
            breakpoints: {
              "(max-width: 1024px)": { active: false },
            },
          }),
        ]}
      >
        <CarouselPrevious variant="default" />
        <CarouselContent className="!m-0 !p-0">
          {categories.map((category, index) => (
            <CarouselItem className="basis-1/2 sm:basis-1/3 mx-1  min-[500px]:mx-2 lg:basis-1/1 lg:!mx-0 !p-0" key={index}>
              <CategoryCard category={category} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselNext variant="default" />
      </Carousel>
    </SectionContainer>
  );
}
