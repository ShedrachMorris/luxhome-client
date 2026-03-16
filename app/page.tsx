import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Image from "next/image";

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-20">
     <Navbar/>
     <main>
<Hero />
     </main>
      
      <Footer/>
           
    </div>
  );
}
