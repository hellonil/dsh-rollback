/**
 * In-place edit/resend of a historical human prompt, same Session.
 *
 * The durable commit is one `user/message` shadow node whose `surfaceOp:
 * replace` hides the tail from the model surface. Its content provides a
 * brief restart marker instead of an empty wire message, and its
 * `message.source` carries the reset start so the `rollback` projection can
 * fold the transcript-hiding interval. No new session event discriminant.
 * @module @deepseek-ai/dsh-rollback
 */
import { z } from 'zod';
import { Context, Service } from '@deepseek-ai/cordis';
import type { Agent } from '@deepseek-ai/dsh-agent';
import type { ContentBlock } from '@deepseek-ai/dsh-llm';
import type { Session, SessionSeq } from '@deepseek-ai/dsh-session';
import { type RollbackResetInterval, type RollbackState } from './types.ts';
declare module '@deepseek-ai/cordis' {
    interface Context {
        /** Optional same-session prompt edit/resend service. */
        rollback: RollbackService;
    }
}
/** Input for one in-place edit/resend. */
export interface EditPromptInput {
    /** Raw-log seq of the human prompt to edit. */
    readonly targetSeq: SessionSeq;
    /** Full edited content, including preserved image/file blocks. */
    readonly content: readonly ContentBlock[];
}
/** Result of one committed edit/resend. */
export interface EditPromptResult {
    /** Raw-log interval the transcript must hide. */
    readonly reset: RollbackResetInterval;
}
/** Stable failure classes for one edit/resend attempt. */
export type RollbackErrorCode = 'busy' | 'target' | 'content' | 'unbalanced' | 'committed';
/** Typed edit/resend failure, mapped to RemoteError codes by the API owner. */
export declare class RollbackError extends Error {
    readonly code: RollbackErrorCode;
    readonly name = "RollbackError";
    constructor(code: RollbackErrorCode, message: string, options?: ErrorOptions);
}
/** Bounds for stopping work before a transcript reset. */
export interface Config {
    /** Maximum wait for owned jobs to settle, in milliseconds; omission uses 10000. */
    jobStopTimeoutMs?: number;
}
/**
 * Backend service for in-place edit/resend. Mounts as `ctx.rollback`.
 */
export declare class RollbackService extends Service {
    static inject: string[];
    static Config: z.ZodPrefault<z.ZodObject<{
        jobStopTimeoutMs: z.ZodDefault<z.ZodNumber>;
    }, z.core.$strip>>;
    private projection;
    private readonly jobStopTimeoutMs;
    constructor(ctx: Context, config: Config);
    protected [Service.init](): Promise<void>;
    /**
     * Read the current reset intervals for one Session (host-only).
     * @param session - Session whose projected reset state is read.
     * @returns the folded reset intervals.
     */
    resetIntervals(session: Session): RollbackState;
    /**
     * Edit and re-enqueue one historical human prompt in place. Stops owned jobs
     * within the configured deadline before committing; unrelated jobs continue.
     * A failed stop leaves history intact, but cancellation already requested for
     * jobs is not undone. A committed reset discards all pending inbox input.
     * @param agent - idle agent whose Session is mutated.
     * @param input - raw-log target seq and the full edited content.
     * @param signal - cancellation scoped to this request.
     * @returns the reset interval to hide from the transcript.
     */
    editPrompt(agent: Agent, input: EditPromptInput, signal: AbortSignal): Promise<EditPromptResult>;
    /** Validate a cut against the current model history. */
    private resetRange;
    /** Perform the idle-session edit, atomically committing one shadow node. */
    private operate;
}
export default RollbackService;
//# sourceMappingURL=index.d.ts.map