import { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, Copy, Check, Github, Linkedin, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { GlassPanel } from '../components/GlassPanel';
import { SectionHeading } from '../components/SectionHeading';
import { ContactForm } from '../components/ContactForm';
import { useReducedMotionPref } from '../hooks/useReducedMotionPref';

export function Contact() {
  const reducedMotion = useReducedMotionPref();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = PROFILE.contact.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative py-20 sm:py-28"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:pl-14 xl:px-8">
        <SectionHeading
          index="08"
          eyebrow="Contact"
          title="Have an Idea? Let’s Build Something."
          subtitle="Always open to connecting with developers, engineers, robotics enthusiasts, and teams building intelligent systems."
          headingId="contact-heading"
          accent="blue"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 space-y-4"
          >
            <GlassPanel level="raised" className="p-6 sm:p-7 space-y-5">
              <div>
                <p className="font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[#929BAF]">
                  Direct Contact
                </p>
                <p className="mt-1 font-display font-semibold text-xl text-[#F5F7FF]">
                  {PROFILE.fullName}
                </p>
                <p className="text-sm text-[#929BAF]">{PROFILE.location}</p>
              </div>

              <div className="pt-4 border-t border-white/10 space-y-4">
                <div>
                  <span className="block font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#929BAF] mb-1.5">
                    Email
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={`mailto:${PROFILE.contact.email}`}
                      className="inline-flex items-center gap-2 min-h-[44px] text-sm text-[#E7ECF7] hover:text-[#6BAAFF] transition-colors break-all"
                    >
                      <Mail className="w-4 h-4 shrink-0 text-[#6BAAFF]" aria-hidden="true" />
                      <span>{PROFILE.contact.email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/12 text-xs font-mono-tech text-[#DCE6F8] transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-300" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div>
                  <span className="block font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#929BAF] mb-1.5">
                    Phone
                  </span>
                  <a
                    href={PROFILE.contact.phoneHref}
                    className="inline-flex items-center gap-2 min-h-[44px] text-sm text-[#E7ECF7] hover:text-[#6BAAFF] transition-colors"
                  >
                    <Phone className="w-4 h-4 shrink-0 text-[#6BAAFF]" aria-hidden="true" />
                    <span>{PROFILE.contact.phone}</span>
                  </a>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-wrap gap-3">
                <a
                  href={PROFILE.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full bg-white/[0.05] hover:bg-white/[0.11] border border-white/12 text-sm text-[#E7ECF7] transition-colors"
                >
                  <Github className="w-4 h-4" aria-hidden="true" />
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#929BAF]" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full bg-white/[0.05] hover:bg-white/[0.11] border border-white/12 text-sm text-[#E7ECF7] transition-colors"
                >
                  <Linkedin className="w-4 h-4 text-[#6BAAFF]" aria-hidden="true" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#929BAF]" aria-hidden="true" />
                </a>
              </div>
            </GlassPanel>
          </motion.div>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <GlassPanel level="raised" className="p-6 sm:p-8">
              <ContactForm />
            </GlassPanel>
          </motion.div>
        </div>
      </div>
    </section>
  );
}