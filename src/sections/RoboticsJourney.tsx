import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { ChevronLeft, ChevronRight, Compass, Sparkles } from 'lucide-react';
import { JOURNEY_MILESTONES } from '../data/journey';
import { SectionHeading } from '../components/SectionHeading';
import { useReducedMotionPref } from '../hooks/useReducedMotionPref';

export function RoboticsJourney() {
  const reducedMotion = useReducedMotionPref();
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.8', 'end 0.35'],
  });
  const lineScale = useSpring(scrollYProgress, { stiffness: 160, damping: 28 });

  const scrollTrack = (direction: -1 | 1) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({
      left: direction * 340,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <section
      ref={sectionRef}
      id="journey"
      aria-labelledby="journey-heading"
      className="relative py-20 sm:py-28"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:pl-14 xl:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 md:mb-12">
          <div className="[&>div]:mb-0">
            <SectionHeading
              index="04"
              eyebrow="Ongoing Learning Journey"
              title="From Embedded Systems to Robotics."
              subtitle="A step-by-step progression from microcontrollers and hardware interfacing toward ROS 2 and autonomous systems."
              headingId="journey-heading"
              accent="violet"
            />
          </div>

          <div className="hidden lg:flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollTrack(-1)}
              aria-label="Scroll timeline left"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/[0.05] hover:bg-white/[0.11] border border-white/12 text-[#F5F7FF] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack(1)}
              aria-label="Scroll timeline right"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/[0.05] hover:bg-white/[0.11] border border-white/12 text-[#F5F7FF] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Status legend */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mb-8 text-xs font-mono-tech text-[#929BAF]">
          <span className="inline-flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#368BFF]" aria-hidden="true" />
            Explored hands-on
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#8B5CFF]" aria-hidden="true" />
            Currently learning
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full border border-dashed border-[#B594FF]" aria-hidden="true" />
            Future goals
          </span>
        </div>

        {/* Desktop horizontal scroll timeline (no scroll hijacking) */}
        <div className="hidden lg:block relative">
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-[29px] h-[2px] bg-white/10 rounded-full overflow-hidden"
          >
            <motion.div
              className="h-full w-full origin-left rounded-full"
              style={{
                scaleX: reducedMotion ? 0.72 : lineScale,
                background: 'linear-gradient(90deg, #368BFF 0%, #6D72FF 62%, #8B5CFF 100%)',
                boxShadow: '0 0 12px rgba(54,139,255,0.6)',
              }}
            />
          </div>

          <div
            ref={trackRef}
            className="journey-scroll flex gap-6 overflow-x-auto pb-6 pt-1 snap-x snap-mandatory"
          >
            {JOURNEY_MILESTONES.map((item, idx) => {
              const isFuture = item.phase === 'future';
              const isLearning = item.phase === 'learning';
              return (
                <motion.article
                  key={item.id}
                  initial={reducedMotion ? false : { opacity: 0, y: 20, rotateY: -6 }}
                  whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className="snap-start shrink-0 w-[330px] flex flex-col"
                >
                  {/* Node on circuit trace */}
                  <div className="flex items-center gap-3 mb-7 pl-2">
                    <span
                      className={`relative z-10 flex items-center justify-center w-12 h-12 rounded-full font-mono-tech text-xs font-medium transition-transform duration-300 ${
                        isFuture
                          ? 'bg-[#0C101A] border-2 border-dashed border-[#B594FF]/70 text-[#D8C7FF]'
                          : isLearning
                            ? 'bg-[#121629] border-2 border-[#8B5CFF] text-[#F5F7FF] shadow-[0_0_20px_rgba(139,92,255,0.45)]'
                            : 'bg-[#0D1628] border-2 border-[#368BFF] text-[#F5F7FF] shadow-[0_0_18px_rgba(54,139,255,0.4)]'
                      }`}
                    >
                      {isFuture ? <Compass className="w-4 h-4" aria-hidden="true" /> : item.step}
                    </span>
                    <span className="relative z-10 px-2.5 py-1 rounded-full bg-[#07090F] border border-white/10 font-mono-tech text-[10px] tracking-[0.12em] uppercase text-[#AEB8CC] whitespace-nowrap">
                      {item.phaseLabel}
                    </span>
                  </div>

                  {/* Card */}
                  <div
                    className={`flex-1 rounded-[24px] p-6 transition-transform duration-300 hover:-translate-y-1.5 ${
                      isFuture
                        ? 'border border-dashed border-[#8B5CFF]/45 bg-[#8B5CFF]/[0.05] shadow-[0_18px_48px_rgba(0,0,0,0.3)]'
                        : 'glass-raised'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className={`font-mono-tech text-[10px] tracking-[0.14em] uppercase px-2.5 py-1 rounded-full border ${
                          isFuture
                            ? 'border-[#8B5CFF]/40 bg-[#8B5CFF]/10 text-[#DFD2FF]'
                            : isLearning
                              ? 'border-[#8B5CFF]/40 bg-[#8B5CFF]/15 text-[#E5DAFF]'
                              : 'border-[#368BFF]/35 bg-[#368BFF]/12 text-[#CFE3FF]'
                        }`}
                      >
                        {isFuture ? 'Ahead' : isLearning ? 'In Progress' : `Stage ${item.step}`}
                      </span>
                      {isLearning ? (
                        <Sparkles className="w-4 h-4 text-[#B594FF]" aria-hidden="true" />
                      ) : null}
                    </div>

                    <h3 className="font-display font-semibold text-xl text-[#F5F7FF] leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#A7B0C4]">
                      {item.summary}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {item.topics.map((topic) => (
                        <span
                          key={topic}
                          className="font-mono-tech text-[10.5px] px-2.5 py-1 rounded-full bg-white/[0.045] border border-white/10 text-[#C9D2E6]"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* Mobile / tablet vertical timeline */}
        <div className="lg:hidden relative pl-8 sm:pl-10 space-y-6">
          <div
            aria-hidden="true"
            className="absolute left-[13px] sm:left-[15px] top-3 bottom-3 w-[2px] bg-white/10 rounded-full overflow-hidden"
          >
            <motion.div
              className="w-full h-full origin-top"
              style={{
                scaleY: reducedMotion ? 0.72 : lineScale,
                background: 'linear-gradient(180deg, #368BFF 0%, #8B5CFF 100%)',
              }}
            />
          </div>

          {JOURNEY_MILESTONES.map((item, idx) => {
            const isFuture = item.phase === 'future';
            const isLearning = item.phase === 'learning';
            return (
              <motion.article
                key={item.id}
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                <span
                  aria-hidden="true"
                  className={`absolute -left-8 sm:-left-10 top-5 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center font-mono-tech text-[10px] ${
                    isFuture
                      ? 'bg-[#0C101A] border-2 border-dashed border-[#B594FF]/70 text-[#D8C7FF]'
                      : isLearning
                        ? 'bg-[#121629] border-2 border-[#8B5CFF] text-[#F5F7FF]'
                        : 'bg-[#0D1628] border-2 border-[#368BFF] text-[#F5F7FF]'
                  }`}
                >
                  {isFuture ? <Compass className="w-3.5 h-3.5" /> : item.step}
                </span>

                <div
                  className={`rounded-[22px] p-5 sm:p-6 ${
                    isFuture
                      ? 'border border-dashed border-[#8B5CFF]/45 bg-[#8B5CFF]/[0.05]'
                      : 'glass-raised'
                  }`}
                >
                  <p className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#929BAF] mb-1.5">
                    {item.phaseLabel}
                  </p>
                  <h3 className="font-display font-semibold text-lg text-[#F5F7FF]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A7B0C4]">
                    {item.summary}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.topics.map((topic) => (
                      <span
                        key={topic}
                        className="font-mono-tech text-[10.5px] px-2.5 py-1 rounded-full bg-white/[0.045] border border-white/10 text-[#C9D2E6]"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}