import { Conversation, CreateMessagePayload, Message, ModelSettings } from "../types/chat";
export declare const chatService: {
    listConversations(): Promise<Conversation[]>;
    fetchMessages(conversationId: string): Promise<Message[]>;
    createConversation(title?: string): Promise<Conversation>;
    renameConversation(conversationId: string, title: string): Promise<void>;
    deleteConversation(conversationId: string): Promise<void>;
    sendMessage(payload: CreateMessagePayload): Promise<{
        user: Message;
        assistant: Message;
    }>;
    updateSettings(settings: ModelSettings): Promise<ModelSettings>;
};
