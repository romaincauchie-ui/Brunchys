import React from 'react';
import { motion } from 'framer-motion';

export default function PageHero({ image, title, subtitle, tag }) {
  return (
    <div className="relative h-[55vh] min-h-[400px] flex items-end overflow-hidden rounded-b-3xl">
      <img src={image} alt={title} className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/10" />
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 pb-16 w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {tag && (
            <span className="text-xs tracking-[0.4em] uppercase text-white/60 font-medium block mb-3">
              {tag}
            </span>
          )}
          <h1
            className="text-4xl md:text-6xl lg:text-7xl font-light text-white"
            style={{ fontFamily: "'Georgia', serif" }}
          >
            {title}
          </h1>
          {subtitle && (
            <p className="text-white/70 text-lg font-light mt-4 max-w-2xl">{subtitle}</p>
          )}
        </motion.div>
      </div>
    </div>
  );
}