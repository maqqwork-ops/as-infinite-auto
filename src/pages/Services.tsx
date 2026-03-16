import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Settings, AlertTriangle, Zap, Wrench, Battery, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function Services() {
  const services = [
    {
      id: 'oil-change',
      title: 'Oil Change & Lube',
      icon: <Settings className="h-10 w-10 text-red-500" />,
      description: 'Keep your engine running smoothly and extend its life with regular oil changes.',
      benefits: ['Improves gas mileage', 'Reduces engine wear', 'Removes engine sludge'],
      price: 'Call for Estimate'
    },
    {
      id: 'brakes',
      title: 'Brake Repair',
      icon: <AlertTriangle className="h-10 w-10 text-red-500" />,
      description: 'Comprehensive brake inspections, pad replacement, and rotor resurfacing for your safety.',
      benefits: ['Stops squeaking/grinding', 'Improves stopping distance', 'Prevents costly rotor damage'],
      price: 'Free Inspection'
    },
    {
      id: 'engine',
      title: 'Engine Diagnostics',
      icon: <Zap className="h-10 w-10 text-red-500" />,
      description: 'State-of-the-art computer diagnostics to accurately pinpoint engine issues.',
      benefits: ['Finds exact cause of check engine light', 'Prevents unnecessary repairs', 'Optimizes performance'],
      price: 'Call for Estimate'
    },
    {
      id: 'transmission',
      title: 'Transmission Repair',
      icon: <Wrench className="h-10 w-10 text-red-500" />,
      description: 'Expert transmission fluid flushes, leak repairs, and complete rebuilds.',
      benefits: ['Smoother shifting', 'Prevents transmission failure', 'Extends vehicle life'],
      price: 'Call for Estimate'
    },
    {
      id: 'suspension',
      title: 'Suspension & Steering',
      icon: <Settings className="h-10 w-10 text-red-500" />,
      description: 'Shocks, struts, tie rods, and power steering repairs for a smooth ride.',
      benefits: ['Improves ride comfort', 'Better handling', 'Even tire wear'],
      price: 'Call for Estimate'
    },
    {
      id: 'battery',
      title: 'Battery & Alternator',
      icon: <Battery className="h-10 w-10 text-red-500" />,
      description: 'Testing, replacement, and electrical system diagnostics.',
      benefits: ['Reliable starting', 'Prevents being stranded', 'Protects electrical components'],
      price: 'Free Testing'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-zinc-950 min-h-screen pt-24 pb-32"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Our Services</h1>
          <p className="text-xl text-zinc-400">
            Professional auto repair services in Naperville. We service all makes and models with honest pricing and expert care.
          </p>
        </div>

        <div className="space-y-24">
          {services.map((service, index) => (
            <div 
              key={service.id} 
              id={service.id}
              className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 items-center scroll-mt-32`}
            >
              <div className="w-full lg:w-1/2">
                <div className="relative rounded-2xl overflow-hidden border border-zinc-800 shadow-2xl">
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent z-10" />
                  <img 
                    src={`https://picsum.photos/seed/${service.id}/800/600`} 
                    alt={service.title}
                    className="w-full h-[400px] object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-6 left-6 z-20 bg-zinc-900/90 backdrop-blur-sm border border-zinc-700 p-4 rounded-xl inline-flex items-center gap-3">
                    {service.icon}
                    <span className="text-white font-bold text-lg">{service.price}</span>
                  </div>
                </div>
              </div>
              
              <div className="w-full lg:w-1/2 space-y-6">
                <h2 className="text-3xl font-bold text-white">{service.title}</h2>
                <p className="text-zinc-400 text-lg leading-relaxed">
                  {service.description}
                </p>
                
                <div className="space-y-4 pt-4">
                  <h3 className="text-white font-semibold text-lg">Benefits:</h3>
                  <ul className="space-y-3">
                    {service.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-start gap-3 text-zinc-300">
                        <CheckCircle2 className="h-6 w-6 text-red-500 shrink-0" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="pt-8">
                  <Link
                    to={`/book?service=${service.id}`}
                    className="inline-flex justify-center items-center bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg font-bold text-lg transition-colors shadow-lg shadow-red-600/20"
                  >
                    Schedule {service.title}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
