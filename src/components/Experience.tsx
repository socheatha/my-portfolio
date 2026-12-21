import { motion } from 'framer-motion';

type Experience = {
  role: string;
  company: string;
  period: string;
  location: string;
  projects: string[];
  tools: string[];
};

const experiences: Experience[] = [
  {
    role: 'Senior PHP Web Developer (role: backup Team Leader)',
    company: 'ALLWEB Co., Ltd. · Full-time',
    period: 'Jan 2020 — Present',
    location: 'Phnom Penh, Cambodia · On-site',
    projects: [
      'BankX: banking oversea project',
      'New feature implementation and existing-code maintenance, debug code, fix bugs, optimize slow query, improve performance, manage memory exceed',
      'Code refactor, performance, security',
    ],
    tools: [
      'HTML', 'CSS', 'JavaScript', 'jQuery', 'jQuery UI', 'AJAX', 'PHP',
      'Custom MVC', 'PostgreSQL', 'OWASP', 'PHPStan', 'Snyk', 'SOLID', 'PSR',
      'Composer', 'Docker', 'Pest', 'JSON', 'XML', 'SVN', 'Git', 'Bitbucket',
      'Azure', 'Jira', 'Linux', 'Compute Engine', 'VPN', 'SSH', 'FTP', 'SFTP', 'CI/CD', 'AI-Agent',
    ],
  },
  {
    role: 'Fullstack Web Developer + Mobile Hybrid Developer',
    company: 'Flexible Solution · Full-time',
    period: 'Jan 2019 — Dec 2019',
    location: 'Phnom Penh, Cambodia · On-site',
    projects: [
      'Real-estate evaluation project across mobile and web',
      'Road map project',
      'Restful API',
      'Data scraping',
      'Other internal projects',
    ],
    tools: [
      'TypeScript', 'React.js', 'React Native', 'PHP', 'Laravel', 'Node.js',
      'PostgreSQL', 'Git', 'GitHub', 'Redmine', 'Slack', 'XCode', 'Andriod Studio',
    ],
  },
  {
    role: 'Web Developer & Project Manager',
    company: 'Newdays Opensource · Full-time',
    period: 'Jan 2018 — Jun 2019',
    location: 'Phnom Penh, Cambodia · On-site',
    projects: [
      'POS system for stock sales and ingredient stock management in marts, restaurants, and coffee shops',
      'Company-wide system covering employees, attendance, salary, meetings, finance, and human resources',
      'Logistics project',
      'School management project',
      'Other websites',
    ],
    tools: ['HTML', 'CSS', 'JS', 'PHP', 'MySQL', 'Bootstrap', 'JQuery', 'Related tools and libraries'],
  },
  {
    role: 'Web Development Instructor',
    company: 'ANT Training Center · Full-time',
    period: 'Jan 2015 — Dec 2017',
    location: 'Phnom Penh, Cambodia',
    projects: [
      'Student management system',
      'Student survey system',
    ],
    tools: ['HTML', 'CSS', 'Bootstrap', 'JavaScript', 'jQuery', 'PHP', 'MySQL', 'Basic Laravel'],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-28 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-accent-400 font-medium text-sm uppercase tracking-widest mb-4">
            Experience
          </p>
          <h2 className="font-display font-bold text-3xl md:text-5xl text-white text-balance">
            A decade of building for the web
          </h2>
        </motion.div>

        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-ink-700 md:-translate-x-1/2" />

          {experiences.map((experience, index) => (
            <motion.div
              key={`${experience.company}-${experience.period}`}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative flex items-start gap-6 mb-12 last:mb-0 ${
                index % 2 === 0 ? 'md:flex-row-reverse' : ''
              }`}
            >
              <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-accent-400 ring-4 ring-ink-950 md:-translate-x-1/2 mt-2 z-10" />
              <div className="hidden md:block md:w-1/2" />
              <div className="ml-12 md:ml-0 md:w-1/2 md:px-8">
                <article className="glass rounded-2xl p-6 hover:border-accent-500/40 transition-colors duration-300">
                  <span className="text-xs font-medium text-accent-400 uppercase tracking-wide">
                    {experience.period}
                  </span>
                  <h3 className="font-display font-bold text-lg text-white mt-2">
                    {experience.role}
                  </h3>
                  <p className="text-sm text-ink-300 mt-1">{experience.company}</p>
                  <p className="text-xs text-ink-500 mt-1 mb-5">{experience.location}</p>

                  <h4 className="text-sm font-semibold text-white mb-2">Projects</h4>
                  <ul className="space-y-2 text-sm text-ink-400 leading-relaxed list-disc list-outside pl-4">
                    {experience.projects.map((project) => <li key={project}>{project}</li>)}
                  </ul>

                  <h4 className="text-sm font-semibold text-white mt-5 mb-2">Technologies and tools</h4>
                  <div className="flex flex-wrap gap-2">
                    {experience.tools.map((tool) => (
                      <span key={tool} className="text-xs font-medium px-2.5 py-1 rounded-md bg-ink-800/80 text-ink-300 border border-ink-700">
                        {tool}
                      </span>
                    ))}
                  </div>
                </article>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
