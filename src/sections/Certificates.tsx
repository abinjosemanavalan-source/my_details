import { motion } from 'motion/react';
import { Award, ArrowUpRight } from 'lucide-react';
import { CERTIFICATE_CATEGORIES } from '../data/experience';
import { PROFILE } from '../data/profile';
import { GlassPanel } from '../components/GlassPanel';
import { MagneticButton } from '../components/MagneticButton';
import { useReducedMotionPref } from '../hooks/useReducedMotionPref';

export function Certificates() {
  const reducedMotion = useReducedMotionPref();

  return (
    <section
      id="certificates"
      aria-labelledby="certificates-heading"
      className="relative py-14 sm:py-20"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:pl-14 xl:px-8">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <GlassPanel
            level="raised"
            className="p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8"
          >
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2.5 mb-3">
                <Award className="w-4 h-4 text-[#6BAAFF]" aria-hidden="true" />
                <span className="font-mono-tech text-xs tracking-[0.2em] uppercase text-[#6BAAFF]">
                  07 / Credentials
                </span>
              </div>
              <h2
                id="certificates-heading"
                className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#F5F7FF]"
              >
                Certificates &amp; Achievements
              </h2>
              <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#A7B0C4]">
                A curated folder containing verified certificates, participation records, and learning milestones.
              </p>

              <ul className="mt-5 flex flex-wrap gap-2" role="list">
                {CERTIFICATE_CATEGORIES.map((category) => (
                  <li
                    key={category}
                    className="font-mono-tech text-[11px] px-3 py-1 rounded-full bg-white/[0.045] border border-white/10 text-[#C9D3E8]"
                  >
                    {category}
                  </li>
                ))}
              </ul>
            </div>

            <div className="shrink-0">
              <MagneticButton
                href={PROFILE.contact.certificatesDrive}
                external
                variant="primary"
              >
                <span>View All Certificates</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </MagneticButton>
            </div>
          </GlassPanel>
        </motion.div>
      </div>
    </section>
  );
}