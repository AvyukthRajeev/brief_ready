import type { Message, Requirement } from '../../shared/types.ts';

export async function analyseMessages(
  _messages: Message[],
  _previous: Requirement[],
): Promise<Requirement[]> {
  throw new Error('Not Implemented: analyseMessages');
}
