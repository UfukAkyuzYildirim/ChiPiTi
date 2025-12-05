import { Attachment } from "../types/chat";
interface AttachmentPreviewProps {
    attachment: Attachment;
    onRemove?: (id: string) => void;
}
declare const AttachmentPreview: ({ attachment, onRemove }: AttachmentPreviewProps) => import("react/jsx-runtime").JSX.Element;
export default AttachmentPreview;
