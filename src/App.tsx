import { useMemo, useState } from 'react';
import { submitEvent } from './api/events';
import { Dashboard } from './components/Dashboard';
import { EventWizard } from './components/EventWizard';
import { SuccessModal } from './components/SuccessModal';
import { defaultEvent } from './data/defaultEvent';
import type { EventFormData } from './types';

const SUBMITTED_EVENTS_KEY = 'admin_dashboard_submitted_events';

function getSavedSubmittedEvents() {
  const savedCount = window.localStorage.getItem(SUBMITTED_EVENTS_KEY);
  return savedCount ? Number(savedCount) : 0;
}

function App() {
  const [isCreating, setIsCreating] = useState(false);
  const [eventData, setEventData] = useState<EventFormData>({ ...defaultEvent, eventDate: new Date() });
  const [showSuccess, setShowSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submittedEvents, setSubmittedEvents] = useState(getSavedSubmittedEvents);

  const stats = useMemo(
    () => ({
      events: submittedEvents,
      stories: eventData.stories.length,
      questions: eventData.stories.reduce((total, story) => total + story.questions.length, 0),
    }),
    [eventData.stories, submittedEvents],
  );

  async function handleSubmit() {
    setSubmitError('');
    setIsSubmitting(true);

    try {
      await submitEvent(eventData);
      setSubmittedEvents((current) => {
        const nextCount = current + 1;
        window.localStorage.setItem(SUBMITTED_EVENTS_KEY, String(nextCount));
        return nextCount;
      });
      setShowSuccess(true);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Unable to submit event.');
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleCreateEvent() {
    setEventData({ ...defaultEvent, eventDate: new Date() });
    setIsCreating(true);
  }

  function handleSuccessClose() {
    setShowSuccess(false);
    setIsCreating(false);
  }

  return (
    <main className="app-bg min-h-screen text-slate-900">
      {!isCreating ? (
        <Dashboard stats={stats} onCreate={handleCreateEvent} />
      ) : (
        <EventWizard
          data={eventData}
          isSubmitting={isSubmitting}
          submitError={submitError}
          onCancel={() => setIsCreating(false)}
          onChange={setEventData}
          onSubmit={handleSubmit}
        />
      )}

      <SuccessModal open={showSuccess} onOk={handleSuccessClose} />
    </main>
  );
}

export default App;
