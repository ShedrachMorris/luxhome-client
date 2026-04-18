import BookingHeader from "@/components/booking/BookingHeader";

export default function BookingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#E5E9F0] text-slate-800 font-dm-sans selection:bg-blue-200">
      <BookingHeader />
      <main className="max-w-6xl mx-auto px-4 md:px-8 xl:px-0">
        {children}
      </main>
    </div>
  );
}
