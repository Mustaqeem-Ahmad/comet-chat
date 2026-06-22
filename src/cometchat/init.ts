import {
  CometChatUIKit,
  UIKitSettingsBuilder,
} from "@cometchat/chat-uikit-react";
import { formatCometChatError, logCometChatError } from "./errors";

// Module-level flags prevent double-init in React StrictMode (mount→unmount→mount)
let initialized = false;
let loginInFlight: Promise<unknown> | null = null;

export async function initCometChat(): Promise<void> {
  if (initialized) return;

  const APP_ID = import.meta.env.VITE_COMETCHAT_APP_ID;
  const REGION = import.meta.env.VITE_COMETCHAT_REGION;
  const AUTH_KEY = import.meta.env.VITE_COMETCHAT_AUTH_KEY;

  // Fail early with a clear message if env vars are missing
  if (!APP_ID || !REGION || !AUTH_KEY) {
    throw new Error(
      "CometChat credentials are missing. Check your .env file and ensure " +
        "VITE_COMETCHAT_APP_ID, VITE_COMETCHAT_REGION, and VITE_COMETCHAT_AUTH_KEY are set. " +
        "Restart the dev server after editing .env."
    );
  }

  initialized = true;

  try {
    const settings = new UIKitSettingsBuilder()
      .setAppId(APP_ID)
      .setRegion(REGION)
      .setAuthKey(AUTH_KEY)
      .subscribePresenceForAllUsers()
      .build();

    await CometChatUIKit.init(settings);
  } catch (e) {
    // Reset flag so a retry can attempt init again
    initialized = false;
    logCometChatError("init", e);
    throw new Error(`CometChat init failed: ${formatCometChatError(e)}`);
  }
}

/**
 * Safe login with concurrent-request guard.
 * Handles React StrictMode's double-effect invocation safely.
 */
export async function ensureLoggedIn(uid: string): Promise<void> {
  const existing = await CometChatUIKit.getLoggedinUser();

  // Same user is already logged in — nothing to do
  if (existing && existing.getUid?.() === uid) return;

  // Different user is logged in — log them out first
  if (existing) {
    await CometChatUIKit.logout();
  }

  // Concurrent login guard — reuse in-flight promise instead of issuing a second request
  if (loginInFlight) {
    await loginInFlight;
    return;
  }

  loginInFlight = CometChatUIKit.login(uid);
  try {
    await loginInFlight;
  } finally {
    loginInFlight = null;
  }
}

export async function logoutUser(): Promise<void> {
  try {
    await CometChatUIKit.logout();
  } catch (e) {
    logCometChatError("logout", e);
  }
}
