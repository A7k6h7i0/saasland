"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Story() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <Image
            src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&h=700&fit=crop"
            alt="Team collaboration"
            width={600}
            height={700}
            className="rounded-2xl shadow-xl"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="absolute -bottom-8 -right-4 md:right-8 bg-primary text-white rounded-2xl p-6 shadow-xl max-w-[200px]"
          >
            <p className="text-3xl font-bold">10+</p>
            <p className="text-sm text-white/80 mt-1">Years of Experience</p>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Story, emotion and purpose
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-dark mt-3 mb-6 leading-tight">
            Saasland is a creative, professional multi-purpose website template
          </h2>
          <p className="text-gray leading-relaxed mb-4">
            Pixel-perfect designed to make awesome website for any business. We
            believe that designing products and services in close partnership
            with our clients is the only way to have a real impact on their
            business.
          </p>
          <p className="text-gray leading-relaxed mb-8">
            Our team of experts works tirelessly to deliver cutting-edge
            solutions that help startups and enterprises alike achieve their
            digital goals.
          </p>
          <a href="#features" className="btn-primary">
            Discover more about Saasland
          </a>
        </motion.div>
      </div>
    </section>
  );
}
