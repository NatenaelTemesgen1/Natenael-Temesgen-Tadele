import { Download, Rocket, Target, Sprout } from 'lucide-react';
import { me } from '../data/config';
import TechBadge from './ui/TechBadge';
import SectionHeading from './ui/SectionHeading';
import Reveal from './ui/Reveal';
import Tilt3D from './ui/Tilt3D';

const currentFocusTech = [
  'Next.js 15',
  'React 19',
  'TypeScript',
  'NestJS',
  'PostgreSQL',
  'Prisma ORM',
  'Redis',
  'Socket.IO',
  'REST APIs',
  'Authentication & Authorization',
  'AWS Deployment',
  'Performance Optimization',
];

const futureGoals = [
  'Cloud Computing (AWS)',
  'Docker',
  'CI/CD',
  'System Design',
  'Software Architecture',
  'Automated Testing',
  'Quality Assurance',
  'Distributed Systems',
  'Microservices',
  'DevOps',
];

const cardClass =
  'bg-[#0b0f1a]/70 backdrop-blur-xl p-6 md:p-8 rounded-3xl border border-white/10 transition-colors hover:border-cyan-400/40 light:bg-white/80 light:border-slate-200 light:shadow-sm';

const About = () => {
  return (
    <section id="about" className="relative px-4 py-24 md:py-32">
      <div className="max-w-7xl mx-auto">
        <SectionHeading index="01" label="About" title="About" highlight="Me" />

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <Reveal from="left" className="space-y-6">
            <div className="space-y-4 text-slate-300 leading-relaxed light:text-slate-600">
              <p>
                I'm <span className="font-bold text-white light:text-slate-900">{me.name}</span>, a Full-Stack Software Developer
                passionate about building production-ready web applications that solve real business problems.
              </p>
              <p>
                I specialize in modern JavaScript and TypeScript ecosystems, developing scalable frontend interfaces
                with React and Next.js while building secure backend services using NestJS, Express.js, and PostgreSQL.
              </p>
              <p>
                At IE Networks Solutions, I've been contributing to enterprise software by
                implementing real-world features, improving user experience, integrating REST APIs, and working within
                Agile development workflows.
              </p>
              <p>
                I enjoy writing clean, maintainable code, learning new technologies, and continuously improving both
                my technical and problem-solving skills.
              </p>
            </div>

            <div className="pt-4">
              <a
                href={me.cvLink}
                download="Natenael_Temesgen_CV.pdf"
                className="inline-flex items-center gap-3 px-8 py-4 bg-white text-black rounded-2xl font-black hover:scale-105 transition-all light:bg-slate-900 light:text-white"
              >
                <Download size={20} /> Download CV
              </a>
            </div>
          </Reveal>

          <Reveal from="right" delay={0.1} className="space-y-8">
            <Tilt3D max={4} scale={1.01} className="rounded-3xl"><div className={`${cardClass} h-full`}>
              <div className="flex items-center gap-3 text-cyan-400 font-black mb-4 light:text-cyan-600">
                <Rocket size={20} />
                <h3 className="uppercase tracking-widest text-sm">Current Focus</h3>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed mb-6 light:text-slate-600">
                Currently I'm focused on building production-grade full-stack applications using:
              </p>
              <div className="flex flex-wrap gap-2">
                {currentFocusTech.map((tech) => (
                  <TechBadge key={tech} name={tech} size="md" />
                ))}
              </div>
              <p className="text-slate-500 text-sm mt-6 leading-relaxed">
                My goal is to create software that is scalable, secure, maintainable, and enjoyable to use.
              </p>
            </div>
            </Tilt3D>

            <Tilt3D max={4} scale={1.01} className="rounded-3xl"><div className={`${cardClass} h-full`}>
              <div className="flex items-center gap-3 text-indigo-400 font-black mb-4 light:text-indigo-600">
                <Target size={20} />
                <h3 className="uppercase tracking-widest text-sm">Future Goal</h3>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed mb-4 light:text-slate-600">
                I aim to become a highly skilled Software Engineer capable of designing complete software systems
                from planning to deployment. I'm actively expanding my knowledge in:
              </p>
              <div className="flex flex-wrap gap-2">
                {futureGoals.map((goal) => (
                  <TechBadge key={goal} name={goal} size="md" />
                ))}
              </div>
              <p className="text-slate-500 text-sm mt-6 leading-relaxed">
                I believe great software is built through continuous learning, collaboration, and attention to detail.
              </p>
            </div>
            </Tilt3D>

            <div className="bg-linear-to-r from-cyan-600/20 to-indigo-600/20 p-6 md:p-8 rounded-3xl border border-cyan-500/20 light:from-cyan-50 light:to-indigo-50 light:border-cyan-200">
              <div className="flex items-center gap-3 text-cyan-400 font-black mb-4 light:text-cyan-700">
                <Sprout size={20} />
                <h3 className="uppercase tracking-widest text-sm">Mindset</h3>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed light:text-slate-700">
                I enjoy solving complex problems and turning ideas into reliable software. Every project is an
                opportunity to improve my engineering skills, write cleaner code, and build systems that create real
                value for users.
              </p>
              <p className="text-slate-400 text-sm leading-relaxed mt-4 light:text-slate-600">
                I'm committed to lifelong learning and continuously exploring better ways to build modern applications.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default About;
