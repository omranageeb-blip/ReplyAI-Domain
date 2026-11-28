import { DomainValueSection } from './components/DomainValueSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProcessSection } from './components/ProcessSection';
import { ReservationFormSection } from './components/ReservationFormSection';

export default function App() {
  function scrollToReserve() {
    const el = document.getElementById('reserve');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    const nameInput = document.getElementById('fullName');
    if (nameInput instanceof HTMLInputElement) {
      window.setTimeout(() => nameInput.focus({ preventScroll: true }), 350);
    }
  }

  return (
    <div dir="rtl" className="min-h-screen bg-[#0A0A0A] text-[#F5F7FA]">
      <Navbar onNavigateReserve={scrollToReserve} />
      <main>
        <HeroSection onStartReservation={scrollToReserve} />
        <DomainValueSection />
        <ProcessSection />
        <ReservationFormSection />
      </main>
      <Footer />
    </div>
  );
}
