import { useState } from "react";
import { CometChat } from "@cometchat/chat-sdk-javascript";
import {
  CometChatConversations,
  CometChatMessageHeader,
  CometChatMessageList,
  CometChatMessageComposer,
} from "@cometchat/chat-uikit-react";
import { useCometChat } from "../cometchat/CometChatProvider";
import styles from "./ChatScreen.module.css";

const AVATAR_URLS: Record<string, string> = {
  "cometchat-uid-1": "https://data-us.cometchat.io/assets/images/avatars/captainamerica.png",
  "cometchat-uid-2": "https://data-us.cometchat.io/assets/images/avatars/ironman.png",
  "cometchat-uid-3": "https://data-us.cometchat.io/assets/images/avatars/spiderman.png",
  "cometchat-uid-4": "https://data-us.cometchat.io/assets/images/avatars/thor.png",
  "cometchat-uid-5": "https://data-us.cometchat.io/assets/images/avatars/wonderwoman.png",
};

const UID_NAMES: Record<string, string> = {
  "cometchat-uid-1": "Andrew Joseph",
  "cometchat-uid-2": "George Alan",
  "cometchat-uid-3": "Bruce Wayne",
  "cometchat-uid-4": "Wanda Maximoff",
  "cometchat-uid-5": "Diana Prince",
};

export default function ChatScreen() {
  const { loggedInUid, logout } = useCometChat();
  const [activeConversation, setActiveConversation] =
    useState<CometChat.Conversation | null>(null);
  const [mobileView, setMobileView] = useState<"list" | "chat">("list");

  const peer = activeConversation?.getConversationWith() as
    | CometChat.User
    | CometChat.Group
    | undefined;

  function handleConversationClick(conversation: CometChat.Conversation) {
    setActiveConversation(conversation);
    setMobileView("chat");
  }

  function handleBackToList() {
    setMobileView("list");
  }

  const avatarUrl = loggedInUid ? AVATAR_URLS[loggedInUid] : undefined;
  const displayName = loggedInUid ? UID_NAMES[loggedInUid] ?? loggedInUid : "";

  return (
    <div className={styles.root}>
      {/* Sidebar */}
      <div
        className={`${styles.sidebar} ${
          mobileView === "chat" ? styles.hiddenOnMobile : ""
        }`}
      >
        {/* Sidebar header */}
        <div className={styles.sidebarHeader}>
          <div className={styles.currentUser}>
            <img
              src={avatarUrl}
              alt={displayName}
              className={styles.currentUserAvatar}
              onError={(e) => {
                (e.target as HTMLImageElement).src =
                  `https://ui-avatars.com/api/?name=${encodeURIComponent(displayName)}&background=6851d6&color=fff`;
              }}
            />
            <div className={styles.currentUserInfo}>
              <span className={styles.currentUserName}>{displayName}</span>
              <span className={styles.onlineBadge}>● Online</span>
            </div>
          </div>
          <button
            className={styles.logoutBtn}
            onClick={logout}
            title="Log out"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
          </button>
        </div>

        {/* CometChat conversations list */}
        <div className={styles.conversationsList}>
          <CometChatConversations
            activeConversation={activeConversation ?? undefined}
            onItemClick={handleConversationClick}
          />
        </div>
      </div>

      {/* Main chat area */}
      <div
        className={`${styles.chatArea} ${
          mobileView === "list" ? styles.hiddenOnMobile : ""
        }`}
      >
        {peer ? (
          <div className={styles.chatPane}>
            {/* Mobile back button */}
            <button
              className={styles.backBtn}
              onClick={handleBackToList}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6" />
              </svg>
              Back
            </button>

            <div className={styles.messageHeader}>
              <CometChatMessageHeader
                {...(peer instanceof CometChat.User
                  ? { user: peer }
                  : { group: peer as CometChat.Group })}
              />
            </div>

            <div className={styles.messageList}>
              <CometChatMessageList
                {...(peer instanceof CometChat.User
                  ? { user: peer }
                  : { group: peer as CometChat.Group })}
              />
            </div>

            <div className={styles.messageComposer}>
              <CometChatMessageComposer
                {...(peer instanceof CometChat.User
                  ? { user: peer }
                  : { group: peer as CometChat.Group })}
              />
            </div>
          </div>
        ) : (
          <EmptyState />
        )}
      </div>
    </div>
  );
}

function EmptyState() {
  return (
    <div className={styles.emptyState}>
      <div className={styles.emptyStateIcon}>
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
          <rect width="64" height="64" rx="20" fill="#f0eeff" />
          <path
            d="M32 14C22.6 14 15 21.6 15 31C15 35.3 16.6 39.2 19.3 42.1L17 49L24.3 46.8C26.7 47.9 29.3 48.5 32 48.5C41.4 48.5 49 40.9 49 31.5C49 22.1 41.4 14.5 32 14.5L32 14Z"
            fill="#6851d6"
            opacity="0.2"
          />
          <path
            d="M32 16C23.2 16 16 23.2 16 32C16 36 17.5 39.7 20 42.4L18 50L26 48.1C28 49 30 49.5 32 49.5C40.8 49.5 48 42.3 48 33.5"
            stroke="#6851d6"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="24" cy="32" r="2" fill="#6851d6" opacity="0.6" />
          <circle cx="32" cy="32" r="2" fill="#6851d6" opacity="0.8" />
          <circle cx="40" cy="32" r="2" fill="#6851d6" />
        </svg>
      </div>
      <h3 className={styles.emptyStateTitle}>Select a conversation</h3>
      <p className={styles.emptyStateText}>
        Choose from your conversations on the left to start chatting.
        <br />
        Pre-seeded messages are already there — just reply!
      </p>
    </div>
  );
}
