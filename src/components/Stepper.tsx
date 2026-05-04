import type { StepKey } from '../types';
import { Icon } from './Icon';

type StepperProps = {
  activeStep: StepKey;
};

const steps: { key: StepKey; label: string; icon: 'calendar' | 'file' | 'book' | 'checklist' }[] = [
  { key: 'date', label: 'Date', icon: 'calendar' },
  { key: 'details', label: 'Details', icon: 'file' },
  { key: 'story', label: 'Story', icon: 'book' },
  { key: 'questions', label: 'Questions', icon: 'checklist' },
];

export function Stepper({ activeStep }: StepperProps) {
  const activeIndex = steps.findIndex((step) => step.key === activeStep);

  return (
    <nav className="grid gap-3 bg-gradient-to-r from-slate-50 via-violet-50/70 to-blue-50/60 p-4 pt-5 sm:grid-cols-4 sm:gap-5 sm:p-5 sm:pt-6" aria-label="Event creation steps">
      {steps.map((step, index) => {
        const isActive = index === activeIndex;
        const isComplete = index < activeIndex;

        return (
          <div key={step.key} className="flex items-center gap-3">
            <span
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full shadow-sm ring-1 ring-white/80 ${
                isActive
                  ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow-blue-500/25'
                  : isComplete
                    ? 'bg-violet-100 text-violet-600'
                    : 'bg-slate-100 text-slate-400'
              }`}
            >
              <Icon name={step.icon} className="h-5 w-5" />
            </span>
            <span className={`text-base font-bold ${isActive || isComplete ? 'text-violet-700' : 'text-slate-400'}`}>
              {step.label}
            </span>
            {index < steps.length - 1 && <span className="hidden h-px flex-1 bg-slate-200 lg:block" />}
          </div>
        );
      })}
    </nav>
  );
}
