"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { builtForTabs } from "@/lib/data";

export default function BuiltForEveryone() {
  const [active, setActive] = useState(0);
  const current = builtForTabs[active];

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {builtForTabs.map((tab, i) => (
            <button
              key={tab.id}
              onClick={() => setActive(i)}
              className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                active === i
                  ? "gradient-bg text-white shadow-lg"
                  : "bg-light-bg text-dark hover:bg-primary/10"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 30 }}
              transition={{ duration: 0.4 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-dark mb-6">
                {current.title}
              </h2>
              <p className="text-gray leading-relaxed mb-8">
                {current.description}
              </p>
              <a href="#portfolio" className="btn-outline">
                Learn More
              </a>
            </motion.div>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.div
              key={active + "-img"}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className="relative"
            >
              <Image
                src={current.image}
                alt={current.title}
                width={600}
                height={450}
                className="rounded-2xl shadow-xl w-full object-cover"
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
