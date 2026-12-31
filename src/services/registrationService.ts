import {
  RegistrationError,
  normalizeEmail,
  normalizeRegistrationInput,
  validateRegistrationInput,
  type AuthenticatedParticipant,
  type CreateRegistrationInput,
  type Registration,
  type UpdateRegistrationInput,
} from '../domain/registration';
import type {
  RegistrationListOptions,
  RegistrationRepository,
} from '../repositories/registrationRepository';

/**
 * Database-agnostic Registration Service.
 *
 * Encapsulates all hackathon registration business rules:
 * - Requires verified authenticated identity.
 * - Normalizes & validates participant inputs identically across adapters.
 * - Handles duplicate detection gracefully without leaking DB-specific errors.
 * - Delegates all persistence to the injected `RegistrationRepository`.
 */
export class RegistrationService {
  private readonly repository: RegistrationRepository;

  constructor(repository: RegistrationRepository) {
    this.repository = repository;
  }

  get activeAdapter(): string {
    return this.repository.adapterName;
  }

  private assertAuthenticatedParticipant(
    participant: AuthenticatedParticipant | null,
  ): asserts participant is AuthenticatedParticipant {
    if (!participant?.userId || !participant?.email) {
      throw new RegistrationError(
        'UNAUTHENTICATED',
        'Please sign in with Google before accessing registration.',
      );
    }
    if (!participant.emailVerified) {
      throw new RegistrationError(
        'UNVERIFIED_EMAIL',
        'A verified Google email address is required to register.',
      );
    }
  }

  async getMyRegistration(
    participant: AuthenticatedParticipant | null,
  ): Promise<Registration | null> {
    this.assertAuthenticatedParticipant(participant);
    return this.repository.findByUserId(participant.userId);
  }

  async isRegistered(
    participant: AuthenticatedParticipant | null,
  ): Promise<boolean> {
    this.assertAuthenticatedParticipant(participant);
    return this.repository.existsByUserId(participant.userId);
  }

  async registerParticipant(
    participant: AuthenticatedParticipant | null,
    rawInput: CreateRegistrationInput,
  ): Promise<Registration> {
    this.assertAuthenticatedParticipant(participant);

    const normalized = normalizeRegistrationInput(rawInput);
    const fieldErrors = validateRegistrationInput(normalized);
    if (Object.keys(fieldErrors).length > 0) {
      throw new RegistrationError(
        'VALIDATION_ERROR',
        'Please correct the highlighted fields and try again.',
        { fieldErrors },
      );
    }

    const email = normalizeEmail(participant.email);

    try {
      return await this.repository.create({
        userId: participant.userId,
        email,
        certificateName: normalized.certificateName,
        college: normalized.college,
        department: normalized.department,
        academicYear: normalized.academicYear,
      });
    } catch (err) {
      // On duplicate conflict, return existing record if owned by this caller
      if (
        err instanceof RegistrationError &&
        err.code === 'DUPLICATE_REGISTRATION'
      ) {
        const existing = await this.repository.findByUserId(participant.userId);
        if (existing) {
          return existing;
        }
      }
      throw err;
    }
  }

  async updateMyRegistration(
    participant: AuthenticatedParticipant | null,
    patch: UpdateRegistrationInput,
  ): Promise<Registration> {
    this.assertAuthenticatedParticipant(participant);
    return this.repository.updateByUserId(participant.userId, patch);
  }

  async listAllRegistrations(
    options?: RegistrationListOptions,
  ): Promise<Registration[]> {
    return this.repository.listAll(options);
  }
}
