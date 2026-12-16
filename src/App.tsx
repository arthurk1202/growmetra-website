import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Band from "@/components/Band";
import System from "@/components/System";
import Speed from "@/components/Speed";
import Compliance from "@/components/Compliance";
import Fit from "@/components/Fit";
import FAQ from "@/components/FAQ";
import Booking from "@/components/Booking";
import Footer from "@/components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white text-ink antialiased">
      <Header />
      <main>
        <Hero />
        <div className="mt-24 sm:mt-28">
          <Band />
        </div>
        <System />
        <Speed />
        <Compliance />
        <Fit />
        <FAQ />
        <Booking />
      </main>
      <Footer />
    </div>
  );
}
