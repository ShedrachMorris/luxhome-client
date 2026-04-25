"use client";

import ProfileHeader from "@/components/profile-header";
import ProfileSidebar from "@/components/profile-sidebar";
import { useEffect } from "react";
import { useAuthStore } from "@/store/authStore";
import { useMessageStore } from "@/store/messageStore";

type UserLayoutType = {
  children: React.ReactNode;
};

export default function UserLayout({ children }: UserLayoutType) {
  const { fetchMe, accessToken } = useAuthStore();
  const { addMessage, updateConversationLastMessage } = useMessageStore();

  useEffect(() => {
    fetchMe();
  }, [fetchMe]);

  useEffect(() => {
    if (!accessToken) return;

    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1500/api";
    const eventSource = new EventSource(`${apiUrl}/messages/stream?token=${accessToken}`);

    eventSource.addEventListener("new_message", (event) => {
      const data = JSON.parse(event.data);
      addMessage(data.message);
      updateConversationLastMessage(data.conversationId, data.message);
    });

    eventSource.onerror = (error) => {
      console.error("SSE Error:", error);
      eventSource.close();
    };

    return () => {
      eventSource.close();
    };
  }, [accessToken, addMessage, updateConversationLastMessage]);

  return (
    <section className="min-h-screen bg-slate-50">
      <ProfileHeader />
      <div className="max-w-[1440px] mx-auto px-6 py-10 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          <aside className="w-full lg:w-72 flex-shrink-0 lg:sticky lg:top-24">
            <ProfileSidebar />
          </aside>

          <main className="flex-1 w-full bg-white rounded-3xl shadow-sm border border-slate-200/60 overflow-hidden">
            <div className="p-6 sm:p-8 md:p-10">{children}</div>
          </main>
        </div>
      </div>
    </section>
  );
}
