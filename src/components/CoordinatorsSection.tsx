import { useEffect, useMemo, useRef, useState } from 'react';
import { Award, Building2, ChevronDown, ChevronUp, Mail, Search, Users, X } from 'lucide-react';
import { assets } from '../config/assets';
import { siteConfig } from '../config/siteConfig';
import {
  coordinators,
  FACULTY_GROUPS,
  STUDENT_GROUPS,
  type CoordinatorProfile,
} from '../data/coordinators';

const FACULTY_ACCENTS = [
  '252, 238, 10', // electric yellow (Principal)
  '0, 240, 255',  // neon cyan
  '255, 0, 85',   // neon magenta
];

/**
 * Clipped scroll-drop wrapper:
 * - While hidden/falling: `overflow: hidden` keeps the tile strictly inside its
 *   own slot so it drops from above WITHOUT ever passing in front of other elements.
 * - Once settled: switches to `overflow: visible` so hover float + outer glow never clip.
 */
function DropReveal({
  delayMs = 0,
  children,
}: {
  delayMs?: number;
  children: React.ReactNode;
}) {
  const slotRef = useRef<HTMLDivElement | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      const id = window.setTimeout(() => {
        setRevealed(true);
        setSettled(true);
      }, 0);
      return () => window.clearTimeout(id);
    }

    const node = slotRef.current;
    if (!node) return;

    let settleTimer: number | undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry && entry.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
          settleTimer = window.setTimeout(() => {
            setSettled(true);
          }, delayMs + 720);
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (settleTimer !== undefined) window.clearTimeout(settleTimer);
    };
  }, [delayMs]);

  return (
    <div
      ref={slotRef}
      className={`drop-slot ${revealed ? 'drop-slot--in' : ''} ${
        settled ? 'drop-slot--settled' : ''
      }`}
    >
      <div
        className="drop-slot__inner"
        style={{ transitionDelay: revealed ? `${delayMs}ms` : '0ms' }}
      >
        {children}
      </div>
    </div>
  );
}

