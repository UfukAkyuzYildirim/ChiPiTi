import { Message } from "../types/chat";
import { formatTimestamp } from "../utils/date";

interface MessageBubbleProps {
  message: Message;
}

const roleLabels: Record<Message["role"], string> = {
  user: "Sen",
  assistant: "Chat CiPiTi",
  system: "Sistem"
};

const MessageBubble = ({ message }: MessageBubbleProps) => {
  return (
    <div className={`bubble bubble--${message.role}`}>
      <div className="bubble__meta">
        <span>{roleLabels[message.role]}</span>
        <span>{formatTimestamp(message.createdAt)}</span>
      </div>
      <div className="bubble__content">{message.content}</div>
      {message.reasoning && <pre className="bubble__reasoning">{message.reasoning}</pre>}
      {message.attachments?.length ? (
        <ul className="bubble__attachments">
          {message.attachments.map((attachment) => (
            <li key={attachment.id}>{attachment.name}</li>
          ))}
        </ul>
      ) : null}
    </div>
  );
};

export default MessageBubble;
