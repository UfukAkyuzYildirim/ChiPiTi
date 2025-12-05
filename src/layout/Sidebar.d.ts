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
declare const Sidebar: ({ conversations, activeConversationId, onCreateConversation, onSelectConversation, onRenameConversation, onDeleteConversation, onTogglePin }: SidebarProps) => import("react/jsx-runtime").JSX.Element;
export default Sidebar;
