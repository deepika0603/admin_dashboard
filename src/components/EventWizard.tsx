import { useState } from 'react';
import type { EventFormData, StepKey } from '../types';
import { Button } from './Button';
import { DateStep } from './steps/DateStep';
import { DetailsStep } from './steps/DetailsStep';
import { QuestionsStep } from './steps/QuestionsStep';
import { StoryStep } from './steps/StoryStep';
import { Stepper } from './Stepper';

type EventWizardProps = {
  data: EventFormData;
  isSubmitting: boolean;
  submitError: string;
  onCancel: () => void;
  onChange: (data: EventFormData) => void;
  onSubmit: () => void;
};

const steps: StepKey[] = ['date', 'details', 'story', 'questions'];

export function EventWizard({
  data,
  isSubmitting,
  submitError,
  onCancel,
  onChange,
  onSubmit,
}: EventWizardProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = steps[activeIndex];
  const isLastStep = activeIndex === steps.length - 1;

  function goNext() {
    if (!isLastStep) {
      setActiveIndex((current) => current + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function goPrevious() {
    if (activeIndex === 0) {
      onCancel();
      return;
    }

    setActiveIndex((current) => current - 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <section
      className={`mx-auto w-full max-w-7xl px-4 sm:px-8 ${
        activeStep === 'date' ? 'py-4 lg:py-5' : 'py-8 lg:py-12'
      }`}
    >
      <div className="relative overflow-hidden rounded-2xl border border-white/80 bg-white/95 shadow-soft backdrop-blur">
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-violet-500 via-fuchsia-400 to-blue-500" />
        <Stepper activeStep={activeStep} />

        <div
          className={`border-t border-slate-200 ${
            activeStep === 'date' ? 'p-5 sm:p-6 lg:p-7' : 'min-h-[32rem] p-6 sm:p-10 lg:p-12'
          }`}
        >
          {activeStep === 'date' && <DateStep data={data} onChange={onChange} />}
          {activeStep === 'details' && <DetailsStep data={data} onChange={onChange} />}
          {activeStep === 'story' && <StoryStep data={data} onChange={onChange} />}
          {activeStep === 'questions' && <QuestionsStep data={data} onChange={onChange} />}

          {submitError && (
            <p className="mt-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 font-semibold text-red-700">
              {submitError}
            </p>
          )}
        </div>

        <footer className="flex flex-col-reverse gap-4 border-t border-slate-200 bg-gradient-to-r from-slate-50 to-violet-50/60 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <Button variant="secondary" onClick={goPrevious}>
            {activeIndex === 0 ? 'Cancel' : 'Previous'}
          </Button>

          {isLastStep ? (
            <Button onClick={onSubmit} disabled={isSubmitting}>
              {isSubmitting ? 'Submitting...' : 'Submit Event'}
            </Button>
          ) : (
            <Button onClick={goNext}>Save & Next</Button>
          )}
        </footer>
      </div>
    </section>
  );
}
