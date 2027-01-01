import { festivalDays, type FestivalDay } from './dates';
import { eventChapters, type EventChapter, type FestEventItem } from './events';

export const eventAccents: Record<EventChapter['accent'], string> = {
  red: '255, 0, 85',
  blue: '0, 240, 255',
  yellow: '252, 238, 10',
};

export interface ProgramEvent {
  chapter: EventChapter;
  event: FestEventItem;
}

interface ScheduledEvent extends ProgramEvent {
  start: number | null;
  end: number | null;
  continuing: boolean;
}

const minutesPerDay = 24 * 60;
const programEvents = eventChapters.flatMap((chapter) => chapter.events.map((event) => ({ chapter, event })));

export function findProgramEvent(id: string | null) {
  return programEvents.find(({ event }) => event.id === id);
}

export function formatEventTime(minutes: number) {
  const hour = Math.floor(minutes / 60) % 24;
  return `${hour % 12 || 12}:${String(minutes % 60).padStart(2, '0')} ${hour < 12 ? 'AM' : 'PM'}`;
}

const dailySchedule = festivalDays.map(({ id: day }) => {
  const entries = programEvents.flatMap<ScheduledEvent>((entry) => {
    const { days, start, durationMinutes } = entry.event.schedule;
    if (!start) {
      return days.includes(day) ? [{ ...entry, start: null, end: null, continuing: false }] : [];
    }

    const [hours, minutes] = start.split(':').map(Number);
    const startMinutes = hours * 60 + minutes;

    return days.flatMap((startDay) => {
      const relativeStart = startMinutes + (startDay - day) * minutesPerDay;
      const relativeEnd = durationMinutes ? relativeStart + durationMinutes : null;
      const continuing = relativeStart < 0 && relativeEnd !== null && relativeEnd > 0;
      if (startDay !== day && !continuing) return [];

      return [{
        ...entry,
        start: Math.max(0, relativeStart),
        end: relativeEnd,
        continuing,
      }];
    });
  });

  return {
    day,
    entries: entries.sort((a, b) => (a.start ?? Infinity) - (b.start ?? Infinity) || a.event.name.localeCompare(b.event.name)),
  };
});

export function getDaySchedule(day: FestivalDay) {
  return dailySchedule.find((schedule) => schedule.day === day)?.entries ?? [];
}

export function getEventScheduleLabel(eventId: string) {
  return festivalDays.flatMap(({ id, dateLabel }) => getDaySchedule(id)
    .filter(({ event }) => event.id === eventId)
    .map((entry) => `${dateLabel} · ${formatScheduleTime(entry)}`));
}

export function formatScheduleTime(entry: ScheduledEvent) {
  if (entry.start === null) return 'Time TBA';
  if (entry.continuing && entry.end !== null && entry.end <= minutesPerDay) {
    return `Continues until ${formatEventTime(entry.end)}`;
  }
  if (entry.continuing) return 'Continues from previous day';
  if (entry.end !== null && entry.end > minutesPerDay) return `${formatEventTime(entry.start)} · Continues next day`;
  if (entry.end !== null) return `${formatEventTime(entry.start)} – ${formatEventTime(entry.end)}`;
  return formatEventTime(entry.start);
}

export function getScheduleConflicts(entries: ScheduledEvent[]) {
  const conflicts = new Set<string>();

  entries.forEach((earlier, index) => {
    if (earlier.start === null) return;

    for (const later of entries.slice(index + 1)) {
      if (later.start === null || earlier.event.id === later.event.id) continue;
      if (earlier.start === later.start || (earlier.end !== null && later.start < earlier.end)) {
        conflicts.add(earlier.event.id);
        conflicts.add(later.event.id);
      }
    }
  });

  return conflicts;
}
