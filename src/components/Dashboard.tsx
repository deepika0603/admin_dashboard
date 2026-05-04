import { Button } from './Button';
import { Icon } from './Icon';

type DashboardProps = {
  stats: {
    events: number;
    stories: number;
    questions: number;
  };
  onCreate: () => void;
};

const statCards = [
  { label: 'Total Events', key: 'events', icon: 'calendar' },
  { label: 'Stories', key: 'stories', icon: 'book' },
  { label: 'Questions', key: 'questions', icon: 'question' },
] as const;

export function Dashboard({ stats, onCreate }: DashboardProps) {
  return (
    <section className="mx-auto flex w-full max-w-7xl flex-col px-5 py-10 sm:px-8 lg:py-14">
      <header className="text-center">
        <h1 className="bg-gradient-to-r from-violet-600 to-blue-600 bg-clip-text text-3xl font-extrabold tracking-normal text-transparent sm:text-4xl lg:text-5xl">
          Examination Admin Dashboard
        </h1>
        <p className="mt-4 text-base font-medium text-slate-500 sm:text-xl">
          Manage your calendar-based examination system
        </p>
      </header>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {statCards.map((card) => (
          <article
            key={card.key}
            className="interactive-card stat-card rounded-2xl border border-white/80 bg-white/90 p-7 shadow-panel backdrop-blur"
          >
            <div className="flex items-start justify-between">
              <div className="rounded-xl bg-gradient-to-br from-violet-100 to-blue-50 p-4 text-violet-600 ring-1 ring-violet-100">
                <Icon name={card.icon} className="h-7 w-7" />
              </div>
              <strong className="text-4xl font-extrabold text-slate-900">{stats[card.key]}</strong>
            </div>
            <h2 className="mt-7 text-xl font-bold text-slate-700">{card.label}</h2>
            <div className="mt-4 h-1.5 w-16 rounded-full bg-gradient-to-r from-violet-300 to-sky-300" />
          </article>
        ))}
      </div>

      <div className="interactive-card relative mx-auto mt-11 flex w-full max-w-4xl flex-col gap-6 overflow-hidden rounded-2xl border border-white/80 bg-white/95 p-7 shadow-soft backdrop-blur sm:flex-row sm:items-center sm:justify-between sm:p-10">
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-violet-500 via-fuchsia-400 to-blue-500" />
        <div>
          <h2 className="text-2xl font-extrabold text-slate-800 sm:text-3xl">Create New Event</h2>
          <p className="mt-2 text-base font-medium text-slate-500 sm:text-lg">
            Set up a new examination event with date, story, and MCQs.
          </p>
        </div>
        <Button onClick={onCreate} icon={<Icon name="plus" className="h-5 w-5" />}>
          Get started <Icon name="arrow" className="h-5 w-5" />
        </Button>
      </div>
    </section>
  );
}
