import { useCallback, useEffect, useMemo, useState } from "react";
import { chatService } from "../services/chatService";
import { Attachment, Conversation, Message, ModelSettings } from "../types/chat";

const DEFAULT_SETTINGS: ModelSettings = {
  model: "gpt-4.1-mini",
  temperature: 0.7,
  maxTokens: 1024,
  responseFormat: "text",
  reasoningBudget: 128
};

type ComposerState = "idle" | "sending" | "streaming";

export const useChatClient = () => {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Record<string, Message[]>>({});
  const [composerState, setComposerState] = useState<ComposerState>("idle");
  const [settings, setSettings] = useState<ModelSettings>(DEFAULT_SETTINGS);
  const [isSidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadConversations = useCallback(async () => {
    setLoading(true);
    try {
      const result = await chatService.listConversations();
      setConversations(result);
      setActiveConversationId((prevId: string | null) => prevId ?? result?.[0]?.id ?? null);
      setError(null);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }, []);

  const loadMessages = useCallback(async (conversationId: string) => {
    if (!conversationId || messages[conversationId]) {
      return;
    }
    try {
      const result = await chatService.fetchMessages(conversationId);
      setMessages((prevMessages: Record<string, Message[]>) => ({
        ...prevMessages,
        [conversationId]: result
      }));
    } catch (err) {
      setError((err as Error).message);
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

  const selectConversation = useCallback((conversationId: string) => {
    setActiveConversationId(conversationId);
  }, []);

  const createConversation = useCallback(async () => {
    const conversation = await chatService.createConversation();
    setConversations((prevConversations: Conversation[]) => [conversation, ...prevConversations]);
    setActiveConversationId(conversation.id);
    setMessages((prevMessages: Record<string, Message[]>) => ({
      ...prevMessages,
      [conversation.id]: []
    }));
  }, []);

  const renameConversation = useCallback(async (conversationId: string, title: string) => {
    await chatService.renameConversation(conversationId, title);
    setConversations((prevConversations: Conversation[]) =>
      prevConversations.map((conversation) =>
        conversation.id === conversationId ? { ...conversation, title } : conversation
      )
    );
  }, []);

  const deleteConversation = useCallback(async (conversationId: string) => {
    await chatService.deleteConversation(conversationId);
    setConversations((prevConversations: Conversation[]) =>
      prevConversations.filter((conversation) => conversation.id !== conversationId)
    );
    setMessages((prevMessages: Record<string, Message[]>) => {
      const next = { ...prevMessages };
      delete next[conversationId];
      return next;
    });
    if (activeConversationId === conversationId) {
      setActiveConversationId(conversations[0]?.id ?? null);
    }
  }, [activeConversationId, conversations]);

  const togglePin = useCallback((conversationId: string) => {
    setConversations((prevConversations: Conversation[]) =>
      prevConversations.map((conversation) =>
        conversation.id === conversationId ? { ...conversation, pinned: !conversation.pinned } : conversation
      )
    );
  }, []);

  const sendMessage = useCallback(
    async (prompt: string, attachments?: Attachment[]) => {
      if (!prompt.trim()) return;
      setComposerState("sending");

      let conversationId = activeConversationId;
      if (!conversationId) {
        const conversation = await chatService.createConversation(prompt.slice(0, 24));
        setConversations((prevConversations: Conversation[]) => [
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
        setMessages((prevMessages: Record<string, Message[]>) => {
          const next = { ...prevMessages };
          const existing = next[conversationId!] ?? [];
          next[conversationId!] = [...existing, user, assistant];
          return next;
        });
        setConversations((prevConversations: Conversation[]) =>
          prevConversations.map((conversation) =>
            conversation.id === conversationId
              ? { ...conversation, updatedAt: new Date().toISOString(), title: conversation.title || prompt.slice(0, 24) }
              : conversation
          )
        );
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setComposerState("idle");
      }
    },
    [activeConversationId, conversations, settings]
  );

  const updateSettings = useCallback(async (next: Partial<ModelSettings>) => {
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
    toggleSidebar: () => setSidebarCollapsed((prevCollapsed: boolean) => !prevCollapsed),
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
