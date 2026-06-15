"use client";

import { motion } from "framer-motion";

const news = [
  { id: 1, title: "New AI DJ Feature Rolling Out", date: "Oct 12" },
  { id: 2, title: "RadioFlow Exceeds 10M Listeners", date: "Oct 10" },
  { id: 3, title: "Interview: The Future of Sound", date: "Oct 08" },
];

export function News() {
  return (
    <section id="news" className="py-24 px-8 max-w-6xl mx-auto border-t border-white/10">
      <div className="flex items-center justify-between mb-12">
        <h2 className="text-4xl font-black tracking-tighter text-white">News</h2>
      </div>

      <div className="flex flex-col space-y-4">
        {news.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="group flex flex-col md:flex-row md:items-center justify-between p-6 rounded-2xl bg-transparent hover:bg-white/5 border border-transparent hover:border-white/10 transition-all cursor-pointer"
          >
            <h3 className="text-xl md:text-2xl font-semibold text-gray-300 group-hover:text-white transition-colors">
              {item.title}
            </h3>
            <span className="text-sm font-medium text-gray-500 mt-2 md:mt-0">
              {item.date}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
