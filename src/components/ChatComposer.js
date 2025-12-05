import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import AttachmentPreview from "./AttachmentPreview";
const quickActions = [
    "Proje oluştur",
    "Klasöre taşı",
    "Trend raporu",
    "Dökümanlardan tara"
];
const ChatComposer = ({ onSend, disabled, settings, onSettingsClick }) => {
    const [prompt, setPrompt] = useState("");
    const [attachments, setAttachments] = useState([]);
    const submit = async (event) => {
        event?.preventDefault();
        if (!prompt.trim() || disabled)
            return;
        await onSend(prompt, attachments);
        setPrompt("");
        setAttachments([]);
    };
    const handleKeyDown = (event) => {
        if (event.key === "Enter" && !event.shiftKey) {
            event.preventDefault();
            submit();
        }
    };
    return (_jsxs("form", { className: "composer", onSubmit: submit, children: [_jsx("div", { className: "composer__quick-actions", children: quickActions.map((action) => (_jsx("button", { type: "button", onClick: () => setPrompt((prev) => `${prev}#${action.replace(/\s/g, "-").toLowerCase()} `), children: action }, action))) }), _jsxs("div", { className: "composer__input", children: [_jsx("textarea", { value: prompt, placeholder: "Chat CiPiTi'ye sor...", onChange: (event) => setPrompt(event.target.value), onKeyDown: handleKeyDown, rows: 2, disabled: disabled }), _jsxs("div", { className: "composer__toolbar", children: [_jsx("div", { className: "composer__attachments", children: attachments.map((attachment) => (_jsx(AttachmentPreview, { attachment: attachment, onRemove: (id) => setAttachments((prev) => prev.filter((item) => item.id !== id)) }, attachment.id))) }), _jsxs("div", { className: "composer__actions", children: [_jsxs("span", { className: "settings-pill", onClick: onSettingsClick, children: [settings.model, " \u00B7 \u03C4=", settings.temperature] }), _jsx("button", { type: "submit", disabled: disabled, children: "G\u00F6nder" })] })] })] })] }));
};
export default ChatComposer;
