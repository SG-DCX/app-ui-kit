import React from 'react';

export interface LibappProgressStepProps {
  totalSteps: 3 | 4 | 5;
  currentStep: number;
  currentStepProgress?: number;
  stepTitle?: string;
  showTitleStep?: boolean;
  className?: string;
}

export const LibappProgressStep: React.FC<LibappProgressStepProps> = ({
  totalSteps = 3,
  currentStep,
  currentStepProgress = 50,
  stepTitle = 'Étape 1',
  showTitleStep = true,
  className = '',
}) => {
  return (
    <div
      className={`w-full max-w-[390px] min-h-[72px] px-[18px] pt-[16px] pb-[18px] flex flex-col gap-[8px] ${className}`}
    >
      {/* Segments progress_bar */}
      <div className="flex items-center gap-[8px] w-full">
        {Array.from({ length: totalSteps }).map((_, idx) => {
          const stepNumber = idx + 1;
          let fillPercent = 0;
          if (stepNumber < currentStep) fillPercent = 100;
          else if (stepNumber === currentStep) {
            fillPercent = Math.min(100, Math.max(0, currentStepProgress));
          }

          return (
            <div
              key={stepNumber}
              className="flex-1 h-[8px] rounded-full bg-[var(--progressstep-track-default)] overflow-hidden"
            >
              <div
                style={{ width: `${fillPercent}%` }}
                className="h-full bg-[var(--progressstep-fill-active)] rounded-full transition-all duration-300"
              />
            </div>
          );
        })}
      </div>

      {/* Title step_base */}
      {showTitleStep && (
        <span className="text-[16px] font-semibold text-[var(--progressstep-title-text)] leading-tight">
          {stepTitle}
        </span>
      )}
    </div>
  );
};
