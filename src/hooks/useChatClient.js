import { useCallback, useEffect, useMemo, useState } from "react";
import { chatService } from "../services/chatService";
const DEFAULT_SETTINGS = {
    model: "gpt-4.1-mini",
    temperature: 0.7,
    maxTokens: 1024,
    responseFormat: "text",
    reasoningBudget: 128
};
export const useChatClient = () => {
    const [conversations, setConversations] = useState([]);
    const [activeConversationId, setActiveConversationId] = useState(null);
    const [messages, setMessages] = useState({});
    const [composerState, setComposerState] = useState("idle");
    const [settings, setSettings] = useState(DEFAULT_SETTINGS);
    const [isSidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const loadConversations = useCallback(async () => {
        setLoading(true);
        try {
            const result = await chatService.listConversations();
            setConversations(result);
            setActiveConversationId((prevId) => prevId ?? result?.[0]?.id ?? null);
            setError(null);
        }
        catch (err) {
            setError(err.message);
        }
        finally {
            setLoading(false);
        }
    }, []);
    const loadMessages = useCallback(async (conversationId) => {
        if (!conversationId || messages[conversationId]) {
            return;
        }
        try {
            const result = await chatService.fetchMessages(conversationId);
            setMessages((prevMessages) => ({
                ...prevMessages,
                [conversationId]: result
            }));
        }
        catch (err) {
            setError(err.message);
        }
    }, [messages]);
    useEffect(() => {
        loadConversations();
    }, [loadConversations]);
    useEffect(() => {
        if (activeConversationId) {
            loadMessages(activeConversationId);
        }
    }, [activeConversationId, loadMessages]);
    const activeMessages = useMemo(() => {
        if (!activeConversationId) {
            return [];
        }
        return messages[activeConversationId] ?? [];
    }, [activeConversationId, messages]);
    const selectConversation = useCallback((conversationId) => {
        setActiveConversationId(conversationId);
    }, []);
    const createConversation = useCallback(async () => {
        const conversation = await chatService.createConversation();
        setConversations((prevConversations) => [conversation, ...prevConversations]);
        setActiveConversationId(conversation.id);
        setMessages((prevMessages) => ({
            ...prevMessages,
            [conversation.id]: []
        }));
    }, []);
    const renameConversation = useCallback(async (conversationId, title) => {
        await chatService.renameConversation(conversationId, title);
        setConversations((prevConversations) => prevConversations.map((conversation) => conversation.id === conversationId ? { ...conversation, title } : conversation));
    }, []);
    const deleteConversation = useCallback(async (conversationId) => {
        await chatService.deleteConversation(conversationId);
        setConversations((prevConversations) => prevConversations.filter((conversation) => conversation.id !== conversationId));
        setMessages((prevMessages) => {
            const next = { ...prevMessages };
            delete next[conversationId];
            return next;
        });
        if (activeConversationId === conversationId) {
            setActiveConversationId(conversations[0]?.id ?? null);
        }
    }, [activeConversationId, conversations]);
    const togglePin = useCallback((conversationId) => {
        setConversations((prevConversations) => prevConversations.map((conversation) => conversation.id === conversationId ? { ...conversation, pinned: !conversation.pinned } : conversation));
    }, []);
    const sendMessage = useCallback(async (prompt, attachments) => {
        if (!prompt.trim())
            return;
        setComposerState("sending");
        let conversationId = activeConversationId;
        if (!conversationId) {
            const conversation = await chatService.createConversation(prompt.slice(0, 24));
            setConversations((prevConversations) => [
                conversation,
                ...prevConversations
            ]);
            conversationId = conversation.id;
            setActiveConversationId(conversationId);
        }
        const payload = {
            conversationId,
            prompt,
            attachments,
            settings
        };
        try {
            const { user, assistant } = await chatService.sendMessage(payload);
            setMessages((prevMessages) => {
                const next = { ...prevMessages };
                const existing = next[conversationId] ?? [];
                next[conversationId] = [...existing, user, assistant];
                return next;
            });
            setConversations((prevConversations) => prevConversations.map((conversation) => conversation.id === conversationId
                ? { ...conversation, updatedAt: new Date().toISOString(), title: conversation.title || prompt.slice(0, 24) }
                : conversation));
        }
        catch (err) {
            setError(err.message);
        }
        finally {
            setComposerState("idle");
        }
    }, [activeConversationId, conversations, settings]);
    const updateSettings = useCallback(async (next) => {
        const merged = { ...settings, ...next };
        setSettings(merged);
        await chatService.updateSettings(merged);
    }, [settings]);
    return {
        conversations,
        activeConversationId,
        activeMessages,
        composerState,
        settings,
        isSidebarCollapsed,
        toggleSidebar: () => setSidebarCollapsed((prevCollapsed) => !prevCollapsed),
        loading,
        error,
        selectConversation,
        createConversation,
        renameConversation,
        deleteConversation,
        togglePin,
        sendMessage,
        updateSettings
    };
};
