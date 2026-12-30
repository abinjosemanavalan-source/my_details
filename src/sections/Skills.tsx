import { motion } from 'motion/react';
import { SKILL_GROUPS } from '../data/skills';
import { GlassPanel } from '../components/GlassPanel';
import { SectionHeading } from '../components/SectionHeading';
import { BrandIcon } from '../components/BrandIcon';
import { useReducedMotionPref } from '../hooks/useReducedMotionPref';

export function Skills() {
  const reducedMotion = useReducedMotionPref();

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative py-20 sm:py-28"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:pl-14 xl:px-8">
        <SectionHeading
          index="02"
          eyebrow="Capabilities"
          title="Technologies I Work With."
          subtitle="Grouped across software, AI/ML, embedded electronics, and ongoing robotics exploration."
          headingId="skills-heading"
          accent="violet"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SKILL_GROUPS.map((group, idx) => {
            const dotColor = group.accent === 'violet' ? 'bg-[#8B5CFF]' : 'bg-[#368BFF]';
            return (
              <motion.div
                key={group.id}
                initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.48,
                  delay: idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex"
              >
                <GlassPanel
                  level="raised"
                  className="p-6 flex flex-col w-full transition-colors duration-300 hover:border-white/20"
                >
                  <div className="flex items-start justify-between gap-3 mb-5">
                    <div className="flex items-center gap-2.5">
                      <span className={`w-2 h-2 rounded-full ${dotColor}`} aria-hidden="true" />
                      <h3 className="font-display font-semibold text-lg text-[#F5F7FF]">
                        {group.title}
                      </h3>
                    </div>
                    {group.badge ? (
                      <span className="shrink-0 font-mono-tech text-[10px] tracking-[0.1em] uppercase px-2.5 py-1 rounded-full bg-[#8B5CFF]/15 border border-[#8B5CFF]/35 text-[#D8C7FF]">
                        {group.badge}
                      </span>
                    ) : null}
                  </div>

                  <ul className="flex flex-wrap gap-2" role="list">
                    {group.items.map((skill) => (
                      <li
                        key={skill.name}
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.045] border border-white/10 text-[13px] text-[#DCE3F2]"
                      >
                        {skill.iconKey ? (
                          <BrandIcon iconKey={skill.iconKey} className="w-4 h-4 shrink-0" />
                        ) : null}
                        <span>{skill.name}</span>
                      </li>
                    ))}
                  </ul>
                </GlassPanel>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}