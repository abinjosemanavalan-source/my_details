import { motion } from 'motion/react';
import { Briefcase, Calendar } from 'lucide-react';
import { EXPERIENCES, EXPERIENCE_SUMMARY } from '../data/experience';
import { GlassPanel } from '../components/GlassPanel';
import { SectionHeading } from '../components/SectionHeading';
import { useReducedMotionPref } from '../hooks/useReducedMotionPref';

export function Experience() {
  const reducedMotion = useReducedMotionPref();

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative py-20 sm:py-28"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:pl-14 xl:px-8">
        <SectionHeading
          index="05"
          eyebrow="Experience"
          title="Professional Experience."
          headingId="experience-heading"
          accent="blue"
        />

        <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.045] border border-white/12 mb-8">
          <Briefcase className="w-4 h-4 text-[#6BAAFF]" aria-hidden="true" />
          <span className="font-mono-tech text-xs tracking-[0.06em] text-[#E4EBFA]">
            {EXPERIENCE_SUMMARY}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {EXPERIENCES.map((exp, idx) => {
            const accentBadge =
              exp.accent === 'violet'
                ? 'border-[#8B5CFF]/35 bg-[#8B5CFF]/15 text-[#E0D1FF]'
                : 'border-[#368BFF]/35 bg-[#368BFF]/15 text-[#CFE3FF]';
            return (
              <motion.div
                key={exp.id}
                initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <GlassPanel
                  level="raised"
                  className="p-7 sm:p-8 h-full flex flex-col justify-between transition-colors duration-300 hover:border-white/22"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                      <span className={`font-mono-tech text-[11px] tracking-[0.12em] uppercase px-3 py-1 rounded-full border ${accentBadge}`}>
                        {exp.company}
                      </span>
                      <span className="font-mono-tech text-xs text-[#929BAF]">
                        {exp.duration}
                      </span>
                    </div>

                    <h3 className="font-display font-semibold text-xl sm:text-2xl text-[#F5F7FF]">
                      {exp.role}
                    </h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-[#A7B0C4]">
                      {exp.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-white/10 inline-flex items-center gap-2 text-xs font-mono-tech text-[#929BAF]">
                    <Calendar className="w-3.5 h-3.5 text-[#6BAAFF]" aria-hidden="true" />
                    <span>{exp.period}</span>
                  </div>
                </GlassPanel>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}