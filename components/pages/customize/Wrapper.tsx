"use client";
import React, { useState } from "react";
import InteractiveSteps from "./InteractiveSteps";
import Questionaire from "./Questionaire";

function CustomizeWrapper() {
  const [currentStep, setCurrentStep] = useState(0);
  const [formAnimation, setFormAnimation] = useState("slide-in-form");

  return (
    <div className="w-full flex flex-col">
      <InteractiveSteps setFormAnimation={setFormAnimation} currentStep={currentStep} setCurrentStep={setCurrentStep} />
      <Questionaire formAnimation={formAnimation} setFormAnimation={setFormAnimation} currentStep={currentStep} setCurrentStep={setCurrentStep} />
    </div>
  );
}

export default CustomizeWrapper;
