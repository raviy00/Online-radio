"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-24 px-8 max-w-6xl mx-auto border-t border-white/10">
      <div className="flex items-center justify-between mb-12">
        <h2 className="text-4xl font-black tracking-tighter text-white">Contact</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="space-y-8"
        >
          <p className="text-gray-400 text-lg">
            Have a question, feedback, or want to advertise with us? Get in touch.
          </p>

          <div className="space-y-4">
            <div className="flex items-center space-x-4 text-gray-300">
              <Mail className="w-5 h-5" />
              <span>hello@radioflow.com</span>
            </div>
            <div className="flex items-center space-x-4 text-gray-300">
              <Phone className="w-5 h-5" />
              <span>+1 (555) 123-4567</span>
            </div>
            <div className="flex items-center space-x-4 text-gray-300">
              <MapPin className="w-5 h-5" />
              <span>123 Sonic Avenue, NY 10012</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Name"
                maxLength={100}
                required
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white/30 transition-colors"
              />
              <input
                type="email"
                placeholder="Email"
                maxLength={100}
                required
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white/30 transition-colors"
              />
            </div>
            <textarea
              placeholder="Message"
              rows={4}
              maxLength={1000}
              required
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white/30 transition-colors resize-none"
            />
            <button className="w-full bg-white text-black font-bold rounded-xl py-3 hover:bg-gray-200 transition-colors">
              Send Message
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
