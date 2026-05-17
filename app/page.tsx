import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import BeforeAfter from "@/components/BeforeAfter";
import Technology from "@/components/Technology";
import EMISection from "@/components/EMISection";
import DoctorTeam from "@/components/DoctorTeam";
import Reviews from "@/components/Reviews";
import BookingForm from "@/components/BookingForm";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <BeforeAfter />
        <Technology />
        <EMISection />
        <DoctorTeam />
        <Reviews />
        <BookingForm />
        <FAQ />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
