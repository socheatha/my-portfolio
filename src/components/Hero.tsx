import { motion } from 'framer-motion';
import { ArrowDown, Linkedin } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-500/20 rounded-full blur-[120px] animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-500/10 rounded-full blur-[100px] animate-float" style={{ animationDelay: '2s' }} />
      </div>

      <div className="max-w-6xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="relative w-36 h-36 mx-auto mb-8"
        >
          <div className="absolute inset-0 rounded-full bg-accent-400/20 blur-2xl" />
          <img
            src="./y4GgyUgHkk43pXYs2ff9QgvSuVHlIZEQAoXPjJX0.jpg"
            alt="Socheatha Tey"
            className="relative w-full h-full rounded-full object-cover object-[58%_28%] ring-2 ring-accent-400/70 ring-offset-4 ring-offset-ink-950"
          />

        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-accent-400 animate-pulse" />
          <span className="text-sm text-ink-300">Senior PHP Web Developer · Since 2015</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display font-extrabold text-5xl md:text-7xl lg:text-8xl text-white leading-[1.05] text-balance"
        >
          Socheatha
          <br />
          <span className="gradient-text animate-gradient-shift">Tey</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8 text-lg md:text-xl text-ink-400 max-w-3xl mx-auto leading-relaxed"
        >
          Senior PHP web developer building secure, maintainable, and high-performing
          web and hybrid mobile applications with Laravel, React, React Native, and modern DevOps practices.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a href="#experience" className="px-7 py-3.5 rounded-full bg-accent-500 text-ink-950 font-semibold hover:bg-accent-400 transition-all duration-200 hover:scale-105 glow">
            View Experience
          </a>
          <a href="#contact" className="px-7 py-3.5 rounded-full border border-ink-700 text-ink-100 font-semibold hover:border-ink-500 hover:bg-ink-800/50 transition-all duration-200">
            Get In Touch
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-12 flex items-center justify-center gap-5"
        >
          <a
            href="https://www.linkedin.com/in/socheatha-tey-b85891b0"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Socheatha Tey on LinkedIn"
            className="w-10 h-10 rounded-full glass flex items-center justify-center text-ink-300 hover:text-accent-400 hover:border-accent-500/50 transition-all duration-200"
          >
            <Linkedin size={18} />
          </a>
        </motion.div>
      </div>

      <motion.a href="#about" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="absolute bottom-8 left-1/2 -translate-x-1/2 text-ink-500 hover:text-accent-400 transition-colors" aria-label="Scroll down">
        <ArrowDown size={24} className="animate-bounce" />
      </motion.a>
    </section>
  );
}
