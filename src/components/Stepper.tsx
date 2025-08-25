import React from 'react';

type StepperProps = {
  steps: string[];
  currentStep: number;
};

export const Stepper: React.FC<StepperProps> = ({ steps, currentStep }) => {
  return (
    <div className="flex items-center justify-between">
      {steps.map((step, index) => (
        <div key={index} className={`flex-1 ${index < currentStep ? 'text-blue-500' : 'text-gray-500'}`}>
          <div className="flex items-center">
            <div className={`flex items-center justify-center w-8 h-8 border-2 rounded-full ${index <= currentStep ? 'border-blue-500' : 'border-gray-300'}`}>{index + 1}</div>
            <div className="ml-2">
              <p>{step}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
