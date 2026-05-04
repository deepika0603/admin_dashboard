import type { EventFormData } from '../types';

const EVENT_API_URL =
  'https://4rama9wj47.execute-api.us-east-1.amazonaws.com/default/event_admin_insert_datails';

function formatEventDate(date: Date) {
  return date.toISOString().slice(0, 10);
}

export type EventFromAPI = {
  event_title: string;
  grade: number;
  event_date?: string;
  stories: {
    story_title: string;
    story: string;
    questions: {
      question: string;
      options: { text: string; is_correct: boolean }[];
    }[];
  }[];
};

export async function submitEvent(formData: EventFormData) {
  const payload = {
    event_date: formatEventDate(formData.eventDate),
    event_title: formData.event_title,
    grade: Number(formData.grade),
    stories: formData.stories,
  };

  const response = await fetch(EVENT_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Event submission failed: ${text}`);
  }

  return response.json();
}

export async function fetchEvents(eventDate: Date, grade: number | '') {
  const params = new URLSearchParams({
    event_date: formatEventDate(eventDate),
    grade: String(grade),
  });

  const response = await fetch(`${EVENT_API_URL}?${params.toString()}`, {
    method: 'GET',
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Event fetch failed: ${text}`);
  }

  return response.json() as Promise<EventFromAPI[]>;
}
