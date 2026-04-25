"use client";

import { useEffect, useRef } from "react";
import { useAdminMessageStore } from "@/store/admin-message-store";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Search, MapPin, Building2, MessageSquare, User, ExternalLink } from "lucide-react";
import { format } from "date-fns";

export default function AdminMessagesPage() {
  const {
    conversations,
    activeMessages,
    activeConversationId,
    loading,
    fetchConversations,
    fetchMessages,
    setActiveConversation,
  } = useAdminMessageStore();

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

  const activeConversation = conversations.find((c) => c._id === activeConversationId);

  return (
    <div className="w-full flex flex-col gap-6 p-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold text-gray-900">Platform Messages</h1>
        <p className="text-gray-500">Monitor conversations between users to ensure safety and resolve conflicts.</p>
      </div>

      <div className="flex h-[calc(100vh-220px)] gap-6">
        <div className="w-96 flex flex-col gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input placeholder="Search by user or property..." className="pl-10 rounded-2xl bg-white border-none shadow-sm focus-visible:ring-primary-color" />
          </div>

          <div className="flex-1 overflow-y-auto space-y-3 pr-2">
            {conversations.map((conv) => {
              const isActive = activeConversationId === conv._id;
              const participants = conv.participants;

              return (
                <button
                  key={conv._id}
                  onClick={() => setActiveConversation(conv._id)}
                  className={`w-full text-left p-4 rounded-2xl transition-all border ${
                    isActive 
                      ? "bg-primary-color text-white border-primary-color shadow-lg" 
                      : "bg-white border-transparent hover:border-slate-200 shadow-sm"
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex -space-x-3 overflow-hidden">
                      {participants.map((p, i) => (
                        <Avatar key={i} className={`h-8 w-8 border-2 ${isActive ? "border-primary-color" : "border-white"}`}>
                          <AvatarImage src={p.avatar} />
                          <AvatarFallback className={isActive ? "bg-white/20 text-white" : "bg-slate-100 text-slate-600"}>
                            {p.username?.[0]?.toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                      ))}
                    </div>
                    
                    <div className="min-w-0">
                      <p className={`text-sm font-bold truncate ${isActive ? "text-white" : "text-slate-900"}`}>
                        {participants.map(p => p.displayName || p.username).join(" & ")}
                      </p>
                      <p className={`text-xs truncate mt-1 ${isActive ? "text-white/80" : "text-slate-500"}`}>
                        {conv.lastMessage?.content || "No messages"}
                      </p>
                    </div>

                    {conv.property && (
                      <div className={`flex items-center gap-2 p-2 rounded-xl text-[11px] ${
                        isActive ? "bg-white/10 text-white/90" : "bg-slate-50 text-slate-500"
                      }`}>
                        <Building2 className="h-3.5 w-3.5 flex-shrink-0" />
                        <span className="truncate">{conv.property.title}</span>
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex-1 bg-white rounded-3xl shadow-sm border border-slate-200/60 overflow-hidden flex flex-col">
          {activeConversationId ? (
            <>
              <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-white/50 backdrop-blur-sm sticky top-0 z-10">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <p className="font-bold text-slate-900">Conversation Audit</p>
                    <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-600 text-[10px] font-bold uppercase tracking-wider border border-blue-100">
                      Read Only
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <User className="h-3 w-3" />
                    <span>{activeConversation?.participants.map(p => `${p.username} (${p.role})`).join(", ")}</span>
                  </div>
                </div>

                {activeConversation?.property && (
                  <div className="flex items-center gap-3 p-2 bg-slate-50 rounded-2xl border border-slate-100 max-w-xs">
                    <div className="h-10 w-10 rounded-xl overflow-hidden flex-shrink-0 shadow-sm">
                      <img src={activeConversation.property.images[0]?.url} alt="" className="h-full w-full object-cover" />
                    </div>
                    <div className="min-w-0 pr-2">
                      <p className="text-xs font-bold text-slate-900 truncate">{activeConversation.property.title}</p>
                      <div className="flex items-center gap-1 text-[10px] text-slate-500">
                        <MapPin className="h-3 w-3" />
                        <span className="truncate">{activeConversation.property.location}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex-1 overflow-y-auto p-8 space-y-6 bg-slate-50/30">
                {activeMessages.map((msg, i) => {
                  const sender = msg.sender;
                  return (
                    <div key={msg._id} className="flex flex-col gap-2">
                      <div className="flex items-center gap-2 px-1">
                        <Avatar className="h-5 w-5">
                          <AvatarImage src={sender.avatar} />
                          <AvatarFallback className="text-[8px] bg-slate-100">{sender.username?.[0]}</AvatarFallback>
                        </Avatar>
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">
                          {sender.displayName || sender.username} • {format(new Date(msg.createdAt), "MMM d, HH:mm")}
                        </span>
                      </div>
                      <div className="bg-white p-4 rounded-2xl rounded-tl-none border border-slate-200/60 shadow-sm max-w-[85%] text-sm text-slate-800 leading-relaxed">
                        {msg.content}
                      </div>
                    </div>
                  );
                })}
                <div ref={scrollRef} />
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-12 bg-slate-50/20">
              <div className="h-24 w-24 rounded-[40px] bg-white shadow-xl shadow-slate-200/50 flex items-center justify-center text-slate-300 mb-8 border border-slate-100">
                <MessageSquare className="h-10 w-10" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">Select a Conversation to Audit</h3>
              <p className="text-slate-500 max-w-sm leading-relaxed">
                As an administrator, you can review all user communications to maintain platform integrity and resolve disputes.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
