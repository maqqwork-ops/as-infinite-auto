import React, { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { Calendar, Clock, Car, User, Phone, Mail, MessageSquare, CheckCircle2 } from 'lucide-react';

type AvailableSlot = {
  start: string;
  end: string;
};

type BookingForm = {
  name: string;
  phone: string;
  email: string;
  year: string;
  make: string;
  model: string;
  service: string;
  preferredDate: string;
  preferredTimeWindow: string;
  description: string;
};

const API_BASE_URL = 'http://localhost:8080';

export default function BookAppointment() {
  const location = useLocation();

  const [form, setForm] = useState<BookingForm>({
    name: '',
    phone: '',
    email: '',
    year: '',
    make: '',
    model: '',
    service: '',
    preferredDate: '',
    preferredTimeWindow: '',
    description: '',
  });

  const [availableSlots, setAvailableSlots] = useState<AvailableSlot[]>([]);
  const [selectedSlot, setSelectedSlot] = useState<AvailableSlot | null>(null);

  const [loadingSlots, setLoadingSlots] = useState(false);
  const [confirmingBooking, setConfirmingBooking] = useState(false);

  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const service = params.get('service');
    if (service) {
      setForm((prev) => ({ ...prev, service }));
    }
  }, [location]);

  const vehicleDisplay = useMemo(() => {
    return `${form.year} ${form.make} ${form.model}`.trim();
  }, [form.year, form.make, form.model]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { id, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [id === 'service' ? 'service' : id]: value,
    }));

    setErrorMessage('');
    setSuccessMessage('');

    if (id === 'preferredDate' || id === 'preferredTimeWindow') {
      setAvailableSlots([]);
      setSelectedSlot(null);
    }
  };

  const formatServiceLabel = (service: string) => {
    switch (service) {
      case 'oil-change':
        return 'Oil Change & Lube';
      case 'brakes':
        return 'Brake Repair';
      case 'engine':
        return 'Engine Diagnostics';
      case 'transmission':
        return 'Transmission Repair';
      case 'suspension':
        return 'Suspension & Steering';
      case 'battery':
        return 'Battery & Alternator';
      case 'other':
        return 'Other / Not Sure';
      default:
        return service;
    }
  };

  const filterSlotsByTimeWindow = (slots: AvailableSlot[]) => {
    if (!form.preferredTimeWindow) return slots;

    return slots.filter((slot) => {
      const hour = new Date(slot.start).getHours();

      if (form.preferredTimeWindow === 'morning') {
        return hour >= 8 && hour < 12;
      }

      if (form.preferredTimeWindow === 'afternoon') {
        return hour >= 12 && hour < 16;
      }

      if (form.preferredTimeWindow === 'late') {
        return hour >= 16 && hour < 18;
      }

      return true;
    });
  };

  const validateBeforeCheckingAvailability = () => {
    if (!form.name || !form.phone || !form.email) {
      setErrorMessage('Please fill out your personal information first.');
      return false;
    }

    if (!form.year || !form.make || !form.model) {
      setErrorMessage('Please fill out your vehicle information first.');
      return false;
    }

    if (!form.service) {
      setErrorMessage('Please select a requested service.');
      return false;
    }

    if (!form.preferredDate) {
      setErrorMessage('Please select a preferred date.');
      return false;
    }

    return true;
  };

  const handleCheckAvailability = async () => {
    setErrorMessage('');
    setSuccessMessage('');
    setAvailableSlots([]);
    setSelectedSlot(null);

    if (!validateBeforeCheckingAvailability()) {
      return;
    }

    try {
      setLoadingSlots(true);

      const response = await fetch(
        `${API_BASE_URL}/api/booking/availability?date=${encodeURIComponent(form.preferredDate)}`
      );

      if (!response.ok) {
        throw new Error('Failed to load available times.');
      }

      const slots: AvailableSlot[] = await response.json();
      const filteredSlots = filterSlotsByTimeWindow(slots);

      if (filteredSlots.length === 0) {
        setErrorMessage('No available appointment times were found for that selection.');
      }

      setAvailableSlots(filteredSlots);
    } catch (error) {
      setErrorMessage('Could not check availability right now. Please try again.');
    } finally {
      setLoadingSlots(false);
    }
  };

