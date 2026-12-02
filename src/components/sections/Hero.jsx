import {
  RiPlantLine, RiDropLine, RiCodeSSlashLine, RiSparklingLine,
} from 'react-icons/ri';
import { useTypewriter } from '../../hooks/useTypewriter';
import StatCounter from '../ui/StatCounter';

const TITLES = [
  'Landscape Engineer',
  'AI Solutions Developer',
  'Full-Stack Developer',
  'Agritech Innovator',
];

const SERVICE_ICONS = [
  { icon: RiPlantLine, label: 'Landscape Design', sub: 'Biophilic & Sustainable' },
  { icon: RiDropLine, label: 'Landscape Maintenance', sub: 'Irrigation & Care' },
  { icon: RiCodeSSlashLine, label: 'Web Development', sub: 'React & Modern Tech' },
  { icon: RiSparklingLine, label: 'AI Agents', sub: 'Claude & Automation' },
];

export default function Hero() {
  const typedTitle = useTypewriter(TITLES, { speed: 80, deleteSpeed: 50, pause: 2200 });

  return (
    <section className="relative bg-transparent pt-0 pb-8 lg:pb-10 px-4 overflow-hidden">
      {/* Landscape Design & Management Photo Background */}
      <div
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        style={{
          maskImage: 'linear-gradient(to bottom, black 70%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 70%, transparent 100%)',
        }}
        aria-hidden="true"
      >
        <img
          src="https://i.pinimg.com/736x/ac/e8/bc/ace8bc40d3a1e41400f9d2097dbfc601.jpg"
          alt=""
          className="w-full h-full object-cover object-center opacity-100 dark:opacity-20 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-50/95 via-gray-50/75 to-gray-50/40 dark:from-gray-950/95 dark:via-gray-950/80 dark:to-gray-950/50" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-2 sm:px-4 pt-0 pb-2 sm:pb-4">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left: Text */}
          <div className="animate-[fadeInUp_0.7s_ease-out_forwards] pt-0 px-2 pb-2 sm:px-4 sm:pb-4">
            {/* Status badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-emerald-700/15 via-teal-600/15 to-sky-500/15 dark:from-emerald-500/20 dark:via-teal-500/20 dark:to-sky-500/20 backdrop-blur-md border border-emerald-500/30 dark:border-emerald-400/30 text-emerald-800 dark:text-emerald-200 shadow-sm text-xs sm:text-sm font-semibold mb-4">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Available for projects in Gulf &amp; Remote
            </div>

            <h1 className="text-3xl sm:text-4xl xl:text-5xl font-bold mb-3 text-gray-900 dark:text-white leading-tight">
              Bridging<br />
              <span className="gradient-text">Horticulture &amp; Technology</span>
            </h1>

            {/* Typewriter */}
            <div className="text-lg sm:text-xl font-semibold text-gray-500 dark:text-gray-400 mb-4 h-8 flex items-center">
              <span className="gradient-text">{typedTitle}</span>
              <span className="typewriter-cursor" />
            </div>

            <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-6 leading-relaxed max-w-xl">
              15+ years of landscape engineering expertise combined with cutting-edge AI-powered web solutions.
              I design sustainable spaces and build intelligent systems that transform how businesses operate.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-3 mb-7">
              <a href="#projects" onClick={e => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }); }}
                className="cta-btn text-sm px-6 py-2.5">
                View My Work
              </a>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap items-center gap-8 pt-1">
              {[
                { end: 15, suffix: '+', label: 'Years Experience' },
                { end: 50, suffix: '+', label: 'Projects Delivered' },
              ].map(({ end, suffix, label }) => (
                <div key={label} className="text-left px-1 py-1">
                  <div className="text-2xl sm:text-3xl font-bold gradient-text">
                    <StatCounter end={end} suffix={suffix} />
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 font-medium mt-0.5">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Compact Floating Service Icons Grid */}
          <div className="p-6 sm:p-10 lg:p-12 animate-[fadeInUp_0.7s_ease-out_0.2s_forwards] opacity-0">
            <div className="grid grid-cols-2 gap-3 sm:gap-4 max-w-xs sm:max-w-sm mx-auto">
              {SERVICE_ICONS.map(({ icon: Icon, label, sub }) => (
                <div
                  key={label}
                  className="group flex flex-col items-center text-center p-2 rounded-xl transition-transform duration-300 hover:-translate-y-1"
                >
                  <div className="mb-2 flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-gradient-to-br from-emerald-700 to-teal-500 text-white shadow-md shadow-emerald-800/20 ring-4 ring-emerald-500/10 transition-transform duration-300 group-hover:scale-110">
                    <Icon size={22} />
                  </div>
                  <p className="text-xs sm:text-sm font-bold leading-snug text-gray-900 transition-colors group-hover:text-emerald-700 dark:text-white dark:group-hover:text-emerald-300">
                    {label}
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium leading-snug text-gray-500 dark:text-gray-400">
                    {sub}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
