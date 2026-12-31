import { Layers, Sparkles, Trophy, Users } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { ScrollReveal } from './ScrollFX';

const originStats = [
  {
    code: 'NODE 01',
    label: 'Festival Format',
    value: '2 Days',
    note: `${siteConfig.dates.fullRangeLabel} • ${siteConfig.hostName} Campus`,
    icon: Sparkles,
    accent: 'var(--magenta)',
    rgb: '255, 0, 85',
  },
  {
    code: 'NODE 02',
    label: 'Event Chapters',
    value: '06 Arcs',
    note: 'Tech, Gaming, Workshops, Theater & more',
    icon: Layers,
    accent: 'var(--cyan)',
    rgb: '0, 240, 255',
  },
  {
    code: 'NODE 03',
    label: 'Competitions',
    value: 'Sample Set',
    note: 'Reusable event catalogue ready for updates',
    icon: Trophy,
    accent: 'var(--yellow)',
    rgb: '252, 238, 10',
  },
  {
    code: 'NODE 04',
    label: 'Hosted By',
    value: 'JNTUHUCEM',
    note: 'HOSTED BY JNTUHUCEM.',
    icon: Users,
    accent: 'var(--cyan)',
    rgb: '0, 240, 255',
  },
];

export function AboutSection() {
  return (
    <section id="about" className="cyber-section cyber-section--alt">
      <div className="container">
        <div className="about-grid">
          <ScrollReveal>
            <div
              className="glow-card about-story"
              style={{ '--accent': '0, 240, 255' } as React.CSSProperties}
            >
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
          </ScrollReveal>

          <div className="stats-grid">
            {originStats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <ScrollReveal key={stat.code} delayMs={idx * 85}>
                  <div
                    className="glow-card stat-card"
                    style={
                      {
                        '--accent': stat.rgb,
                        '--stat-accent': stat.accent,
                      } as React.CSSProperties
                    }
                  >
                    <div className="stat-card__top">
                      <span>{stat.code}</span>
                      <Icon size={17} color={stat.accent} aria-hidden="true" />
                    </div>
                    <div className="stat-card__value">{stat.value}</div>
                    <div className="stat-card__label">{stat.label}</div>
                    <p className="stat-card__note">{stat.note}</p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
