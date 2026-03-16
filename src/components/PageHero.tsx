"use client";

import { motion } from "framer-motion";

export default function PageHero({
  title,
  subtitle,
  image,
}: {
  title: string;
  subtitle?: string;
  image?: string;
}) {
  return (
    <section className="relative pt-24 lg:pt-28 pb-16 lg:pb-24 overflow-hidden bg-gradient-to-br from-primary via-primary-light to-primary-dark">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        {/* Floating geometric shapes */}
        <div className="absolute top-12 right-[15%] w-64 h-64 rounded-full border border-white/[0.06] animate-float-slow" />
        <div className="absolute bottom-8 left-[10%] w-40 h-40 rounded-full border border-accent/10 animate-float-delayed" />
        <div className="absolute top-20 left-[25%] w-3 h-3 bg-accent-light/20 rounded-full animate-float" />
        <div className="absolute bottom-20 right-[20%] w-2 h-2 bg-accent-light/30 rounded-full animate-float-delayed" />
        <div className="absolute top-1/3 right-[8%] w-20 h-20 rotate-45 border border-white/[0.05] animate-float-slow" />
        {/* Gradient blobs */}
        <div className="absolute -top-32 -right-32 w-[400px] h-[400px] rounded-full bg-accent/10 blur-[100px]" />
        <div className="absolute -bottom-24 -left-24 w-[300px] h-[300px] rounded-full bg-accent-light/5 blur-[80px]" />
      </div>

      {image && (
        <div className="absolute inset-0 opacity-[0.08]">
          <div
            className="w-full h-full bg-cover bg-center"
            style={{ backgroundImage: `url(${image})` }}
          />
        </div>
      )}

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
          className="max-w-3xl"
        >
          {/* Accent line */}
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "3rem" }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="h-[3px] bg-gradient-to-r from-accent-light to-accent mb-6 rounded-full"
          />
          <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight tracking-tight">
            {title}
          </h1>
          {subtitle && (
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-5 text-lg lg:text-xl text-white/70 leading-relaxed max-w-2xl"
            >
              {subtitle}
            </motion.p>
          )}
        </motion.div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}
