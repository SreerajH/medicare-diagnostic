import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import WhyUs from "@/components/WhyUs";
import TrustedName from "@/components/TrustedName";
import Reviews from "@/components/Reviews";
import Visit from "@/components/Visit";
import Footer from "@/components/Footer";
import MobileBar from "@/components/MobileBar";
import Waveform from "@/components/Waveform";

function Divider({ bg }: { bg: string }) {
  return (
    <div className={bg} aria-hidden="true">
      <div className="mx-auto h-7 max-w-6xl px-5 opacity-60">
        <Waveform variant="divider" className="h-full w-full" />
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <WhyUs />
        <Divider bg="bg-bone" />
        <TrustedName />
        <Reviews />
        <Visit />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}
