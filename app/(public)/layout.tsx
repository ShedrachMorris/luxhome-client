import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="min-h-screen">
      <Navbar />
      {children}
      <Footer />
    </section>
  );
}
