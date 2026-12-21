import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, MapPin, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: '', email: '', message: '' });
    setTimeout(() => setSent(false), 4000);
  };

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
          {/* Background glow */}
          <div className="absolute top-0 right-0 w-72 h-72 bg-accent-500/15 rounded-full blur-[100px] -z-0" />

          <div className="relative grid md:grid-cols-2 gap-10 lg:gap-16">
            <div>
              <p className="text-accent-400 font-medium text-sm uppercase tracking-widest mb-4">
                Contact
              </p>
              <h2 className="font-display font-bold text-3xl md:text-4xl text-white leading-tight mb-6 text-balance">
                Let's build something great together
              </h2>
              <p className="text-ink-400 leading-relaxed mb-8">
                Have a project in mind or just want to say hello? I'm always open
                to discussing new opportunities and creative ideas.
              </p>

              <div className="space-y-4">
                <a
                  href="#contact"
                  className="flex items-center gap-3 text-ink-300 hover:text-accent-400 transition-colors group"
                >
                  <span className="w-10 h-10 rounded-xl glass flex items-center justify-center group-hover:border-accent-500/50 transition-colors">
                    <Mail size={18} />
                  </span>
Contact details available on request
                </a>
                <div className="flex items-center gap-3 text-ink-300">
                  <span className="w-10 h-10 rounded-xl glass flex items-center justify-center">
                    <MapPin size={18} />
                  </span>
Phnom Penh, Cambodia
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-ink-300 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-ink-800/60 border border-ink-700 text-white placeholder-ink-500 focus:border-accent-500 focus:ring-2 focus:ring-accent-500/20 outline-none transition-all"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink-300 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-ink-800/60 border border-ink-700 text-white placeholder-ink-500 focus:border-accent-500 focus:ring-2 focus:ring-accent-500/20 outline-none transition-all"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink-300 mb-2">
                  Message
                </label>
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-ink-800/60 border border-ink-700 text-white placeholder-ink-500 focus:border-accent-500 focus:ring-2 focus:ring-accent-500/20 outline-none transition-all resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>
              <button
                type="submit"
                className="w-full px-6 py-3.5 rounded-xl bg-accent-500 text-ink-950 font-semibold hover:bg-accent-400 transition-all duration-200 flex items-center justify-center gap-2 glow disabled:opacity-50"
                disabled={sent}
              >
                {sent ? (
                  <>
                    <CheckCircle2 size={18} />
                    Message Sent!
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
