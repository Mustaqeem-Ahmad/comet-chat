import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";
import { initCometChat, ensureLoggedIn, logoutUser } from "./init";
import { formatCometChatError } from "./errors";

interface CometChatContextValue {
  isReady: boolean;
  error: string | null;
  loggedInUid: string | null;
  loginAs: (uid: string) => Promise<void>;
  logout: () => Promise<void>;
}

const CometChatContext = createContext<CometChatContextValue>({
  isReady: false,
  error: null,
  loggedInUid: null,
  loginAs: async () => {},
  logout: async () => {},
});

export const useCometChat = () => useContext(CometChatContext);

interface CometChatProviderProps {
  children: React.ReactNode;
}

export function CometChatProvider({ children }: CometChatProviderProps) {
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loggedInUid, setLoggedInUid] = useState<string | null>(null);

  // Initialize SDK on mount — just init, no auto-login
  useEffect(() => {
    initCometChat().catch((e) => {
      setError(formatCometChatError(e));
    });
  }, []);

  const loginAs = useCallback(async (uid: string) => {
    setError(null);
    setIsReady(false);
    try {
      await initCometChat(); // safe no-op if already initialized
      await ensureLoggedIn(uid);
      setLoggedInUid(uid);
      setIsReady(true);
    } catch (e) {
      setError(formatCometChatError(e));
    }
  }, []);

  const logout = useCallback(async () => {
    await logoutUser();
    setIsReady(false);
    setLoggedInUid(null);
  }, []);

  return (
    <CometChatContext.Provider
      value={{ isReady, error, loggedInUid, loginAs, logout }}
    >
      {children}
    </CometChatContext.Provider>
  );
}
