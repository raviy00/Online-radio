"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";

const podcasts = [
  { id: 1, title: "Tech Talk", host: "Sarah Jones", time: "45 mins" },
  { id: 2, title: "Deep House Grooves", host: "DJ Alex", time: "1 hr 20 mins" },
  { id: 3, title: "Morning News Wrap", host: "RadioFlow Team", time: "15 mins" },
];

export function Podcasts() {
  return (
    <section id="podcasts" className="py-24 px-8 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-12">
        <h2 className="text-4xl font-black tracking-tighter text-white">Podcasts</h2>
        <button className="text-sm font-medium text-gray-400 hover:text-white transition-colors">
          View All
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {podcasts.map((podcast, index) => (
          <motion.div
            key={podcast.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group relative overflow-hidden rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-colors p-6 cursor-pointer"
          >
            <div className="absolute top-4 right-4 w-10 h-10 bg-white text-black rounded-full flex items-center justify-center opacity-0 scale-50 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300">
              <Play className="w-4 h-4 fill-current ml-1" />
            </div>

            <div className="w-16 h-16 bg-gray-800 rounded-xl mb-6 group-hover:scale-105 transition-transform" />

            <h3 className="text-xl font-bold text-white mb-1 group-hover:text-blue-400 transition-colors">{podcast.title}</h3>
            <p className="text-sm text-gray-400 mb-4">{podcast.host}</p>

            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
              {podcast.time}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
