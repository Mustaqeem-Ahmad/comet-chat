/**
 * Error formatting for CometChat errors.
 * Per cometchat-core §6 — NEVER use String(e) which renders "[object Object]".
 */

interface CometChatError {
  message?: string;
  code?: string | number;
  details?: string;
}

export function formatCometChatError(e: unknown): string {
  if (!e) return "Unknown error";

  // CometChatException shape
  const err = e as CometChatError;
  if (err.message) {
    const parts = [err.message];
    if (err.code) parts.push(`(code: ${err.code})`);
    return parts.join(" ");
  }

  // Standard JS Error
  if (e instanceof Error) return e.message;

  // Fallback for string errors
  if (typeof e === "string") return e;

  // Last resort — JSON, not String()
  try {
    return JSON.stringify(e);
  } catch {
    return "An unknown error occurred";
  }
}

export function logCometChatError(context: string, e: unknown): void {
  console.error(`[CometChat] ${context}:`, formatCometChatError(e), e);
}
