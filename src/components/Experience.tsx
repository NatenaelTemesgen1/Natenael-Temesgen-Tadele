import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { experiences } from '../data/experience';
import { Briefcase } from 'lucide-react';
import SectionHeading from './ui/SectionHeading';
import Reveal from './ui/Reveal';
import Tilt3D from './ui/Tilt3D';

const Experience = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] });
  const lineScale = useSpring(scrollYProgress, { stiffness: 100, damping: 25 });

  return (
    <section id="experience" className="relative px-4 py-24 md:py-32">
      <div className="mx-auto max-w-5xl">
        <SectionHeading index="04" label="Career" title="Work" highlight="Experience" />

        <div ref={ref} className="relative space-y-12 pl-10 md:pl-14">
          {/* static track + scroll-drawn glowing line */}
          <div className="absolute bottom-0 left-[15px] top-0 w-0.5 bg-white/10 md:left-[23px] light:bg-slate-200" />
          <motion.div
            style={{ scaleY: lineScale }}
            className="absolute bottom-0 left-[15px] top-0 w-0.5 origin-top bg-linear-to-b from-cyan-400 via-indigo-500 to-pink-500 shadow-[0_0_12px_rgba(34,211,238,0.8)] md:left-[23px]"
          />

          {experiences.map((exp, index) => (
            <Reveal key={exp.id} from="right" delay={index * 0.1} className="relative">
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', stiffness: 260, damping: 14, delay: 0.2 }}
                className="absolute -left-[41px] top-6 z-10 rounded-full bg-cyan-500 p-2 text-black shadow-[0_0_20px_rgba(34,211,238,0.7)] md:-left-[49px] light:text-white"
              >
                <Briefcase size={16} />
              </motion.div>

              <Tilt3D max={5} scale={1.015} className="rounded-3xl">
                <div className="absolute inset-0 rounded-3xl border border-white/10 bg-[#0b0f1a]/70 backdrop-blur-xl transition-colors group-hover/tilt:border-cyan-400/40 light:border-slate-200 light:bg-white/80 light:shadow-sm" />
                <div className="relative p-6 md:p-8" style={{ transform: 'translateZ(20px)' }}>
                  <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <h3 className="text-xl font-black text-white md:text-2xl light:text-slate-900">{exp.role}</h3>
                    {exp.period && (
                      <span className="w-fit rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-cyan-400 light:text-cyan-700">
                        {exp.period}
                      </span>
                    )}
                  </div>
                  <p className="mb-4 text-sm font-bold text-indigo-400 light:text-indigo-600">{exp.company}</p>
                  <p className="mb-4 text-sm leading-relaxed text-slate-400 light:text-slate-600">{exp.description}</p>

                  {exp.responsibilities.length > 0 && (
                    <ul className="grid gap-2 sm:grid-cols-2">
                      {exp.responsibilities.map((item, i) => (
                        <motion.li
                          key={item}
                          initial={{ opacity: 0, x: -16 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.3 + i * 0.06 }}
                          className="flex items-start gap-2 text-sm text-slate-500 light:text-slate-600"
                        >
                          <span className="mt-1.5 shrink-0 text-cyan-400 light:text-cyan-600">▸</span>
                          {item}
                        </motion.li>
                      ))}
                    </ul>
                  )}
                </div>
              </Tilt3D>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
