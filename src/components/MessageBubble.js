import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { formatTimestamp } from "../utils/date";
const roleLabels = {
    user: "Sen",
    assistant: "Chat CiPiTi",
    system: "Sistem"
};
const MessageBubble = ({ message }) => {
    return (_jsxs("div", { className: `bubble bubble--${message.role}`, children: [_jsxs("div", { className: "bubble__meta", children: [_jsx("span", { children: roleLabels[message.role] }), _jsx("span", { children: formatTimestamp(message.createdAt) })] }), _jsx("div", { className: "bubble__content", children: message.content }), message.reasoning && _jsx("pre", { className: "bubble__reasoning", children: message.reasoning }), message.attachments?.length ? (_jsx("ul", { className: "bubble__attachments", children: message.attachments.map((attachment) => (_jsx("li", { children: attachment.name }, attachment.id))) })) : null] }));
};
export default MessageBubble;
