import { motion } from 'framer-motion';
import type { Project } from '../types';
import { Star, Github, ExternalLink } from 'lucide-react';
import TechBadge from './ui/TechBadge';
import Tilt3D from './ui/Tilt3D';

const ProjectCard = ({ project, index = 0 }: { project: Project; index?: number }) => {
  const hasDemo = !!project.demoUrl && project.demoUrl !== '#';
  const hasCode = !!project.githubUrl;

  return (
    <motion.div
      initial={{ opacity: 0, y: 70, rotateX: 20, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, delay: (index % 2) * 0.12, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformPerspective: 1000 }}
      className="h-full"
    >
      <Tilt3D max={9} className="rounded-[2rem]">
        {/* glass layer (kept separate so 3D depth children are not flattened) */}
        <div className="absolute inset-0 rounded-[2rem] border border-white/10 bg-[#0b0f1a]/70 backdrop-blur-xl transition-colors duration-500 group-hover/tilt:border-cyan-400/50 light:border-slate-200 light:bg-white/80 light:shadow-sm" />
        <div className="pointer-events-none absolute -inset-px rounded-[2rem] bg-linear-to-r from-cyan-500 to-indigo-600 opacity-0 blur-xl transition duration-500 group-hover/tilt:opacity-25" />

        <div className="relative flex h-full flex-col" style={{ transform: 'translateZ(28px)', transformStyle: 'preserve-3d' }}>
          <div className="relative h-52 shrink-0 overflow-hidden rounded-t-[2rem] bg-linear-to-br from-indigo-900 via-slate-800 to-cyan-900 light:from-indigo-100 light:via-slate-100 light:to-cyan-100">
            <img
              src={project.image}
              alt={project.title}
              loading="lazy"
              className="h-full w-full object-cover opacity-80 transition-all duration-700 group-hover/tilt:scale-110 group-hover/tilt:opacity-100"
            />
            <div className="absolute inset-0 bg-linear-to-t from-[#0b0f1a] via-transparent to-transparent opacity-80 light:from-white" />
            <span className="absolute left-5 top-4 font-mono text-xs font-bold text-white/70 light:text-slate-700">
              {String(project.id).padStart(2, '0')}
            </span>
            {project.featured && (
              <div className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full bg-cyan-500/90 px-3 py-1.5 text-[10px] font-black uppercase tracking-widest text-black light:text-white">
                <Star size={12} fill="currentColor" />
                Featured
              </div>
            )}
          </div>

          <div className="flex flex-1 flex-col p-6">
            <div className="mb-4 flex flex-wrap gap-2" style={{ transform: 'translateZ(10px)' }}>
              {project.techStack.map((tech) => (
                <TechBadge key={tech} name={tech} size="sm" />
              ))}
            </div>

            <h3 className="mb-2 text-2xl font-black tracking-tighter text-white light:text-slate-900" style={{ transform: 'translateZ(24px)' }}>
              {project.title}
            </h3>

            <p className="mb-4 text-xs font-medium leading-relaxed text-slate-400 light:text-slate-600">{project.description}</p>

            {project.highlights.length > 0 && (
              <div className="mb-6 flex flex-wrap gap-2">
                {project.highlights.map((highlight) => (
                  <span
                    key={highlight}
                    className="rounded-lg border border-indigo-500/20 bg-indigo-500/10 px-2.5 py-1 text-[9px] font-bold text-indigo-300 light:border-indigo-200 light:bg-indigo-50 light:text-indigo-700"
                  >
                    {highlight}
                  </span>
                ))}
              </div>
            )}

            {(hasCode || hasDemo) && (
              <div className="mt-auto flex items-center gap-3 pt-2" style={{ transform: 'translateZ(36px)' }}>
                {hasDemo && (
                  <motion.a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.06, y: -2 }}
                    whileTap={{ scale: 0.96 }}
                    className="flex items-center gap-2 rounded-full bg-linear-to-r from-cyan-500 to-indigo-600 px-5 py-2.5 text-[10px] font-black uppercase tracking-[0.2em] text-white shadow-lg shadow-cyan-500/20"
                  >
                    <ExternalLink size={14} strokeWidth={3} />
                    Live Demo
                  </motion.a>
                )}
                {hasCode && (
                  <motion.a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.06, y: -2 }}
                    whileTap={{ scale: 0.96 }}
                    className="flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-[10px] font-black uppercase tracking-[0.2em] text-slate-300 hover:border-cyan-400/60 hover:text-cyan-400 light:border-slate-300 light:text-slate-600"
                  >
                    <Github size={14} />
                    Code
                  </motion.a>
                )}
              </div>
            )}
          </div>
        </div>
      </Tilt3D>
    </motion.div>
  );
};

export default ProjectCard;
