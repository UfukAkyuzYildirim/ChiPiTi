import { FormEvent, KeyboardEvent, useState } from "react";
import { Attachment, ModelSettings } from "../types/chat";
import AttachmentPreview from "./AttachmentPreview";

interface ChatComposerProps {
  onSend: (prompt: string, attachments?: Attachment[]) => Promise<void> | void;
  disabled?: boolean;
  settings: ModelSettings;
  onSettingsClick: () => void;
}

const quickActions = [
  "Proje oluştur",
  "Klasöre taşı",
  "Trend raporu",
  "Dökümanlardan tara"
];

const ChatComposer = ({ onSend, disabled, settings, onSettingsClick }: ChatComposerProps) => {
  const [prompt, setPrompt] = useState("");
  const [attachments, setAttachments] = useState<Attachment[]>([]);

  const submit = async (event?: FormEvent) => {
    event?.preventDefault();
    if (!prompt.trim() || disabled) return;
    await onSend(prompt, attachments);
    setPrompt("");
    setAttachments([]);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      submit();
    }
  };

  return (
    <form className="composer" onSubmit={submit}>
      <div className="composer__quick-actions">
        {quickActions.map((action) => (
          <button
            key={action}
            type="button"
            onClick={() => setPrompt((prev) => `${prev}#${action.replace(/\s/g, "-").toLowerCase()} `)}
          >
            {action}
          </button>
        ))}
      </div>
      <div className="composer__input">
        <textarea
          value={prompt}
          placeholder="Chat CiPiTi'ye sor..."
          onChange={(event) => setPrompt(event.target.value)}
          onKeyDown={handleKeyDown}
          rows={2}
          disabled={disabled}
        />
        <div className="composer__toolbar">
          <div className="composer__attachments">
            {attachments.map((attachment) => (
              <AttachmentPreview
                key={attachment.id}
                attachment={attachment}
                onRemove={(id) => setAttachments((prev) => prev.filter((item) => item.id !== id))}
              />
            ))}
          </div>
          <div className="composer__actions">
            <span className="settings-pill" onClick={onSettingsClick}>
              {settings.model} · τ={settings.temperature}
            </span>
            <button type="submit" disabled={disabled}>
              Gönder
            </button>
          </div>
        </div>
      </div>
    </form>
  );
};

export default ChatComposer;
