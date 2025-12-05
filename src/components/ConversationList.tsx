import { useState } from "react";
import clsx from "clsx";
import { Conversation } from "../types/chat";
import { formatConversationGroup } from "../utils/date";

interface ConversationListProps {
  conversations: Conversation[];
  activeConversationId: string | null;
  onSelect: (conversationId: string) => void;
  onRename: (conversationId: string, title: string) => void;
  onDelete: (conversationId: string) => void;
  onTogglePin: (conversationId: string) => void;
}

export const ConversationList = ({
  conversations,
  activeConversationId,
  onSelect,
  onRename,
  onDelete,
  onTogglePin
}: ConversationListProps) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftTitle, setDraftTitle] = useState("");

  const startEditing = (conversation: Conversation) => {
    setEditingId(conversation.id);
    setDraftTitle(conversation.title);
  };

  const commit = async (conversation: Conversation) => {
    if (draftTitle && draftTitle !== conversation.title) {
      await onRename(conversation.id, draftTitle);
    }
    setEditingId(null);
  };

  const grouped = conversations.reduce<Record<string, Conversation[]>>((acc, conversation) => {
    const key = formatConversationGroup(conversation.updatedAt);
    acc[key] = acc[key] ?? [];
    acc[key].push(conversation);
    return acc;
  }, {});

  const orderedGroups = Object.entries(grouped).sort((a, b) =>
    grouped[b[0]][0].updatedAt.localeCompare(grouped[a[0]][0].updatedAt)
  );

  if (!conversations.length) {
    return <p className="text-muted">Hiç konuşma yok. Yeni bir tane başlat!</p>;
  }

  return (
    <div className="conversation-list">
      {orderedGroups.map(([label, items]) => (
        <div key={label} className="conversation-group">
          <div className="conversation-group__label">{label}</div>
          {items.map((conversation) => (
            <button
              key={conversation.id}
              className={clsx("conversation-item", {
                "conversation-item--active": conversation.id === activeConversationId
              })}
              onClick={() => onSelect(conversation.id)}
            >
              <div className="conversation-item__main">
                {editingId === conversation.id ? (
                  <input
                    value={draftTitle}
                    onChange={(event) => setDraftTitle(event.target.value)}
                    onBlur={() => commit(conversation)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter") commit(conversation);
                      if (event.key === "Escape") setEditingId(null);
                    }}
                    autoFocus
                  />
                ) : (
                  <span>{conversation.title}</span>
                )}
                <small>{conversation.folder ?? "Genel"}</small>
              </div>
              <div className="conversation-item__actions">
                <span
                  className={clsx("pin", { pinned: conversation.pinned })}
                  onClick={(event) => {
                    event.stopPropagation();
                    onTogglePin(conversation.id);
                  }}
                >
                  ★
                </span>
                <span
                  className="rename"
                  onClick={(event) => {
                    event.stopPropagation();
                    startEditing(conversation);
                  }}
                >
                  ✎
                </span>
                <span
                  className="delete"
                  onClick={(event) => {
                    event.stopPropagation();
                    onDelete(conversation.id);
                  }}
                >
                  ⌫
                </span>
              </div>
            </button>
          ))}
        </div>
      ))}
    </div>
  );
};

export default ConversationList;