const handleConfirmBooking = async () => {
  if (!selectedSlot) {
    setErrorMessage('Please select an appointment time first.');
    return;
  }

  try {
    setConfirmingBooking(true);
    setErrorMessage('');
    setSuccessMessage('');

    const payload = {
      name: form.name,
      phone: form.phone,
      email: form.email,
      vehicle: vehicleDisplay,
      issue: form.description,
      service: formatServiceLabel(form.service),
      preferredDate: form.preferredDate,
      preferredTimeWindow: form.preferredTimeWindow,
      slotStart: selectedSlot.start,
      slotEnd: selectedSlot.end,
    };

    console.log('Sending booking payload:', payload);

const response = await fetch(`${API_BASE_URL}/api/booking/confirm`, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify(payload),
});

console.log('Confirm response status:', response.status);

const rawText = await response.text();
console.log('Confirm raw response:', rawText);

let data: any = {};
try {
  data = rawText ? JSON.parse(rawText) : {};
} catch (parseError) {
  throw new Error(`Response was not valid JSON: ${rawText}`);
}

if (!response.ok) {
  throw new Error(`HTTP ${response.status}: ${rawText}`);
}

if (data.status !== 'success' && data.status !== 'confirmed') {
  throw new Error(`Unexpected response: ${rawText}`);
}

setSuccessMessage(
  data.message ||
    'Appointment booked successfully. We will contact you shortly to confirm the details.'
);
setAvailableSlots([]);
setSelectedSlot(null);
  } catch (error) {
    console.error('Booking confirm error:', error);
    setErrorMessage(`We could not confirm your booking right now. ${error instanceof Error ? error.message : ''}`);
  } finally {
    setConfirmingBooking(false);
  }
};

  const formatSlot = (slot: AvailableSlot) => {
    const start = new Date(slot.start);
    const end = new Date(slot.end);

    const dateText = start.toLocaleDateString([], {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });

    const startText = start.toLocaleTimeString([], {
      hour: 'numeric',
      minute: '2-digit',
    });

    const endText = end.toLocaleTimeString([], {
      hour: 'numeric',
      minute: '2-digit',
    });

    return `${dateText} • ${startText} - ${endText}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-zinc-950 min-h-screen pt-24 pb-32"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Book an Appointment</h1>
          <p className="text-xl text-zinc-400">
            Fill out the form below, check live availability, and confirm your appointment instantly.
          </p>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 md:p-12 shadow-2xl">
          <form
            onSubmit={(e) => {
              e.preventDefault();
            }}
            className="space-y-8"
          >
            <div className="space-y-6">
              <h2 className="text-2xl font-semibold text-white border-b border-zinc-800 pb-4">
                Personal Information
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-zinc-400 mb-2">
                    Full Name
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <User className="h-5 w-5 text-zinc-500" />
                    </div>
                    <input
                      type="text"
                      id="name"
                      required
                      value={form.name}
                      onChange={handleInputChange}
                      className="block w-full pl-10 bg-zinc-950 border border-zinc-700 rounded-lg py-3 text-white focus:ring-red-500 focus:border-red-500 transition-colors"
                      placeholder="John Doe"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-zinc-400 mb-2">
                    Phone Number
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Phone className="h-5 w-5 text-zinc-500" />
                    </div>
                    <input
                      type="tel"
                      id="phone"
                      required
                      value={form.phone}
                      onChange={handleInputChange}
                      className="block w-full pl-10 bg-zinc-950 border border-zinc-700 rounded-lg py-3 text-white focus:ring-red-500 focus:border-red-500 transition-colors"
                      placeholder="(224) 535-9515"
                    />
                  </div>
                </div>

                <div className="md:col-span-2">
                  <label htmlFor="email" className="block text-sm font-medium text-zinc-400 mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Mail className="h-5 w-5 text-zinc-500" />
                    </div>
                    <input
                      type="email"
                      id="email"
                      required
                      value={form.email}
                      onChange={handleInputChange}
                      className="block w-full pl-10 bg-zinc-950 border border-zinc-700 rounded-lg py-3 text-white focus:ring-red-500 focus:border-red-500 transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6 pt-6">
              <h2 className="text-2xl font-semibold text-white border-b border-zinc-800 pb-4">
                Vehicle Information
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label htmlFor="year" className="block text-sm font-medium text-zinc-400 mb-2">
                    Year
                  </label>
                  <input
                    type="text"
                    id="year"
                    required
                    value={form.year}
                    onChange={handleInputChange}
                    className="block w-full bg-zinc-950 border border-zinc-700 rounded-lg py-3 px-4 text-white focus:ring-red-500 focus:border-red-500 transition-colors"
                    placeholder="2018"
                  />
                </div>

                <div>
                  <label htmlFor="make" className="block text-sm font-medium text-zinc-400 mb-2">
                    Make
                  </label>
                  <input
                    type="text"
                    id="make"
                    required
                    value={form.make}
                    onChange={handleInputChange}
                    className="block w-full bg-zinc-950 border border-zinc-700 rounded-lg py-3 px-4 text-white focus:ring-red-500 focus:border-red-500 transition-colors"
                    placeholder="Toyota"
                  />
                </div>

                <div>
                  <label htmlFor="model" className="block text-sm font-medium text-zinc-400 mb-2">
                    Model
                  </label>
                  <input
                    type="text"
                    id="model"
                    required
                    value={form.model}
                    onChange={handleInputChange}
                    className="block w-full bg-zinc-950 border border-zinc-700 rounded-lg py-3 px-4 text-white focus:ring-red-500 focus:border-red-500 transition-colors"
                    placeholder="Camry"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-6 pt-6">
              <h2 className="text-2xl font-semibold text-white border-b border-zinc-800 pb-4">
                Service Details
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label htmlFor="service" className="block text-sm font-medium text-zinc-400 mb-2">
                    Requested Service
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Car className="h-5 w-5 text-zinc-500" />
                    </div>
                    <select
                      id="service"
                      value={form.service}
                      onChange={handleInputChange}
                      className="block w-full pl-10 bg-zinc-950 border border-zinc-700 rounded-lg py-3 text-white focus:ring-red-500 focus:border-red-500 transition-colors appearance-none"
                    >
                      <option value="">Select a service...</option>
                      <option value="oil-change">Oil Change & Lube</option>
                      <option value="brakes">Brake Repair</option>
                      <option value="engine">Engine Diagnostics</option>
                      <option value="transmission">Transmission Repair</option>
                      <option value="suspension">Suspension & Steering</option>
                      <option value="battery">Battery & Alternator</option>
                      <option value="other">Other / Not Sure</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="preferredDate" className="block text-sm font-medium text-zinc-400 mb-2">
                    Preferred Date
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Calendar className="h-5 w-5 text-zinc-500" />
                    </div>
                    <input
                      type="date"
                      id="preferredDate"
                      value={form.preferredDate}
                      onChange={handleInputChange}
                      className="block w-full pl-10 bg-zinc-950 border border-zinc-700 rounded-lg py-3 text-white focus:ring-red-500 focus:border-red-500 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="preferredTimeWindow"
                    className="block text-sm font-medium text-zinc-400 mb-2"
                  >
                    Preferred Time
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Clock className="h-5 w-5 text-zinc-500" />
                    </div>
                    <select
                      id="preferredTimeWindow"
                      value={form.preferredTimeWindow}
                      onChange={handleInputChange}
                      className="block w-full pl-10 bg-zinc-950 border border-zinc-700 rounded-lg py-3 text-white focus:ring-red-500 focus:border-red-500 transition-colors appearance-none"
                    >
                      <option value="">Any Time</option>
                      <option value="morning">Morning (8am - 12pm)</option>
                      <option value="afternoon">Afternoon (12pm - 4pm)</option>
                      <option value="late">Late Afternoon (4pm - 6pm)</option>
                    </select>
                  </div>
                </div>

                <div className="md:col-span-2">
                  <label
                    htmlFor="description"
                    className="block text-sm font-medium text-zinc-400 mb-2"
                  >
                    Problem Description / Notes
                  </label>
                  <div className="relative">
                    <div className="absolute top-3 left-3 pointer-events-none">
                      <MessageSquare className="h-5 w-5 text-zinc-500" />
                    </div>
                    <textarea
                      id="description"
                      rows={4}
                      value={form.description}
                      onChange={handleInputChange}
                      className="block w-full pl-10 bg-zinc-950 border border-zinc-700 rounded-lg py-3 text-white focus:ring-red-500 focus:border-red-500 transition-colors"
                      placeholder="Please describe any symptoms, noises, or specific requests..."
                    />
                  </div>
                </div>
              </div>
            </div>

            {errorMessage && (
              <div className="rounded-lg border border-red-800 bg-red-950/40 px-4 py-3 text-red-300">
                {errorMessage}
              </div>
            )}

            {successMessage && (
              <div className="rounded-lg border border-emerald-800 bg-emerald-950/40 px-4 py-3 text-emerald-300 flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5" />
                <span>{successMessage}</span>
              </div>
            )}

            <div className="pt-2">
              <button
                type="button"
                onClick={handleCheckAvailability}
                disabled={loadingSlots}
                className="w-full bg-red-600 hover:bg-red-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold py-4 rounded-lg text-lg transition-colors shadow-lg shadow-red-600/20"
              >
                {loadingSlots ? 'Checking Available Times...' : 'Check Available Times'}
              </button>
            </div>

            {availableSlots.length > 0 && (
              <div className="pt-6">
                <h3 className="text-xl font-semibold text-white mb-4">Available Appointment Times</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {availableSlots.map((slot, index) => {
                    const isSelected =
                      selectedSlot?.start === slot.start && selectedSlot?.end === slot.end;

                    return (
                      <button
                        key={`${slot.start}-${index}`}
                        type="button"
                        onClick={() => setSelectedSlot(slot)}
                        className={`rounded-xl border px-4 py-4 text-left transition-colors ${
                          isSelected
                            ? 'border-red-500 bg-red-600/10 text-white'
                            : 'border-zinc-700 bg-zinc-950 text-zinc-300 hover:border-zinc-500'
                        }`}
                      >
                        {formatSlot(slot)}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {selectedSlot && (
              <div className="pt-8">
                <div className="mb-4 rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-3 text-zinc-300">
                  Selected appointment: <span className="text-white font-semibold">{formatSlot(selectedSlot)}</span>
                </div>

                <button
                  type="button"
                  onClick={handleConfirmBooking}
                  disabled={confirmingBooking}
                  className="w-full bg-white hover:bg-zinc-200 disabled:opacity-60 disabled:cursor-not-allowed text-black font-bold py-4 rounded-lg text-lg transition-colors"
                >
                  {confirmingBooking ? 'Confirming Appointment...' : 'Confirm Appointment'}
                </button>

                <p className="text-zinc-500 text-sm text-center mt-4">
                  By confirming this appointment, you agree to be contacted regarding your vehicle service.
                </p>
              </div>
            )}
          </form>
        </div>
      </div>
    </motion.div>
  );
}