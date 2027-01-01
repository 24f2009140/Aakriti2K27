import { useState, type CSSProperties } from 'react';
import { ArrowUpRight, Bookmark, Search } from 'lucide-react';
import { assets } from '../config/assets';
import { siteConfig } from '../config/siteConfig';
import { eventChapters, type EventSectionType } from '../data/events';
import { eventAccents } from '../data/festivalProgram';
import type { EventPanelSelection } from './EventPanel';
import { ScrollReveal } from './ScrollFX';

const tracks = [
  { id: 'tech', title: 'Tech Events', accent: 'cyan' },
  { id: 'fest', title: 'Fest Events', accent: 'magenta' },
] as const;

interface EventsSectionProps {
  onOpen: (selection: EventPanelSelection) => void;
  onViewSaved: () => void;
  savedCount: number;
}

export function EventsSection({ onOpen, onViewSaved, savedCount }: EventsSectionProps) {
  const [query, setQuery] = useState('');
  const [track, setTrack] = useState<EventSectionType | 'all'>('all');
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);

  const results = eventChapters
    .filter((chapter) => track === 'all' || chapter.section === track)
    .map((chapter) => ({
      chapter,
      items: chapter.events.filter((item) => {
        const text = [chapter.title, item.name, item.description, item.venue].join(' ').toLowerCase();
        return terms.every((term) => text.includes(term));
      }),
    }))
    .filter(({ items }) => items.length > 0);
  const resultCount = results.reduce((total, { items }) => total + items.length, 0);

  return (
    <section id="events" className="cyber-section cyber-section--alt">
      <div className="container">
        <ScrollReveal>
          <div className="section-head">
            <span className="section-eyebrow section-eyebrow--magenta">// Story Arcs // {siteConfig.fullTitle}</span>
            <h2 className="section-heading" id="events-heading" tabIndex={-1}>Events Lineup</h2>
            <p className="section-lead">Open a chapter for event details, or search the lineup by name or venue.</p>
          </div>
        </ScrollReveal>

        <div className="program-toolbar">
          <label className="program-search">
            <Search size={17} aria-hidden="true" />
            <span>Search events</span>
            <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Name or venue" />
          </label>
          <div className="program-switch" role="group" aria-label="Event track">
            <button type="button" className="program-btn" aria-pressed={track === 'all'} onClick={() => setTrack('all')}>All</button>
            {tracks.map((option) => (
              <button key={option.id} type="button" className="program-btn" aria-pressed={track === option.id} onClick={() => setTrack(option.id)}>
                {option.title}
              </button>
            ))}
          </div>
          <button type="button" className="program-btn" onClick={onViewSaved}>
            <Bookmark size={16} aria-hidden="true" /> My Schedule{savedCount > 0 ? ' (' + savedCount + ')' : ''}
          </button>
        </div>

        <p className="program-results" role="status">
          {resultCount} {resultCount === 1 ? 'event' : 'events'}{terms.length ? ' found' : ''}
        </p>

        {results.length === 0 && (
          <div className="program-empty glow-card">
            <p>No events match your search.</p>
            <button type="button" className="program-btn" onClick={() => { setQuery(''); setTrack('all'); }}>Clear Filters</button>
          </div>
        )}

        {tracks.map((option) => {
          const chapters = results.filter(({ chapter }) => chapter.section === option.id);
          if (!chapters.length) return null;

          return (
            <div key={option.id} className="program-track">
              <div className="track-header" style={{ '--track-accent': 'var(--' + option.accent + ')' } as CSSProperties}>
                <h3>{option.title}</h3>
                <span className={'section-eyebrow section-eyebrow--' + option.accent}>
                  {chapters.length} {chapters.length === 1 ? 'Chapter' : 'Chapters'}
                </span>
              </div>

              <div className="events-grid">
                {chapters.map(({ chapter, items }, index) => (
                  <ScrollReveal key={chapter.id} delayMs={index * 95}>
                    <article className="glow-card event-card" style={{ '--accent': eventAccents[chapter.accent], height: '100%' } as CSSProperties}>
                      <div className="event-card__media">
                        <img
                          src={imgErrors[chapter.id] ? assets.fallbacks.landscape : chapter.image}
                          alt={chapter.imageAlt}
                          loading="lazy"
                          onError={() => setImgErrors((previous) => previous[chapter.id] ? previous : { ...previous, [chapter.id]: true })}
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
                        {terms.length > 0 && (
                          <ul className="program-search-matches">
                            {items.map((event) => (
                              <li key={event.id}>
                                <button type="button" onClick={() => onOpen({ chapter, event })}>
                                  {event.name} <ArrowUpRight size={14} aria-hidden="true" />
                                </button>
                              </li>
                            ))}
                          </ul>
                        )}
                        <div className="event-card__foot">
                          <span className="event-card__count">
                            {items.length} {items.length === 1 ? 'Event' : 'Events'}
                          </span>
                          <button type="button" className="event-open-btn" aria-label={'Open chapter: ' + chapter.title} onClick={() => onOpen({ chapter })}>
                            <span>Open Chapter</span>
                            <ArrowUpRight size={14} aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </article>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
