import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import Sidebar from "./layout/Sidebar";
import ChatWorkspace from "./layout/ChatWorkspace";
import { useChatClient } from "./hooks/useChatClient";
const App = () => {
    const { conversations, activeConversationId, activeMessages, composerState, settings, toggleSidebar, selectConversation, createConversation, renameConversation, deleteConversation, togglePin, sendMessage, updateSettings } = useChatClient();
    return (_jsxs("div", { className: "app-shell", children: [_jsx(Sidebar, { conversations: conversations, activeConversationId: activeConversationId, onCreateConversation: createConversation, onSelectConversation: selectConversation, onRenameConversation: renameConversation, onDeleteConversation: deleteConversation, onTogglePin: togglePin }), _jsx(ChatWorkspace, { messages: activeMessages, onSend: sendMessage, composerBusy: composerState !== "idle", settings: settings, onSettingsChange: updateSettings, onToggleSidebar: toggleSidebar })] }));
};
export default App;
