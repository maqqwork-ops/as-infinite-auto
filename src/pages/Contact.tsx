import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Message sent! We will get back to you shortly.');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-zinc-950 min-h-screen pt-24 pb-32"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Contact Us</h1>
          <p className="text-xl text-zinc-400">
            Have a question or need to schedule a repair? Reach out to us today.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div className="space-y-12">
            <div>
              <h2 className="text-2xl font-bold text-white mb-8">Get In Touch</h2>
              <div className="space-y-8">
                <div className="flex gap-4 items-start">
                  <div className="bg-zinc-900 p-4 rounded-xl shrink-0">
                    <MapPin className="h-6 w-6 text-red-500" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-lg mb-1">Our Location</h3>
                    <p className="text-zinc-400 leading-relaxed">
                      900 Elizabeth St<br />
                      Elgin, IL 60120
                    </p>
                  </div>
                </div>
                
                <div className="flex gap-4 items-start">
                  <div className="bg-zinc-900 p-4 rounded-xl shrink-0">
                    <Phone className="h-6 w-6 text-red-500" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-lg mb-1">Phone Number</h3>
                    <p className="text-zinc-400">
                      <a href="tel:224-535-9515" className="hover:text-red-500 transition-colors">(224) 535-9515</a>
                    </p>
                  </div>
                </div>
                
                <div className="flex gap-4 items-start">
                  <div className="bg-zinc-900 p-4 rounded-xl shrink-0">
                    <Mail className="h-6 w-6 text-red-500" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-lg mb-1">Email Address</h3>
                    <p className="text-zinc-400">
                      <a href="mailto:info@asinfiniteauto.com" className="hover:text-red-500 transition-colors">info@asinfiniteauto.com</a>
                    </p>
                  </div>
                </div>
                
                <div className="flex gap-4 items-start">
                  <div className="bg-zinc-900 p-4 rounded-xl shrink-0">
                    <Clock className="h-6 w-6 text-red-500" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-lg mb-1">Business Hours</h3>
                    <ul className="text-zinc-400 space-y-1">
                      <li className="flex justify-between w-48"><span>Mon - Fri:</span> <span>8:00 AM - 6:00 PM</span></li>
                      <li className="flex justify-between w-48"><span>Saturday:</span> <span>8:00 AM - 2:00 PM</span></li>
                      <li className="flex justify-between w-48 text-zinc-500"><span>Sunday:</span> <span>Closed</span></li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="h-[300px] rounded-2xl overflow-hidden border border-zinc-800 relative">
              <div className="absolute inset-0 bg-zinc-900 flex items-center justify-center">
                <div className="text-center p-6">
                  <MapPin className="h-12 w-12 text-zinc-700 mx-auto mb-4" />
                  <p className="text-zinc-500">Google Maps Embed</p>
                  <p className="text-zinc-600 text-sm mt-2">900 Elizabeth St, Elgin, IL</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 md:p-10 shadow-2xl">
            <h2 className="text-2xl font-bold text-white mb-6">Send a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-zinc-400 mb-2">Full Name</label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="block w-full bg-zinc-950 border border-zinc-700 rounded-lg py-3 px-4 text-white focus:ring-red-500 focus:border-red-500 transition-colors"
                  placeholder="John Doe"
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-zinc-400 mb-2">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="block w-full bg-zinc-950 border border-zinc-700 rounded-lg py-3 px-4 text-white focus:ring-red-500 focus:border-red-500 transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-zinc-400 mb-2">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="block w-full bg-zinc-950 border border-zinc-700 rounded-lg py-3 px-4 text-white focus:ring-red-500 focus:border-red-500 transition-colors"
                    placeholder="(224) 535-9515"
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-zinc-400 mb-2">Message</label>
                <textarea
                  id="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="block w-full bg-zinc-950 border border-zinc-700 rounded-lg py-3 px-4 text-white focus:ring-red-500 focus:border-red-500 transition-colors"
                  placeholder="How can we help you?"
                ></textarea>
              </div>
              
              <button
                type="submit"
                className="w-full inline-flex justify-center items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-lg text-lg transition-colors shadow-lg shadow-red-600/20"
              >
                <Send className="h-5 w-5" /> Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
