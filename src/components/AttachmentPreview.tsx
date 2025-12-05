import { Attachment } from "../types/chat";

interface AttachmentPreviewProps {
  attachment: Attachment;
  onRemove?: (id: string) => void;
}

const AttachmentPreview = ({ attachment, onRemove }: AttachmentPreviewProps) => {
  return (
    <div className="attachment-preview">
      <span>{attachment.name}</span>
      <small>{Math.round(attachment.size / 1024)} KB</small>
      {onRemove && (
        <button type="button" onClick={() => onRemove(attachment.id)}>
          ×
        </button>
      )}
    </div>
  );
};

export default AttachmentPreview;
