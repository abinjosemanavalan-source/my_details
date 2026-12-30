import { motion } from 'motion/react';
import { Brain, Cpu, Bot, Code2 } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { GlassPanel } from '../components/GlassPanel';
import { SectionHeading } from '../components/SectionHeading';
import { useReducedMotionPref } from '../hooks/useReducedMotionPref';

const PILLAR_ICONS = {
  'ai-ml': Brain,
  embedded: Cpu,
  robotics: Bot,
  software: Code2,
} as const;

export function About() {
  const reducedMotion = useReducedMotionPref();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative py-20 sm:py-28"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:pl-14 xl:px-8">
        <SectionHeading
          index="01"
          eyebrow="About"
          title="Beyond the Code."
          headingId="about-heading"
          accent="blue"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <GlassPanel level="base" className="p-7 sm:p-9 lg:p-10 space-y-5">
              {PROFILE.aboutParagraphs.map((para, idx) => (
                <p
                  key={idx}
                  className="text-[15.5px] sm:text-base leading-[1.75] text-[#C6CEE0]"
                >
                  {para}
                </p>
              ))}
              <blockquote className="mt-6 pt-6 border-t border-white/10">
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#929BAF]">
                  {PROFILE.philosophy}
                </p>
                <p className="mt-3 font-display font-medium text-base text-[#F5F7FF]">
                  {PROFILE.philosophyClosing}
                </p>
              </blockquote>
            </GlassPanel>
          </motion.div>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {PROFILE.pillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[pillar.id as keyof typeof PILLAR_ICONS] ?? Cpu;
              const accentClass =
                pillar.accent === 'violet'
                  ? 'text-[#B594FF] bg-[#8B5CFF]/15 border-[#8B5CFF]/30'
                  : 'text-[#6BAAFF] bg-[#368BFF]/15 border-[#368BFF]/30';
              return (
                <motion.div
                  key={pillar.id}
                  initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <GlassPanel
                    level="raised"
                    className="p-5 flex items-start gap-4 transition-transform duration-300 hover:-translate-y-1"
                  >
                    <div
                      className={`shrink-0 w-10 h-10 rounded-xl border flex items-center justify-center ${accentClass}`}
                      aria-hidden="true"
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display font-semibold text-base text-[#F5F7FF]">
                          {pillar.title}
                        </h3>
                        {pillar.status ? (
                          <span className="font-mono-tech text-[10px] tracking-[0.12em] uppercase px-2 py-0.5 rounded-full bg-[#8B5CFF]/15 border border-[#8B5CFF]/35 text-[#D8C7FF]">
                            {pillar.status}
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#929BAF]">
                        {pillar.caption}
                      </p>
                    </div>
                  </GlassPanel>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}