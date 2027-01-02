import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  CalendarPlus,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Lock,
  LogOut,
  ShieldAlert,
  Terminal,
} from 'lucide-react';
import { HackathonCountdown } from '../components/HackathonCountdown';
import { hackathonConfig } from '../config/hackathonConfig';
import { siteConfig } from '../config/siteConfig';
import { useAuth } from '../context/AuthContext';
import {
  RegistrationError,
  validateRegistrationInput,
  type AuthenticatedParticipant,
  type CreateRegistrationInput,
  type Registration,
  type RegistrationFieldErrors,
} from '../domain/registration';
import { hackathonRegistrationService } from '../services/hackathonRegistrationService';

function GoogleMark() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" style={{ flexShrink: 0 }}>
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.54 5.54 0 0 1-2.4 3.63v3h3.87c2.26-2.09 3.55-5.17 3.55-8.87Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.87-3c-1.08.72-2.45 1.16-4.06 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.09A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.29A7.2 7.2 0 0 1 4.9 12c0-.8.14-1.57.38-2.29V6.62H1.29A12 12 0 0 0 0 12c0 1.94.46 3.77 1.29 5.38l3.99-3.09Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.29 6.62l3.99 3.09C6.23 6.86 8.88 4.75 12 4.75Z"
      />
    </svg>
  );
}

interface HackathonRegisterPageProps {
  onNavigateHome: () => void;
}

