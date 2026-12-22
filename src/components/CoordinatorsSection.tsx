import { useMemo, useState } from 'react';
import {
  Award,
  Building2,
  ChevronDown,
  ChevronUp,
  Mail,
  Search,
  Users,
  X,
} from 'lucide-react';
import { assets } from '../config/assets';
import {
  coordinators,
  FACULTY_GROUPS,
  STUDENT_GROUPS,
  type CoordinatorProfile,
} from '../data/coordinators';

/**
 * A. FACULTY / PRIMARY COORDINATOR DOSSIER (Side-by-Side Layout)
 * Dedicated component — NOT shared with student cards.
 * Supports any number of faculty profiles directly from data.
 */
function FacultyCoordinatorDossier({ profile }: { profile: CoordinatorProfile }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article className="faculty-dossier" aria-label={`Faculty profile: ${profile.name}`}>
      {/* Left side: Large controlled head-and-chest portrait */}
      <div className="faculty-portrait-frame">
        <img
          src={imgFailed ? assets.fallbacks.portrait : profile.image}
          alt={`${profile.name} — ${profile.designation}`}
          loading="lazy"
          className="comic-photo"
          onError={() => setImgFailed(true)}
        />
        <div className="comic-photo-overlay" />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(10,10,12,0.02) 50%, rgba(10,10,12,0.92) 100%)',
          }}
        />

        <span className="faculty-portrait-code">{profile.dossierCode}</span>

        <div className="faculty-portrait-caption">
          <div className="faculty-portrait-role">{profile.designation}</div>
          <div className="faculty-portrait-name">{profile.name}</div>
        </div>
      </div>

      {/* Right side: Editorial dossier panel */}
      <div className="faculty-dossier-body halftone-dark">
        <div>
          <div className="faculty-dossier-meta">
            <span className="caption-tag caption-tag--red">{profile.group}</span>
            <span className="faculty-dossier-id">
              {profile.dossierCode} // AAKRITI 2K27
            </span>
          </div>

          <h3 className="faculty-dossier-title">{profile.name}</h3>
          <div className="faculty-dossier-role">{profile.designation}</div>

          <div className="faculty-dossier-rule" aria-hidden="true" />

          <p className="faculty-dossier-desc">{profile.description}</p>
        </div>

        <div className="faculty-dossier-info-grid">
          <div className="dossier-field dossier-field--blue">
            <div className="dossier-field__label">
              <Building2 size={13} aria-hidden="true" />
              <span>Department</span>
            </div>
            <div className="dossier-field__value">{profile.department}</div>
          </div>

          <div className="dossier-field dossier-field--yellow">
            <div className="dossier-field__label">
              <Mail size={13} aria-hidden="true" />
              <span>Contact</span>
            </div>
            <div className="dossier-field__value dossier-field__value--wrap">
              {profile.contact}
            </div>
          </div>

          {profile.additionalInfo && (
            <div className="dossier-field dossier-field--red dossier-field--full">
              <Award size={15} color="#e62429" style={{ flexShrink: 0 }} aria-hidden="true" />
              <span>{profile.additionalInfo}</span>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

/**
 * B. STUDENT COORDINATOR CARD (Portrait-First Vertical Layout)
 * Dedicated component — head-and-chest portrait on top, info panel directly below.
 */
function StudentCoordinatorCard({ profile }: { profile: CoordinatorProfile }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article className="student-card" aria-label={`Student coordinator: ${profile.name}`}>
      {/* Top: Fixed 3:4 head-and-chest portrait */}
      <div className="student-card__portrait">
        <img
          src={imgFailed ? assets.fallbacks.portrait : profile.image}
          alt={`${profile.name} — ${profile.designation}`}
          loading="lazy"
          className="comic-photo"
          onError={() => setImgFailed(true)}
        />
        <div className="comic-photo-overlay" />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(10,10,12,0.02) 56%, rgba(10,10,12,0.9) 100%)',
          }}
        />

        <span className="student-card__code">{profile.dossierCode}</span>

        <div className="student-card__overlay">
          <div className="student-card__role">{profile.designation}</div>
          <div className="student-card__name">{profile.name}</div>
        </div>
      </div>

      {/* Below portrait: Information box */}
      <div className="student-card__body">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
          <div className="student-card__meta">
            <span>
              {profile.department}
              {profile.yearOrRole ? ` • ${profile.yearOrRole}` : ''}
            </span>
            <span className="student-card__group-pill">{profile.group}</span>
          </div>
          <p className="student-card__desc">{profile.description}</p>
        </div>

        <div className="student-card__contact">{profile.contact}</div>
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

  // Dynamically derive filter tabs from configured groups + any extra group present in data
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

  const hasActiveFilter = activeGroup !== 'All' || searchQuery.trim().length > 0;

  return (
    <section
      id="coordinators"
      className="section-block halftone-dark"
      style={{ background: 'var(--ink-black)' }}
    >
      <div className="container">
        <div className="section-header">
          <div>
            <span className="caption-tag">THE CREW // EDITORIAL DIRECTORY</span>
          </div>
          <h2 className="section-title">Coordinators</h2>
          <p className="section-subtitle">
            Scalable, data-driven comic-book directory for AAKRITI 2K27 leadership and student
            committees. Primary leadership stays immediately visible in side-by-side dossiers;
            student teams support live category filtering and instant search.
          </p>
        </div>

        {/* ============================================================
            PART 1: PRIMARY LEADERSHIP — Always Visible Side-by-Side
        ============================================================ */}
        <div style={{ marginBottom: '3.25rem' }}>
          <div className="coord-subsection-header">
            <h3 className="coord-subsection-title">01 // Primary Leadership</h3>
            <span className="caption-tag caption-tag--red">
              {primaryLeadership.length} Dossiers
            </span>
          </div>

          <div className="faculty-stack">
            {primaryLeadership.map((leader) => (
              <FacultyCoordinatorDossier key={leader.id} profile={leader} />
            ))}
          </div>
        </div>

        {/* ============================================================
            PART 2: ADDITIONAL FACULTY COORDINATORS — Collapsible
        ============================================================ */}
        {facultyCommittee.length > 0 && (
          <div style={{ marginBottom: '4rem' }}>
            <button
              type="button"
              className="coord-collapse-bar"
              aria-expanded={showFacultyCommittee}
              onClick={() => setShowFacultyCommittee((open) => !open)}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                <span className="coord-subsection-title" style={{ margin: 0 }}>
                  02 // Faculty Coordinators
                </span>
                <span className="caption-tag caption-tag--blue">
                  {facultyCommittee.length} Members
                </span>
              </div>
              <span className="coord-collapse-action">
                <span>{showFacultyCommittee ? 'Collapse' : 'Expand'}</span>
                {showFacultyCommittee ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </span>
            </button>

            {showFacultyCommittee && (
              <div className="faculty-stack" style={{ marginTop: '1.25rem' }}>
                {facultyCommittee.map((faculty) => (
                  <FacultyCoordinatorDossier key={faculty.id} profile={faculty} />
                ))}
              </div>
            )}
          </div>
        )}

        {/* ============================================================
            PART 3: STUDENT COORDINATORS — Filterable, Searchable Grid
        ============================================================ */}
        <div className="student-directory-section">
          <div className="coord-subsection-header">
            <div>
              <h3 className="coord-subsection-title">03 // Student Coordinators</h3>
              <p className="coord-helper-text">
                Showing {filteredStudents.length} of {allStudents.length} student coordinators
              </p>
            </div>
            <span className="caption-tag caption-tag--blue">
              <Users size={13} aria-hidden="true" />
              <span>{studentFilterOptions.length - 1} Teams</span>
            </span>
          </div>

          {/* Search + Category Filter Toolbar */}
          <div className="coord-toolbar comic-panel">
            <div className="coord-search-wrap">
              <Search size={18} className="coord-search-icon" aria-hidden="true" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name, role, department, or team..."
                aria-label="Search student coordinators"
                className="coord-search-input"
              />
              {searchQuery && (
                <button
                  type="button"
                  aria-label="Clear search"
                  className="coord-search-clear"
                  onClick={() => setSearchQuery('')}
                >
                  <X size={16} />
                </button>
              )}
            </div>

            <div
              className="coord-filter-bar"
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
                    className={`coord-filter-chip ${isActive ? 'coord-filter-chip--active' : ''}`}
                  >
                    <span>{group}</span>
                    <span className="coord-filter-count">{groupCounts[group] ?? 0}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Results Grid or Empty State */}
          {filteredStudents.length > 0 ? (
            <div className="student-grid">
              {filteredStudents.map((student) => (
                <StudentCoordinatorCard key={student.id} profile={student} />
              ))}
            </div>
          ) : (
            <div className="coord-empty-state comic-panel">
              <p style={{ margin: 0, fontSize: '1rem', color: 'var(--paper-warm)' }}>
                No coordinators matched <strong>&ldquo;{searchQuery}&rdquo;</strong> in{' '}
                <strong>{activeGroup}</strong>.
              </p>
              {hasActiveFilter && (
                <button
                  type="button"
                  className="comic-btn comic-btn--yellow"
                  style={{ padding: '0.55rem 1.1rem', fontSize: '0.95rem' }}
                  onClick={() => {
                    setActiveGroup('All');
                    setSearchQuery('');
                  }}
                >
                  Reset Filters
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