function FacultyCoordinatorDossier({
  profile,
  accentRgb,
}: {
  profile: CoordinatorProfile;
  accentRgb: string;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article
      className="glow-card faculty-dossier"
      style={{ '--accent': accentRgb } as React.CSSProperties}
      aria-label={`Faculty profile: ${profile.name}`}
    >
      <div className="faculty-portrait">
        <img
          src={imgFailed ? assets.fallbacks.portrait : profile.image}
          alt={`${profile.name} — ${profile.designation}`}
          loading="lazy"
          onError={() => setImgFailed(true)}
        />
        <div className="faculty-portrait__scrim" />
        <span className="faculty-portrait__code">{profile.dossierCode}</span>
        <div className="faculty-portrait__cap">
          <div className="faculty-portrait__role">{profile.designation}</div>
          <div className="faculty-portrait__name">{profile.name}</div>
        </div>
      </div>

      <div className="faculty-body">
        <div>
          <div className="faculty-body__meta">
            <span className="section-eyebrow section-eyebrow--magenta">{profile.group}</span>
            <span className="faculty-body__id">
              {profile.dossierCode} // {siteConfig.fullTitle}
            </span>
          </div>

          <h3 className="faculty-body__name">{profile.name}</h3>
          <div className="faculty-body__role">{profile.designation}</div>
          <div className="faculty-body__rule" aria-hidden="true" />
          <p className="faculty-body__desc">{profile.description}</p>
        </div>

        <div className="faculty-fields">
          <div className="dossier-box">
            <div className="dossier-box__label">
              <Building2 size={13} aria-hidden="true" />
              <span>Department</span>
            </div>
            <div className="dossier-box__value">{profile.department}</div>
          </div>

          <div className="dossier-box dossier-box--yellow">
            <div className="dossier-box__label">
              <Mail size={13} aria-hidden="true" />
              <span>Contact</span>
            </div>
            <div className="dossier-box__value">{profile.contact}</div>
          </div>

          {profile.additionalInfo && (
            <div className="dossier-box dossier-box--magenta">
              <Award size={15} color="#ff0055" style={{ flexShrink: 0 }} aria-hidden="true" />
              <span>{profile.additionalInfo}</span>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

function StudentCoordinatorCard({ profile }: { profile: CoordinatorProfile }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article
      className="cyber-card student-card"
      aria-label={`Student coordinator: ${profile.name}`}
    >
      <div className="student-card__portrait">
        <img
          src={imgFailed ? assets.fallbacks.portrait : profile.image}
          alt={`${profile.name} — ${profile.designation}`}
          loading="lazy"
          onError={() => setImgFailed(true)}
        />
        <div className="student-card__scrim" />
        <span className="student-card__code">{profile.dossierCode}</span>
        <div className="student-card__cap">
          <div className="student-card__role">{profile.designation}</div>
          <div className="student-card__name">{profile.name}</div>
        </div>
      </div>

      <div className="student-card__body">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
          <div className="student-card__meta">
            <span>
              {profile.department}
              {profile.yearOrRole ? ` • ${profile.yearOrRole}` : ''}
            </span>
            <span className="student-card__pill">{profile.group}</span>
          </div>
          <p className="student-card__desc">{profile.description}</p>
        </div>

        {profile.contact && (
          <div className="student-card__contact">{profile.contact}</div>
        )}
      </div>
    </article>
  );
}

export function CoordinatorsSection() {
  const [activeGroup, setActiveGroup] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showFacultyCommittee, setShowFacultyCommittee] = useState<boolean>(true);

  const primaryLeadership = useMemo(
    () =>
      coordinators.filter(
        (c) => c.category === 'faculty' && c.group === FACULTY_GROUPS[0],
      ),
    [],
  );

  const facultyCommittee = useMemo(
    () =>
      coordinators.filter(
        (c) => c.category === 'faculty' && c.group !== FACULTY_GROUPS[0],
      ),
    [],
  );

  const allStudents = useMemo(
    () => coordinators.filter((c) => c.category === 'student'),
    [],
  );

  const studentFilterOptions = useMemo(() => {
    const presentGroups = Array.from(new Set(allStudents.map((s) => s.group)));
    const ordered = [
      ...STUDENT_GROUPS.filter((g) => presentGroups.includes(g)),
      ...presentGroups.filter((g) => !(STUDENT_GROUPS as readonly string[]).includes(g)),
    ];
    return ['All', ...ordered];
  }, [allStudents]);

  const groupCounts = useMemo(() => {
    const counts: Record<string, number> = { All: allStudents.length };
    for (const s of allStudents) {
      counts[s.group] = (counts[s.group] ?? 0) + 1;
    }
    return counts;
  }, [allStudents]);

  const filteredStudents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allStudents.filter((s) => {
      const matchesGroup = activeGroup === 'All' || s.group === activeGroup;
      if (!matchesGroup) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.designation.toLowerCase().includes(q) ||
        s.department.toLowerCase().includes(q) ||
        s.group.toLowerCase().includes(q) ||
        (s.yearOrRole?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [allStudents, activeGroup, searchQuery]);

  return (
    <section id="coordinators" className="cyber-section">
      <div className="container">
        <div className="section-head">
          <span className="section-eyebrow">// The Crew // Directory</span>
          <h2 className="section-heading">Coordinators</h2>
          <p className="section-lead">
            Organizing committees for <strong>{siteConfig.fullTitle}</strong> loaded directly from{' '}
            <code>src/data/coordinators.ts</code>. Search or filter student teams instantly.
          </p>
        </div>

        {/* 01 // Primary Leadership (Principal, Vice Principal, Chief Coord) */}
        <div style={{ marginBottom: '3rem' }}>
          <div className="coord-subhead">
            <h3>01 // Primary Leadership</h3>
            <span className="section-eyebrow section-eyebrow--magenta">
              {primaryLeadership.length} Dossiers
            </span>
          </div>
          <div className="faculty-stack">
            {primaryLeadership.map((leader, idx) => (
              <DropReveal key={leader.id} delayMs={idx * 130}>
                <FacultyCoordinatorDossier
                  profile={leader}
                  accentRgb={FACULTY_ACCENTS[idx % FACULTY_ACCENTS.length]}
                />
              </DropReveal>
            ))}
          </div>
        </div>

        {/* 02 // Faculty Coordinators */}
        {facultyCommittee.length > 0 && (
          <div style={{ marginBottom: '3.5rem' }}>
            <button
              type="button"
              className="cyber-card collapse-bar"
              aria-expanded={showFacultyCommittee}
              onClick={() => setShowFacultyCommittee((open) => !open)}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 'clamp(0.95rem, 2.2vw, 1.12rem)',
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: 'var(--white)',
                  }}
                >
                  02 // Faculty Coordinators
                </span>
                <span className="section-eyebrow section-eyebrow--cyan">
                  {facultyCommittee.length} Members
                </span>
              </div>
              <span className="collapse-bar__action">
                <span>{showFacultyCommittee ? 'Collapse' : 'Expand'}</span>
                {showFacultyCommittee ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </span>
            </button>

            {showFacultyCommittee && (
              <div className="faculty-stack" style={{ marginTop: '1.25rem' }}>
                {facultyCommittee.map((faculty, idx) => (
                  <DropReveal key={faculty.id} delayMs={idx * 130}>
                    <FacultyCoordinatorDossier
                      profile={faculty}
                      accentRgb={FACULTY_ACCENTS[(idx + 1) % FACULTY_ACCENTS.length]}
                    />
                  </DropReveal>
                ))}
              </div>
            )}
          </div>
        )}

        {/* 03 // Student Coordinators */}
        <div>
          <div className="coord-subhead">
            <div>
              <h3>03 // Student Coordinators</h3>
              <p className="coord-helper">
                Showing {filteredStudents.length} of {allStudents.length} student coordinators
              </p>
            </div>
            <span className="section-eyebrow section-eyebrow--cyan">
              <Users size={12} aria-hidden="true" />
              <span>{studentFilterOptions.length - 1} Teams</span>
            </span>
          </div>

          <div className="cyber-card coord-toolbar">
            <div className="search-wrap">
              <Search size={16} className="search-icon" aria-hidden="true" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name, role, department, or team..."
                aria-label="Search student coordinators"
                className="search-input"
              />
              {searchQuery && (
                <button
                  type="button"
                  aria-label="Clear search"
                  className="search-clear"
                  onClick={() => setSearchQuery('')}
                >
                  <X size={14} />
                </button>
              )}
            </div>

            <div
              className="filter-bar"
              role="tablist"
              aria-label="Filter student coordinators by committee"
            >
              {studentFilterOptions.map((group) => {
                const isActive = activeGroup === group;
                return (
                  <button
                    key={group}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveGroup(group)}
                    className={`filter-chip ${isActive ? 'filter-chip--active' : ''}`}
                  >
                    <span>{group}</span>
                    <span className="filter-count">{groupCounts[group] ?? 0}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {filteredStudents.length > 0 ? (
            <div className="student-grid">
              {filteredStudents.map((student, idx) => (
                <DropReveal
                  key={`${activeGroup}-${student.id}`}
                  delayMs={(idx % 4) * 90}
                >
                  <StudentCoordinatorCard profile={student} />
                </DropReveal>
              ))}
            </div>
          ) : (
            <div
              className="cyber-card"
              style={{
                padding: '2.25rem 1.5rem',
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '0.9rem',
              }}
            >
              <p style={{ color: 'var(--warm)', fontSize: '0.95rem' }}>
                No coordinators matched <strong>&ldquo;{searchQuery}&rdquo;</strong> in{' '}
                <strong>{activeGroup}</strong>.
              </p>
              <button
                type="button"
                className="event-open-btn"
                onClick={() => {
                  setActiveGroup('All');
                  setSearchQuery('');
                }}
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
