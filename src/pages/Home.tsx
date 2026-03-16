import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ShieldCheck, Wrench, Clock, MapPin, Phone, Star, CheckCircle2, Settings, Battery, Zap, AlertTriangle } from 'lucide-react';

export default function Home() {
  const services = [
    {
      title: 'Oil Change',
      description: 'Keep your engine running smoothly with regular oil changes.',
      icon: <Settings className="h-8 w-8 text-red-500" />,
      link: '/services#oil-change'
    },
    {
      title: 'Brake Repair',
      description: 'Expert brake pad replacement and rotor resurfacing.',
      icon: <AlertTriangle className="h-8 w-8 text-red-500" />,
      link: '/services#brakes'
    },
    {
      title: 'Engine Diagnostics',
      description: 'Advanced computer diagnostics to find the root cause.',
      icon: <Zap className="h-8 w-8 text-red-500" />,
      link: '/services#engine'
    },
    {
      title: 'Transmission Repair',
      description: 'Comprehensive transmission fluid flushes and rebuilds.',
      icon: <Wrench className="h-8 w-8 text-red-500" />,
      link: '/services#transmission'
    },
    {
      title: 'Suspension',
      description: 'Shocks, struts, and steering component repairs.',
      icon: <Settings className="h-8 w-8 text-red-500" />,
      link: '/services#suspension'
    },
    {
      title: 'Battery Replacement',
      description: 'Testing and replacement of car batteries and alternators.',
      icon: <Battery className="h-8 w-8 text-red-500" />,
      link: '/services#battery'
    }
  ];

  const reasons = [
    {
      title: 'Honest Pricing',
      description: 'No hidden costs. We provide upfront estimates before any work begins.',
      icon: <ShieldCheck className="h-10 w-10 text-red-500 mb-4" />
    },
    {
      title: 'Fast Service',
      description: 'Most repairs completed same day to get you back on the road quickly.',
      icon: <Clock className="h-10 w-10 text-red-500 mb-4" />
    },
    {
      title: 'Experienced Mechanics',
      description: 'ASE Certified technicians with years of hands-on experience.',
      icon: <Wrench className="h-10 w-10 text-red-500 mb-4" />
    },
    {
      title: 'Local Shop',
      description: 'Proudly serving the community with dedication and integrity.',
      icon: <MapPin className="h-10 w-10 text-red-500 mb-4" />
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-zinc-950"
    >
      {/* Hero Section */}
      <section className="relative pt-24 pb-32 lg:pt-36 lg:pb-48 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/90 to-zinc-950/40 z-10" />
          <img
            src="https://picsum.photos/seed/mechanic/1920/1080"
            alt="Mechanic working on car"
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
        </div>
        
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="flex items-center gap-4 mb-6"
            >
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-600/10 text-red-500 text-sm font-semibold border border-red-600/20">
                <ShieldCheck className="h-4 w-4" /> ASE Certified
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-800/50 text-zinc-300 text-sm font-semibold border border-zinc-700">
                <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" /> 5 Star Rated
              </span>
            </motion.div>
            
            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-5xl lg:text-7xl font-bold text-white tracking-tight leading-[1.1] mb-6"
            >
              Reliable Auto Repair You Can <span className="text-red-600">Trust</span>
            </motion.h1>
            
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-xl text-zinc-300 mb-10 max-w-2xl leading-relaxed"
            >
              Serving Elgin drivers for honest, affordable repairs. From oil changes to engine diagnostics, A's Infinite Auto keeps your vehicle running smoothly.
            </motion.p>
            
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <a
                href="tel:224-535-9515"
                className="inline-flex justify-center items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all shadow-[0_0_20px_rgba(220,38,38,0.3)] hover:shadow-[0_0_30px_rgba(220,38,38,0.5)]"
              >
                <Phone className="h-5 w-5" /> Call Now
              </a>
              <Link
                to="/book"
                className="inline-flex justify-center items-center gap-2 bg-zinc-800 hover:bg-zinc-700 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all border border-zinc-700"
              >
                Book Appointment
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quick Services Section */}
      <section className="py-24 bg-zinc-900 border-y border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Our Services</h2>
            <p className="text-zinc-400 text-lg">Comprehensive auto repair and maintenance services to keep you safe on the road.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <Link
                key={index}
                to={service.link}
                className="group bg-zinc-950 border border-zinc-800 p-8 rounded-2xl hover:border-red-600/50 transition-all hover:shadow-[0_0_30px_rgba(220,38,38,0.1)]"
              >
                <div className="mb-6 p-4 bg-zinc-900 rounded-xl inline-block group-hover:bg-red-600/10 transition-colors">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                <p className="text-zinc-400 mb-6 leading-relaxed">{service.description}</p>
                <span className="text-red-500 font-semibold flex items-center gap-2 group-hover:gap-3 transition-all">
                  Learn More <span aria-hidden="true">&rarr;</span>
                </span>
              </Link>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <Link to="/services" className="inline-flex items-center gap-2 text-white font-semibold hover:text-red-500 transition-colors">
              View All Services <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-24 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Why Choose A's Infinite Auto?</h2>
              <p className="text-zinc-400 text-lg mb-10 leading-relaxed">
                We believe in doing things right the first time. Our commitment to transparency, quality parts, and expert workmanship sets us apart from the rest.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {reasons.map((reason, index) => (
                  <div key={index}>
                    {reason.icon}
                    <h3 className="text-xl font-bold text-white mb-2">{reason.title}</h3>
                    <p className="text-zinc-400 leading-relaxed">{reason.description}</p>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-red-600/20 to-transparent rounded-3xl transform rotate-3 scale-105 z-0" />
              <img
                src="https://picsum.photos/seed/garage/800/1000"
                alt="Inside our garage"
                className="relative z-10 rounded-3xl w-full object-cover shadow-2xl border border-zinc-800"
                referrerPolicy="no-referrer"
              />
              
              <div className="absolute -bottom-8 -left-8 z-20 bg-zinc-900 border border-zinc-800 p-6 rounded-2xl shadow-xl hidden md:block">
                <div className="flex items-center gap-4 mb-2">
                  <div className="flex">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                    ))}
                  </div>
                  <span className="text-white font-bold">5.0</span>
                </div>
                <p className="text-zinc-400 text-sm">Based on 250+ Reviews</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-24 bg-zinc-900 border-y border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">What Our Customers Say</h2>
            <p className="text-zinc-400 text-lg">Don't just take our word for it. See why locals trust us with their vehicles.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Michael T.",
                text: "Best mechanic in town. Honest pricing and quick service. They diagnosed my check engine light in 10 minutes and had it fixed same day.",
                date: "2 weeks ago"
              },
              {
                name: "Sarah J.",
                text: "Finally found a shop that doesn't try to upsell me on things I don't need. The team here is incredibly transparent and professional.",
                date: "1 month ago"
              },
              {
                name: "David R.",
                text: "Brought my truck in for a transmission issue that another shop quoted $3k for. A's found it was just a sensor. Saved me thousands.",
                date: "3 months ago"
              }
            ].map((review, index) => (
              <div key={index} className="bg-zinc-950 border border-zinc-800 p-8 rounded-2xl">
                <div className="flex mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                  ))}
                </div>
                <p className="text-zinc-300 mb-6 italic leading-relaxed">"{review.text}"</p>
                <div className="flex justify-between items-center mt-auto">
                  <span className="text-white font-semibold">{review.name}</span>
                  <span className="text-zinc-500 text-sm">{review.date}</span>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <Link to="/reviews" className="inline-flex items-center gap-2 text-white font-semibold hover:text-red-500 transition-colors">
              Read More Reviews <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-red-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/pattern/1920/1080')] opacity-10 mix-blend-overlay object-cover" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">Need Your Car Fixed Today?</h2>
          <p className="text-red-100 text-xl mb-10 max-w-2xl mx-auto">
            Don't let car trouble slow you down. Call A's Infinite Auto now for fast, reliable service.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="tel:224-535-9515"
              className="inline-flex justify-center items-center gap-2 bg-white text-red-600 hover:bg-zinc-100 px-8 py-4 rounded-lg font-bold text-lg transition-colors shadow-xl"
            >
              <Phone className="h-5 w-5" /> Call Us Now
            </a>
            <Link
              to="/book"
              className="inline-flex justify-center items-center gap-2 bg-red-700 text-white hover:bg-red-800 border border-red-500 px-8 py-4 rounded-lg font-bold text-lg transition-colors"
            >
              Book Appointment
            </Link>
          </div>
        </div>
      </section>

      {/* Map & Contact Section */}
      <section className="py-24 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-white mb-8">Visit Our Shop</h2>
              
              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="bg-zinc-900 p-3 rounded-lg h-fit">
                    <MapPin className="h-6 w-6 text-red-500" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-lg mb-1">Location</h3>
                    <p className="text-zinc-400 leading-relaxed">
                      900 Elizabeth St<br />
                      Elgin, IL 60120
                    </p>
                    <p className="text-zinc-500 text-sm mt-2">Serving Naperville, Aurora, Wheaton, Lisle, and Warrenville.</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="bg-zinc-900 p-3 rounded-lg h-fit">
                    <Phone className="h-6 w-6 text-red-500" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-lg mb-1">Contact</h3>
                    <p className="text-zinc-400">
                      <a href="tel:224-535-9515" className="hover:text-red-500 transition-colors">(224) 535-9515</a><br />
                      <a href="mailto:info@asinfiniteauto.com" className="hover:text-red-500 transition-colors">info@asinfiniteauto.com</a>
                    </p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="bg-zinc-900 p-3 rounded-lg h-fit">
                    <Clock className="h-6 w-6 text-red-500" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-lg mb-1">Hours</h3>
                    <ul className="text-zinc-400 space-y-1">
                      <li className="flex justify-between w-48"><span>Mon - Fri:</span> <span>9:00 AM - 7:00 PM</span></li>
                      <li className="flex justify-between w-48"><span>Saturday:</span> <span>9:00 AM - 2:00 PM</span></li>
                      <li className="flex justify-between w-48 text-zinc-500"><span>Sunday:</span> <span>Closed</span></li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="h-[400px] lg:h-auto rounded-2xl overflow-hidden border border-zinc-800 relative">
              {/* Placeholder for Google Map */}
              <div className="absolute inset-0 bg-zinc-900 flex items-center justify-center">
                <div className="text-center p-6">
                  <MapPin className="h-12 w-12 text-zinc-700 mx-auto mb-4" />
                  <p className="text-zinc-500">Google Maps Embed</p>
                  <p className="text-zinc-600 text-sm mt-2">900 Elizabeth St, Elgin, IL</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
