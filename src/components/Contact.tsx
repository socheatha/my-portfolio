import { motion } from 'framer-motion';
import { CalendarDays, Mail, MapPin, Phone, UserRound } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-28 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass rounded-3xl p-8 md:p-12 lg:p-16 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-72 h-72 bg-accent-500/15 rounded-full blur-[100px] -z-0" />

          <div className="relative grid md:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <p className="text-accent-400 font-medium text-sm uppercase tracking-widest mb-4">Contact</p>
              <h2 className="font-display font-bold text-3xl md:text-4xl text-white leading-tight mb-6 text-balance">Let's connect</h2>
              <p className="text-ink-400 leading-relaxed">
                Feel free to contact me about web development, hybrid mobile applications, or collaboration opportunities.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-4 text-ink-200">
                <span className="w-11 h-11 rounded-xl glass flex items-center justify-center text-accent-400 shrink-0"><UserRound size={19} /></span>
                <div><p className="text-xs text-ink-500 uppercase tracking-wide">Name</p><p className="font-medium">Socheatha Tey</p></div>
              </div>
              <div className="flex items-center gap-4 text-ink-200">
                <span className="w-11 h-11 rounded-xl glass flex items-center justify-center text-accent-400 shrink-0"><CalendarDays size={19} /></span>
                <div><p className="text-xs text-ink-500 uppercase tracking-wide">Date of birth</p><p className="font-medium">1996</p></div>
              </div>
              <a href="mailto:teysocheatha@gmail.com" className="flex items-center gap-4 text-ink-200 hover:text-accent-400 transition-colors group">
                <span className="w-11 h-11 rounded-xl glass flex items-center justify-center text-accent-400 group-hover:border-accent-500/50 shrink-0"><Mail size={19} /></span>
                <div><p className="text-xs text-ink-500 uppercase tracking-wide">Email</p><p className="font-medium">teysocheatha@gmail.com</p></div>
              </a>
              <a href="tel:0962195196" className="flex items-center gap-4 text-ink-200 hover:text-accent-400 transition-colors group">
                <span className="w-11 h-11 rounded-xl glass flex items-center justify-center text-accent-400 group-hover:border-accent-500/50 shrink-0"><Phone size={19} /></span>
                <div><p className="text-xs text-ink-500 uppercase tracking-wide">Telephone</p><p className="font-medium">0962 195 196</p></div>
              </a>
              <div className="flex items-center gap-4 text-ink-200">
                <span className="w-11 h-11 rounded-xl glass flex items-center justify-center text-accent-400 shrink-0"><MapPin size={19} /></span>
                <div><p className="text-xs text-ink-500 uppercase tracking-wide">Location</p><p className="font-medium">Phnom Penh, Cambodia</p></div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
