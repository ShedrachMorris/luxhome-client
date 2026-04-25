"use client";

import { useEffect, useState, useRef } from "react";
import { useMessageStore } from "@/store/messageStore";
import { useAuthStore } from "@/store/authStore";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Search,
  Send,
  MapPin,
  Building2,
  User,
  MessageSquare,
} from "lucide-react";
import { format } from "date-fns";

export default function MessagesPage() {
  const { user } = useAuthStore();
  const {
    conversations,
    activeMessages,
    activeConversationId,
    loading,
    fetchConversations,
    fetchMessages,
    sendMessage,
    setActiveConversation,
  } = useMessageStore();

  const [messageText, setMessageText] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetchConversations();
  }, [fetchConversations]);

  useEffect(() => {
    if (activeConversationId) {
      fetchMessages(activeConversationId);
    }
  }, [activeConversationId, fetchMessages]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [activeMessages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageText.trim() || !activeConversationId) return;

    const activeConv = conversations.find(
      (c) => c._id === activeConversationId,
    );
    const receiver = activeConv?.participants.find(
      (p) => p._id !== user?.id && p.id !== user?.id,
    );

    if (receiver) {
      const receiverId = receiver._id || receiver.id;
      if (receiverId) {
        try {
          await sendMessage(receiverId, messageText, activeConv?.property?._id);
          setMessageText("");
        } catch (err) {
          console.error("Failed to send", err);
        }
      }
    }
  };

  const activeConversation = conversations.find(
    (c) => c._id === activeConversationId,
  );
  const otherParticipant = activeConversation?.participants.find(
    (p) => p._id !== user?.id && p.id !== user?.id,
  );

  return (
    <div className="flex h-[calc(100vh-200px)] gap-6">
      <div className="w-80 flex flex-col gap-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input
            placeholder="Search messages..."
            className="pl-10 rounded-2xl bg-slate-100/50 border-none focus-visible:ring-primary-color"
          />
        </div>

        <div className="flex-1 overflow-y-auto space-y-2 pr-2">
          {conversations.map((conv) => {
            const other = conv.participants.find(
              (p) => p._id !== user?.id && p.id !== user?.id,
            );
            const isActive = activeConversationId === conv._id;

            return (
              <button
                key={conv._id}
                onClick={() => setActiveConversation(conv._id)}
                className={`w-full text-left p-4 rounded-2xl transition-all ${
                  isActive
                    ? "bg-primary-color text-white shadow-lg shadow-primary-color/20"
                    : "hover:bg-slate-100"
                }`}
              >
                <div className="flex gap-3">
                  <Avatar className="h-12 w-12 border-2 border-white">
                    <AvatarImage src={other?.avatar} />
                    <AvatarFallback
                      className={
                        isActive
                          ? "bg-white/20 text-white"
                          : "bg-primary-color/5 text-primary-color"
                      }
                    >
                      {other?.username?.[0]?.toUpperCase() || "U"}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <p
                        className={`font-bold text-sm truncate ${isActive ? "text-white" : "text-slate-900"}`}
                      >
                        {other?.displayName || other?.username}
                      </p>
                      {conv.lastMessage && (
                        <span
                          className={`text-[10px] ${isActive ? "text-white/70" : "text-slate-400"}`}
                        >
                          {format(
                            new Date(conv.lastMessage.createdAt),
                            "HH:mm",
                          )}
                        </span>
                      )}
                    </div>
                    <p
                      className={`text-xs truncate mt-1 ${isActive ? "text-white/80" : "text-slate-500"}`}
                    >
                      {conv.lastMessage?.content || "No messages yet"}
                    </p>
                    {conv.property && (
                      <div
                        className={`flex items-center gap-1 mt-2 ${isActive ? "text-white/60" : "text-slate-400"}`}
                      >
                        <Building2 className="h-3 w-3" />
                        <span className="text-[10px] truncate">
                          {conv.property.title}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex-1 bg-slate-50 rounded-3xl border border-slate-200/60 overflow-hidden flex flex-col">
        {activeConversationId ? (
          <>
            <div className="p-4 bg-white border-b border-slate-200/60 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={otherParticipant?.avatar} />
                  <AvatarFallback className="bg-primary-color/5 text-primary-color font-bold">
                    {otherParticipant?.username?.[0]?.toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-bold text-slate-900">
                    {otherParticipant?.displayName ||
                      otherParticipant?.username}
                  </p>
                  <p className="text-[11px] text-green-500 font-bold uppercase tracking-wider">
                    Online
                  </p>
                </div>
              </div>
              {activeConversation?.property && (
                <div className="hidden sm:flex items-center gap-3 p-2 bg-slate-50 rounded-xl border border-slate-200/60 max-w-xs">
                  <div className="h-10 w-10 rounded-lg overflow-hidden flex-shrink-0">
                    <img
                      src={activeConversation.property.images[0]?.url}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-900 truncate">
                      {activeConversation.property.title}
                    </p>
                    <div className="flex items-center gap-1 text-[10px] text-slate-500">
                      <MapPin className="h-3 w-3" />
                      <span className="truncate">
                        {activeConversation.property.location}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {activeMessages.map((msg, i) => {
                const senderId = msg.sender._id || msg.sender.id;
                const isMe = senderId === user?.id;
                return (
                  <div
                    key={msg._id}
                    className={`flex ${isMe ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[70%] space-y-1 ${isMe ? "items-end" : "items-start"}`}
                    >
                      <div
                        className={`p-4 rounded-2xl text-sm ${
                          isMe
                            ? "bg-primary-color text-white rounded-tr-none shadow-lg shadow-primary-color/20"
                            : "bg-white text-slate-900 border border-slate-200/60 rounded-tl-none"
                        }`}
                      >
                        {msg.content}
                      </div>
                      <p className="text-[10px] text-slate-400 px-1">
                        {format(new Date(msg.createdAt), "HH:mm")}
                      </p>
                    </div>
                  </div>
                );
              })}
              <div ref={scrollRef} />
            </div>

            <form
              onSubmit={handleSend}
              className="p-4 bg-white border-t border-slate-200/60"
            >
              <div className="relative flex items-center gap-2">
                <Input
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  placeholder="Type your message..."
                  className="flex-1 h-12 pl-4 pr-12 rounded-2xl bg-slate-50 border-slate-200 focus-visible:ring-primary-color"
                />
                <Button
                  type="submit"
                  disabled={!messageText.trim()}
                  className="absolute right-1 h-10 w-10 rounded-xl bg-primary-color text-white hover:bg-primary-color/90 p-0"
                >
                  <Send className="h-5 w-5" />
                </Button>
              </div>
            </form>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
            <div className="h-20 w-20 rounded-3xl bg-slate-100 flex items-center justify-center text-slate-400 mb-6">
              <MessageSquare className="h-10 w-10" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">
              Select a Conversation
            </h3>
            <p className="text-slate-500 max-w-xs">
              Choose a conversation from the list to start messaging with
              property hosts or potential renters.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
