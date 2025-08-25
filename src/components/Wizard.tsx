import React, { useState } from 'react';
import { Stepper } from './Stepper';

type WizardProps = {
  steps: { label: string; content: React.ReactNode }[];
};

export const Wizard: React.FC<WizardProps> = ({ steps }) => {
  const [currentStep, setCurrentStep] = useState(0);

  const handleNext = () => {
    setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
  };

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  };

  return (
    <div>
      <Stepper steps={steps.map((step) => step.label)} currentStep={currentStep} />
      <div className="mt-4">{steps[currentStep].content}</div>
      <div className="flex justify-between mt-4">
        <button onClick={handleBack} disabled={currentStep === 0} className="btn btn-secondary">
          Back
        </button>
        <button onClick={handleNext} disabled={currentStep === steps.length - 1} className="btn btn-primary">
          Next
        </button>
      </div>
    </div>
  );
};
