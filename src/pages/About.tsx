import { motion } from 'motion/react';
import { ShieldCheck, Award, Wrench, Users } from 'lucide-react';

export default function About() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-zinc-950 min-h-screen pt-24 pb-32"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">About A's Infinite Auto</h1>
            <p className="text-xl text-red-500 font-medium mb-6">
              Serving the Elgin community with honest, reliable auto repair since 2010.
            </p>
            <div className="space-y-6 text-zinc-400 leading-relaxed">
              <p>
                At A's Infinite Auto, we believe that auto repair shouldn't be a stressful experience. Our mission is to provide transparent, high-quality service that gets you back on the road safely and quickly.
              </p>
              <p>
                Founded by a team of passionate mechanics, we saw a need for a local shop that prioritized customer education over upselling. When you bring your vehicle to us, we don't just fix the problem—we explain what went wrong and how to prevent it in the future.
              </p>
              <p>
                Our state-of-the-art facility is equipped with the latest diagnostic technology, allowing us to service all makes and models, from classic cars to modern hybrids.
              </p>
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-red-600/20 to-transparent rounded-3xl transform -rotate-3 scale-105 z-0" />
            <img
              src="https://picsum.photos/seed/team/800/1000"
              alt="Our Team"
              className="relative z-10 rounded-3xl w-full object-cover shadow-2xl border border-zinc-800"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
          {[
            {
              icon: <ShieldCheck className="h-10 w-10 text-red-500" />,
              title: "ASE Certified",
              desc: "Our mechanics hold the highest industry certifications."
            },
            {
              icon: <Award className="h-10 w-10 text-red-500" />,
              title: "15+ Years Exp.",
              desc: "Decades of combined experience under the hood."
            },
            {
              icon: <Wrench className="h-10 w-10 text-red-500" />,
              title: "Modern Tools",
              desc: "Equipped with advanced diagnostic technology."
            },
            {
              icon: <Users className="h-10 w-10 text-red-500" />,
              title: "Community First",
              desc: "Proudly serving Elgin and surrounding areas."
            }
          ].map((item, i) => (
            <div key={i} className="bg-zinc-900 border border-zinc-800 p-8 rounded-2xl text-center">
              <div className="flex justify-center mb-4">{item.icon}</div>
              <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
              <p className="text-zinc-400">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 md:p-16 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Our Guarantee</h2>
          <p className="text-zinc-400 text-lg max-w-3xl mx-auto mb-8 leading-relaxed">
            We stand behind our work. All repairs come with a 24-month / 24,000-mile warranty on parts and labor. If something isn't right, bring it back and we'll make it right. No questions asked.
          </p>
          <img 
            src="https://picsum.photos/seed/warranty/400/200" 
            alt="Warranty Badge" 
            className="mx-auto rounded-xl border border-zinc-800"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    </motion.div>
  );
}
