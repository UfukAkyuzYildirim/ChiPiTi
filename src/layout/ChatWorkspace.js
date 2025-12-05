import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import MessageBubble from "../components/MessageBubble";
import ChatComposer from "../components/ChatComposer";
import TopBar from "../components/TopBar";
import SettingsDrawer from "../components/SettingsDrawer";
const ChatWorkspace = ({ messages, onSend, composerBusy, settings, onSettingsChange, onToggleSidebar }) => {
    const [settingsOpen, setSettingsOpen] = useState(false);
    return (_jsxs("section", { className: "workspace", children: [_jsx(TopBar, { onToggleSidebar: onToggleSidebar }), _jsx("div", { className: "workspace__messages", children: messages.length === 0 ? (_jsxs("div", { className: "workspace__empty", children: [_jsx("h2", { children: "Chat CiPiTi haz\u0131r" }), _jsx("p", { children: "Kopyala-yap\u0131\u015Ft\u0131r dertlerini bize b\u0131rak. Yeni konu\u015Fma a\u00E7 ya da bir proje olu\u015Ftur." })] })) : (messages.map((message) => _jsx(MessageBubble, { message: message }, message.id))) }), _jsx(ChatComposer, { onSend: onSend, disabled: composerBusy, settings: settings, onSettingsClick: () => setSettingsOpen(true) }), _jsx(SettingsDrawer, { open: settingsOpen, settings: settings, onClose: () => setSettingsOpen(false), onChange: onSettingsChange })] }));
};
export default ChatWorkspace;
