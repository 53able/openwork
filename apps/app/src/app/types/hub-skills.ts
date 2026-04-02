import { z } from "zod";

/**
 * One row from `GET /repos/{owner}/{repo}/contents/...` (directory listing).
 */
export const GitHubRepoContentEntrySchema = z
  .object({
    type: z.string(),
    name: z.string(),
  })
  .passthrough();

export const GitHubContentsListingSchema = z.array(GitHubRepoContentEntrySchema);

/**
 * Item shape returned by OpenWork `GET /hub/skills` (aligned with {@link OpenworkHubSkillItem}).
 */
export const OpenworkHubSkillItemSchema = z.object({
  name: z.string(),
  description: z.string(),
  trigger: z.string().optional(),
  source: z.object({
    owner: z.string(),
    repo: z.string(),
    ref: z.string(),
    path: z.string(),
  }),
});

export const OpenworkHubSkillsListSchema = z.object({
  items: z.array(OpenworkHubSkillItemSchema),
});

/**
 * Response shape for OpenCode client `GET /skill`.
 */
export const OpencodeSkillListRowSchema = z.object({
  name: z.string(),
  description: z.string(),
  location: z.string(),
});

export const OpencodeSkillListSchema = z.array(OpencodeSkillListRowSchema);
