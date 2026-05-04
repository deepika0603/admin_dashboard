import type { EventFormData } from '../../types';

type DetailsStepProps = {
  data: EventFormData;
  onChange: (data: EventFormData) => void;
};

export function DetailsStep({ data, onChange }: DetailsStepProps) {
  return (
    <div className="mx-auto max-w-3xl">
      <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">Event Details</h2>
      <p className="mt-3 text-base font-medium text-slate-500 sm:text-lg">Enter the event title and select class</p>

      <div className="mt-10 space-y-7">
        <label className="block">
          <span className="text-base font-bold text-slate-700">Event Title</span>
          <input
            className="mt-2 w-full rounded-xl border border-slate-300 px-5 py-3.5 text-base font-semibold outline-none focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
            value={data.event_title}
            onChange={(event) => onChange({ ...data, event_title: event.target.value })}
            placeholder="Enter event title"
          />
        </label>

        <label className="block">
          <span className="text-base font-bold text-slate-700">Select Class</span>
          
          <select
            className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-base font-semibold outline-none focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
            value={data.grade}
            onChange={(event) =>
              onChange({ ...data, grade: event.target.value ? Number(event.target.value) : '' })
            }
            
           >
            <option value="" disabled>
              Select Grade
            </option>
            {Array.from({ length: 10 }, (_, index) => index + 1).map((grade) => (
              <option key={grade} value={grade}>
                Class {grade}
              </option>
            ))}
          </select>
        </label>

        <div className="rounded-xl border border-violet-100 bg-violet-50 px-5 py-3.5 text-base font-semibold text-violet-700">
          {data.event_title || 'Untitled event'} : {data.grade ? `Class ${data.grade}` : 'Select Grade'}
        </div>
      </div>
    </div>
  );
}
