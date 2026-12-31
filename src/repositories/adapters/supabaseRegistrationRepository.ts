import type { SupabaseClient } from '@supabase/supabase-js';
import {
  RegistrationError,
  normalizeEmail,
  type Registration,
  type UpdateRegistrationInput,
} from '../../domain/registration';
import type {
  PersistRegistrationRecord,
  RegistrationListOptions,
  RegistrationRepository,
} from '../registrationRepository';

/**
 * Internal PostgreSQL row shape (`public.hackathon_registrations`).
 * Kept private to this adapter so snake_case columns never leak into UI/services.
 */
interface HackathonRegistrationRow {
  id: string;
  user_id: string;
  certificate_name: string;
  email: string;
  college: string;
  department: string;
  academic_year: string;
  registration_code: string;
  created_at: string;
  updated_at: string;
}

const TABLE_NAME = 'hackathon_registrations';
const SELECT_COLUMNS =
  'id, user_id, certificate_name, email, college, department, academic_year, registration_code, created_at, updated_at';

function toDomainRegistration(row: HackathonRegistrationRow): Registration {
  return {
    id: row.id,
    userId: row.user_id,
    certificateName: row.certificate_name,
    email: row.email,
    college: row.college,
    department: row.department,
    academicYear: row.academic_year,
    registrationCode: row.registration_code,
    createdAt: new Date(row.created_at).toISOString(),
    updatedAt: new Date(row.updated_at).toISOString(),
  };
}

/**
 * Active Supabase PostgreSQL adapter implementing `RegistrationRepository`.
 *
 * Preserves all existing database guarantees:
 * - RLS enforces `auth.uid() = user_id` and verified JWT email match.
 * - `BEFORE INSERT` trigger atomically binds `user_id`/`email` and generates
 *   the unique `AK27-HACK-XXXXXX` registration code.
 * - Unique constraints on `user_id`, `lower(email)`, and `registration_code`.
 */
export class SupabaseRegistrationRepository implements RegistrationRepository {
  readonly adapterName = 'supabase-postgres';
  private readonly client: SupabaseClient | null;

  constructor(client: SupabaseClient | null) {
    this.client = client;
  }

  private requireClient(): SupabaseClient {
    if (!this.client) {
      throw new RegistrationError(
        'NOT_CONFIGURED',
        'Supabase is not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.',
      );
    }
    return this.client;
  }

  async create(record: PersistRegistrationRecord): Promise<Registration> {
    const client = this.requireClient();

    const { data, error } = await client
      .from(TABLE_NAME)
      .insert({
        user_id: record.userId,
        email: normalizeEmail(record.email),
        certificate_name: record.certificateName,
        college: record.college,
        department: record.department,
        academic_year: record.academicYear,
        // registration_code is generated atomically by the PostgreSQL trigger.
      })
      .select(SELECT_COLUMNS)
      .single();

    if (error) {
      if (error.code === '23505') {
        throw new RegistrationError(
          'DUPLICATE_REGISTRATION',
          'A registration already exists for this Google email address.',
          { cause: error },
        );
      }
      if (error.code === '42501') {
        throw new RegistrationError(
          'UNAUTHORIZED',
          'Permission denied while creating registration. Verify your Google account.',
          { cause: error },
        );
      }
      throw new RegistrationError(
        'REPOSITORY_ERROR',
        error.message || 'Could not complete registration. Please try again.',
        { cause: error },
      );
    }

    return toDomainRegistration(data as HackathonRegistrationRow);
  }

  async findByUserId(userId: string): Promise<Registration | null> {
    const client = this.requireClient();

    const { data, error } = await client
      .from(TABLE_NAME)
      .select(SELECT_COLUMNS)
      .eq('user_id', userId)
      .maybeSingle();

    if (error) {
      throw new RegistrationError(
        'REPOSITORY_ERROR',
        error.message || 'Could not retrieve registration.',
        { cause: error },
      );
    }

    return data ? toDomainRegistration(data as HackathonRegistrationRow) : null;
  }

  async findByEmail(email: string): Promise<Registration | null> {
    const client = this.requireClient();

    const { data, error } = await client
      .from(TABLE_NAME)
      .select(SELECT_COLUMNS)
      .ilike('email', normalizeEmail(email))
      .maybeSingle();

    if (error) {
      throw new RegistrationError(
        'REPOSITORY_ERROR',
        error.message || 'Could not look up registration by email.',
        { cause: error },
      );
    }

    return data ? toDomainRegistration(data as HackathonRegistrationRow) : null;
  }

  async existsByUserId(userId: string): Promise<boolean> {
    const existing = await this.findByUserId(userId);
    return existing !== null;
  }

  async existsByEmail(email: string): Promise<boolean> {
    const existing = await this.findByEmail(email);
    return existing !== null;
  }

  async updateByUserId(
    userId: string,
    patch: UpdateRegistrationInput,
  ): Promise<Registration> {
    const client = this.requireClient();

    const updatePayload: Record<string, string> = {};
    if (patch.certificateName !== undefined) {
      updatePayload.certificate_name = patch.certificateName.trim();
    }
    if (patch.college !== undefined) {
      updatePayload.college = patch.college.trim();
    }
    if (patch.department !== undefined) {
      updatePayload.department = patch.department.trim();
    }
    if (patch.academicYear !== undefined) {
      updatePayload.academic_year = patch.academicYear.trim();
    }

    const { data, error } = await client
      .from(TABLE_NAME)
      .update(updatePayload)
      .eq('user_id', userId)
      .select(SELECT_COLUMNS)
      .maybeSingle();

    if (error) {
      if (error.code === '42501') {
        throw new RegistrationError(
          'UNAUTHORIZED',
          'Updating registrations is restricted to administrators.',
          { cause: error },
        );
      }
      throw new RegistrationError(
        'REPOSITORY_ERROR',
        error.message || 'Could not update registration.',
        { cause: error },
      );
    }

    if (!data) {
      throw new RegistrationError(
        'NOT_FOUND',
        'No registration found for this user.',
      );
    }

    return toDomainRegistration(data as HackathonRegistrationRow);
  }

  async listAll(options?: RegistrationListOptions): Promise<Registration[]> {
    const client = this.requireClient();
    const limit = options?.limit ?? 100;
    const offset = options?.offset ?? 0;

    const { data, error } = await client
      .from(TABLE_NAME)
      .select(SELECT_COLUMNS)
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1);

    if (error) {
      if (error.code === '42501') {
        throw new RegistrationError(
          'UNAUTHORIZED',
          'Admin privileges are required to list all registrations.',
          { cause: error },
        );
      }
      throw new RegistrationError(
        'REPOSITORY_ERROR',
        error.message || 'Could not list registrations.',
        { cause: error },
      );
    }

    return ((data ?? []) as HackathonRegistrationRow[]).map(toDomainRegistration);
  }
}
