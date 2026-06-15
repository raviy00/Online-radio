"use client";

import { motion } from "framer-motion";

const schedule = [
  { time: "06:00", name: "Morning Drive", isLive: false },
  { time: "09:00", name: "Hits Unlimited", isLive: false },
  { time: "12:00", name: "Midday Mix", isLive: true },
  { time: "18:00", name: "Evening Session", isLive: false },
  { time: "22:00", name: "Night Vibes", isLive: false },
];

export function Schedule() {
  return (
    <section id="schedule" className="py-24 px-8 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-12">
        <h2 className="text-4xl font-black tracking-tighter text-white">Schedule</h2>
        <span className="text-sm font-medium text-gray-400">Timezone: UTC</span>
      </div>

      <div className="relative border-l border-white/10 ml-4 space-y-12">
        {schedule.map((item, index) => (
          <motion.div
            key={item.time}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className={`relative pl-8 ${item.isLive ? 'opacity-100' : 'opacity-50 hover:opacity-100 transition-opacity'}`}
          >
            {/* Timeline Dot */}
            <div className={`absolute -left-[5px] top-2 w-2 h-2 rounded-full ${item.isLive ? 'bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.8)]' : 'bg-gray-600'}`} />

            <div className="flex items-center space-x-6">
              <span className={`text-xl font-bold tracking-tight ${item.isLive ? 'text-white' : 'text-gray-500'}`}>
                {item.time}
              </span>
              <div>
                <h3 className={`text-2xl font-bold ${item.isLive ? 'text-white' : 'text-gray-300'}`}>
                  {item.name}
                </h3>
                {item.isLive && (
                  <span className="inline-flex items-center mt-1 text-xs font-semibold text-red-500 uppercase tracking-widest">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse mr-2" />
                    On Air Now
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
