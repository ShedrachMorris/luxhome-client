import React from "react";

interface BookingStepperProps {
  currentStep: number; // 1 to 4
}

export default function BookingStepper({ currentStep }: BookingStepperProps) {
  const steps = [
    { num: 1, label: "Property" },
    { num: 2, label: "Details" },
    { num: 3, label: "Payment" },
    { num: 4, label: "Confirmation" },
  ];

  return (
    <div className="flex items-center justify-center gap-1 md:gap-4 mb-10 w-full overflow-x-auto py-2">
      {steps.map((step, index) => {
        const isActive = currentStep === step.num;
        const isPast = currentStep > step.num;
        
        return (
          <React.Fragment key={step.num}>
            <div className="flex items-center gap-2 md:gap-3 shrink-0">
              <div
                className={`flex items-center justify-center w-8 h-8 rounded-full border border-[#1E3A8A] text-sm md:w-10 md:h-10 md:text-base font-semibold transition-colors
                ${
                  isActive
                    ? "bg-[#1E3A8A] text-white"
                    : isPast
                    ? "bg-[#1E3A8A] text-white"
                    : "bg-transparent text-slate-600"
                }
              `}
              >
                {step.num}
              </div>
              <span
                className={`text-sm md:text-lg font-medium ${
                  isActive || isPast ? "text-slate-900" : "text-slate-600"
                }`}
              >
                {step.label}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div className="w-8 md:w-20 lg:w-32 h-[1px] bg-slate-300 mx-1 md:mx-2 border-b border-slate-300"></div>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}
