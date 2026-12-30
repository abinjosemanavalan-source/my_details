import { useState, type MouseEvent } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Github, Cpu } from 'lucide-react';
import type { ProjectItem } from '../data/projects';
import { useReducedMotionPref } from '../hooks/useReducedMotionPref';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
}

function EmbeddedArtwork() {
  return (
    <div
      className="relative w-full h-full bg-[#0A0F1B] flex items-center justify-center overflow-hidden"
      aria-label="Abstract circuit board diagram for embedded systems projects"
    >
      <svg viewBox="0 0 640 380" className="w-full h-full object-cover" aria-hidden="true">
        <defs>
          <radialGradient id="mcuGlow" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#368BFF" stopOpacity="0.22" />
            <stop offset="60%" stopColor="#8B5CFF" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#0A0F1B" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="640" height="380" fill="#0A0F1B" />
        <rect width="640" height="380" fill="url(#mcuGlow)" />
        <path
          d="M0 76h640M0 152h640M0 228h640M0 304h640M80 0v380M160 0v380M240 0v380M320 0v380M400 0v380M480 0v380M560 0v380"
          stroke="rgba(255,255,255,0.035)"
          strokeWidth="1"
        />
        <g stroke="#368BFF" strokeOpacity="0.55" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M250 140H140l-28-28H60" />
          <path d="M250 175H110l-24 24H48" />
          <path d="M250 210H150l-34 34H72" />
          <path d="M390 140h110l28-28h52" />
          <path d="M390 175h138l24 24h40" />
          <path d="M390 210h96l34 34h48" />
        </g>
        <g stroke="#8B5CFF" strokeOpacity="0.55" strokeWidth="2" fill="none" strokeLinecap="round">
          <path d="M295 120V68l-22-22" />
          <path d="M345 120V68l22-22" />
          <path d="M295 260v52l-22 22" />
          <path d="M345 260v52l22 22" />
        </g>
        {[
          [60, 112], [48, 199], [72, 244], [580, 112], [592, 199], [568, 244],
          [273, 46], [367, 46], [273, 334], [367, 334],
        ].map(([cx, cy], idx) => (
          <circle
            key={idx}
            cx={cx}
            cy={cy}
            r="5"
            fill="#0A0F1B"
            stroke={idx < 6 ? '#368BFF' : '#8B5CFF'}
            strokeWidth="2"
          />
        ))}
        <rect x="250" y="120" width="140" height="140" rx="18" fill="#101828" stroke="rgba(255,255,255,0.22)" strokeWidth="1.6" />
        <rect x="266" y="136" width="108" height="108" rx="10" fill="none" stroke="#368BFF" strokeOpacity="0.32" strokeDasharray="4 6" />
        <circle cx="272" cy="142" r="4" fill="#368BFF" />
        <text x="320" y="186" textAnchor="middle" fontFamily="'JetBrains Mono', monospace" fontSize="13" fill="#F5F7FF" letterSpacing="1.5">
          PIC / STM32
        </text>
        <text x="320" y="208" textAnchor="middle" fontFamily="'JetBrains Mono', monospace" fontSize="10" fill="#929BAF" letterSpacing="2">
          ADC · PWM · I2C
        </text>
      </svg>
      <div className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#07090F]/80 border border-white/10 font-mono-tech text-[10px] tracking-[0.12em] uppercase text-[#929BAF]">
        <Cpu className="w-3 h-3 text-[#6BAAFF]" aria-hidden="true" />
        Abstract Hardware Artwork
      </div>
    </div>
  );
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const reducedMotion = useReducedMotionPref();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 5, ry: x * 5 });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  const isFeatured = Boolean(project.featured);

  return (
    <motion.article
      initial={reducedMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.52, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        reducedMotion
          ? undefined
          : {
              transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
            }
      }
      className={`glass-raised group flex flex-col overflow-hidden transition-shadow duration-300 hover:border-white/25 hover:shadow-[0_28px_72px_rgba(0,0,0,0.48)] ${
        isFeatured ? 'lg:col-span-12 lg:grid lg:grid-cols-12' : 'lg:col-span-4'
      }`}
    >
      <div
        className={`relative overflow-hidden bg-[#0A0F1B] border-b border-white/10 ${
          isFeatured
            ? 'aspect-[16/10] lg:aspect-auto lg:col-span-7 lg:border-b-0 lg:border-r lg:min-h-[360px]'
            : 'aspect-[16/10]'
        }`}
      >
        {project.image ? (
          <img
            src={project.image}
            alt={project.imageAlt}
            loading={isFeatured ? 'eager' : 'lazy'}
            decoding="async"
            width={1024}
            height={640}
            className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <EmbeddedArtwork />
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07090F]/55 via-transparent to-transparent"
        />
        
      </div>

      <div
        className={`flex flex-col justify-between p-6 sm:p-7 ${
          isFeatured ? 'lg:col-span-5 lg:p-9' : 'flex-1'
        }`}
      >
        <div>
          <div className="flex flex-wrap items-center gap-2.5 mb-3">
            <p className="font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[#929BAF]">
              {project.category}
            </p>
            {isFeatured ? (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#368BFF]/15 border border-[#368BFF]/35 font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#D8E9FF]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#368BFF]" aria-hidden="true" />
                Featured
              </span>
            ) : null}
          </div>
          <h3
            className={`font-display font-semibold tracking-[-0.02em] text-[#F5F7FF] ${
              isFeatured ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-[1.35rem]'
            }`}
          >
            {project.title}
          </h3>
          <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#A7B0C4]">
            {project.description}
          </p>

          {project.highlights && project.highlights.length > 0 ? (
            <ul className="mt-4 space-y-1.5 text-xs text-[#929BAF]">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-[#368BFF] shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          ) : null}

          <div className="mt-5 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="font-mono-tech text-[11px] px-2.5 py-1 rounded-full bg-white/[0.045] border border-white/10 text-[#CBD3E6]"
              >
                {tag}
              </span>
            ))}
          </div>

          {project.note ? (
            <p className="mt-4 text-xs text-[#929BAF]">{project.note}</p>
          ) : null}
        </div>

        <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center gap-3">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-full bg-[#368BFF] hover:bg-[#4A98FF] text-sm font-medium text-[#F5F7FF] transition-colors"
            >
              <span>{project.liveLabel ?? 'Live Demo'}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          ) : null}
          {project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-full bg-white/[0.05] hover:bg-white/[0.11] border border-white/12 text-sm font-medium text-[#E4E9F5] transition-colors"
            >
              <Github className="w-4 h-4" aria-hidden="true" />
              <span>{project.repoLabel ?? 'GitHub'}</span>
            </a>
          ) : null}
        </div>
      </div>
    </motion.article>
  );
}