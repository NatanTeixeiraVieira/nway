type StepperProps = {
  steps: string[];
  currentStep: number;
  onStepClick: (step: string) => void;
};

export default function Stepper({
  steps,
  currentStep,
  onStepClick,
}: StepperProps) {
  return (
    <div className="relative">
      <div className="flex justify-between">
        {steps.map((step, index) => (
          <div
            key={step}
            className={`relative z-20 flex flex-col items-center flex-1`}
          >
            <div
              onClick={() => onStepClick(step)}
              className="w-fit flex flex-col items-center cursor-pointer"
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium
                ${currentStep >= index + 1 ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}
              >
                {index + 1}
              </div>
              <div className="text-xs mt-2 text-center hidden sm:block">
                {step}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="absolute top-4 left-16 right-16 -translate-y-1/2 flex">
        {steps.slice(0, -1).map((step, index) => (
          <div
            key={step}
            className={`h-0.5 flex-1 ${currentStep > index + 1 ? 'bg-primary' : 'bg-gray-200'}`}
          />
        ))}
      </div>
    </div>
  );
}
