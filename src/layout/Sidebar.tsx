import ConversationList from "../components/ConversationList";
import { Conversation } from "../types/chat";

interface SidebarProps {
  conversations: Conversation[];
  activeConversationId: string | null;
  onCreateConversation: () => void;
  onSelectConversation: (conversationId: string) => void;
  onRenameConversation: (conversationId: string, title: string) => void;
  onDeleteConversation: (conversationId: string) => void;
  onTogglePin: (conversationId: string) => void;
}

const Sidebar = ({
  conversations,
  activeConversationId,
  onCreateConversation,
  onSelectConversation,
  onRenameConversation,
  onDeleteConversation,
  onTogglePin
}: SidebarProps) => (
  <aside className="sidebar">
    <div className="sidebar__header">
      <div>
        <p className="sidebar__caption">Workspace</p>
        <strong>Chat CiPiTi</strong>
      </div>
      <button type="button" className="primary" onClick={onCreateConversation}>
        + Yeni konuşma
      </button>
    </div>
    <div className="sidebar__search">
      <input placeholder="Konuşmalarda ara" />
    </div>
    <ConversationList
      conversations={conversations}
      activeConversationId={activeConversationId}
      onSelect={onSelectConversation}
      onRename={onRenameConversation}
      onDelete={onDeleteConversation}
      onTogglePin={onTogglePin}
    />
  </aside>
);

export default Sidebar;
