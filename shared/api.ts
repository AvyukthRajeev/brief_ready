import type { Requirement, Session, Status, Task } from './types.ts';

export type SessionRole = 'intake' | 'workspace';

export interface ApiErrorResponse {
  error: string;
}

// POST /api/sessions
export interface CreateSessionRequest {}

export interface CreateSessionResponse {
  intakeToken: string;
  workspaceToken: string;
}

// GET /api/session?token=...
export interface GetSessionQuery {
  token: string;
}

export interface GetSessionResponse {
  session: Session;
  role: SessionRole;
}

// POST /api/analyse
export interface AnalyseRequest {
  token: string;
  text: string;
}

export interface AnalyseResponse {
  session: Session;
}

// POST /api/answer
export interface AnswerRequest {
  token: string;
  requirementId: string;
  answer?: string;
  deferred?: boolean;
}

export interface AnswerResponse {
  session: Session;
}

// POST /api/submit
export interface SubmitRequest {
  token: string;
}

export interface SubmitResponse {
  session: Session;
}

// POST /api/requirement
export interface UpdateRequirementRequest {
  token: string;
  id: string;
  value?: string;
  status?: Status;
}

export interface UpdateRequirementResponse {
  session: Session;
}

// POST /api/task
export interface TaskRequest {
  token: string;
  action: 'generate' | 'update';
  taskId?: string;
  state?: Task['state'];
}

export interface TaskResponse {
  session: Session;
}

// Convenience union for typed API helpers
export type { Requirement, Session, Status, Task };
