import { useState } from 'react';
import { ArrowUpRight, Calendar, MapPin, Ticket, UserCheck, X } from 'lucide-react';
import { assets } from '../config/assets';
import { eventChapters, type EventChapter } from '../data/events';

const accentBorder: Record<EventChapter['accent'], string> = {
  red: 'var(--accent-red)',
  blue: 'var(--accent-blue)',
  yellow: 'var(--accent-yellow)',
};

export function EventsSection() {
  const [selectedChapter, setSelectedChapter] = useState<EventChapter | null>(null);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  const techChapters = eventChapters.filter((c) => c.section === 'tech');
  const festChapters = eventChapters.filter((c) => c.section === 'fest');

  const renderChapterGrid = (chapters: EventChapter[]) => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 330px), 1fr))',
        gap: '1.75rem',
      }}
    >
      {chapters.map((chapter) => {
        const accent = accentBorder[chapter.accent];
        const src = imgErrors[chapter.id] ? assets.fallbacks.landscape : chapter.image;

        return (
          <article
            key={chapter.id}
            className="comic-panel"
            style={{
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
              borderBottom: `6px solid ${accent}`,
            }}
          >
            {/* Chapter Artwork Panel */}
            <div
              style={{
                position: 'relative',
                aspectRatio: '16 / 10',
                width: '100%',
                overflow: 'hidden',
                borderBottom: '3px solid var(--ink-void)',
                background: 'var(--ink-black)',
              }}
            >
              <img
                src={src}
                alt={chapter.imageAlt}
                loading="lazy"
                className="comic-photo"
                onError={() =>
                  setImgErrors((prev) => ({ ...prev, [chapter.id]: true }))
                }
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                }}
              />
              <div className="comic-photo-overlay" />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'linear-gradient(180deg, rgba(10,10,12,0.12) 0%, rgba(10,10,12,0.78) 100%)',
                }}
              />

              <span
                style={{
                  position: 'absolute',
                  top: '0.85rem',
                  left: '0.85rem',
                  padding: '0.3rem 0.65rem',
                  background: accent,
                  color: chapter.accent === 'yellow' ? 'var(--ink-black)' : 'var(--paper-cream)',
                  border: '2px solid var(--ink-void)',
                  boxShadow: '2px 2px 0 var(--ink-void)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  letterSpacing: '0.12em',
                }}
              >
                {chapter.chapterCode}
              </span>

              <div
                style={{
                  position: 'absolute',
                  bottom: '0.8rem',
                  left: '1rem',
                  right: '1rem',
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.72rem',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: 'var(--accent-yellow)',
                    fontWeight: 700,
                  }}
                >
                  {chapter.tagline}
                </div>
                <h4
                  style={{
                    margin: '0.15rem 0 0',
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.95rem',
                    lineHeight: 0.98,
                    textTransform: 'uppercase',
                    color: 'var(--paper-cream)',
                    textShadow: '3px 3px 0 var(--ink-void)',
                  }}
                >
                  {chapter.title}
                </h4>
              </div>
            </div>

            {/* Chapter Content */}
            <div
              style={{
                padding: '1.25rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem',
                flex: 1,
                justifyContent: 'space-between',
              }}
            >
              <p
                style={{
                  margin: 0,
                  fontSize: '0.92rem',
                  lineHeight: 1.55,
                  color: 'var(--paper-dim)',
                }}
              >
                {chapter.summary}
              </p>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.75rem',
                  paddingTop: '0.75rem',
                  borderTop: '2px solid rgba(244,239,227,0.12)',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.72rem',
                    color: 'var(--paper-muted)',
                  }}
                >
                  {chapter.events.length} Sample Events
                </span>

                <button
                  type="button"
                  onClick={() => setSelectedChapter(chapter)}
                  className="comic-btn comic-btn--paper"
                  style={{
                    padding: '0.5rem 0.95rem',
                    fontSize: '0.95rem',
                  }}
                >
                  <span>Open Chapter</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );

  return (
    <section
      id="events"
      className="section-block comic-stripe-bg"
      style={{ background: 'var(--ink-charcoal)' }}
    >
      <div className="container">
        <div className="section-header">
          <div>
            <span className="caption-tag caption-tag--red">STORY ARCS // AAKRITI 2K27</span>
          </div>
          <h2 className="section-title">Events — Comic Chapters</h2>
          <p className="section-subtitle">
            Organized into two flagship tracks: <strong>Tech Events</strong> and{' '}
            <strong>Fest Events</strong>. Select any chapter to preview its sample lineup.
          </p>
        </div>

        {/* Section 1: Tech Events */}
        <div style={{ marginBottom: '3.75rem' }}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.75rem',
              marginBottom: '1.35rem',
              paddingBottom: '0.7rem',
              borderBottom: '3px solid var(--accent-blue)',
            }}
          >
            <h3
              style={{
                margin: 0,
                fontFamily: 'var(--font-condensed)',
                fontSize: 'clamp(1.65rem, 3.2vw, 2.2rem)',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'var(--paper-cream)',
              }}
            >
              01 // Tech Events
            </h3>
            <span className="caption-tag caption-tag--blue">
              {techChapters.length} Chapters
            </span>
          </div>
          {renderChapterGrid(techChapters)}
        </div>

        {/* Section 2: Fest Events */}
        <div>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.75rem',
              marginBottom: '1.35rem',
              paddingBottom: '0.7rem',
              borderBottom: '3px solid var(--accent-red)',
            }}
          >
            <h3
              style={{
                margin: 0,
                fontFamily: 'var(--font-condensed)',
                fontSize: 'clamp(1.65rem, 3.2vw, 2.2rem)',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'var(--paper-cream)',
              }}
            >
              02 // Fest Events
            </h3>
            <span className="caption-tag caption-tag--red">
              {festChapters.length} Chapters
            </span>
          </div>
          {renderChapterGrid(festChapters)}
        </div>
      </div>

      {/* Chapter Detail Modal */}
      {selectedChapter && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="chapter-modal-title"
          onClick={() => setSelectedChapter(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1500,
            background: 'rgba(5, 5, 7, 0.86)',
            backdropFilter: 'blur(4px)',
            padding: '1.25rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflowY: 'auto',
          }}
        >
          <div
            className="comic-panel"
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '780px',
              maxHeight: '90vh',
              overflowY: 'auto',
              background: 'var(--ink-panel)',
              borderColor: 'var(--paper-cream)',
              boxShadow: `10px 10px 0 ${accentBorder[selectedChapter.accent]}`,
            }}
          >
            {/* Modal Header */}
            <div
              style={{
                padding: '1.35rem 1.5rem',
                background: 'var(--ink-black)',
                borderBottom: `4px solid ${accentBorder[selectedChapter.accent]}`,
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'space-between',
                gap: '1rem',
              }}
            >
              <div>
                <span className="caption-tag">{selectedChapter.chapterCode}</span>
                <h3
                  id="chapter-modal-title"
                  style={{
                    margin: '0.6rem 0 0',
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(1.9rem, 4vw, 2.6rem)',
                    lineHeight: 0.98,
                    textTransform: 'uppercase',
                    color: 'var(--paper-cream)',
                  }}
                >
                  {selectedChapter.title}
                </h3>
              </div>

              <button
                type="button"
                aria-label="Close chapter details"
                onClick={() => setSelectedChapter(null)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '42px',
                  height: '42px',
                  flexShrink: 0,
                  cursor: 'pointer',
                  background: 'var(--accent-red)',
                  color: 'var(--paper-cream)',
                  border: '3px solid var(--ink-void)',
                  boxShadow: '3px 3px 0 var(--ink-void)',
                }}
              >
                <X size={20} />
              </button>
            </div>

            {/* Event Entries */}
            <div
              style={{
                padding: '1.5rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.15rem',
              }}
            >
              <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--paper-muted)' }}>
                Sample placeholder lineup — update actual event names, rules, venues, and
                registration links in <code>src/data/events.ts</code>.
              </p>

              {selectedChapter.events.map((ev) => (
                <div
                  key={ev.id}
                  style={{
                    background: 'var(--ink-charcoal)',
                    border: '3px solid var(--ink-void)',
                    boxShadow: '4px 4px 0 var(--ink-void)',
                    padding: '1.25rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.7rem',
                  }}
                >
                  <h4
                    style={{
                      margin: 0,
                      fontFamily: 'var(--font-condensed)',
                      fontSize: '1.55rem',
                      letterSpacing: '0.05em',
                      textTransform: 'uppercase',
                      color: 'var(--accent-yellow)',
                    }}
                  >
                    {ev.name}
                  </h4>

                  <p
                    style={{
                      margin: 0,
                      fontSize: '0.92rem',
                      lineHeight: 1.55,
                      color: 'var(--paper-warm)',
                    }}
                  >
                    {ev.description}
                  </p>

                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                      gap: '0.55rem',
                      paddingTop: '0.6rem',
                      borderTop: '2px dashed rgba(244,239,227,0.16)',
                      fontSize: '0.82rem',
                      color: 'var(--paper-dim)',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                      <Calendar size={14} color="#ffd400" aria-hidden="true" />
                      <span>{ev.dateTime}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                      <MapPin size={14} color="#e62429" aria-hidden="true" />
                      <span>{ev.venue}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                      <Ticket size={14} color="#0082ff" aria-hidden="true" />
                      <span>{ev.registration}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                      <UserCheck size={14} color="#ffd400" aria-hidden="true" />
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
