import { Attachment, Message, ModelSettings } from "../types/chat";
interface ChatWorkspaceProps {
    messages: Message[];
    onSend: (prompt: string, attachments?: Attachment[]) => Promise<void> | void;
    composerBusy: boolean;
    settings: ModelSettings;
    onSettingsChange: (settings: Partial<ModelSettings>) => void;
    onToggleSidebar: () => void;
}
declare const ChatWorkspace: ({ messages, onSend, composerBusy, settings, onSettingsChange, onToggleSidebar }: ChatWorkspaceProps) => import("react/jsx-runtime").JSX.Element;
export default ChatWorkspace;
