/**
 * Durable record and projection types for in-place edit/resend.
 *
 * The durable commit is a `user/message` shadow node (an already-known
 * event type) whose `message.source` carries the reset interval as a custom
 * `MessageSourceMap` member. No new session event discriminant, so no
 * `KNOWN_SESSION_EVENT_TYPES` or format change.
 * @module @deepseek-ai/dsh-rollback
 */
import { z as zod } from 'zod';
const sessionSeqSchema = zod.number().int().min(0);
export const rollbackResetIntervalSchema = zod.object({
    startSeq: sessionSeqSchema,
    endSeq: sessionSeqSchema,
});
export const rollbackStateSchema = zod.object({
    resets: zod.array(rollbackResetIntervalSchema),
});
//# sourceMappingURL=types.js.map