import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import clsx from "clsx";
import { formatConversationGroup } from "../utils/date";
export const ConversationList = ({ conversations, activeConversationId, onSelect, onRename, onDelete, onTogglePin }) => {
    const [editingId, setEditingId] = useState(null);
    const [draftTitle, setDraftTitle] = useState("");
    const startEditing = (conversation) => {
        setEditingId(conversation.id);
        setDraftTitle(conversation.title);
    };
    const commit = async (conversation) => {
        if (draftTitle && draftTitle !== conversation.title) {
            await onRename(conversation.id, draftTitle);
        }
        setEditingId(null);
    };
    const grouped = conversations.reduce((acc, conversation) => {
        const key = formatConversationGroup(conversation.updatedAt);
        acc[key] = acc[key] ?? [];
        acc[key].push(conversation);
        return acc;
    }, {});
    const orderedGroups = Object.entries(grouped).sort((a, b) => grouped[b[0]][0].updatedAt.localeCompare(grouped[a[0]][0].updatedAt));
    if (!conversations.length) {
        return _jsx("p", { className: "text-muted", children: "Hi\u00E7 konu\u015Fma yok. Yeni bir tane ba\u015Flat!" });
    }
    return (_jsx("div", { className: "conversation-list", children: orderedGroups.map(([label, items]) => (_jsxs("div", { className: "conversation-group", children: [_jsx("div", { className: "conversation-group__label", children: label }), items.map((conversation) => (_jsxs("button", { className: clsx("conversation-item", {
                        "conversation-item--active": conversation.id === activeConversationId
                    }), onClick: () => onSelect(conversation.id), children: [_jsxs("div", { className: "conversation-item__main", children: [editingId === conversation.id ? (_jsx("input", { value: draftTitle, onChange: (event) => setDraftTitle(event.target.value), onBlur: () => commit(conversation), onKeyDown: (event) => {
                                        if (event.key === "Enter")
                                            commit(conversation);
                                        if (event.key === "Escape")
                                            setEditingId(null);
                                    }, autoFocus: true })) : (_jsx("span", { children: conversation.title })), _jsx("small", { children: conversation.folder ?? "Genel" })] }), _jsxs("div", { className: "conversation-item__actions", children: [_jsx("span", { className: clsx("pin", { pinned: conversation.pinned }), onClick: (event) => {
                                        event.stopPropagation();
                                        onTogglePin(conversation.id);
                                    }, children: "\u2605" }), _jsx("span", { className: "rename", onClick: (event) => {
                                        event.stopPropagation();
                                        startEditing(conversation);
                                    }, children: "\u270E" }), _jsx("span", { className: "delete", onClick: (event) => {
                                        event.stopPropagation();
                                        onDelete(conversation.id);
                                    }, children: "\u232B" })] })] }, conversation.id)))] }, label))) }));
};
export default ConversationList;
