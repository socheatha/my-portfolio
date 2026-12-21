import { motion } from 'framer-motion';
import { ArrowUpRight, Building2, Database, LockKeyhole, Server, Smartphone, Stethoscope } from 'lucide-react';

const projects = [
  {
    title: 'Clinic Management System',
    href: 'https://clinic.msswebcenter.com',
    category: 'Developed & hosted application',
    desc: 'A complete clinic operations platform for managing access, configuration, patient services, billing, and daily reporting.',
    features: [
      'RBAC with full permissions',
      'Invoice configuration, app preferences, addresses, and license control',
      'Image gallery and collection management',
      'Room, member, water meter, and electric meter utilities',
      'Income, expense, category, and accounting reports',
      'Invoices, calendar reports, and PWA support',
    ],
    Icon: Stethoscope,
    gradient: 'from-emerald-500/30 via-teal-500/20 to-cyan-500/30',
  },
  {
    title: 'Rent Room Management System',
    href: 'https://rentroom.msswebcenter.com',
    category: 'Developed & hosted application',
    desc: 'A rental and clinic service management platform covering access control, medical services, billing, patients, and property operations.',
    features: [
      'RBAC with full permissions',
      'Invoice configuration, app preferences, services, doctors, addresses, and license control',
      'Labor, echo, ECG, X-ray, medicine, and doctor management',
      'Income, expense, category, and accounting reports',
      'Paraclinic services and prescriptions',
      'Invoices, patient records, and maternity management',
    ],
    Icon: Building2,
    gradient: 'from-orange-500/30 via-amber-500/20 to-yellow-500/30',
  },
  {
    title: 'Banking software',
    href: 'https://www.cegid.com/global/products/cegid-exabanque/',
    category: 'Web platforms',
    desc: 'Implementing features, maintaining codebases, restructuring systems, and improving performance for banking-related software.',
    features: ['Feature delivery', 'Code maintenance', 'System restructuring', 'Performance optimization'],
    Icon: LockKeyhole,
    gradient: 'from-sky-500/30 via-blue-500/20 to-cyan-500/30',
  },
  {
    title: 'Hybrid mobile apps',
    href: undefined,
    category: 'iOS + Android',
    desc: 'Building cross-platform mobile experiences with React Native alongside web applications and supporting systems.',
    features: ['React Native development', 'iOS and Android applications', 'Mobile and web platform integration'],
    Icon: Smartphone,
    gradient: 'from-slate-500/30 via-sky-500/20 to-cyan-500/30',
  },
  {
    title: 'POS and inventory',
    href: undefined,
    category: 'Business systems',
    desc: 'Developing practical systems for stock sales, ingredient inventory, marts, restaurants, and coffee shops.',
    features: ['Point-of-sale workflows', 'Stock and ingredient management', 'Business operations support'],
    Icon: Database,
    gradient: 'from-rose-500/30 via-orange-500/20 to-amber-500/30',
  },
  {
    title: 'APIs and services',
    href: undefined,
    category: 'Backend engineering',
    desc: 'Designing RESTful APIs and service integrations with databases, queues, webhooks, Redis, and payment gateways.',
    features: ['RESTful API development', 'Queues and webhooks', 'Redis and payment gateway integrations'],
    Icon: Server,
    gradient: 'from-cyan-500/30 via-blue-500/20 to-teal-500/30',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-16">
          <p className="text-accent-400 font-medium text-sm uppercase tracking-widest mb-4">What I build</p>
          <h2 className="font-display font-bold text-3xl md:text-5xl text-white text-balance">Software built for real-world work</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <motion.article key={project.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.08 }} className="group relative rounded-3xl glass overflow-hidden hover:border-accent-500/40 transition-all duration-300">
              <div className={`relative h-44 bg-gradient-to-br ${project.gradient} overflow-hidden p-6`}>
                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
                <project.Icon size={46} strokeWidth={1.2} className="relative text-white/80" />
                <span className="absolute bottom-5 left-6 text-xs font-medium px-3 py-1.5 rounded-full bg-ink-950/40 backdrop-blur text-white border border-white/10">{project.category}</span>
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between gap-4 mb-3">
                    {project.href ? <a href={project.href} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title}`}>
                        <h3 className="font-display font-bold text-xl text-white group-hover:text-accent-400 transition-colors">{project.title}</h3>
                    </a> : <h3 className="font-display font-bold text-xl text-white">{project.title}</h3>}
                    {project.href ? <a href={project.href} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title}`}>
                        <ArrowUpRight size={20} className="text-ink-500 group-hover:text-accent-400 group-hover:rotate-45 transition-all duration-300 shrink-0 mt-1" />
                    </a> : <></>}
                </div>
                <p className="text-sm text-ink-400 leading-relaxed mb-5">{project.desc}</p>
                <h4 className="text-sm font-semibold text-white mb-2">Key features</h4>
                <ul className="space-y-2 text-sm text-ink-400 leading-relaxed list-disc list-outside pl-4">
                  {project.features.map((feature) => <li key={feature}>{feature}</li>)}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
