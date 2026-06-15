"use client";

import { motion } from "framer-motion";

const news = [
  { id: 1, title: "New AI DJ Feature Rolling Out", date: "Oct 12" },
  { id: 2, title: "RadioFlow Exceeds 10M Listeners", date: "Oct 10" },
  { id: 3, title: "Interview: The Future of Sound", date: "Oct 08" },
];

export function News() {
  return (
    <section id="news" className="py-24 px-8 max-w-6xl mx-auto border-t-2 border-jules-border border-dashed mt-12">
      <div className="flex items-center justify-between mb-12">
        <h2 className="text-4xl font-pixel text-jules-text tracking-widest uppercase">
          {"<"} News {"/>"}
        </h2>
      </div>

      <div className="flex flex-col space-y-4">
        {news.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="group flex flex-col md:flex-row md:items-center justify-between p-6 bg-jules-bg hover:bg-jules-card border-2 border-jules-border hover:border-jules-pink transition-all cursor-pointer shadow-[4px_4px_0_0_transparent] hover:shadow-[4px_4px_0_0_var(--color-jules-pink)]"
          >
            <div className="flex items-center space-x-4">
              <span className="text-jules-cyan font-pixel text-xl hidden md:inline-block">{">_"}</span>
              <h3 className="text-xl md:text-2xl font-bold text-jules-text-muted group-hover:text-jules-text transition-colors">
                {item.title}
              </h3>
            </div>
            <span className="text-sm font-bold text-jules-pink mt-4 md:mt-0 font-pixel tracking-widest uppercase bg-[#1e003a] px-3 py-1 border border-jules-pink">
              {item.date}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
