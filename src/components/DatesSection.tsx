import type { CSSProperties } from 'react';
import { ArrowUpRight, Bookmark, CalendarClock, CheckSquare, MapPin } from 'lucide-react';
import { festivalDays, scheduleIssues, type FestivalDay, type ScheduleIssue } from '../data/dates';
import { formatScheduleTime, getDaySchedule, getScheduleConflicts, type ProgramEvent } from '../data/festivalProgram';
import { SaveEventButton } from './SaveEventButton';
import { ScrollReveal } from './ScrollFX';

export type ScheduleView = FestivalDay | 'saved';

const issueAccents: Record<ScheduleIssue['accent'], string> = {
  red: '255, 0, 85',
  blue: '0, 240, 255',
  yellow: '252, 238, 10',
  cream: '244, 247, 255',
};

interface DatesSectionProps {
  view: ScheduleView;
  onChangeView: (view: ScheduleView) => void;
  saved: string[];
  onOpenEvent: (entry: ProgramEvent) => void;
  onToggleSaved: (id: string) => void;
}

export function DatesSection({ view, onChangeView, saved, onOpenEvent, onToggleSaved }: DatesSectionProps) {
  const savedView = view === 'saved';
  const days = savedView ? festivalDays : festivalDays.filter(({ id }) => id === view);

  return (
    <section id="schedule" className="cyber-section">
      <div className="container">
        <ScrollReveal>
          <div className="section-head">
            <span className="section-eyebrow section-eyebrow--cyan">// Issue Timeline // 2K27</span>
            <h2 className="section-heading">Important Dates &amp; Schedule</h2>
            <p className="section-lead">Preview each day's lineup and save events to build your own schedule.</p>
          </div>
        </ScrollReveal>

        <div className="program-switch program-schedule-switch" role="group" aria-label="Schedule view">
          {festivalDays.map(({ id }) => (
            <button key={id} type="button" className="program-btn" aria-pressed={view === id} onClick={() => onChangeView(id)}>
              <CalendarClock size={16} aria-hidden="true" /> Day {id}
            </button>
          ))}
          <button id="saved-schedule-view" type="button" className="program-btn" aria-pressed={savedView} onClick={() => onChangeView('saved')}>
            <Bookmark size={16} aria-hidden="true" /> My Schedule{saved.length > 0 ? ' (' + saved.length + ')' : ''}
          </button>
        </div>

        <section aria-label={savedView ? 'My Schedule' : 'Day ' + view + ' timeline'} className="program-schedule">
          {savedView && !saved.length ? (
            <div className="program-empty glow-card">
              <p>No events saved yet. Use the bookmark button on an event to add it here.</p>
              <button type="button" className="program-btn" onClick={() => onChangeView(1)}>Browse Day 1</button>
            </div>
          ) : (
            <>
              <p className="program-note">
                {savedView ? 'Saved on this device. Possible clashes are marked where sample times overlap or share a start time.' : 'Preview schedule. Times are provisional and shown in IST.'}
              </p>
              {days.map(({ id, dateLabel }) => {
                const issue = scheduleIssues.find((item) => item.day === id);
                const events = getDaySchedule(id);
                const entries = savedView ? events.filter(({ event }) => saved.includes(event.id)) : events;
                const conflicts = getScheduleConflicts(events.filter(({ event }) => saved.includes(event.id)));
                if (savedView && !entries.length) return null;

                return (
                  <section key={id} className="glow-card date-card program-day" style={{ '--accent': issueAccents[issue?.accent ?? 'blue'] } as CSSProperties}>
                    <header className="date-card__head">
                      <h3>Day {id}</h3>
                      <span>{dateLabel}</span>
                    </header>
                    <div className="program-day__body">
                      {!savedView && issue && <p className="date-card__summary">{issue.summary}</p>}
                      {entries.length ? (
                        <ol className="program-timeline">
                          {entries.map((entry) => {
                            const { event } = entry;
                            const hasConflict = conflicts.has(event.id);
                            return (
                              <li key={event.id}>
                                <p className="program-timeline__time">{formatScheduleTime(entry)}</p>
                                <div className="program-timeline__detail">
                                  <button type="button" className="program-event-link" onClick={() => onOpenEvent(entry)}>
                                    {event.name} <ArrowUpRight size={15} aria-hidden="true" />
                                  </button>
                                  <p><MapPin size={13} aria-hidden="true" /> {event.venue}</p>
                                  {hasConflict && <span className="program-conflict">Possible time clash</span>}
                                </div>
                                <SaveEventButton
                                  compact
                                  eventName={event.name}
                                  saved={saved.includes(event.id)}
                                  onToggle={() => {
                                    if (savedView) document.getElementById('saved-schedule-view')?.focus({ preventScroll: true });
                                    onToggleSaved(event.id);
                                  }}
                                />
                              </li>
                            );
                          })}
                        </ol>
                      ) : <p className="program-note">Event times for this day are to be announced.</p>}

                      {!savedView && issue && (
                        <details className="program-highlights">
                          <summary>Day {id} highlights</summary>
                          <ul className="date-card__list">
                            {issue.highlights.map((item) => <li key={item}>{item}</li>)}
                          </ul>
                        </details>
                      )}
                    </div>
                  </section>
                );
              })}
            </>
          )}
        </section>

        <div className="dates-grid program-overview">
          {scheduleIssues.filter((issue) => !issue.day).map((issue, index) => (
            <ScrollReveal key={issue.id} delayMs={index * 90}>
              <article className="glow-card date-card" style={{ '--accent': issueAccents[issue.accent], '--issue-accent': 'rgb(var(--accent))', height: '100%' } as CSSProperties}>
                <div className="date-card__head">
                  <span>{issue.issueLabel}</span>
                  <CalendarClock size={15} aria-hidden="true" />
                </div>
                <div className="date-card__body">
                  <div>
                    <h3 className="date-card__title">{issue.title}</h3>
                    <div className="date-card__date">{issue.dateDisplay}</div>
                    <div className="date-card__time">{issue.timeRange}</div>
                  </div>
                  <p className="date-card__summary">{issue.summary}</p>
                  <ul className="date-card__list">
                    {issue.highlights.map((item) => (
                      <li key={item}><CheckSquare size={14} aria-hidden="true" /> {item}</li>
                    ))}
                  </ul>
                </div>
                <div className="date-card__foot">Timings provisional</div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
