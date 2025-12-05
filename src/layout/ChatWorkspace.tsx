import { useState } from "react";
import MessageBubble from "../components/MessageBubble";
import ChatComposer from "../components/ChatComposer";
import TopBar from "../components/TopBar";
import SettingsDrawer from "../components/SettingsDrawer";
import { Attachment, Message, ModelSettings } from "../types/chat";

interface ChatWorkspaceProps {
  messages: Message[];
  onSend: (prompt: string, attachments?: Attachment[]) => Promise<void> | void;
  composerBusy: boolean;
  settings: ModelSettings;
  onSettingsChange: (settings: Partial<ModelSettings>) => void;
  onToggleSidebar: () => void;
}

const ChatWorkspace = ({
  messages,
  onSend,
  composerBusy,
  settings,
  onSettingsChange,
  onToggleSidebar
}: ChatWorkspaceProps) => {
  const [settingsOpen, setSettingsOpen] = useState(false);

  return (
    <section className="workspace">
      <TopBar onToggleSidebar={onToggleSidebar} />
      <div className="workspace__messages">
        {messages.length === 0 ? (
          <div className="workspace__empty">
            <h2>Chat CiPiTi hazır</h2>
            <p>Kopyala-yapıştır dertlerini bize bırak. Yeni konuşma aç ya da bir proje oluştur.</p>
          </div>
        ) : (
          messages.map((message) => <MessageBubble key={message.id} message={message} />)
        )}
      </div>
      <ChatComposer
        onSend={onSend}
        disabled={composerBusy}
        settings={settings}
        onSettingsClick={() => setSettingsOpen(true)}
      />
      <SettingsDrawer
        open={settingsOpen}
        settings={settings}
        onClose={() => setSettingsOpen(false)}
        onChange={onSettingsChange}
      />
    </section>
  );
};

export default ChatWorkspace;