export function HackathonRegisterPage({
  onNavigateHome,
}: HackathonRegisterPageProps) {
  const {
    user,
    isConfigured,
    isLoading: isAuthLoading,
    isVerifiedEmail,
    authError,
    clearError,
    signInWithGoogle,
    signOut,
  } = useAuth();

  const participant: AuthenticatedParticipant | null = useMemo(() => {
    if (!user?.id || !user.email) return null;
    return {
      userId: user.id,
      email: user.email,
      emailVerified: isVerifiedEmail,
    };
  }, [user, isVerifiedEmail]);

  const [existingReg, setExistingReg] = useState<Registration | null>(null);
  const [isCheckingReg, setIsCheckingReg] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<RegistrationFieldErrors>({});
  const [copied, setCopied] = useState<boolean>(false);

  const [fields, setFields] = useState<CreateRegistrationInput>({
    certificateName: '',
    college: '',
    department: '',
    academicYear: '',
  });

  // Pre-populate certificate name from Google profile if empty
  useEffect(() => {
    if (!user) return;
    const googleName = String(
      user.user_metadata?.full_name ?? user.user_metadata?.name ?? '',
    ).trim();
    if (googleName) {
      setFields((prev) =>
        prev.certificateName ? prev : { ...prev, certificateName: googleName },
      );
    }
  }, [user]);

  // Retrieve existing registration via database-agnostic service
  useEffect(() => {
    if (!isConfigured || !participant || !participant.emailVerified) {
      setExistingReg(null);
      setIsCheckingReg(false);
      return;
    }

    let cancelled = false;
    setIsCheckingReg(true);
    setSubmitError(null);

    const loadRegistration = async () => {
      try {
        const record = await hackathonRegistrationService.getMyRegistration(participant);
        if (!cancelled && record) {
          setExistingReg(record);
        }
      } catch (err) {
        if (!cancelled) {
          setSubmitError(
            err instanceof RegistrationError
              ? err.message
              : 'Could not verify existing registration status. You can still try submitting below.',
          );
        }
      } finally {
        if (!cancelled) setIsCheckingReg(false);
      }
    };

    void loadRegistration();

    return () => {
      cancelled = true;
    };
  }, [isConfigured, participant]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!participant || isSubmitting) return;

    setSubmitError(null);
    const errors = validateRegistrationInput(fields);
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setIsSubmitting(true);

    try {
      const created = await hackathonRegistrationService.registerParticipant(
        participant,
        fields,
      );
      setExistingReg(created);
    } catch (err) {
      if (err instanceof RegistrationError) {
        if (err.fieldErrors) setFieldErrors(err.fieldErrors);
        setSubmitError(err.message);
      } else {
        setSubmitError(
          'Network error while submitting registration. Your entries were preserved.',
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyCode = async () => {
    if (!existingReg?.registrationCode) return;
    try {
      await navigator.clipboard.writeText(existingReg.registrationCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API fallback ignored silently
    }
  };

  const handleDownloadIcs = () => {
    if (!existingReg) return;
    const summary = `${siteConfig.fullTitle} — Fest & Hackathon`;
    const description = `Registered participant: ${existingReg.certificateName} (${existingReg.registrationCode})\\nEmail: ${existingReg.email}\\nCollege: ${existingReg.college}`;
    const location = siteConfig.contact.venue;
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//AAKRITI 2K27//JNTUH UCEM//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'BEGIN:VEVENT',
      `UID:${existingReg.registrationCode}@aakriti2k27`,
      'DTSTART;VALUE=DATE:20270127',
      'DTEND;VALUE=DATE:20270129',
      `SUMMARY:${summary}`,
      `DESCRIPTION:${description}`,
      `LOCATION:${location}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'aakriti-2k27.ics';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const googleCalendarUrl = existingReg
    ? `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
        `${siteConfig.fullTitle} — Fest & Hackathon`,
      )}&dates=20270127/20270129&location=${encodeURIComponent(
        siteConfig.contact.venue,
      )}&details=${encodeURIComponent(
        `Registration ID: ${existingReg.registrationCode}\nParticipant: ${existingReg.certificateName}\nEmail: ${existingReg.email}`,
      )}`
    : '#';

  return (
    <section className="section-block halftone-dark hack-page">
      <div className="container hack-container">
        {/* Top Back Link & Issue Stamp */}
        <div className="hack-topbar">
          <button
            type="button"
            onClick={onNavigateHome}
            className="hack-back-btn"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to {siteConfig.fullTitle}</span>
          </button>
          <span className="caption-tag caption-tag--blue">
            {hackathonConfig.eventCode}
          </span>
        </div>

        {/* Heading + Compact Countdown */}
        <div className="hack-hero-row">
          <div>
            <span className="caption-tag caption-tag--red">
              {siteConfig.presentsLabel} • {siteConfig.dates.fullRangeLabel}
            </span>
            <h1 className="hack-title">
              Hackathon <span style={{ color: 'var(--accent-yellow)' }}>Registration</span>
            </h1>
            <p className="hack-subtitle">
              Verify your Google account to reserve your spot and receive your unique
              registration ID for {siteConfig.fullTitle}.
            </p>
          </div>

          <HackathonCountdown />
        </div>

        {/* Auth Error Alert */}
        {authError && (
          <div role="alert" className="hack-alert hack-alert--error">
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
              <ShieldAlert size={18} style={{ flexShrink: 0, marginTop: '0.1rem' }} />
              <span>{authError}</span>
            </div>
            <button
              type="button"
              className="hack-alert__dismiss"
              onClick={clearError}
            >
              Dismiss
            </button>
          </div>
        )}

        {/* MAIN STATE MACHINE */}
        <div className="hack-card comic-panel">
          {!isConfigured ? (
            /* 1. Missing Auth/Database Configuration Notice */
            <div className="hack-state-block">
              <div className="hack-state-badge">
                <Terminal size={16} aria-hidden="true" />
                <span>SETUP REQUIRED</span>
              </div>
              <h2 className="hack-card-title">Authentication Not Configured Yet</h2>
              <p className="hack-card-copy">
                Google OAuth and registration storage use <strong>Supabase</strong>. Add{' '}
                <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code> to your{' '}
                <code>.env.local</code> file (or Vercel environment variables), run the SQL
                migration in <code>supabase/migrations/001_hackathon_registrations.sql</code>,
                and redeploy.
              </p>
              <p className="hack-card-note">
                See <code>docs/HACKATHON_REGISTRATION_SETUP.md</code> for the exact Google Cloud
                Console and Supabase steps.
              </p>
            </div>
          ) : isAuthLoading || isCheckingReg ? (
            /* 2. Loading Session / Existing Registration */
            <div className="hack-state-block" style={{ alignItems: 'center', textAlign: 'center' }}>
              <Loader2 size={28} className="hack-spin" color="#ffd400" aria-hidden="true" />
              <span className="hack-card-copy">
                {isAuthLoading ? 'Checking authentication...' : 'Checking your registration...'}
              </span>
            </div>
          ) : !user ? (
            /* 3. Unauthenticated: Branded Google Verification Panel */
            <div className="hack-auth-panel">
              <div>
                <span className="caption-tag">STEP 01 // IDENTITY</span>
                <h2 className="hack-card-title">Verify Your Participant Email</h2>
                <p className="hack-card-copy">
                  Sign in with your Google account to unlock the registration form. Your verified
                  email will be locked to your entry to prevent duplicate registrations or
                  impersonation.
                </p>
              </div>

              <div className="hack-auth-action-box">
                <button
                  type="button"
                  onClick={() => void signInWithGoogle()}
                  className="comic-btn comic-btn--paper hack-google-btn"
                >
                  <GoogleMark />
                  <span>VERIFY WITH GOOGLE</span>
                </button>
                <span className="hack-auth-hint">
                  Redirects securely via Google OAuth (Supabase Auth)
                </span>
              </div>
            </div>
          ) : !isVerifiedEmail ? (
            /* 4. Signed In Without Verified Email */
            <div className="hack-state-block">
              <span className="caption-tag caption-tag--red">UNVERIFIED ACCOUNT</span>
              <h2 className="hack-card-title">Verified Google Email Required</h2>
              <p className="hack-card-copy">
                This account does not have a verified email address. Please sign out and choose
                a verified Google account.
              </p>
              <button
                type="button"
                onClick={() => void signOut()}
                className="comic-btn comic-btn--outline"
                style={{ alignSelf: 'flex-start' }}
              >
                <LogOut size={16} aria-hidden="true" />
                <span>Sign Out</span>
              </button>
            </div>
          ) : existingReg ? (
            /* 5. Registration Acknowledgement / Success Screen */
            <div className="hack-confirm-panel">
              <div className="hack-confirm-header">
                <div className="hack-confirm-status">
                  <CheckCircle2 size={24} color="#0a0a0c" aria-hidden="true" />
                  <span>REGISTRATION CONFIRMED</span>
                </div>
                <button
                  type="button"
                  onClick={() => void signOut()}
                  className="hack-signout-link"
                >
                  <LogOut size={14} aria-hidden="true" />
                  <span>Sign Out</span>
                </button>
              </div>

              <div className="hack-confirm-id-box">
                <div>
                  <div className="hack-confirm-id-label">UNIQUE REGISTRATION ID</div>
                  <div className="hack-confirm-id-value">
                    {existingReg.registrationCode}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => void handleCopyCode()}
                  className="comic-btn comic-btn--yellow"
                  style={{ padding: '0.55rem 1rem', fontSize: '0.95rem' }}
                >
                  {copied ? (
                    <>
                      <Check size={16} aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={16} aria-hidden="true" />
                      <span>Copy ID</span>
                    </>
                  )}
                </button>
              </div>

              <div className="hack-confirm-grid">
                <div className="hack-confirm-field">
                  <span className="hack-confirm-field__label">Certificate Name</span>
                  <span className="hack-confirm-field__val">
                    {existingReg.certificateName}
                  </span>
                </div>
                <div className="hack-confirm-field">
                  <span className="hack-confirm-field__label">Registered Email</span>
                  <span className="hack-confirm-field__val hack-mono">
                    {existingReg.email}
                  </span>
                </div>
                <div className="hack-confirm-field">
                  <span className="hack-confirm-field__label">College / Institution</span>
                  <span className="hack-confirm-field__val">{existingReg.college}</span>
                </div>
                <div className="hack-confirm-field">
                  <span className="hack-confirm-field__label">Department &amp; Year</span>
                  <span className="hack-confirm-field__val">
                    {existingReg.department} • {existingReg.academicYear}
                  </span>
                </div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                <button
                  type="button"
                  onClick={handleDownloadIcs}
                  className="comic-btn comic-btn--yellow"
                  style={{ padding: '0.6rem 1.05rem', fontSize: '0.82rem' }}
                >
                  <CalendarPlus size={16} aria-hidden="true" />
                  <span>Add to Calendar (.ics)</span>
                </button>
                <a
                  href={googleCalendarUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="comic-btn comic-btn--outline"
                  style={{ padding: '0.6rem 1.05rem', fontSize: '0.82rem', textDecoration: 'none' }}
                >
                  <CalendarPlus size={16} aria-hidden="true" />
                  <span>Google Calendar</span>
                </a>
              </div>

              <p className="hack-card-note">
                Save or copy your registration ID for check-in at {siteConfig.hostFullName}.
                Official invitation emails will be shared separately once email dispatch is
                enabled.
              </p>
            </div>
          ) : (
            /* 6. Authenticated Registration Form */
            <form onSubmit={(e) => void handleSubmit(e)} noValidate className="hack-form">
              <div className="hack-form-header">
                <div>
                  <span className="caption-tag caption-tag--blue">
                    STEP 02 // PARTICIPANT DETAILS
                  </span>
                  <h2 className="hack-card-title" style={{ marginTop: '0.6rem' }}>
                    Complete Your Entry
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => void signOut()}
                  className="hack-signout-link"
                >
                  <LogOut size={14} aria-hidden="true" />
                  <span>Sign Out</span>
                </button>
              </div>

              {submitError && (
                <div role="alert" className="hack-alert hack-alert--error">
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
                    <ShieldAlert size={18} style={{ flexShrink: 0, marginTop: '0.1rem' }} />
                    <span>{submitError}</span>
                  </div>
                </div>
              )}

              <div className="hack-form-grid">
                {/* 1. Certificate Name */}
                <div className="hack-field hack-field--full">
                  <label htmlFor="hack-cert-name" className="hack-label">
                    Name to appear on certificate <span className="hack-req">*</span>
                  </label>
                  <input
                    id="hack-cert-name"
                    type="text"
                    required
                    maxLength={120}
                    autoComplete="name"
                    value={fields.certificateName}
                    onChange={(e) => {
                      setFields((p) => ({ ...p, certificateName: e.target.value }));
                      if (fieldErrors.certificateName) {
                        setFieldErrors((p) => ({ ...p, certificateName: undefined }));
                      }
                    }}
                    placeholder="Full name as printed on certificate"
                    className={`hack-input ${fieldErrors.certificateName ? 'hack-input--error' : ''}`}
                  />
                  {fieldErrors.certificateName && (
                    <span className="hack-error-text">{fieldErrors.certificateName}</span>
                  )}
                </div>

                {/* 2. Verified Google Email (non-editable) */}
                <div className="hack-field hack-field--full">
                  <label htmlFor="hack-email" className="hack-label">
                    Verified Google email <Lock size={12} aria-hidden="true" />
                  </label>
                  <input
                    id="hack-email"
                    type="email"
                    readOnly
                    value={user.email ?? ''}
                    className="hack-input hack-input--locked"
                  />
                  <span className="hack-field-hint">
                    Locked to your authenticated Google account.
                  </span>
                </div>

                {/* 3. College / Institution */}
                <div className="hack-field hack-field--full">
                  <label htmlFor="hack-college" className="hack-label">
                    College / institution name <span className="hack-req">*</span>
                  </label>
                  <input
                    id="hack-college"
                    type="text"
                    required
                    maxLength={160}
                    autoComplete="organization"
                    value={fields.college}
                    onChange={(e) => {
                      setFields((p) => ({ ...p, college: e.target.value }));
                      if (fieldErrors.college) {
                        setFieldErrors((p) => ({ ...p, college: undefined }));
                      }
                    }}
                    placeholder="e.g., JNTUH University College of Engineering Manthani"
                    className={`hack-input ${fieldErrors.college ? 'hack-input--error' : ''}`}
                  />
                  {fieldErrors.college && (
                    <span className="hack-error-text">{fieldErrors.college}</span>
                  )}
                </div>

                {/* 4. Department / Branch */}
                <div className="hack-field">
                  <label htmlFor="hack-dept" className="hack-label">
                    Department / branch <span className="hack-req">*</span>
                  </label>
                  <input
                    id="hack-dept"
                    type="text"
                    required
                    maxLength={120}
                    value={fields.department}
                    onChange={(e) => {
                      setFields((p) => ({ ...p, department: e.target.value }));
                      if (fieldErrors.department) {
                        setFieldErrors((p) => ({ ...p, department: undefined }));
                      }
                    }}
                    placeholder="e.g., CSE, ECE, IT"
                    className={`hack-input ${fieldErrors.department ? 'hack-input--error' : ''}`}
                  />
                  {fieldErrors.department && (
                    <span className="hack-error-text">{fieldErrors.department}</span>
                  )}
                </div>

                {/* 5. Current Academic Year */}
                <div className="hack-field">
                  <label htmlFor="hack-year" className="hack-label">
                    Current academic year <span className="hack-req">*</span>
                  </label>
                  <select
                    id="hack-year"
                    required
                    value={fields.academicYear}
                    onChange={(e) => {
                      setFields((p) => ({ ...p, academicYear: e.target.value }));
                      if (fieldErrors.academicYear) {
                        setFieldErrors((p) => ({ ...p, academicYear: undefined }));
                      }
                    }}
                    className={`hack-input ${fieldErrors.academicYear ? 'hack-input--error' : ''}`}
                  >
                    <option value="">Select year</option>
                    {hackathonConfig.academicYears.map((yr) => (
                      <option key={yr} value={yr}>
                        {yr}
                      </option>
                    ))}
                  </select>
                  {fieldErrors.academicYear && (
                    <span className="hack-error-text">{fieldErrors.academicYear}</span>
                  )}
                </div>
              </div>

              <div className="hack-form-footer">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="comic-btn comic-btn--red"
                  style={{ opacity: isSubmitting ? 0.72 : 1 }}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={18} className="hack-spin" aria-hidden="true" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <span>Complete Registration</span>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
