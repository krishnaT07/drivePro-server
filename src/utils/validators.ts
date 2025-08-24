import { z } from "zod";

// ✅ Auth
export const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8, "Password must be at least 8 chars"),
  name: z.string().min(1, "Name is required")
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});

// ✅ Folders
export const folderCreateSchema = z.object({
  name: z.string().min(1),
  parentId: z.string().uuid().nullable().optional()
});

export const folderUpdateSchema = z.object({
  name: z.string().min(1).optional(),
  parentId: z.string().uuid().nullable().optional()
});

// ✅ Files
export const fileInitSchema = z.object({
  name: z.string().min(1),
  mimeType: z.string().optional(),
  sizeBytes: z.number().int().nonnegative(),
  folderId: z.string().uuid().nullable().optional()
});

export const fileCompleteSchema = z.object({
  fileId: z.string().uuid(),
  parts: z.array(z.object({
    partNumber: z.number().int().positive(),
    etag: z.string()
  }))
});
