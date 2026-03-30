import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Image from "next/image";
import About from "@/components/About";
import Services from "@/components/Services";
import Testimonial from "@/components/Testimonial";
import Faq from "@/components/Faq";
import FooterEnd from "@/components/FooterEnd";

export default function Home() {
  return (
   <div className="">
     <main>
      <Hero />
      <Services />
      <About />
      <Testimonial />
      <Faq />
      <FooterEnd />
     </main>
    </div>
  );
}
