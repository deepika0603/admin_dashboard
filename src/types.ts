export type Option = {
  text: string;
  is_correct: boolean;
};

export type Question = {
  question: string;
  options: Option[];
};

export type Story = {
  story_title: string;
  story: string;
  questions: Question[];
};

export type EventFormData = {
  event_title: string;
  grade: number | '';
  eventDate: Date;
  stories: Story[];
};

export type StepKey = 'date' | 'details' | 'story' | 'questions';
