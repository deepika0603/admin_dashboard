import type { EventFormData, Story } from '../../types';
import { Button } from '../Button';
import { Icon } from '../Icon';

type StoryStepProps = {
  data: EventFormData;
  onChange: (data: EventFormData) => void;
};

const emptyStory = (): Story => ({
  story_title: '',
  story: '',
  questions: [
    {
      question: '',
      options: [
        { text: '', is_correct: true },
        { text: '', is_correct: false },
        { text: '', is_correct: false },
        { text: '', is_correct: false },
      ],
    },
  ],
});

export function StoryStep({ data, onChange }: StoryStepProps) {
  function updateStory(index: number, changes: Partial<Story>) {
    const stories = data.stories.map((story, storyIndex) => (storyIndex === index ? { ...story, ...changes } : story));
    onChange({ ...data, stories });
  }

  function removeStory(index: number) {
    if (data.stories.length === 1) {
      return;
    }

    onChange({ ...data, stories: data.stories.filter((_, storyIndex) => storyIndex !== index) });
  }

  return (
    <div>
      <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">Story</h2>
      <p className="mt-3 text-base font-medium text-slate-500 sm:text-lg">Add reading passages for this examination event.</p>

      <div className="mt-10 space-y-6">
        {data.stories.map((story, index) => (
          <article key={index} className="interactive-card rounded-2xl border border-violet-100 bg-white/90 p-5 shadow-sm sm:p-7">
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-lg font-extrabold text-slate-900">Story {index + 1}</h3>
              <button className="rounded-lg p-2 text-red-500 hover:bg-red-50" onClick={() => removeStory(index)}>
                <Icon name="trash" className="h-5 w-5" />
              </button>
            </div>

            <label className="mt-5 block">
              <span className="text-base font-bold text-slate-700">Story Title</span>
              <input
                className="mt-2 w-full rounded-xl border border-slate-300 px-5 py-3.5 text-base font-semibold outline-none focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                value={story.story_title}
                onChange={(event) => updateStory(index, { story_title: event.target.value })}
                placeholder="Enter story title"
              />
            </label>

            <label className="mt-5 block">
              <span className="text-base font-bold text-slate-700">Story Content</span>
              <textarea
                className="mt-2 min-h-36 w-full resize-y rounded-xl border border-slate-300 px-5 py-3.5 text-base font-medium leading-7 outline-none focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
                value={story.story}
                onChange={(event) => updateStory(index, { story: event.target.value })}
                placeholder="Write the story here"
              />
            </label>
          </article>
        ))}
      </div>

      <Button className="mt-6" variant="ghost" icon={<Icon name="plus" className="h-5 w-5" />} onClick={() => onChange({ ...data, stories: [...data.stories, emptyStory()] })}>
        Add Story
      </Button>
    </div>
  );
}
