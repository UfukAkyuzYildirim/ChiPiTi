import { Conversation, CreateMessagePayload, Message, ModelSettings } from "../types/chat";
export declare const mockService: {
    listConversations(): Promise<Conversation[]>;
    fetchConversationMessages(conversationId: string): Promise<Message[]>;
    createConversation(title?: string): Promise<Conversation>;
    renameConversation(conversationId: string, title: string): Promise<void>;
    deleteConversation(conversationId: string): Promise<void>;
    sendMessage(payload: CreateMessagePayload): Promise<{
        user: Message;
        assistant: Message;
    }>;
    updateSettings(_: ModelSettings): Promise<ModelSettings>;
};
