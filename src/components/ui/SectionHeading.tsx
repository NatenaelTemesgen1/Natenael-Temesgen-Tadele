import Reveal from './Reveal';

interface SectionHeadingProps {
  label: string;
  title: string;
  highlight?: string;
  index?: string;
}

const SectionHeading = ({ label, title, highlight, index }: SectionHeadingProps) => (
  <Reveal className="mb-14 md:mb-20">
    <div className="mb-4 flex items-center gap-4">
      {index && (
        <span className="font-mono text-xs font-bold text-cyan-400/70 light:text-cyan-700/70">{index}</span>
      )}
      <span className="h-px w-12 bg-linear-to-r from-cyan-400 to-transparent" />
      <p className="text-xs font-black uppercase tracking-[0.5em] text-cyan-400 light:text-cyan-600">{label}</p>
    </div>
    <h2 className="text-4xl font-black tracking-tighter text-white light:text-slate-900 md:text-6xl">
      {title} {highlight && <span className="text-gradient">{highlight}</span>}
    </h2>
  </Reveal>
);

export default SectionHeading;
