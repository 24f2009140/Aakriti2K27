import { useEffect, useState } from 'react';
import { ArrowUpRight, Calendar, MapPin, Ticket, UserCheck } from 'lucide-react';
import { assets } from '../config/assets';
import { siteConfig } from '../config/siteConfig';
import { eventChapters, type EventChapter } from '../data/events';
import { ScrollReveal } from './ScrollFX';

const accentColor: Record<EventChapter['accent'], string> = {
  red: 'var(--magenta)',
  blue: 'var(--cyan)',
  yellow: 'var(--yellow)',
};

const accentRgb: Record<EventChapter['accent'], string> = {
  red: '255, 0, 85',
  blue: '0, 240, 255',
  yellow: '252, 238, 10',
};

export function EventsSection() {
  const [selectedChapter, setSelectedChapter] = useState<EventChapter | null>(null);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!selectedChapter) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedChapter(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedChapter]);

  const techChapters = eventChapters.filter((c) => c.section === 'tech');
  const festChapters = eventChapters.filter((c) => c.section === 'fest');

  const renderGrid = (chapters: EventChapter[]) => (
    <div className="events-grid">
      {chapters.map((chapter, idx) => {
        const rgb = accentRgb[chapter.accent];
        const src = imgErrors[chapter.id] ? assets.fallbacks.landscape : chapter.image;

        return (
          <ScrollReveal key={chapter.id} delayMs={idx * 95}>
            <article
              className="glow-card event-card"
              style={{ '--accent': rgb, height: '100%' } as React.CSSProperties}
            >
            <div className="event-card__media">
              <img
                src={src}
                alt={chapter.imageAlt}
                loading="lazy"
                onError={() =>
                  setImgErrors((prev) => ({ ...prev, [chapter.id]: true }))
                }
              />
              <div className="event-card__scrim" />
              <span className="event-card__code">{chapter.chapterCode}</span>
              <div className="event-card__overlay">
                <div className="event-card__tagline">{chapter.tagline}</div>
                <h4 className="event-card__title">{chapter.title}</h4>
              </div>
            </div>

            <div className="event-card__body">
              <p className="event-card__summary">{chapter.summary}</p>
              <div className="event-card__foot">
                <span className="event-card__count">
                  {chapter.events.length}{' '}
                  {chapter.events.length === 1 ? 'Event' : 'Events'}
                </span>
                <button
                  type="button"
                  className="event-open-btn"
                  onClick={() => setSelectedChapter(chapter)}
                >
                  <span>Open Chapter</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </button>
              </div>
            </div>
            </article>
          </ScrollReveal>
        );
      })}
    </div>
  );

  return (
    <section id="events" className="cyber-section cyber-section--alt">
      <div className="container">
        <ScrollReveal>
          <div className="section-head">
            <span className="section-eyebrow section-eyebrow--magenta">
              // Story Arcs // {siteConfig.fullTitle}
            </span>
            <h2 className="section-heading">Events Lineup</h2>
            <p className="section-lead">
              Organized into two flagship tracks: <strong>Tech Events</strong> and{' '}
              <strong>Fest Events</strong>. Select any chapter to preview its sample lineup from{' '}
              <code>src/data/events.ts</code>.
            </p>
          </div>
        </ScrollReveal>

        <div style={{ marginBottom: '3.25rem' }}>
          <div
            className="track-header"
            style={{ '--track-accent': 'var(--cyan)' } as React.CSSProperties}
          >
            <h3>01 // Tech Events</h3>
            <span className="section-eyebrow section-eyebrow--cyan">
              {techChapters.length} Chapters
            </span>
          </div>
          {renderGrid(techChapters)}
        </div>

        <div>
          <div
            className="track-header"
            style={{ '--track-accent': 'var(--magenta)' } as React.CSSProperties}
          >
            <h3>02 // Fest Events</h3>
            <span className="section-eyebrow section-eyebrow--magenta">
              {festChapters.length} Chapters
            </span>
          </div>
          {renderGrid(festChapters)}
        </div>
      </div>

      {selectedChapter && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="chapter-modal-title"
          onClick={() => setSelectedChapter(null)}
        >
          <div
            className="modal-card modal-card--wide"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              aria-label="Close chapter details"
              onClick={() => setSelectedChapter(null)}
            >
              &times;
            </button>

            <div className="modal-kicker">// {selectedChapter.chapterCode}</div>
            <h3 className="modal-title" id="chapter-modal-title">
              {selectedChapter.title}
            </h3>

            <p
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.78rem',
                color: 'var(--muted)',
                marginBottom: '1.15rem',
              }}
            >
              Sample placeholder lineup — update event names, rules, venues, and registration links
              in <span style={{ color: 'var(--cyan)' }}>src/data/events.ts</span>.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {selectedChapter.events.map((ev) => (
                <div
                  key={ev.id}
                  className="modal-event-item"
                  style={
                    { '--ev-accent': accentColor[selectedChapter.accent] } as React.CSSProperties
                  }
                >
                  <h4>{ev.name}</h4>
                  <p style={{ fontSize: '0.9rem', lineHeight: 1.55, color: 'var(--warm)' }}>
                    {ev.description}
                  </p>
                  <div className="modal-event-meta">
                    <div>
                      <Calendar size={13} color="#fcee0a" aria-hidden="true" />
                      <span>{ev.dateTime}</span>
                    </div>
                    <div>
                      <MapPin size={13} color="#ff0055" aria-hidden="true" />
                      <span>{ev.venue}</span>
                    </div>
                    <div>
                      <Ticket size={13} color="#00f0ff" aria-hidden="true" />
                      <span>{ev.registration}</span>
                    </div>
                    <div>
                      <UserCheck size={13} color="#fcee0a" aria-hidden="true" />
                      <span>{ev.coordinators}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
