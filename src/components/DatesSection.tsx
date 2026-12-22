import { CalendarClock, CheckSquare } from 'lucide-react';
import { scheduleIssues, type ScheduleIssue } from '../data/dates';

const accentMap: Record<
  ScheduleIssue['accent'],
  { bar: string; badgeBg: string; badgeColor: string; shadow: string }
> = {
  red: {
    bar: 'var(--accent-red)',
    badgeBg: 'var(--accent-red)',
    badgeColor: 'var(--paper-cream)',
    shadow: '6px 6px 0 var(--accent-red)',
  },
  blue: {
    bar: 'var(--accent-blue)',
    badgeBg: 'var(--accent-blue)',
    badgeColor: 'var(--paper-cream)',
    shadow: '6px 6px 0 var(--accent-blue)',
  },
  yellow: {
    bar: 'var(--accent-yellow)',
    badgeBg: 'var(--accent-yellow)',
    badgeColor: 'var(--ink-black)',
    shadow: '6px 6px 0 var(--accent-yellow)',
  },
  cream: {
    bar: 'var(--paper-cream)',
    badgeBg: 'var(--paper-cream)',
    badgeColor: 'var(--ink-black)',
    shadow: '6px 6px 0 var(--paper-cream)',
  },
};

export function DatesSection() {
  return (
    <section
      id="schedule"
      className="section-block halftone-dark"
      style={{ background: 'var(--ink-black)' }}
    >
      <div className="container">
        <div className="section-header">
          <div>
            <span className="caption-tag caption-tag--blue">ISSUE TIMELINE // 2K27</span>
          </div>
          <h2 className="section-title">Important Dates &amp; Schedule</h2>
          <p className="section-subtitle">
            Key festival milestones formatted as collectible comic-issue panels. Replace the
            clearly marked placeholders in <code>src/data/dates.ts</code> once official timings are
            confirmed.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 275px), 1fr))',
            gap: '1.5rem',
          }}
        >
          {scheduleIssues.map((issue) => {
            const theme = accentMap[issue.accent];
            return (
              <article
                key={issue.id}
                className="comic-panel"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  borderColor: 'var(--ink-void)',
                  boxShadow: theme.shadow,
                  overflow: 'hidden',
                }}
              >
                {/* Top Issue Header Band */}
                <div
                  style={{
                    background: theme.badgeBg,
                    color: theme.badgeColor,
                    padding: '0.65rem 1.1rem',
                    borderBottom: '3px solid var(--ink-void)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.5rem',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.78rem',
                      fontWeight: 700,
                      letterSpacing: '0.14em',
                    }}
                  >
                    {issue.issueLabel}
                  </span>
                  <CalendarClock size={16} aria-hidden="true" />
                </div>

                {/* Body */}
                <div
                  style={{
                    padding: '1.35rem 1.25rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.85rem',
                    flex: 1,
                  }}
                >
                  <div>
                    <h3
                      style={{
                        margin: 0,
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.85rem',
                        lineHeight: 1,
                        textTransform: 'uppercase',
                        color: 'var(--paper-cream)',
                      }}
                    >
                      {issue.title}
                    </h3>
                    <div
                      style={{
                        marginTop: '0.5rem',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.92rem',
                        fontWeight: 700,
                        color: 'var(--accent-yellow)',
                      }}
                    >
                      {issue.dateDisplay}
                    </div>
                    <div
                      style={{
                        marginTop: '0.15rem',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.76rem',
                        color: 'var(--paper-muted)',
                      }}
                    >
                      {issue.timeRange}
                    </div>
                  </div>

                  <p
                    style={{
                      margin: 0,
                      fontSize: '0.9rem',
                      lineHeight: 1.55,
                      color: 'var(--paper-dim)',
                    }}
                  >
                    {issue.summary}
                  </p>

                  <ul
                    style={{
                      margin: 0,
                      padding: 0,
                      listStyle: 'none',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.45rem',
                      paddingTop: '0.7rem',
                      borderTop: '2px dashed rgba(244,239,227,0.18)',
                    }}
                  >
                    {issue.highlights.map((item) => (
                      <li
                        key={item}
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '0.5rem',
                          fontSize: '0.84rem',
                          color: 'var(--paper-warm)',
                        }}
                      >
                        <CheckSquare
                          size={14}
                          style={{ flexShrink: 0, marginTop: '0.2rem', color: theme.bar }}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Placeholder footer strip */}
                <div
                  style={{
                    padding: '0.55rem 1.25rem',
                    background: 'rgba(0,0,0,0.42)',
                    borderTop: '2px solid rgba(244,239,227,0.1)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.68rem',
                    color: 'var(--paper-muted)',
                  }}
                >
                  {issue.isPlaceholderNote}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
