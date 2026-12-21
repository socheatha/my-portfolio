import { motion } from 'framer-motion';

type Education = {
  institution: string;
  qualification: string;
  period: string;
  detail?: string;
};

const education: Education[] = [
  {
    institution: 'Cambodia-India Entrepreneurship Development Institute',
    qualification: "Bachelor's degree, Information of Technology",
    period: '2012 — 2016',
  },
  {
    institution: 'Jayavarman VII High School',
    qualification: "BacII",
    period: '2010 — 2012',
  },
];

export default function Education() {
  return (
    <section id="education" className="py-28 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-accent-400 font-medium text-sm uppercase tracking-widest mb-4">
            Education
          </p>
          <h2 className="font-display font-bold text-3xl md:text-5xl text-white">
            Learning and foundation
          </h2>
        </motion.div>

        <div className="space-y-5">
          {education.map((item, index) => (
            <motion.article
              key={item.institution}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass rounded-2xl p-6 md:p-8"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
                <div>
                  <h3 className="font-display font-bold text-xl text-white">{item.institution}</h3>
                  <p className="text-ink-300 mt-2">{item.qualification}</p>
                  {item.detail && <p className="text-sm text-ink-400 mt-3">{item.detail}</p>}
                </div>
                <span className="text-sm font-medium text-accent-400 whitespace-nowrap">{item.period}</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
