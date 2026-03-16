import { Phone } from 'lucide-react';

export default function StickyCallButton() {
  return (
    <a
      href="tel:2245359515"
      className="md:hidden fixed bottom-6 right-6 z-50 bg-red-600 text-white p-4 rounded-full shadow-[0_0_20px_rgba(220,38,38,0.4)] flex items-center justify-center hover:bg-red-700 transition-transform active:scale-95"
      aria-label="Call Now"
    >
      <Phone className="h-6 w-6" />
    </a>
  );
}
