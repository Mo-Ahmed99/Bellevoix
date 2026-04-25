"use client";
import { TypeAnimation } from "react-type-animation";

function Animation() {
  return (
    <div className="absolute inset-0 bg-linear-to-b from-black/60 to-black/40 w-full h-full flex flex-col justify-center items-center px-1">
      <TypeAnimation
        className="text-orange text-[16px] min-[425px]:text-[20px] min-[550px]:text-[24px] md:text-[32px] lg:text-[48px] text-center font-playfair font-medium"
        sequence={[
          // Same substring at the start will only be typed out once, initially
          "we transform walls into stunning expressions of art with our luxurious handmade drawings.".toUpperCase(),
          1000, // wait 1s before replacing "Mice" with "Hamsters"
          "we craft timeless wooden ship models that turn any space into a voyage of elegance and history.".toUpperCase(),
          1000,
          "we create unique handmade accessories that transform everyday moments into stylish statements".toUpperCase(),
          1000,
        ]}
        wrapper="span"
        speed={50}
        style={{ display: "inline-block" }}
        repeat={Infinity}
      />
    </div>
  );
}

export default Animation;
