import Image from "next/image";
import main_banner from "@/public/assets/main_banner.png";
import Animation from "./Animation";

export default function HomeBanner() {
  return (
    <div className="relative w-full">
      <Image className="w-full max-h-[700px]" src={main_banner} alt="BelleVoix Banner" />
      <Animation />
    </div>
  );
}
