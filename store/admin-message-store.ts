import { create } from "zustand";
import adminAxios from "@/api/adminAxios";

interface User {
  _id: string;
  username: string;
  avatar?: string;
  displayName?: string;
  email?: string;
  role?: string;
}

interface Message {
  _id: string;
  conversation: string;
  sender: User;
  content: string;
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

interface AdminMessageState {
  conversations: Conversation[];
  activeMessages: Message[];
  loading: boolean;
  activeConversationId: string | null;
  
  fetchConversations: () => Promise<void>;
  fetchMessages: (conversationId: string) => Promise<void>;
  setActiveConversation: (id: string | null) => void;
}

export const useAdminMessageStore = create<AdminMessageState>((set) => ({
  conversations: [],
  activeMessages: [],
  loading: false,
  activeConversationId: null,

  fetchConversations: async () => {
    set({ loading: true });
    try {
      const res = await adminAxios.get("/admin/messages/conversations");
      set({ conversations: res.data.data, loading: false });
    } catch (error) {
      console.error("Failed to fetch admin conversations", error);
      set({ loading: false });
    }
  },

  fetchMessages: async (conversationId: string) => {
    set({ loading: true });
    try {
      const res = await adminAxios.get(`/admin/messages/messages/${conversationId}`);
      set({ activeMessages: res.data.data, loading: false });
    } catch (error) {
      console.error("Failed to fetch admin messages", error);
      set({ loading: false });
    }
  },

  setActiveConversation: (id) => set({ activeConversationId: id }),
}));
