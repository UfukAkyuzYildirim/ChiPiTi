import { Conversation } from "../types/chat";
interface ConversationListProps {
    conversations: Conversation[];
    activeConversationId: string | null;
    onSelect: (conversationId: string) => void;
    onRename: (conversationId: string, title: string) => void;
    onDelete: (conversationId: string) => void;
    onTogglePin: (conversationId: string) => void;
}
export declare const ConversationList: ({ conversations, activeConversationId, onSelect, onRename, onDelete, onTogglePin }: ConversationListProps) => import("react/jsx-runtime").JSX.Element;
export default ConversationList;
