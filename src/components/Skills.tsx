import { motion } from 'framer-motion';

const skillGroups = [
  {
    title: 'Frontend',
    skills: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'jQuery', 'React.js', 'Bootstrap', 'Responsive layouts', 'User-friendly UI'],
  },
  {
    title: 'Mobile',
    skills: ['React Native', 'Hybrid mobile apps', 'iOS', 'Android'],
  },
  {
    title: 'Backend & Data',
    skills: ['PHP', 'Laravel', 'MySQL', 'MariaDB', 'PostgreSQL', 'RESTful APIs', 'Redis', 'Queues', 'Webhooks', 'WebSockets'],
  },
  {
    title: 'Version Control',
    skills: ['SVN', 'Git', 'GitHub', 'GitLab', 'Bitbucket', 'Azure'],
  },
  {
    title: 'Registries & DevOps',
    skills: ['ghcr.io', 'registry.gitlab.com', 'Nexus OSS', 'Docker', 'Jenkins', 'Kubernetes', 'Hosting', 'cPanel'],
  },
  {
    title: 'Web Security',
    skills: ['OWASP concepts', 'Sensitive-data encryption', 'SQL injection prevention', 'XSS protection', 'Rate limiting', 'Login-attempt limits', 'Firewall ports'],
  },
  {
    title: 'Performance & Optimization',
    skills: ['Database indexes', 'Load more', 'Chunked requests', 'Image thumbnails', 'Microservices', 'Browser cache', 'Server cache'],
  },
  {
    title: 'Environment',
    skills: ['Xcode', 'Android Studio', 'XAMPP', 'WAMP', 'WSL', 'Linux', 'Debian', 'Ubuntu', 'Apache', 'Nginx', 'SSH', 'FTP', 'SFTP'],
  },
  {
    title: 'Other',
    skills: ['Payment gateways', 'JSON', 'XML'],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-accent-400 font-medium text-sm uppercase tracking-widest mb-4">Technical toolkit</p>
          <h2 className="font-display font-bold text-3xl md:text-5xl text-white text-balance">Practical skills for complete product delivery</h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group, index) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
              className="glass rounded-2xl p-6 md:p-8"
            >
              <h3 className="font-display font-semibold text-lg text-white mb-5">{group.title}</h3>
              <div className="flex flex-wrap gap-2.5">
                {group.skills.map((skill) => (
                  <span key={skill} className="text-sm font-medium px-3 py-2 rounded-lg bg-ink-800/80 text-ink-300 border border-ink-700 hover:border-accent-500/50 hover:text-accent-300 transition-colors">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
