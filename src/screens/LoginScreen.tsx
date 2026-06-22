import { useState } from "react";
import { useCometChat } from "../cometchat/CometChatProvider";
import styles from "./LoginScreen.module.css";

// Pre-seeded CometChat test users — every new CometChat app ships with these
const TEST_USERS = [
  {
    uid: "cometchat-uid-1",
    name: "Andrew Joseph",
    avatar: "https://data-us.cometchat.io/assets/images/avatars/captainamerica.png",
    color: "#6851d6",
  },
  {
    uid: "cometchat-uid-2",
    name: "George Alan",
    avatar: "https://data-us.cometchat.io/assets/images/avatars/ironman.png",
    color: "#f4504c",
  },
  {
    uid: "cometchat-uid-3",
    name: "Bruce Wayne",
    avatar: "https://data-us.cometchat.io/assets/images/avatars/spiderman.png",
    color: "#19a46a",
  },
  {
    uid: "cometchat-uid-4",
    name: "Wanda Maximoff",
    avatar: "https://data-us.cometchat.io/assets/images/avatars/thor.png",
    color: "#f7981c",
  },
  {
    uid: "cometchat-uid-5",
    name: "Diana Prince",
    avatar: "https://data-us.cometchat.io/assets/images/avatars/wonderwoman.png",
    color: "#9b59b6",
  },
];

export default function LoginScreen() {
  const { loginAs, error } = useCometChat();
  const [loading, setLoading] = useState<string | null>(null);

  async function handleLogin(uid: string) {
    setLoading(uid);
    await loginAs(uid);
    setLoading(null);
  }

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.header}>
          <div className={styles.logo}>
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
              <rect width="40" height="40" rx="12" fill="#6851d6" />
              <path
                d="M20 8C13.4 8 8 13.4 8 20C8 23.2 9.2 26.1 11.2 28.3L9 32L13.1 30C15 31.3 17.4 32 20 32C26.6 32 32 26.6 32 20C32 13.4 26.6 8 20 8Z"
                fill="white"
              />
            </svg>
          </div>
          <h1 className={styles.title}>CometChat Demo</h1>
          <p className={styles.subtitle}>
            Choose a user to log in. Open a second browser window and select a
            different user to exchange real-time messages.
          </p>
        </div>

        {error && (
          <div className={styles.errorBox}>
            <span className={styles.errorIcon}>⚠</span>
            <div>
              <strong>Connection error</strong>
              <p>{error}</p>
            </div>
          </div>
        )}

        <div className={styles.userGrid}>
          {TEST_USERS.map((user) => (
            <button
              key={user.uid}
              className={styles.userCard}
              onClick={() => handleLogin(user.uid)}
              disabled={loading !== null}
              style={{ "--user-color": user.color } as React.CSSProperties}
            >
              <div className={styles.avatarWrapper} style={{ borderColor: user.color }}>
                <img
                  src={user.avatar}
                  alt={user.name}
                  className={styles.avatar}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=${user.color.slice(1)}&color=fff`;
                  }}
                />
                {loading === user.uid && (
                  <div className={styles.avatarSpinner} style={{ borderColor: user.color }}>
                    <div className={styles.spinnerInner} style={{ borderTopColor: user.color }} />
                  </div>
                )}
              </div>
              <span className={styles.userName}>{user.name}</span>
              <span className={styles.userUid}>{user.uid}</span>
            </button>
          ))}
        </div>

        <p className={styles.hint}>
          💡 Open two browser tabs, log in as different users, and chat in real time.
        </p>
      </div>
    </div>
  );
}
