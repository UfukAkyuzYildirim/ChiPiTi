import { Attachment, ModelSettings } from "../types/chat";
interface ChatComposerProps {
    onSend: (prompt: string, attachments?: Attachment[]) => Promise<void> | void;
    disabled?: boolean;
    settings: ModelSettings;
    onSettingsClick: () => void;
}
declare const ChatComposer: ({ onSend, disabled, settings, onSettingsClick }: ChatComposerProps) => import("react/jsx-runtime").JSX.Element;
export default ChatComposer;
