"use client";

import { motion } from "framer-motion";
import { integrations } from "@/lib/data";

export default function Integrations() {
  const doubled = [...integrations, ...integrations];

  return (
    <section className="section-padding bg-light-bg overflow-hidden">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-dark mb-4">
            Discover even more possiblities.
          </h2>
          <p className="text-gray max-w-2xl mx-auto">
            Duis aute irure dolor in reprehenderit in voluptate velit esse
            cillum dolore eu fugiat nulla pariatur.
          </p>
        </motion.div>

        <div className="relative">
          <div className="flex animate-marquee gap-8">
            {doubled.map((item, i) => (
              <div
                key={`${item.name}-${i}`}
                className="flex-shrink-0 bg-white rounded-2xl px-10 py-6 shadow-sm hover:shadow-lg transition-shadow duration-300 flex items-center gap-4 min-w-[200px]"
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold text-sm"
                  style={{ backgroundColor: item.color }}
                >
                  {item.name[0]}
                </div>
                <span className="font-semibold text-dark">{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
