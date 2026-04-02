import { z } from "zod";

/**
 * Nested payload emitted on `openwork://sandbox-create-progress` for docker / health stages.
 */
export const SandboxCreateProgressNestedSchema = z
  .object({
    containerState: z.union([z.string(), z.number()]).optional(),
    openworkDockerBin: z.string().optional(),
    resolvedDockerBin: z.string().optional(),
    candidates: z.array(z.unknown()).optional(),
    error: z.unknown().optional(),
    elapsedMs: z.union([z.number(), z.string()]).optional(),
    containerProbeError: z.string().optional(),
  })
  .passthrough();

/**
 * Top-level payload for Tauri event `openwork://sandbox-create-progress`.
 */
export const SandboxCreateProgressEventSchema = z
  .object({
    runId: z.string().optional(),
    stage: z.string().optional(),
    message: z.string().optional(),
    payload: SandboxCreateProgressNestedSchema.optional(),
  })
  .passthrough();

export type SandboxCreateProgressEvent = z.infer<typeof SandboxCreateProgressEventSchema>;
