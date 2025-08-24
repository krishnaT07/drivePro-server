import { env } from "../config/env";

export function objectKeyFor(userId: string, folderId: string | null, fileId: string, name: string) {
  const safeName = name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return `users/${userId}/folders/${folderId ?? "root"}/${fileId}-${safeName}`;
}
