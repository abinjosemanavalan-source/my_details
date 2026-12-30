import { motion } from 'motion/react';
import { ArrowDownRight, Mail } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { MagneticButton } from '../components/MagneticButton';
import { HeroVisual } from '../components/HeroVisual';
import { useReducedMotionPref } from '../hooks/useReducedMotionPref';

export function Hero() {
  const reducedMotion = useReducedMotionPref();

  const enter = (delay: number) =>
    reducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative min-h-[92vh] pt-28 sm:pt-32 lg:pt-36 pb-16 lg:pb-24 flex items-center"
    >
      <div className="max-w-[1200px] w-full mx-auto px-5 sm:px-8 lg:pl-14 xl:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          <div className="lg:col-span-7 flex flex-col items-start">
            <motion.div
              {...enter(0.02)}
              className="glass-floating inline-flex items-center gap-2.5 px-4 py-2 mb-7"
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span
                  className={`${
                    reducedMotion ? '' : 'animate-ping'
                  } absolute inline-flex h-full w-full rounded-full bg-[#368BFF] opacity-75`}
                />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#368BFF]" />
              </span>
              <span className="font-mono-tech text-[11px] sm:text-xs tracking-[0.06em] text-[#DCE6F8]">
                {PROFILE.status}
              </span>
            </motion.div>

            <motion.p
              {...enter(0.08)}
              className="font-mono-tech text-xs sm:text-[13px] tracking-[0.22em] uppercase text-[#6BAAFF] mb-3"
            >
              {PROFILE.title} · {PROFILE.location}
            </motion.p>

            <motion.h1
              {...enter(0.14)}
              className="font-display font-bold tracking-[-0.035em] leading-[0.98] text-[clamp(3.1rem,8vw,5.6rem)] text-[#F5F7FF]"
            >
              {PROFILE.name}
            </motion.h1>

            <motion.p
              {...enter(0.2)}
              className="mt-6 text-lg sm:text-xl leading-relaxed text-[#B2BCD1] max-w-xl"
            >
              {PROFILE.tagline}
            </motion.p>

            <motion.div
              {...enter(0.26)}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <MagneticButton href="#projects" variant="primary">
                <span>Explore My Work</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </MagneticButton>
              <MagneticButton href="#contact" variant="secondary">
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Let&apos;s Connect</span>
              </MagneticButton>
            </motion.div>

            <motion.ul
              {...enter(0.32)}
              className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 text-[11px] font-mono-tech tracking-[0.06em] uppercase text-[#929BAF]"
              aria-label="Core engineering focus areas"
            >
              {PROFILE.focusStrip.map((item, idx) => (
                <li key={item} className="inline-flex items-center gap-3 whitespace-nowrap">
                  <span>{item}</span>
                  {idx < PROFILE.focusStrip.length - 1 ? (
                    <span className="w-1 h-1 rounded-full bg-white/25" aria-hidden="true" />
                  ) : null}
                </li>
              ))}
            </motion.ul>
          </div>

          <motion.div
            {...enter(0.18)}
            className="lg:col-span-5"
          >
            <HeroVisual />
          </motion.div>
        </div>
      </div>
    </section>
  );
}