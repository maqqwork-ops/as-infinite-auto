import { Link } from 'react-router-dom';
import { MapPin, Phone, Clock, Wrench } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <Wrench className="h-8 w-8 text-red-600" />
              <span className="font-bold text-xl tracking-tight text-white uppercase">
                A's Infinite <span className="text-red-600">Auto</span>
              </span>
            </Link>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Reliable auto repair you can trust. Serving our community with honest, affordable, and expert mechanic services.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link to="/services" className="text-zinc-400 hover:text-red-500 transition-colors text-sm">Our Services</Link></li>
              <li><Link to="/book" className="text-zinc-400 hover:text-red-500 transition-colors text-sm">Book Appointment</Link></li>
              <li><Link to="/reviews" className="text-zinc-400 hover:text-red-500 transition-colors text-sm">Customer Reviews</Link></li>
              <li><Link to="/about" className="text-zinc-400 hover:text-red-500 transition-colors text-sm">About Us</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">Services</h3>
            <ul className="space-y-3">
              <li><Link to="/services#oil-change" className="text-zinc-400 hover:text-red-500 transition-colors text-sm">Oil Change</Link></li>
              <li><Link to="/services#brakes" className="text-zinc-400 hover:text-red-500 transition-colors text-sm">Brake Repair</Link></li>
              <li><Link to="/services#engine" className="text-zinc-400 hover:text-red-500 transition-colors text-sm">Engine Diagnostics</Link></li>
              <li><Link to="/services#transmission" className="text-zinc-400 hover:text-red-500 transition-colors text-sm">Transmission Repair</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">Contact Info</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-zinc-400 text-sm">
                <MapPin className="h-5 w-5 text-red-600 shrink-0" />
                <span>900 Elizabeth St<br />Elgin, IL 60120</span>
              </li>
              <li className="flex items-center gap-3 text-zinc-400 text-sm">
                <Phone className="h-5 w-5 text-red-600 shrink-0" />
                <span>(224) 535-9515</span>
              </li>
              <li className="flex items-start gap-3 text-zinc-400 text-sm">
                <Clock className="h-5 w-5 text-red-600 shrink-0" />
                <span>Mon-Fri: 9am - 7pm<br />Sat: 9am - 2pm<br />Sun: Closed</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-zinc-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-zinc-500 text-sm">
            &copy; {new Date().getFullYear()} A's Infinite Auto. All rights reserved.
          </p>
          <div className="flex gap-4 text-sm text-zinc-500">
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
