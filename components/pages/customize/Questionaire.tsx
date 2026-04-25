"use client";
import { CustomizedProduct } from "@/interfaces/Product";
import CategorySelection from "../../forms/CategorySelection";
import InspirationForm from "../../forms/InspirationForm";
import WallPaintsForm from "../../forms/WallPaintsForm";
import { useState } from "react";

type QuestionaireProps = {
  currentStep: number;
  setCurrentStep: React.Dispatch<React.SetStateAction<number>>;
  formAnimation: string;
  setFormAnimation: React.Dispatch<React.SetStateAction<string>>;
};

function Questionaire({ currentStep, setCurrentStep, formAnimation, setFormAnimation }: QuestionaireProps) {
  const [product, setProduct] = useState<CustomizedProduct | null>(null);

  return (
    <div className="relative min-h-[calc(100dvh-(565px))] sm:min-h-[calc(100dvh-(605px))] w-full flex flex-col justify-center items-center gap-4">
      <div className="w-full flex flex-col gap-4 max-w-[400px] py-6">
        {currentStep === 0 && (
          <CategorySelection
            formAnimation={formAnimation}
            setFormAnimation={setFormAnimation}
            setCurrentStep={setCurrentStep}
            product={product}
            setProduct={setProduct}
          />
        )}
        {currentStep === 1 && product?.category === "wall-paints" && (
          <WallPaintsForm
            product={product}
            setProduct={setProduct}
            formAnimation={formAnimation}
            setFormAnimation={setFormAnimation}
            setCurrentStep={setCurrentStep}
          />
        )}
        {currentStep === 2 && (
          <InspirationForm
            product={product}
            setProduct={setProduct}
            formAnimation={formAnimation}
            setFormAnimation={setFormAnimation}
            setCurrentStep={setCurrentStep}
          />
        )}
      </div>
    </div>
  );
}

export default Questionaire;
