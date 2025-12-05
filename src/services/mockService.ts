import { nanoid } from "nanoid";
import { mockConversations, mockMessages } from "../data/mockData";
import { Conversation, CreateMessagePayload, Message, ModelSettings } from "../types/chat";
import { formatISO } from "date-fns";

const clone = <T>(data: T): T => structuredClone(data);

const simulateNetwork = async <T>(result: () => T, delay = 600): Promise<T> => {
  await new Promise((resolve) => setTimeout(resolve, delay));
  return result();
};

const defaultSettings: ModelSettings = {
  model: "gpt-4.1-mini",
  temperature: 0.6,
  maxTokens: 1024,
  responseFormat: "text",
  reasoningBudget: 150
};

export const mockService = {
  async listConversations(): Promise<Conversation[]> {
    return simulateNetwork(() => clone(mockConversations));
  },
  async fetchConversationMessages(conversationId: string): Promise<Message[]> {
    return simulateNetwork(() => clone(mockMessages[conversationId] ?? []));
  },
  async createConversation(title?: string): Promise<Conversation> {
    return simulateNetwork(() => {
      const conv: Conversation = {
        id: nanoid(),
        title: title ?? "Yeni konuşma",
        createdAt: formatISO(new Date()),
        updatedAt: formatISO(new Date()),
        folder: "Genel"
      };
      mockConversations.unshift(conv);
      mockMessages[conv.id] = [];
      return clone(conv);
    });
  },
  async renameConversation(conversationId: string, title: string): Promise<void> {
    return simulateNetwork(() => {
      const target = mockConversations.find((c) => c.id === conversationId);
      if (target) {
        target.title = title;
        target.updatedAt = formatISO(new Date());
      }
    }, 350);
  },
  async deleteConversation(conversationId: string): Promise<void> {
    return simulateNetwork(() => {
      const idx = mockConversations.findIndex((c) => c.id === conversationId);
      if (idx >= 0) {
        mockConversations.splice(idx, 1);
        delete mockMessages[conversationId];
      }
    }, 400);
  },
  async sendMessage(payload: CreateMessagePayload): Promise<{ user: Message; assistant: Message }> {
    return simulateNetwork(() => {
      const createdAt = formatISO(new Date());
      const userMessage: Message = {
        id: nanoid(),
        role: "user",
        content: payload.prompt,
        createdAt,
        attachments: payload.attachments
      };
      const assistantMessage: Message = {
        id: nanoid(),
        role: "assistant",
        content: `Chat CiPiTi (${payload.settings.model}) yanıtı: ${payload.prompt.slice(0, 80)}...`,
        createdAt,
        reasoning: "Sahte yanıt, gerçek API bağlanınca kalkacak",
        status: "done"
      };
      mockMessages[payload.conversationId] = [
        ...(mockMessages[payload.conversationId] ?? []),
        userMessage,
        assistantMessage
      ];
      return { user: clone(userMessage), assistant: clone(assistantMessage) };
    }, 1200);
  },
  async updateSettings(_: ModelSettings): Promise<ModelSettings> {
    return simulateNetwork(() => defaultSettings, 200);
  }
};
