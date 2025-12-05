export type Role = "user" | "assistant" | "system";
export interface Attachment {
    id: string;
    name: string;
    size: number;
    type: "file" | "image" | "code";
    url?: string;
}
export interface Message {
    id: string;
    role: Role;
    content: string;
    createdAt: string;
    reasoning?: string;
    attachments?: Attachment[];
    status?: "pending" | "streaming" | "done" | "error";
}
export interface Conversation {
    id: string;
    title: string;
    createdAt: string;
    updatedAt: string;
    folder?: string;
    pinned?: boolean;
    tags?: string[];
}
export interface WorkspaceFolder {
    id: string;
    label: string;
    icon: string;
}
export interface CreateMessagePayload {
    conversationId: string;
    prompt: string;
    attachments?: Attachment[];
    settings: ModelSettings;
}
export interface ModelSettings {
    model: string;
    temperature: number;
    maxTokens: number;
    responseFormat: "text" | "json";
    reasoningBudget?: number;
}
