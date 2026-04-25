import React from "react";

function Steps() {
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

  return (
    <div className="flex flex-col">
      {steps.map((step, index) => (
        <div key={index} className="relative flex flex-row items-start gap-2 h-[100px] min-[400px]:h-[80px] min-[500px]:h-[70px] md:h-[100px]">
          <div className="relative flex flex-row justify-center items-center">
            <div className="relative w-[30px] h-[30px] md:w-[50px] md:h-[50px] bg-primary rounded-full flex flex-row justify-center items-center z-2">
              {step.icon}
            </div>
            {index < steps.length - 1 && (
              <div className="bg-primary h-[100px] min-[400px]:h-[80px] min-[500px]:h-[70px] md:h-[100px] w-1 absolute top-[100%]"></div>
            )}
          </div>

          <div className="flex flex-col items-start">
            <span className="w-full text-[16px] sm:text-[20px] md:text-[24px] font-bold">{step.title}</span>
            <span className="w-full text-[14px] md:text-[16px]">{step.description}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Steps;
