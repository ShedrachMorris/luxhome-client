import { create } from "zustand";
import api from "@/api/axios";

interface User {
  _id: string;
  id?: string;
  username: string;
  avatar?: string;
  displayName?: string;
}

interface Message {
  _id: string;
  conversation: string;
  sender: User;
  content: string;
  isRead: boolean;
  createdAt: string;
}

interface Conversation {
  _id: string;
  participants: User[];
  property?: {
    _id: string;
    title: string;
    images: { url: string }[];
    location: string;
  };
  lastMessage?: {
    content: string;
    createdAt: string;
    sender: { username: string };
  };
  updatedAt: string;
}

interface MessageState {
  conversations: Conversation[];
  activeMessages: Message[];
  loading: boolean;
  activeConversationId: string | null;

  fetchConversations: () => Promise<void>;
  fetchMessages: (conversationId: string) => Promise<void>;
  sendMessage: (
    receiverId: string,
    content: string,
    propertyId?: string,
  ) => Promise<void>;
  setActiveConversation: (id: string | null) => void;
  addMessage: (message: Message) => void;
  updateConversationLastMessage: (
    conversationId: string,
    message: Message,
  ) => void;
}

export const useMessageStore = create<MessageState>((set, get) => ({
  conversations: [],
  activeMessages: [],
  loading: false,
  activeConversationId: null,

  fetchConversations: async () => {
    set({ loading: true });
    try {
      const res = await api.get("/messages/conversations");
      set({ conversations: res.data.data, loading: false });
    } catch (error) {
      console.error("Failed to fetch conversations", error);
      set({ loading: false });
    }
  },

  fetchMessages: async (conversationId: string) => {
    set({ loading: true });
    try {
      const res = await api.get(`/messages/messages/${conversationId}`);
      set({ activeMessages: res.data.data, loading: false });
    } catch (error) {
      console.error("Failed to fetch messages", error);
      set({ loading: false });
    }
  },

  sendMessage: async (
    receiverId: string,
    content: string,
    propertyId?: string,
  ) => {
    try {
      const res = await api.post("/messages/send", {
        receiverId,
        content,
        propertyId,
      });
      const newMessage = res.data.data;

      set((state) => ({
        activeMessages: [...state.activeMessages, newMessage],
      }));

      const { conversations } = get();
      const conversationId = newMessage.conversation;
      const conversationIndex = conversations.findIndex(
        (c) => c._id === conversationId,
      );

      if (conversationIndex !== -1) {
        const updatedConversations = [...conversations];
        updatedConversations[conversationIndex] = {
          ...updatedConversations[conversationIndex],
          lastMessage: {
            content: newMessage.content,
            createdAt: newMessage.createdAt,
            sender: { username: newMessage.sender.username },
          },
          updatedAt: newMessage.createdAt,
        };
        updatedConversations.sort(
          (a, b) =>
            new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
        );
        set({ conversations: updatedConversations });
      } else {
        get().fetchConversations();
      }
    } catch (error) {
      console.error("Failed to send message", error);
      throw error;
    }
  },

  setActiveConversation: (id) => set({ activeConversationId: id }),

  addMessage: (message: Message) => {
    const { activeConversationId, activeMessages } = get();
    if (activeConversationId === message.conversation) {
      if (!activeMessages.find((m) => m._id === message._id)) {
        set({ activeMessages: [...activeMessages, message] });
      }
    }
  },

  updateConversationLastMessage: (conversationId: string, message: Message) => {
    set((state) => {
      const conversations = [...state.conversations];
      const index = conversations.findIndex((c) => c._id === conversationId);
      if (index !== -1) {
        conversations[index] = {
          ...conversations[index],
          lastMessage: {
            content: message.content,
            createdAt: message.createdAt,
            sender: { username: message.sender.username },
          },
          updatedAt: message.createdAt,
        };
        conversations.sort(
          (a, b) =>
            new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
        );
      }
      return { conversations };
    });
  },
}));
