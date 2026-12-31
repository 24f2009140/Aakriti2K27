/**
 * Canonical, database-independent domain model for Hackathon Registrations.
 *
 * Rules:
 * - No Supabase, PostgreSQL, or MongoDB types may be imported here.
 * - Internal identifiers (`id`, `userId`) are kept strictly separate from
 *   the human-readable `registrationCode` (`AK27-HACK-XXXXXX`).
 * - All timestamps are ISO 8601 UTC strings.
 */

export interface Registration {
  /** Internal unique registration record ID (UUID string) */
  id: string;
  /** Authenticated user ID from the identity provider (UUID string) */
  userId: string;
  /** Full name as printed on the participant certificate (2..120 chars) */
  certificateName: string;
  /** Verified lowercase email address (unique across registrations) */
  email: string;
  /** College / institution name (2..160 chars) */
  college: string;
  /** Department / branch (2..120 chars) */
  department: string;
  /** Current academic year (2..40 chars) */
  academicYear: string;
  /** Human-readable unique acknowledgement ID (e.g., AK27-HACK-A1B2C3) */
  registrationCode: string;
  /** ISO 8601 UTC creation timestamp */
  createdAt: string;
  /** ISO 8601 UTC last-updated timestamp */
  updatedAt: string;
}

export interface AuthenticatedParticipant {
  userId: string;
  email: string;
  emailVerified: boolean;
}

export interface CreateRegistrationInput {
  certificateName: string;
  college: string;
  department: string;
  academicYear: string;
}

export interface UpdateRegistrationInput {
  certificateName?: string;
  college?: string;
  department?: string;
  academicYear?: string;
}

export interface RegistrationFieldErrors {
  certificateName?: string;
  college?: string;
  department?: string;
  academicYear?: string;
}

export type RegistrationErrorCode =
  | 'UNAUTHENTICATED'
  | 'UNVERIFIED_EMAIL'
  | 'VALIDATION_ERROR'
  | 'DUPLICATE_REGISTRATION'
  | 'NOT_FOUND'
  | 'UNAUTHORIZED'
  | 'NOT_CONFIGURED'
  | 'REPOSITORY_ERROR';

export class RegistrationError extends Error {
  readonly code: RegistrationErrorCode;
  readonly fieldErrors?: RegistrationFieldErrors;
  readonly cause?: unknown;

  constructor(
    code: RegistrationErrorCode,
    message: string,
    options?: { fieldErrors?: RegistrationFieldErrors; cause?: unknown },
  ) {
    super(message);
    this.name = 'RegistrationError';
    this.code = code;
    this.fieldErrors = options?.fieldErrors;
    this.cause = options?.cause;
  }
}

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function normalizeRegistrationInput(
  input: CreateRegistrationInput,
): CreateRegistrationInput {
  return {
    certificateName: input.certificateName.trim(),
    college: input.college.trim(),
    department: input.department.trim(),
    academicYear: input.academicYear.trim(),
  };
}

/**
 * Shared validation rules mirroring PostgreSQL CHECK constraints.
 * Used identically on the frontend, service layer, and future backend API routes.
 */
export function validateRegistrationInput(
  input: CreateRegistrationInput,
): RegistrationFieldErrors {
  const errors: RegistrationFieldErrors = {};
  const certificateName = input.certificateName.trim();
  const college = input.college.trim();
  const department = input.department.trim();
  const academicYear = input.academicYear.trim();

  if (certificateName.length < 2) {
    errors.certificateName =
      'Enter your full name as it should appear on the certificate.';
  } else if (certificateName.length > 120) {
    errors.certificateName = 'Certificate name must be 120 characters or fewer.';
  }

  if (college.length < 2) {
    errors.college = 'Enter your college or institution name.';
  } else if (college.length > 160) {
    errors.college = 'College name must be 160 characters or fewer.';
  }

  if (department.length < 2) {
    errors.department = 'Enter your department or branch.';
  } else if (department.length > 120) {
    errors.department = 'Department must be 120 characters or fewer.';
  }

  if (academicYear.length < 2) {
    errors.academicYear = 'Select your current academic year.';
  } else if (academicYear.length > 40) {
    errors.academicYear = 'Academic year must be 40 characters or fewer.';
  }

  return errors;
}

export function formatRegistrationCode(randomHex: string, prefix = 'AK27-HACK'): string {
  return `${prefix}-${randomHex.toUpperCase()}`;
}
