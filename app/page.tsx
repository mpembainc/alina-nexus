import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Processes from "./components/Processes";
import Collections from "./components/Collections";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="flex flex-col w-full">
      <Navbar />
      <Hero />
      <Services />
      <Processes />
      <Collections />
      <CTA />
      <Footer />
    </main>
  );
}
