import { Conversation, CreateMessagePayload, Message, ModelSettings } from "../types/chat";
import { http } from "./httpClient";
import { mockService } from "./mockService";

const USE_MOCKS = (import.meta.env.VITE_CHAT_CIPITI_MOCKS ?? "true") !== "false";

const maybeRemote = async <T>(fallback: () => Promise<T>, remote: () => Promise<T>) => {
  if (USE_MOCKS) {
    return fallback();
  }
  try {
    return await remote();
  } catch (error) {
    console.warn("Chat CiPiTi: remote request failed, falling back to mocks", error);
    return fallback();
  }
};

export const chatService = {
  listConversations(): Promise<Conversation[]> {
    return maybeRemote(
      () => mockService.listConversations(),
      () => http<Conversation[]>("/v1/conversations?limit=50&include=folders")
    );
  },
  fetchMessages(conversationId: string): Promise<Message[]> {
    return maybeRemote(
      () => mockService.fetchConversationMessages(conversationId),
      () => http<Message[]>(`/v1/conversations/${conversationId}/messages?limit=200`)
    );
  },
  createConversation(title?: string): Promise<Conversation> {
    return maybeRemote(
      () => mockService.createConversation(title),
      () =>
        http<Conversation>("/v1/conversations", {
          method: "POST",
          body: JSON.stringify({ title })
        })
    );
  },
  renameConversation(conversationId: string, title: string): Promise<void> {
    return maybeRemote(
      () => mockService.renameConversation(conversationId, title),
      () =>
        http<void>(`/v1/conversations/${conversationId}`, {
          method: "PATCH",
          body: JSON.stringify({ title })
        })
    );
  },
  deleteConversation(conversationId: string): Promise<void> {
    return maybeRemote(
      () => mockService.deleteConversation(conversationId),
      () =>
        http<void>(`/v1/conversations/${conversationId}`, {
          method: "DELETE"
        })
    );
  },
  sendMessage(payload: CreateMessagePayload): Promise<{ user: Message; assistant: Message }> {
    return maybeRemote(
      () => mockService.sendMessage(payload),
      () =>
        http<{ user: Message; assistant: Message }>(
          `/v1/conversations/${payload.conversationId}/messages`,
          {
            method: "POST",
            body: JSON.stringify({
              prompt: payload.prompt,
              attachments: payload.attachments,
              settings: payload.settings
            })
          }
        )
    );
  },
  updateSettings(settings: ModelSettings): Promise<ModelSettings> {
    return maybeRemote(
      () => mockService.updateSettings(settings),
      () =>
        http<ModelSettings>("/v1/settings", {
          method: "PUT",
          body: JSON.stringify(settings)
        })
    );
  }
};
