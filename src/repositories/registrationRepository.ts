import type {
  Registration,
  UpdateRegistrationInput,
} from '../domain/registration';

/**
 * Payload persisted by a repository adapter when creating a registration.
 * `userId` and `email` MUST originate from a verified auth session/JWT.
 */
export interface PersistRegistrationRecord {
  userId: string;
  email: string;
  certificateName: string;
  college: string;
  department: string;
  academicYear: string;
  /**
   * Optional pre-generated code for adapters that do not generate codes in-DB
   * (e.g., future MongoDB backend). The PostgreSQL adapter delegates generation
   * to the atomic BEFORE INSERT trigger to preserve existing DB behavior.
   */
  registrationCode?: string;
}

export interface RegistrationListOptions {
  limit?: number;
  offset?: number;
}

/**
 * Database-agnostic persistence contract for Hackathon Registrations.
 *
 * Active implementation: `SupabaseRegistrationRepository` (PostgreSQL).
 * Future implementation: `MongoRegistrationRepository` (server-side API only).
 */
export interface RegistrationRepository {
  /** Adapter identifier for logging/diagnostics */
  readonly adapterName: string;

  /** Insert a new registration. Must throw `RegistrationError('DUPLICATE_REGISTRATION', ...)` on uniqueness conflict. */
  create(record: PersistRegistrationRecord): Promise<Registration>;

  /** Retrieve the registration belonging to an authenticated `userId`, or `null`. */
  findByUserId(userId: string): Promise<Registration | null>;

  /** Retrieve the registration matching a normalized `email`, or `null`. */
  findByEmail(email: string): Promise<Registration | null>;

  /** Lightweight existence check by `userId`. */
  existsByUserId(userId: string): Promise<boolean>;

  /** Lightweight existence check by `email`. */
  existsByEmail(email: string): Promise<boolean>;

  /**
   * Update permitted fields for the owner's registration.
   * Note: With current PostgreSQL RLS policies, end-user UPDATE is disallowed
   * and throws `RegistrationError('UNAUTHORIZED', ...)`.
   */
  updateByUserId(
    userId: string,
    patch: UpdateRegistrationInput,
  ): Promise<Registration>;

  /**
   * Administrative retrieval interface.
   * Must only be executed in a privileged server/admin context.
   */
  listAll(options?: RegistrationListOptions): Promise<Registration[]>;
}
