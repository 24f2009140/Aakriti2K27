import { CalendarClock, CheckSquare } from 'lucide-react';
import { scheduleIssues, type ScheduleIssue } from '../data/dates';
import { ScrollReveal } from './ScrollFX';

const accentColor: Record<ScheduleIssue['accent'], string> = {
  red: 'var(--magenta)',
  blue: 'var(--cyan)',
  yellow: 'var(--yellow)',
  cream: 'var(--white)',
};

const accentRgb: Record<ScheduleIssue['accent'], string> = {
  red: '255, 0, 85',
  blue: '0, 240, 255',
  yellow: '252, 238, 10',
  cream: '244, 247, 255',
};

export function DatesSection() {
  return (
    <section id="schedule" className="cyber-section">
      <div className="container">
        <ScrollReveal>
          <div className="section-head">
            <span className="section-eyebrow section-eyebrow--cyan">
              // Issue Timeline // 2K27
            </span>
            <h2 className="section-heading">Important Dates &amp; Schedule</h2>
            <p className="section-lead">
              Key festival milestones synced from <code>src/data/dates.ts</code>. Replace the
              clearly marked placeholders once official timings are confirmed.
            </p>
          </div>
        </ScrollReveal>

        <div className="dates-grid">
          {scheduleIssues.map((issue, idx) => {
            const accent = accentColor[issue.accent];
            const rgb = accentRgb[issue.accent];
            return (
              <ScrollReveal key={issue.id} delayMs={idx * 90}>
                <article
                  className="glow-card date-card"
                  style={
                    {
                      '--accent': rgb,
                      '--issue-accent': accent,
                      height: '100%',
                    } as React.CSSProperties
                  }
                >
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
                      <li key={item}>
                        <CheckSquare
                          size={14}
                          style={{ flexShrink: 0, marginTop: '0.18rem', color: accent }}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                  <div className="date-card__foot">{issue.isPlaceholderNote}</div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
