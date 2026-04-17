"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import BookingStepper from "@/components/booking/BookingStepper";
import SelectDatesStep from "@/components/booking/SelectDatesStep";
import ReviewBookingStep from "@/components/booking/ReviewBookingStep";
import TravelerDetailsStep from "@/components/booking/TravelerDetailsStep";
import PaymentStep from "@/components/booking/PaymentStep";
import ConfirmationStep from "@/components/booking/ConfirmationStep";

export default function BookingPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const router = useRouter();

  const handleNext = () => {
    setCurrentStep((prev) => Math.min(prev + 1, 4));
  };

  const handleClose = () => {
    router.back();
  };

  return (
    <div className="py-6">
      {/* Show stepper only for steps > 0 */}
      {currentStep > 0 && <BookingStepper currentStep={currentStep} />}

      <div className="mt-4 md:mt-8">
        {currentStep === 0 && <SelectDatesStep onNext={handleNext} onClose={handleClose} />}
        {currentStep === 1 && <ReviewBookingStep onNext={handleNext} onClose={handleClose} />}
        {currentStep === 2 && <TravelerDetailsStep onNext={handleNext} onClose={handleClose} />}
        {currentStep === 3 && <PaymentStep onNext={handleNext} onClose={handleClose} />}
        {currentStep === 4 && <ConfirmationStep />}
      </div>
    </div>
  );
}
