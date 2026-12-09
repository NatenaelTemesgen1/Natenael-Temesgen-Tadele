import { skillCategoryGroups } from '../data/techIcons';
import { Code2, Server, Database, Shield, Cloud, TestTube } from 'lucide-react';
import { TechIconWithFallback } from './ui/TechIcon';
import SectionHeading from './ui/SectionHeading';
import Reveal from './ui/Reveal';
import Tilt3D from './ui/Tilt3D';

const categoryIcons = {
  Frontend: Code2,
  Backend: Server,
  Database: Database,
  Authentication: Shield,
  'Cloud & DevOps': Cloud,
  'Testing & QA': TestTube,
};

const categoryColors = {
  Frontend: 'text-cyan-400 light:text-cyan-600',
  Backend: 'text-pink-500 light:text-pink-600',
  Database: 'text-indigo-400 light:text-indigo-600',
  Authentication: 'text-emerald-400 light:text-emerald-600',
  'Cloud & DevOps': 'text-purple-400 light:text-purple-600',
  'Testing & QA': 'text-amber-400 light:text-amber-600',
};

const Skills = () => {
  return (
    <section id="skills" className="relative px-4 py-24 md:py-32">
      <div className="max-w-7xl mx-auto">
        <SectionHeading index="03" label="Technical Stack" title="Skills &" highlight="Technologies" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategoryGroups.map((group, index) => {
            const Icon = categoryIcons[group.label];
            const color = categoryColors[group.label];

            return (
              <Reveal key={group.label} delay={(index % 3) * 0.1} className="h-full">
              <Tilt3D max={8} className="rounded-3xl">
                <div className="absolute inset-0 rounded-3xl border border-white/10 bg-[#0b0f1a]/70 backdrop-blur-xl transition-colors group-hover/tilt:border-cyan-400/40 light:border-slate-200 light:bg-white/80 light:shadow-sm" />
                <div className="relative p-6 md:p-8" style={{ transform: 'translateZ(24px)' }}>
                <div className="flex items-center gap-3 mb-6">
                  <Icon size={20} className={color} />
                  <h3 className="text-white font-black uppercase tracking-widest text-xs md:text-sm light:text-slate-900">
                    {group.label}
                  </h3>
                </div>

                <div className="grid grid-cols-3 sm:grid-cols-3 gap-3">
                  {group.items.map((item) => (
                    <div
                      key={item.name}
                      className="group flex flex-col items-center hover:-translate-y-1.5 hover:shadow-lg hover:shadow-cyan-500/10 text-center p-2 rounded-xl bg-white/[0.03] border border-white/5 hover:border-cyan-500/40 transition-all duration-300 light:bg-slate-50 light:border-slate-200 light:hover:border-cyan-400"
                    >
                      <div className="w-12 h-12 flex items-center justify-center mb-1 group-hover:scale-110 transition-transform">
                        <TechIconWithFallback
                          name={item.name}
                          devicon={item.devicon}
                          simpleIcon={item.simpleIcon}
                          size={40}
                        />
                      </div>
                      <span className="text-[9px] sm:text-[10px] font-bold text-slate-400 group-hover:text-white leading-tight line-clamp-2 light:text-slate-600 light:group-hover:text-slate-900">
                        {item.name}
                      </span>
                    </div>
                  ))}
                </div>
                </div>
              </Tilt3D>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
