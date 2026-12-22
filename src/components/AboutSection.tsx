import { Layers, Sparkles, Trophy, Users } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

const originStats = [
  {
    code: 'PANEL A',
    label: 'Festival Format',
    value: '2 Days',
    note: '27–28 JAN 2027 • JNTUH Campus',
    icon: Sparkles,
    accent: 'var(--accent-red)',
  },
  {
    code: 'PANEL B',
    label: 'Event Chapters',
    value: '06 Arcs',
    note: 'Tech, Cultural, Gaming, Workshops & more',
    icon: Layers,
    accent: 'var(--accent-blue)',
  },
  {
    code: 'PANEL C',
    label: 'Competitions',
    value: 'Sample Set',
    note: 'Reusable event catalogue ready for updates',
    icon: Trophy,
    accent: 'var(--accent-yellow)',
  },
  {
    code: 'PANEL D',
    label: 'Hosted By',
    value: siteConfig.hostName,
    note: 'Faculty & student organizing committees',
    icon: Users,
    accent: 'var(--accent-red)',
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="section-block comic-stripe-bg"
      style={{ background: 'var(--ink-charcoal)' }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
            gap: '2rem',
            alignItems: 'start',
          }}
        >
          {/* Editorial Origin Spread */}
          <div className="comic-panel-paper halftone-paper" style={{ padding: '2rem 1.75rem' }}>
            <span className="caption-tag caption-tag--red">ORIGIN STORY // ABOUT</span>

            <h2
              style={{
                margin: '1rem 0 0.75rem',
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2.1rem, 4.5vw, 3.35rem)',
                lineHeight: 0.95,
                textTransform: 'uppercase',
                color: 'var(--ink-black)',
              }}
            >
              Not Just an Event.{' '}
              <span style={{ color: 'var(--accent-red)' }}>A New Issue.</span>
            </h2>

            <p
              style={{
                margin: '0 0 1rem',
                fontSize: '1.02rem',
                lineHeight: 1.65,
                color: '#23232c',
              }}
            >
              <strong>{siteConfig.fullTitle}</strong> reimagines the annual college festival of{' '}
              <strong>{siteConfig.hostFullName}</strong> as a bold, living graphic novel — where
              engineering brilliance, stage energy, gaming duels, and campus camaraderie collide
              across two unforgettable days.
            </p>

            <p
              style={{
                margin: 0,
                fontSize: '0.96rem',
                lineHeight: 1.65,
                color: '#3a3a46',
                paddingTop: '0.9rem',
                borderTop: '2px solid rgba(10,10,12,0.18)',
              }}
            >
              Every section of this digital issue is structured cleanly so official fest
              photographs, finalized schedules, event rules, and coordinator details can be updated
              effortlessly without altering the layout.
            </p>
          </div>

          {/* 2x2 Comic Stat Panels */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
              gap: '1rem',
            }}
          >
            {originStats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.code}
                  className="comic-panel"
                  style={{
                    padding: '1.35rem',
                    borderTop: `6px solid ${stat.accent}`,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.5rem',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.5rem',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        letterSpacing: '0.14em',
                        color: 'var(--accent-yellow)',
                      }}
                    >
                      {stat.code}
                    </span>
                    <Icon size={18} color="#f4efe3" aria-hidden="true" />
                  </div>

                  <div
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 'clamp(1.8rem, 3vw, 2.3rem)',
                      lineHeight: 1,
                      color: 'var(--paper-cream)',
                      textTransform: 'uppercase',
                    }}
                  >
                    {stat.value}
                  </div>

                  <div
                    style={{
                      fontFamily: 'var(--font-condensed)',
                      fontSize: '1rem',
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      color: 'var(--paper-warm)',
                    }}
                  >
                    {stat.label}
                  </div>

                  <p
                    style={{
                      margin: 0,
                      fontSize: '0.84rem',
                      lineHeight: 1.45,
                      color: 'var(--paper-muted)',
                    }}
                  >
                    {stat.note}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
