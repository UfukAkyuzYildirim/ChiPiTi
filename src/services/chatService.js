import { http } from "./httpClient";
import { mockService } from "./mockService";
const USE_MOCKS = (import.meta.env.VITE_CHAT_CIPITI_MOCKS ?? "true") !== "false";
const maybeRemote = async (fallback, remote) => {
    if (USE_MOCKS) {
        return fallback();
    }
    try {
        return await remote();
    }
    catch (error) {
        console.warn("Chat CiPiTi: remote request failed, falling back to mocks", error);
        return fallback();
    }
};
export const chatService = {
    listConversations() {
        return maybeRemote(() => mockService.listConversations(), () => http("/v1/conversations?limit=50&include=folders"));
    },
    fetchMessages(conversationId) {
        return maybeRemote(() => mockService.fetchConversationMessages(conversationId), () => http(`/v1/conversations/${conversationId}/messages?limit=200`));
    },
    createConversation(title) {
        return maybeRemote(() => mockService.createConversation(title), () => http("/v1/conversations", {
            method: "POST",
            body: JSON.stringify({ title })
        }));
    },
    renameConversation(conversationId, title) {
        return maybeRemote(() => mockService.renameConversation(conversationId, title), () => http(`/v1/conversations/${conversationId}`, {
            method: "PATCH",
            body: JSON.stringify({ title })
        }));
    },
    deleteConversation(conversationId) {
        return maybeRemote(() => mockService.deleteConversation(conversationId), () => http(`/v1/conversations/${conversationId}`, {
            method: "DELETE"
        }));
    },
    sendMessage(payload) {
        return maybeRemote(() => mockService.sendMessage(payload), () => http(`/v1/conversations/${payload.conversationId}/messages`, {
            method: "POST",
            body: JSON.stringify({
                prompt: payload.prompt,
                attachments: payload.attachments,
                settings: payload.settings
            })
        }));
    },
    updateSettings(settings) {
        return maybeRemote(() => mockService.updateSettings(settings), () => http("/v1/settings", {
            method: "PUT",
            body: JSON.stringify(settings)
        }));
    }
};
