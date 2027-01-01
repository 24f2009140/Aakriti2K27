import { useEffect, useState } from 'react';
import { DatesSection, type ScheduleView } from './DatesSection';
import { EventPanel, type EventPanelSelection } from './EventPanel';
import { EventsSection } from './EventsSection';
import { findProgramEvent } from '../data/festivalProgram';

const storageKey = 'aakriti_2k27_saved_events';

function readSavedEvents(): string[] {
  const stored = window.localStorage.getItem(storageKey);
  let value: unknown;
  try {
    value = JSON.parse(stored ?? '[]');
  } catch {
    return [];
  }
  if (!Array.isArray(value)) return [];
  return [...new Set(value.filter((id): id is string => typeof id === 'string' && !!findProgramEvent(id)))];
}

export function FestivalProgram() {
  const [scheduleView, setScheduleView] = useState<ScheduleView>(1);
  const [selection, setSelection] = useState<EventPanelSelection | undefined>(() =>
    findProgramEvent(new URLSearchParams(window.location.search).get('event')),
  );
  const [saved, setSaved] = useState<string[]>(() => {
    try {
      return readSavedEvents();
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const syncSaved = (event: StorageEvent) => {
      if (event.key !== storageKey && event.key !== null) return;
      try {
        setSaved(readSavedEvents());
      } catch {
        // Keep the in-memory schedule if storage cannot be read.
      }
    };
    window.addEventListener('storage', syncSaved);
    return () => window.removeEventListener('storage', syncSaved);
  }, []);

  const toggleSaved = (id: string) => {
    const toggle = (ids: string[]) => ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id];
    try {
      const next = toggle(readSavedEvents());
      window.localStorage.setItem(storageKey, JSON.stringify(next));
      setSaved(next);
    } catch {
      setSaved(toggle);
    }
  };

  const viewSaved = () => {
    setScheduleView('saved');
    const tab = document.getElementById('saved-schedule-view');
    tab?.focus({ preventScroll: true });
    document.getElementById('schedule')?.scrollIntoView();
  };

  const closePanel = () => {
    setSelection(undefined);
    const url = new URL(window.location.href);
    if (!url.searchParams.has('event')) return;

    url.searchParams.delete('event');
    window.history.replaceState(window.history.state, '', url);
    window.requestAnimationFrame(() => {
      const eventsHeading = document.getElementById('events-heading');
      eventsHeading?.focus({ preventScroll: true });
      document.getElementById('events')?.scrollIntoView({ behavior: 'instant' });
    });
  };

  return (
    <>
      <DatesSection
        view={scheduleView}
        onChangeView={setScheduleView}
        saved={saved}
        onOpenEvent={setSelection}
        onToggleSaved={toggleSaved}
      />
      <EventsSection onOpen={setSelection} onViewSaved={viewSaved} savedCount={saved.length} />
      {selection && (
        <EventPanel
          selection={selection}
          saved={saved}
          onSelect={setSelection}
          onClose={closePanel}
          onToggleSaved={toggleSaved}
        />
      )}
    </>
  );
}
