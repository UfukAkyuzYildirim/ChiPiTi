import Sidebar from "./layout/Sidebar";
import ChatWorkspace from "./layout/ChatWorkspace";
import { useChatClient } from "./hooks/useChatClient";

const App = () => {
  const {
    conversations,
    activeConversationId,
    activeMessages,
    composerState,
    settings,
    toggleSidebar,
    selectConversation,
    createConversation,
    renameConversation,
    deleteConversation,
    togglePin,
    sendMessage,
    updateSettings
  } = useChatClient();

  return (
    <div className="app-shell">
      <Sidebar
        conversations={conversations}
        activeConversationId={activeConversationId}
        onCreateConversation={createConversation}
        onSelectConversation={selectConversation}
        onRenameConversation={renameConversation}
        onDeleteConversation={deleteConversation}
        onTogglePin={togglePin}
      />
      <ChatWorkspace
        messages={activeMessages}
        onSend={sendMessage}
        composerBusy={composerState !== "idle"}
        settings={settings}
        onSettingsChange={updateSettings}
        onToggleSidebar={toggleSidebar}
      />
    </div>
  );
};

export default App;
