import { supabase } from '../lib/supabase';
import { SupabaseRegistrationRepository } from '../repositories/adapters/supabaseRegistrationRepository';
import { RegistrationService } from './registrationService';

/**
 * Composition root for Hackathon Registration.
 *
 * Active adapter: Supabase PostgreSQL (`SupabaseRegistrationRepository`).
 * To migrate to MongoDB later, swap the injected repository here for an API-backed
 * adapter without modifying frontend components or `RegistrationService`.
 */
const activeRepository = new SupabaseRegistrationRepository(supabase);

export const hackathonRegistrationService = new RegistrationService(
  activeRepository,
);
