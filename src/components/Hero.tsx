import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { me } from '../data/config';
import { ArrowRight, Download, Github, Linkedin, Twitter } from 'lucide-react';

const roles = ['Full-Stack Developer', 'React & Next.js Engineer', 'NestJS Backend Builder', 'UI/UX-minded Coder'];

const orbitChips = [
  { label: 'React', pos: 'top-[8%] left-[2%]', depth: 90, color: 'text-cyan-300 border-cyan-400/40', delay: 0 },
  { label: 'Next.js', pos: 'top-[22%] right-[0%]', depth: 130, color: 'text-white border-white/30', delay: 0.6 },
  { label: 'NestJS', pos: 'top-[52%] left-[-2%]', depth: 70, color: 'text-pink-300 border-pink-400/40', delay: 1.2 },
  { label: 'TypeScript', pos: 'bottom-[26%] right-[2%]', depth: 110, color: 'text-indigo-300 border-indigo-400/40', delay: 1.8 },
  { label: 'PostgreSQL', pos: 'bottom-[8%] left-[8%]', depth: 60, color: 'text-sky-300 border-sky-400/40', delay: 2.4 },
];

const Hero = () => {
  const ref = useRef<HTMLElement>(null);
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setRoleIndex((i) => (i + 1) % roles.length), 2600);
    return () => clearInterval(t);
  }, []);

  // Scroll-linked parallax: content drifts up & fades, portrait sinks slower.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const photoScale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);

  // Pointer-driven 3D rotation of the whole portrait stage.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotY = useSpring(useTransform(px, [-1, 1], [-14, 14]), { stiffness: 80, damping: 15 });
  const rotX = useSpring(useTransform(py, [-1, 1], [10, -10]), { stiffness: 80, damping: 15 });
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    px.set(((e.clientX - r.left) / r.width) * 2 - 1);
    py.set(((e.clientY - r.top) / r.height) * 2 - 1);
  };
  const onLeave = () => {
    px.set(0);
    py.set(0);
  };

  const nameWords = me.name.split(' ');

  return (
    <section
      ref={ref}
      id="home"
      className="relative z-10 flex min-h-screen items-center justify-center overflow-hidden px-4 pt-20"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-8 md:grid-cols-2 lg:gap-12">
        <motion.div style={{ y: textY, opacity: textOpacity }} className="z-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/5 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.25em] text-cyan-300 light:border-cyan-600/30 light:bg-cyan-50 light:text-cyan-700"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Open to opportunities
          </motion.div>

          <h1 className="mb-5 flex flex-wrap text-5xl font-black leading-[0.95] tracking-tighter md:text-7xl" style={{ perspective: 800 }}>
            {nameWords.map((word, wi) => (
              <span key={word} className="mr-4 inline-flex whitespace-nowrap">
                {Array.from(word).map((char, i) => (
                  <motion.span
                    key={`${char}-${i}`}
                    initial={{ opacity: 0, rotateX: -90, y: 30 }}
                    animate={{ opacity: 1, rotateX: 0, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.2 + (wi * 8 + i) * 0.04, ease: [0.22, 1, 0.36, 1] }}
                    whileHover={{ y: -8, scale: 1.12, transition: { duration: 0.15 } }}
                    className="inline-block cursor-default py-1 text-white light:text-slate-900"
                    style={{ transformOrigin: '50% 100%' }}
                  >
                    {char}
                  </motion.span>
                ))}
              </span>
            ))}
          </h1>

          <div className="mb-6 h-10 overflow-hidden text-2xl font-black md:h-12 md:text-4xl">
            <motion.div
              key={roleIndex}
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="text-gradient"
            >
              {roles[roleIndex]}
            </motion.div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="mb-10 max-w-xl border-l-2 border-cyan-500/50 pl-6 text-base font-light leading-relaxed text-slate-400 md:text-lg light:text-slate-600"
          >
            {me.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1 }}
            className="flex flex-col items-start gap-8 sm:flex-row sm:items-center"
          >
            <div className="flex flex-wrap items-center gap-4">
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.06, y: -3 }}
                whileTap={{ scale: 0.96 }}
                className="group relative flex items-center gap-3 overflow-hidden rounded-full bg-white px-8 py-4 font-black text-black shadow-[0_0_40px_-8px_rgba(34,211,238,0.6)] light:bg-slate-900 light:text-white"
              >
                <span className="absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-cyan-300/50 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                <span className="relative">View Projects</span>
                <ArrowRight className="relative transition-transform group-hover:translate-x-2" size={20} />
              </motion.a>
              <motion.a
                href={me.cvLink}
                download="Natenael_Temesgen_CV.pdf"
                whileHover={{ scale: 1.06, y: -3 }}
                whileTap={{ scale: 0.96 }}
                className="flex items-center gap-2 rounded-full border border-white/20 px-6 py-4 font-bold text-white backdrop-blur-md hover:border-cyan-400/60 light:border-slate-300 light:text-slate-800"
              >
                <Download size={18} /> CV
              </motion.a>
            </div>

            <div className="flex items-center gap-6">
              {[
                { href: me.socials.github, Icon: Github, hover: 'hover:text-cyan-400' },
                { href: me.socials.linkedin, Icon: Linkedin, hover: 'hover:text-pink-500' },
                { href: me.socials.twitter, Icon: Twitter, hover: 'hover:text-blue-500' },
              ].map(({ href, Icon, hover }) => (
                <motion.a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ y: -5, rotate: -6, scale: 1.15 }}
                  className={`text-slate-400 transition-colors ${hover} light:text-slate-500`}
                >
                  <Icon size={26} />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* 3D portrait stage */}
        <motion.div
          style={{ y: photoY, scale: photoScale, perspective: 1200 }}
          onPointerMove={onMove}
          onPointerLeave={onLeave}
          className="relative flex min-h-[420px] items-center justify-center md:min-h-[580px] md:justify-end"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.85, rotateY: -25 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            style={{ rotateX: rotX, rotateY: rotY, transformStyle: 'preserve-3d' }}
            className="relative"
          >
            <div className="pointer-events-none absolute bottom-[18%] right-[5%] h-56 w-56 rounded-full bg-cyan-500/25 blur-[80px] md:h-80 md:w-80 light:bg-cyan-400/20" />

            {/* rotating ring behind the portrait */}
            <motion.div
              aria-hidden
              animate={{ rotate: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
              style={{ transform: 'translateZ(-60px)' }}
              className="absolute left-1/2 top-1/2 h-[85%] w-[85%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-cyan-400/30"
            />

            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transform: 'translateZ(40px)' }}
              className="relative z-10"
            >
              <div className="relative overflow-hidden rounded-[2.5rem] border border-white/15 shadow-[0_30px_80px_-20px_rgba(34,211,238,0.35)] light:border-slate-200">
                <img
                  src={me.profileImage}
                  alt={me.name}
                  fetchPriority="high"
                  loading="eager"
                  decoding="async"
                  className="pointer-events-none h-[min(62vh,540px)] w-auto max-w-full select-none object-cover object-top md:h-[min(72vh,640px)]"
                  style={{ filter: 'brightness(1.08) contrast(1.06) saturate(1.05)' }}
                />
                <div className="absolute inset-0 bg-linear-to-t from-slate-950/60 via-transparent to-cyan-400/10" />
              </div>
            </motion.div>

            {orbitChips.map((c) => (
              <motion.span
                key={c.label}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1, y: [0, -10, 0] }}
                transition={{
                  opacity: { delay: 1.2 + c.delay * 0.3 },
                  scale: { delay: 1.2 + c.delay * 0.3, type: 'spring' },
                  y: { duration: 4 + c.delay, repeat: Infinity, ease: 'easeInOut', delay: c.delay },
                }}
                style={{ transform: `translateZ(${c.depth}px)` }}
                className={`absolute z-20 hidden rounded-xl border bg-slate-900/60 px-3 py-1.5 text-xs font-bold shadow-lg backdrop-blur-md sm:block light:border-slate-300 light:bg-white/90 light:!text-slate-800 ${c.pos} ${c.color}`}
              >
                {c.label}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
