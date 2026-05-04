import type { EventFormData } from '../../types';

type DateStepProps = {
  data: EventFormData;
  onChange: (data: EventFormData) => void;
};

const monthFormatter = new Intl.DateTimeFormat('en-US', { month: 'long' });
const selectedFormatter = new Intl.DateTimeFormat('en-US', {
  weekday: 'long',
  month: 'long',
  day: 'numeric',
  year: 'numeric',
});

export function DateStep({ data, onChange }: DateStepProps) {
  const date = data.eventDate;
  const month = date.getMonth();
  const year = date.getFullYear();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const startDay = new Date(year, month, 1).getDay();
  const blanks = Array.from({ length: startDay });
  const days = Array.from({ length: daysInMonth }, (_, index) => index + 1);

  function changeMonth(direction: number) {
    onChange({ ...data, eventDate: new Date(year, month + direction, Math.min(date.getDate(), 28)) });
  }

  return (
    <div className="mx-auto max-w-xl">
      <h2 className="text-xl font-extrabold text-slate-900 sm:text-2xl">Select Event Date</h2>
      <p className="mt-2 text-sm font-medium text-slate-500 sm:text-base">Choose a date for your examination event</p>

      <div className="interactive-card mt-5 rounded-2xl border border-violet-100 bg-white/90 p-4 shadow-sm sm:p-5">
        <div className="flex items-center justify-between">
          <button className="rounded-full p-2 text-xl font-bold text-violet-600 hover:bg-violet-50" onClick={() => changeMonth(-1)}>
            ‹
          </button>
          <div className="flex items-center gap-4">
            <strong className="text-base text-slate-900">{monthFormatter.format(date)}</strong>
            <select
              className="rounded-lg border border-violet-200 bg-white px-3 py-1.5 text-sm font-semibold text-slate-700 outline-none focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
              value={year}
              onChange={(event) => onChange({ ...data, eventDate: new Date(Number(event.target.value), month, date.getDate()) })}
            >
              {Array.from({ length: 8 }, (_, index) => 2024 + index).map((yearOption) => (
                <option key={yearOption} value={yearOption}>
                  {yearOption}
                </option>
              ))}
            </select>
          </div>
          <button className="rounded-full p-2 text-xl font-bold text-violet-600 hover:bg-violet-50" onClick={() => changeMonth(1)}>
            ›
          </button>
        </div>

        <div className="mt-4 grid grid-cols-7 gap-1 text-center">
          {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, index) => (
            <span key={`${day}-${index}`} className="py-1 text-sm font-bold text-slate-500">
              {day}
            </span>
          ))}
          {blanks.map((_, index) => (
            <span key={`blank-${index}`} />
          ))}
          {days.map((day) => {
            const isSelected = day === date.getDate();
            return (
              <button
                key={day}
                className={`mx-auto flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold transition sm:h-10 sm:w-10 ${
                  isSelected
                    ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white'
                    : 'text-slate-700 hover:bg-violet-50 hover:text-violet-700'
                }`}
                onClick={() => onChange({ ...data, eventDate: new Date(year, month, day) })}
              >
                {day}
              </button>
            );
          })}
        </div>
      </div>

      <p className="mt-4 text-center text-sm font-bold text-slate-500 sm:text-base">
        Selected <span className="text-violet-700">{selectedFormatter.format(date)}</span>
      </p>
    </div>
  );
}
