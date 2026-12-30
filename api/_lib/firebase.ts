import type { SessionRole } from '../../shared/api.ts';
import type { Session } from '../../shared/types.ts';

export interface CreatedSessionTokens {
  session: Session;
  intakeToken: string;
  workspaceToken: string;
}

export interface SessionLookupResult {
  session: Session;
  role: SessionRole;
}

export async function createSession(): Promise<CreatedSessionTokens> {
  throw new Error('Not Implemented: createSession');
}

export async function getSessionByToken(
  _token: string,
): Promise<SessionLookupResult | null> {
  throw new Error('Not Implemented: getSessionByToken');
}

export async function saveSession(_session: Session): Promise<void> {
  throw new Error('Not Implemented: saveSession');
}
