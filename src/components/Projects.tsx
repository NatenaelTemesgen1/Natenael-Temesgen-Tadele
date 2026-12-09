import ProjectCard from './ProjectCard';
import { projects } from '../data/projects';
import { me } from '../data/config';
import SectionHeading from './ui/SectionHeading';
import Reveal from './ui/Reveal';

const Projects = () => {
  return (
    <section id="projects" className="relative px-4 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="02" label="Portfolio" title="Featured" highlight="Projects" />

        <Reveal className="mb-12 max-w-4xl rounded-3xl border-l-4 border-indigo-500 bg-slate-900/40 p-6 backdrop-blur-md md:p-8 light:border light:border-l-4 light:border-slate-200 light:border-l-indigo-500 light:bg-white/80 light:shadow-sm">
          <p className="text-base font-light leading-relaxed text-slate-300 md:text-lg light:text-slate-600">
            A collection of full-stack applications, enterprise contributions, and academic projects
            built with modern technologies and production-ready architecture.
          </p>
        </Reveal>

        <div className="grid gap-8 md:grid-cols-2 lg:gap-10">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        <Reveal className="mt-16 text-center">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
            Explore the lab on{' '}
            <a
              href={me.socials.github}
              target="_blank"
              rel="noreferrer"
              className="border-b border-cyan-400/30 pb-1 text-white transition-colors hover:text-cyan-400 light:text-slate-900 light:hover:text-cyan-600"
            >
              GitHub
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
};

export default Projects;
