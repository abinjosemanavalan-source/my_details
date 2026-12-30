import { motion } from 'motion/react';
import { GraduationCap, Cpu } from 'lucide-react';
import { EDUCATION } from '../data/experience';
import { GlassPanel } from '../components/GlassPanel';
import { SectionHeading } from '../components/SectionHeading';
import { useReducedMotionPref } from '../hooks/useReducedMotionPref';

export function Education() {
  const reducedMotion = useReducedMotionPref();

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="relative py-16 sm:py-24"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:pl-14 xl:px-8">
        <SectionHeading
          index="06"
          eyebrow="Background"
          title="Education & Training."
          headingId="education-heading"
          accent="violet"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {EDUCATION.map((item, idx) => {
            const isTraining = item.type === 'training';
            const Icon = isTraining ? Cpu : GraduationCap;
            return (
              <motion.div
                key={item.id}
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.48, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
              >
                <GlassPanel level="base" className="p-7 sm:p-8 h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-5">
                      <div
                        className={`w-11 h-11 rounded-2xl border flex items-center justify-center ${
                          isTraining
                            ? 'bg-[#8B5CFF]/15 border-[#8B5CFF]/35 text-[#B594FF]'
                            : 'bg-[#368BFF]/15 border-[#368BFF]/35 text-[#6BAAFF]'
                        }`}
                        aria-hidden="true"
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-mono-tech text-[11px] tracking-[0.1em] uppercase text-[#929BAF] text-right">
                        {item.period}
                      </span>
                    </div>

                    <h3 className="font-display font-semibold text-xl text-[#F5F7FF] leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm font-medium text-[#C9D3E8]">
                      {item.institution}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#A7B0C4]">
                      {item.detail}
                    </p>
                  </div>

                  <p className="mt-6 pt-4 border-t border-white/10 text-xs leading-relaxed text-[#929BAF]">
                    <span className="font-mono-tech uppercase tracking-[0.12em] text-[#DCE6F8] mr-2">
                      Status:
                    </span>
                    {item.status}
                  </p>
                </GlassPanel>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}