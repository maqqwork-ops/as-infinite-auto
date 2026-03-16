import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

export default function Reviews() {
  const reviews = [
    {
      name: "Michael T.",
      text: "Best mechanic in town. Honest pricing and quick service. They diagnosed my check engine light in 10 minutes and had it fixed same day.",
      date: "2 weeks ago",
      platform: "Google"
    },
    {
      name: "Sarah J.",
      text: "Finally found a shop that doesn't try to upsell me on things I don't need. The team here is incredibly transparent and professional.",
      date: "1 month ago",
      platform: "Yelp"
    },
    {
      name: "David R.",
      text: "Brought my truck in for a transmission issue that another shop quoted $3k for. A's found it was just a sensor. Saved me thousands. Customer for life.",
      date: "3 months ago",
      platform: "Google"
    },
    {
      name: "Emily W.",
      text: "Super fast oil change and they even topped off my fluids and checked my tire pressure for free. Highly recommend A's Infinite Auto.",
      date: "4 months ago",
      platform: "Facebook"
    },
    {
      name: "James L.",
      text: "My AC went out in the middle of July. They squeezed me in and had it blowing ice cold in a few hours. Great guys, great service.",
      date: "5 months ago",
      platform: "Google"
    },
    {
      name: "Amanda K.",
      text: "As a woman, I'm always hesitant going to mechanics because I've been taken advantage of before. Not here. They explained everything clearly and showed me the old parts.",
      date: "6 months ago",
      platform: "Google"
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
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Customer Reviews</h1>
          <p className="text-xl text-zinc-400">
            See what our neighbors in Elgin are saying about A's Infinite Auto. We pride ourselves on 5-star service.
          </p>
          
          <div className="flex justify-center items-center gap-4 mt-8 bg-zinc-900 border border-zinc-800 py-4 px-8 rounded-full inline-flex">
            <span className="text-3xl font-bold text-white">4.9</span>
            <div className="flex">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="h-6 w-6 text-yellow-500 fill-yellow-500" />
              ))}
            </div>
            <span className="text-zinc-400 font-medium">Based on 250+ Reviews</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div key={index} className="bg-zinc-900 border border-zinc-800 p-8 rounded-2xl relative">
              <Quote className="absolute top-6 right-6 h-8 w-8 text-zinc-800" />
              <div className="flex mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                ))}
              </div>
              <p className="text-zinc-300 mb-6 italic leading-relaxed relative z-10">"{review.text}"</p>
              <div className="flex justify-between items-center mt-auto border-t border-zinc-800 pt-4">
                <div>
                  <span className="block text-white font-semibold">{review.name}</span>
                  <span className="block text-zinc-500 text-sm">{review.date}</span>
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-500 bg-zinc-950 px-2 py-1 rounded">
                  {review.platform}
                </span>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <a
            href="#"
            className="inline-flex justify-center items-center bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg font-bold text-lg transition-colors shadow-lg shadow-red-600/20"
          >
            Leave a Review
          </a>
        </div>
      </div>
    </motion.div>
  );
}
