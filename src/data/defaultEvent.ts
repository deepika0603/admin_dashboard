import type { EventFormData } from '../types';

export const defaultEvent: EventFormData = {
  event_title: '',
  grade: '',
  eventDate: new Date(),
  stories: [
    {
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
    },
  ],
};
