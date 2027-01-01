import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { ArrowLeft, ArrowUpRight, CalendarClock, Link2, MapPin, Ticket, UserRound, X } from 'lucide-react';
import { assets } from '../config/assets';
import { type EventChapter, type FestEventItem } from '../data/events';
import { eventAccents, getEventScheduleLabel } from '../data/festivalProgram';
import { SaveEventButton } from './SaveEventButton';

export interface EventPanelSelection {
  chapter: EventChapter;
  event?: FestEventItem;
}

interface EventPanelProps {
  selection: EventPanelSelection;
  saved: string[];
  onSelect: (selection: EventPanelSelection) => void;
  onClose: () => void;
  onToggleSaved: (id: string) => void;
}

function EventDetails({ event, saved, onToggle }: { event: FestEventItem; saved: boolean; onToggle: () => void }) {
  const [share, setShare] = useState<{ state: 'copied' | 'manual'; url: string }>();
  const linkInput = useRef<HTMLInputElement>(null);
  const schedule = getEventScheduleLabel(event.id);

  useLayoutEffect(() => {
    if (share?.state === 'manual') {
      linkInput.current?.focus();
      linkInput.current?.select();
    }
  }, [share]);

  const copyLink = async () => {
    const url = new URL(window.location.href);
    url.searchParams.set('event', event.id);
    url.hash = 'events';
    try {
      await navigator.clipboard.writeText(url.href);
      setShare({ state: 'copied', url: url.href });
    } catch {
      setShare({ state: 'manual', url: url.href });
    }
  };

  return (
    <>
      <p className="program-panel__description">{event.description}</p>
      <dl className="program-event-facts">
        <div>
          <dt><CalendarClock size={16} aria-hidden="true" /> Preview schedule (IST)</dt>
          {schedule.map((slot) => <dd key={slot}>{slot}</dd>)}
        </div>
        <div>
          <dt><MapPin size={16} aria-hidden="true" /> Venue</dt>
          <dd>{event.venue}</dd>
        </div>
        <div>
          <dt><Ticket size={16} aria-hidden="true" /> Format &amp; entry</dt>
          <dd>{event.registration}</dd>
        </div>
        <div>
          <dt><UserRound size={16} aria-hidden="true" /> Coordinator</dt>
          <dd>{event.coordinators}</dd>
        </div>
      </dl>
      <div className="program-panel__actions">
        {event.registrationLink ? (
          <a className="program-btn program-btn--primary" href={event.registrationLink.href}>
            {event.registrationLink.label} <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        ) : <span className="program-note">Registration link to be announced</span>}
        <SaveEventButton eventName={event.name} saved={saved} onToggle={onToggle} />
        <button type="button" className="program-btn" onClick={copyLink}>
          <Link2 size={17} aria-hidden="true" /> Copy Event Link
        </button>
      </div>
      {share?.state === 'manual' && (
        <label className="program-search program-share-field">
          <span>Copy this event link</span>
          <input ref={linkInput} value={share.url} readOnly />
        </label>
      )}
      <p className="program-share-status" role="status">{share?.state === 'copied' ? 'Event link copied.' : ''}</p>
    </>
  );
}

export function EventPanel({ selection, saved, onSelect, onClose, onToggleSaved }: EventPanelProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const { chapter, event } = selection;

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const root = document.documentElement.style;
    const overflow = root.overflow;
    const gutter = root.scrollbarGutter;
    root.scrollbarGutter = 'stable';
    root.overflow = 'hidden';
    dialog.showModal();

    return () => {
      dialog.close();
      root.overflow = overflow;
      root.scrollbarGutter = gutter;
    };
  }, []);

  useLayoutEffect(() => {
    dialogRef.current?.scrollTo({ top: 0, behavior: 'instant' });
    headingRef.current?.focus({ preventScroll: true });
  }, [chapter.id, event?.id]);

  return (
    <dialog
      ref={dialogRef}
      className="program-panel"
      aria-labelledby="program-panel-heading"
      style={{ '--accent': eventAccents[chapter.accent] } as CSSProperties}
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="program-panel__bar">
        {event ? (
          <button type="button" className="program-btn" onClick={() => onSelect({ chapter })}>
            <ArrowLeft size={17} aria-hidden="true" /> Back to Chapter
          </button>
        ) : <span className="program-panel__chapter">{chapter.chapterCode} · {chapter.tagline}</span>}
        <button type="button" className="program-btn program-btn--icon" aria-label="Close event panel" onClick={onClose}>
          <X size={22} aria-hidden="true" />
        </button>
      </div>

      <div className="program-panel__layout">
        <div className="program-panel__cover">
          <img
            key={chapter.id}
            src={chapter.image}
            alt={chapter.imageAlt}
            onError={(e) => {
              if (!e.currentTarget.src.endsWith(assets.fallbacks.landscape)) e.currentTarget.src = assets.fallbacks.landscape;
            }}
          />
        </div>
        <div className="program-panel__content">
          {event && <p className="program-panel__chapter">{chapter.title}</p>}
          <h2 id="program-panel-heading" ref={headingRef} tabIndex={-1}>{event?.name ?? chapter.title}</h2>
          {event ? (
            <EventDetails key={event.id} event={event} saved={saved.includes(event.id)} onToggle={() => onToggleSaved(event.id)} />
          ) : (
            <>
              <p className="program-panel__description">{chapter.summary}</p>
              <ul className="program-chapter-events">
                {chapter.events.map((item) => (
                  <li key={item.id}>
                    <div>
                      <button type="button" className="program-event-link" onClick={() => onSelect({ chapter, event: item })}>
                        {item.name} <ArrowUpRight size={16} aria-hidden="true" />
                      </button>
                      <p>{getEventScheduleLabel(item.id).join(' / ')}</p>
                    </div>
                    <SaveEventButton compact eventName={item.name} saved={saved.includes(item.id)} onToggle={() => onToggleSaved(item.id)} />
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
    </dialog>
  );
}
