export type Status = 'CONFIRMED' | 'UNCLEAR' | 'MISSING' | 'UNVERIFIED';

export type RequirementCategory =
  | 'pages'
  | 'feature'
  | 'content'
  | 'deadline'
  | 'design'
  | 'acceptance';

export interface Requirement {
  id: string;
  category: RequirementCategory;
  value: string;
  status: Status;
  sourceMessageId: string | null;
  exactQuote: string | null;
  clarificationQuestion: string | null;
  deferred: boolean;
}

export interface Message {
  id: string;
  from: 'client' | 'freelancer';
  text: string;
}

export interface Task {
  id: string;
  requirementId: string;
  title: string;
  state: 'todo' | 'doing' | 'done';
}

export interface Session {
  id: string;
  stage: 'intake' | 'review' | 'executing';
  messages: Message[];
  requirements: Requirement[];
  tasks: Task[];
}
