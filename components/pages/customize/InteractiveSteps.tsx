"use client";

import { Button } from "@/components/common/shadcn/Button";
import { Separator } from "@/components/common/shadcn/Separator";

export default function InteractiveSteps({
  currentStep,
  setCurrentStep,
  setFormAnimation,
}: {
  currentStep: number;
  setCurrentStep: React.Dispatch<React.SetStateAction<number>>;
  setFormAnimation: React.Dispatch<React.SetStateAction<string>>;
}) {
  const steps = [
    {
      icon: <span className="icon-[iconamoon--category] text-white  w-[20px] h-[20px] md:w-[25px] md:h-[25px]"></span>,
      title: "1- Select One Of Our Categories",
      description: `Let us know what you are looking for and what suits your taste and space.`,
    },
    {
      icon: <span className="icon-[streamline-freehand--design-tool-brush-ruler] text-white  w-[20px] h-[20px] md:w-[25px] md:h-[25px]"></span>,
      title: "2- Tailor Your Product",
      description: `We will guide you through options tailored to your vision - and start creating your custom piece.`,
    },
    {
      icon: <span className="icon-[mdi--favourite-border] text-white  w-[20px] h-[20px] md:w-[25px] md:h-[25px]"></span>,
      title: "3- Upload Your Inspiration (Optional)",
      description: `Share photos of your room, colors, materials, or anything that inspires your style.`,
    },
  ];
  const getBarWidth = () => {
    switch (currentStep) {
      case 0:
        return "";
      case 1:
        return "w-1/2";
      case 2:
        return "w-full";
    }
  };
  return (
    <div className="w-full flex flex-col items-start gap-12">
      <div className="relative w-full flex flex-row justify-between items-center">
        {steps.map((step, index) => (
          <div key={index} className="flex flex-col items-center gap-2 z-3 cursor-pointer">
            <div
              className={`w-[40px] h-[40px] md:w-[50px] md:h-[50px] ${
                index <= currentStep ? "bg-primary" : "bg-gray-400"
              } rounded-full flex flex-row justify-center items-center`}
            >
              {step.icon}
            </div>
            <span className="w-full text-[13px] sm:text-[16px] font-medium text-center top-[100%] text-nowrap">Step {index + 1}</span>
          </div>
        ))}
        <div className={`bg-primary ${getBarWidth()} h-1 absolute top-[30%] z-2`}></div>
        <div className={`bg-gray-400 w-full h-1 absolute top-[30%] z-1`}></div>
      </div>
      <div className="w-full flex flex-col gap-4">
        <div className="flex flex-row items-center gap-2">
          <Button
            title="Go Back"
            disabled={currentStep === 0}
            onClick={() => {
              if (currentStep > 0) {
                setCurrentStep((prev) => prev - 1);
                setFormAnimation("slide-out-form");
              }
            }}
            className="rounded-full p-1.5"
            variant="outline"
          >
            <span className="icon-[mdi--arrow-back] w-[20px] h-[20px] cursor-pointer"></span>
          </Button>
          <span className=" text-[16px] min-[400px]:text-[20px] sm:text-[24px] font-medium">{steps[currentStep].title}</span>
        </div>
        <Separator />
      </div>
    </div>
  );
}
