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
      <div className="flex items-center justify-between mb-12 border-b-2 border-jules-border pb-4">
        <h2 className="text-4xl font-pixel text-jules-text tracking-widest uppercase">
          {"<"} Schedule {"/>"}
        </h2>
        <span className="text-sm font-medium text-jules-text-muted">Timezone: UTC</span>
      </div>

      <div className="relative border-l-4 border-jules-border ml-4 space-y-12">
        {schedule.map((item, index) => (
          <motion.div
            key={item.time}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className={`relative pl-8 ${item.isLive ? 'opacity-100' : 'opacity-70 hover:opacity-100 transition-opacity'}`}
          >
            {/* Timeline Dot */}
            <div className={`absolute -left-[10px] top-2 w-4 h-4 bg-jules-bg border-4 ${item.isLive ? 'border-jules-cyan' : 'border-jules-border'}`} />

            <div className="flex items-center space-x-6">
              <span className={`text-xl font-bold font-pixel tracking-widest ${item.isLive ? 'text-jules-cyan' : 'text-jules-text-muted'}`}>
                [{item.time}]
              </span>
              <div>
                <h3 className={`text-2xl font-bold ${item.isLive ? 'text-jules-text' : 'text-jules-text-muted'}`}>
                  {item.name}
                </h3>
                {item.isLive && (
                  <span className="inline-flex items-center mt-2 text-xs font-bold text-jules-bg bg-jules-cyan px-2 py-1 uppercase tracking-widest">
                    <span className="w-2 h-2 bg-jules-bg mr-2 animate-pulse" />
                    Executing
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
