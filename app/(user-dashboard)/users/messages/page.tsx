import { MessageSquare } from "lucide-react";

export default function page() {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
      <div className="p-6 rounded-full bg-slate-50 text-primary-color">
        <MessageSquare className="h-12 w-12" />
      </div>
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-slate-900">Messages</h1>
        <p className="text-slate-500 max-w-sm mx-auto">
          Our messaging system is currently under development. You'll soon be able to chat directly with property owners and renters.
        </p>
      </div>
    </div>
  );
}
