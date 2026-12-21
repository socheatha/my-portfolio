import { motion } from 'framer-motion';
import { ShieldCheck, Gauge, Code2 } from 'lucide-react';

const stats = [
  { value: '11+', label: 'Years in development' },
  { value: '4', label: 'Career roles' },
  { value: '3', label: 'Development areas' },
];

const traits = [
  {
    Icon: ShieldCheck,
    title: 'Security-minded',
    desc: 'Applying OWASP principles, sensitive-data protection, secure browser data handling, rate limits, and login-attempt controls.',
  },
  {
    Icon: Gauge,
    title: 'Performance-focused',
    desc: 'Improving database structure, indexing, caching, chunked requests, image thumbnails, and service boundaries.',
  },
  {
    Icon: Code2,
    title: 'Quality-driven',
    desc: 'Writing readable, executable, maintainable code with careful attention to testing, deployment, and long-term support.',
  },
];

export default function About() {
  return (
    <section id="about" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <p className="text-accent-400 font-medium text-sm uppercase tracking-widest mb-4">About Me</p>
            <h2 className="font-display font-bold text-3xl md:text-5xl text-white leading-tight mb-6 text-balance">Building reliable software from the interface to the infrastructure</h2>
            <div className="space-y-4 text-ink-400 leading-relaxed">
              <p>Socheatha Tey is a senior PHP web developer with professional experience since 2015, focused on full-stack web development and hybrid mobile applications.</p>
              <p>His work spans frontend interfaces, Laravel and PHP backends, relational databases, RESTful APIs, Docker-based delivery, and Linux hosting environments.</p>
              <p>He values readable code, maintainable architecture, secure data handling, performance optimization, and dependable delivery.</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 md:gap-6">
            {stats.map((stat, i) => (
              <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.1 }} className="glass rounded-2xl p-5 text-center">
                <div className="font-display font-bold text-3xl md:text-4xl gradient-text">{stat.value}</div>
                <div className="text-xs md:text-sm text-ink-400 mt-2">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 mt-20">
          {traits.map((trait, i) => (
            <motion.div key={trait.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }} className="glass rounded-2xl p-6 hover:border-accent-500/40 transition-colors duration-300 group">
              <div className="w-12 h-12 rounded-xl bg-accent-500/10 flex items-center justify-center mb-4 group-hover:bg-accent-500/20 transition-colors"><trait.Icon size={22} className="text-accent-400" /></div>
              <h3 className="font-display font-semibold text-lg text-white mb-2">{trait.title}</h3>
              <p className="text-sm text-ink-400 leading-relaxed">{trait.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
