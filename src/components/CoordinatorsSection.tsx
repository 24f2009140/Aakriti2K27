import { useEffect, useMemo, useRef, useState } from 'react';
import { Award, Building2, ChevronDown, ChevronUp, ExternalLink, Mail, Users } from 'lucide-react';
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

/**
 * Minimal, equidistant student coordinator tile:
 * ONLY photo, name, and LinkedIn hyperlink.
 */
function StudentCoordinatorTile({ profile }: { profile: CoordinatorProfile }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article
      className="cyber-card student-tile"
      aria-label={`Student coordinator: ${profile.name}`}
    >
      <div className="student-tile__portrait">
        <img
          src={imgFailed ? assets.fallbacks.portrait : profile.image}
          alt={profile.name}
          loading="lazy"
          style={profile.imagePosition ? { objectPosition: profile.imagePosition } : undefined}
          onError={() => setImgFailed(true)}
        />
      </div>

      <div className="student-tile__body">
        <h4 className="student-tile__name">{profile.name}</h4>
        {profile.linkedinUrl && (
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="student-tile__linkedin"
          >
            <span>LinkedIn</span>
            <ExternalLink size={12} aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
}

export function CoordinatorsSection() {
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

  const studentSections = useMemo(() => {
    const allStudents = coordinators.filter((c) => c.category === 'student');
    return STUDENT_GROUPS.map((group) => ({
      role: group,
      members: allStudents.filter((s) => s.group === group),
    })).filter((section) => section.members.length > 0);
  }, []);

  const totalStudents = useMemo(
    () => studentSections.reduce((sum, s) => sum + s.members.length, 0),
    [studentSections],
  );

  return (
    <section id="coordinators" className="cyber-section">
      <div className="container">
        <div className="section-head">
          <span className="section-eyebrow">// The Crew // Directory</span>
          <h2 className="section-heading">Coordinators</h2>
          <p className="section-lead">
            Organizing committees for <strong>{siteConfig.fullTitle}</strong>.
          </p>
        </div>

        {/* 01 // Primary Leadership */}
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
              className="collapse-toggle"
              aria-expanded={showFacultyCommittee}
              onClick={() => setShowFacultyCommittee((open) => !open)}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.7rem' }}>
                <strong>02 // Faculty Coordinators</strong>
                <span className="section-eyebrow section-eyebrow--cyan">
                  {facultyCommittee.length} Members
                </span>
              </span>
              <span className="collapse-toggle__action">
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

        {/* 03 // Student Coordinators — Role Sections with Centered Bars & Equidistant Tiles */}
        <div className="student-dir">
          <div className="coord-subhead">
            <h3>03 // Student Coordinators</h3>
            <span className="section-eyebrow section-eyebrow--cyan">
              <Users size={12} aria-hidden="true" />
              <span>{totalStudents} Members</span>
            </span>
          </div>

          <div className="student-role-sections">
            {studentSections.map((section) => (
              <div key={section.role} className="student-role-section">
                <div className="student-role-bar">
                  <span className="student-role-bar__line" aria-hidden="true" />
                  <h4 className="student-role-bar__title">{section.role}</h4>
                  <span className="student-role-bar__line" aria-hidden="true" />
                </div>

                <div className="student-role-grid">
                  {section.members.map((student, idx) => (
                    <DropReveal key={student.id} delayMs={(idx % 4) * 70}>
                      <StudentCoordinatorTile profile={student} />
                    </DropReveal>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
