import { nanoid } from "nanoid";
import { mockConversations, mockMessages } from "../data/mockData";
import { formatISO } from "date-fns";
const clone = (data) => structuredClone(data);
const simulateNetwork = async (result, delay = 600) => {
    await new Promise((resolve) => setTimeout(resolve, delay));
    return result();
};
const defaultSettings = {
    model: "gpt-4.1-mini",
    temperature: 0.6,
    maxTokens: 1024,
    responseFormat: "text",
    reasoningBudget: 150
};
export const mockService = {
    async listConversations() {
        return simulateNetwork(() => clone(mockConversations));
    },
    async fetchConversationMessages(conversationId) {
        return simulateNetwork(() => clone(mockMessages[conversationId] ?? []));
    },
    async createConversation(title) {
        return simulateNetwork(() => {
            const conv = {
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
    async renameConversation(conversationId, title) {
        return simulateNetwork(() => {
            const target = mockConversations.find((c) => c.id === conversationId);
            if (target) {
                target.title = title;
                target.updatedAt = formatISO(new Date());
            }
        }, 350);
    },
    async deleteConversation(conversationId) {
        return simulateNetwork(() => {
            const idx = mockConversations.findIndex((c) => c.id === conversationId);
            if (idx >= 0) {
                mockConversations.splice(idx, 1);
                delete mockMessages[conversationId];
            }
        }, 400);
    },
    async sendMessage(payload) {
        return simulateNetwork(() => {
            const createdAt = formatISO(new Date());
            const userMessage = {
                id: nanoid(),
                role: "user",
                content: payload.prompt,
                createdAt,
                attachments: payload.attachments
            };
            const assistantMessage = {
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
    async updateSettings(_) {
        return simulateNetwork(() => defaultSettings, 200);
    }
};
