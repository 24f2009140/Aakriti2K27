import { Layers, Sparkles, Trophy, Users } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

const originStats = [
  {
    code: 'NODE 01',
    label: 'Festival Format',
    value: '2 Days',
    note: `${siteConfig.dates.fullRangeLabel} • ${siteConfig.hostName} Campus`,
    icon: Sparkles,
    accent: 'var(--magenta)',
  },
  {
    code: 'NODE 02',
    label: 'Event Chapters',
    value: '06 Arcs',
    note: 'Tech, Gaming, Workshops, Theater & more',
    icon: Layers,
    accent: 'var(--cyan)',
  },
  {
    code: 'NODE 03',
    label: 'Competitions',
    value: 'Sample Set',
    note: 'Reusable event catalogue ready for updates',
    icon: Trophy,
    accent: 'var(--yellow)',
  },
  {
    code: 'NODE 04',
    label: 'Hosted By',
    value: siteConfig.hostName,
    note: 'Faculty & student organizing committees',
    icon: Users,
    accent: 'var(--cyan)',
  },
];

export function AboutSection() {
  return (
    <section id="about" className="cyber-section cyber-section--alt">
      <div className="container">
        <div className="about-grid">
          <div className="cyber-card about-story">
            <span className="section-eyebrow section-eyebrow--magenta">
              // Origin Story // About
            </span>

            <h2>
              Not Just an Event. <span>A New Issue.</span>
            </h2>

            <p>
              <strong>{siteConfig.fullTitle}</strong> reimagines the annual college festival of{' '}
              <strong>{siteConfig.hostFullName}</strong> — where engineering brilliance, stage
              energy, gaming duels, and campus camaraderie collide across two unforgettable days.
            </p>

            <p>
              Every section of this digital issue is structured cleanly so official fest
              photographs, finalized schedules, event rules, and coordinator details can be updated
              effortlessly without altering the layout.
            </p>
          </div>

          <div className="stats-grid">
            {originStats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.code}
                  className="cyber-card stat-card"
                  style={{ '--stat-accent': stat.accent } as React.CSSProperties}
                >
                  <div className="stat-card__top">
                    <span>{stat.code}</span>
                    <Icon size={17} color={stat.accent} aria-hidden="true" />
                  </div>
                  <div className="stat-card__value">{stat.value}</div>
                  <div className="stat-card__label">{stat.label}</div>
                  <p className="stat-card__note">{stat.note}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
