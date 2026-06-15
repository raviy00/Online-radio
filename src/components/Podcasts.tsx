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
      <div className="flex items-center justify-between mb-12 border-b-2 border-jules-border pb-4">
        <h2 className="text-4xl font-pixel text-jules-text tracking-widest uppercase">
          {"<"} Podcasts {"/>"}
        </h2>
        <button className="text-sm font-bold text-jules-pink hover:text-jules-yellow transition-colors font-pixel tracking-widest uppercase">
          [ View All ]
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
            className="group relative bg-jules-card border-2 border-jules-border hover:border-jules-yellow transition-all p-6 cursor-pointer shadow-[8px_8px_0_0_var(--color-jules-border)] hover:shadow-[8px_8px_0_0_var(--color-jules-yellow)] hover:-translate-y-1 hover:-translate-x-1"
          >
            <div className="absolute top-4 right-4 w-10 h-10 bg-jules-yellow text-jules-bg flex items-center justify-center opacity-0 scale-50 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300">
              <Play className="w-5 h-5 fill-current ml-1" />
            </div>

            <div className="w-16 h-16 bg-[#1e003a] border-2 border-jules-border mb-6 flex items-center justify-center group-hover:border-jules-yellow transition-colors">
              <span className="text-jules-text-muted font-pixel text-2xl">{(podcast.title.substring(0,2)).toUpperCase()}</span>
            </div>

            <h3 className="text-xl font-bold text-jules-text mb-1 group-hover:text-jules-yellow transition-colors">{podcast.title}</h3>
            <p className="text-sm text-jules-text-muted mb-4">{podcast.host}</p>

            <span className="text-xs font-bold text-jules-cyan uppercase tracking-widest font-pixel">
              {podcast.time}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
