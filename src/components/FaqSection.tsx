import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { ScrollReveal } from './ScrollFX';

interface FaqItem {
  id: string;
  q: string;
  a: string;
  rgb: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'who-can-join',
    q: `Who can participate in ${siteConfig.fullTitle}?`,
    a: `Students from ${siteConfig.hostFullName} and invited engineering/degree colleges are welcome to register for technical, gaming, cultural, and workshop events. Bring a valid college ID card on fest days.`,
    rgb: '0, 240, 255',
  },
  {
    id: 'dates-venue',
    q: 'When and where is the fest held?',
    a: `${siteConfig.fullTitle} runs on ${siteConfig.dates.fullRangeLabel} at ${siteConfig.hostFullName} campus. Specific hall and arena timings are listed inside each event chapter.`,
    rgb: '252, 238, 10',
  },
  {
    id: 'how-to-register',
    q: 'How do I register for events or the Hackathon?',
    a: 'Use the Register button in the hero for a quick demo fest pass, or head to the Hackathon route in the navigation bar to sign in with Google and submit your verified registration.',
    rgb: '255, 0, 85',
  },
  {
    id: 'certificates',
    q: 'Will participants receive certificates?',
    a: 'Yes — verified participants receive digital or printed participation certificates, and winners in competitive tracks receive merit certificates and prizes during the valedictory ceremony.',
    rgb: '0, 240, 255',
  },
  {
    id: 'team-size',
    q: 'Can I participate solo or in a team?',
    a: 'Both formats are supported depending on the track — hackathons, LAN tournaments, and Free Fire require squads, while workshops and select fun/coding rounds allow individual entries.',
    rgb: '252, 238, 10',
  },
  {
    id: 'support',
    q: 'Who do I contact for help or updates?',
    a: `Reach out to the helpdesk at ${siteConfig.contact.email} or call the listed faculty/student coordinators in the Coordinators directory above.`,
    rgb: '255, 0, 85',
  },
];

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section id="faq" className="cyber-section cyber-section--alt">
      <div className="container">
        <ScrollReveal>
          <div className="section-head">
            <span className="section-eyebrow section-eyebrow--cyan">
              // Knowledge Base // FAQ
            </span>
            <h2 className="section-heading">Frequently Asked Questions</h2>
            <p className="section-lead">
              Quick answers for attendees, teams, and visiting colleges preparing for{' '}
              <strong>{siteConfig.fullTitle}</strong>.
            </p>
          </div>
        </ScrollReveal>

        <div className="faq-list">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openId === item.id;
            return (
              <ScrollReveal key={item.id} delayMs={idx * 60}>
                <div
                  className={`glow-card faq-item ${isOpen ? 'faq-item--open' : ''}`}
                  style={{ '--accent': item.rgb } as React.CSSProperties}
                >
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                  >
                    <span className="faq-index">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="faq-question">{item.q}</span>
                    <ChevronDown
                      size={18}
                      className={`faq-chevron ${isOpen ? 'faq-chevron--open' : ''}`}
                      aria-hidden="true"
                    />
                  </button>

                  <div
                    id={`faq-panel-${item.id}`}
                    className={`faq-panel ${isOpen ? 'faq-panel--open' : ''}`}
                    role="region"
                  >
                    <div className="faq-panel__inner">
                      <p>{item.a}</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
