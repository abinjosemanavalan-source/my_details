import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { PROFILE } from '../data/profile';
import { SectionHeading } from '../components/SectionHeading';
import { ProjectCard } from '../components/ProjectCard';

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative py-20 sm:py-28"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:pl-14 xl:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 md:mb-14">
          <div className="[&>div]:mb-0">
            <SectionHeading
              index="03"
              eyebrow="Selected Work"
              title="Things I’ve Built."
              subtitle="Web applications, interactive experiments, and practical microcontroller projects."
              headingId="projects-heading"
              accent="blue"
            />
          </div>
          <a
            href={PROFILE.contact.projectCollectionDrive}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-full bg-white/[0.04] hover:bg-white/[0.09] border border-white/12 text-xs font-mono-tech tracking-[0.08em] uppercase text-[#C9D3E8] hover:text-[#F5F7FF] transition-colors shrink-0 self-start sm:self-end"
          >
            <span>Project Archive</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}