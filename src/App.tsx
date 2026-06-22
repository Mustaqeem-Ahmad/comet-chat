import "@cometchat/chat-uikit-react/css-variables.css";
import "./App.css";
import { CometChatProvider, useCometChat } from "./cometchat/CometChatProvider";
import LoginScreen from "./screens/LoginScreen";
import ChatScreen from "./screens/ChatScreen";

function AppContent() {
  const { isReady } = useCometChat();
  return isReady ? <ChatScreen /> : <LoginScreen />;
}

export default function App() {
  return (
    <CometChatProvider>
      <AppContent />
    </CometChatProvider>
  );
}
