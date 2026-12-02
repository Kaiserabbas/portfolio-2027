import { useState } from 'react';
import { landscapeSkills, techSkills, techStack } from '../../data/skills';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import {
  RiLeafLine,
  RiCodeSSlashLine,
  RiDatabase2Line,
  RiRobotLine,
  RiPaletteLine,
  RiToolsLine,
  RiArrowRightSLine,
  RiArrowDownSLine,
  RiDropLine,
  RiPlantLine,
  RiTeamLine,
  RiRulerLine,
  RiCalendarCheckLine,
  RiSparklingLine,
  RiPlugLine,
  RiTerminalBoxLine,
  RiCss3Fill,
  RiBrushLine,
  RiImageEditLine,
} from 'react-icons/ri';
import {
  SiReact,
  SiVite,
  SiTailwindcss,
  SiHtml5,
  SiNodedotjs,
  SiExpress,
  SiFirebase,
  SiAnthropic,
  SiAutodesk,
  SiFigma,
  SiAndroid,
} from 'react-icons/si';

const SKILL_ICON_MAP = {
  // Landscape & Agriculture
  'Project Planning & Management': { Icon: RiCalendarCheckLine, color: 'text-emerald-600 dark:text-emerald-400' },
  'Irrigation Systems & Troubleshooting': { Icon: RiDropLine, color: 'text-sky-500 dark:text-sky-400' },
  'Biophilic Design': { Icon: RiLeafLine, color: 'text-emerald-600 dark:text-emerald-400' },
  'Sustainable Agriculture': { Icon: RiPlantLine, color: 'text-green-600 dark:text-green-400' },
  'AutoCAD & Diagrams': { Icon: RiRulerLine, color: 'text-amber-600 dark:text-amber-400' },
  'Team Leadership': { Icon: RiTeamLine, color: 'text-teal-600 dark:text-teal-400' },

  // Technology & Development
  'React & Frontend Development': { Icon: SiReact, color: 'text-sky-500' },
  'Claude API & AI Integration': { Icon: SiAnthropic, color: 'text-amber-600 dark:text-amber-400' },
  'Node.js & Backend': { Icon: SiNodedotjs, color: 'text-green-600 dark:text-green-400' },
  'Database Design & SQL': { Icon: RiDatabase2Line, color: 'text-indigo-500 dark:text-indigo-400' },
  'Android Development': { Icon: SiAndroid, color: 'text-emerald-500' },
  'AI Tools (Cursor, Anthropic, etc.)': { Icon: RiSparklingLine, color: 'text-violet-500 dark:text-violet-400' },

  // Frontend Stack
  React: { Icon: SiReact, color: 'text-sky-500' },
  Vite: { Icon: SiVite, color: 'text-purple-500' },
  'Tailwind CSS': { Icon: SiTailwindcss, color: 'text-cyan-500' },
  HTML5: { Icon: SiHtml5, color: 'text-orange-500' },
  CSS3: { Icon: RiCss3Fill, color: 'text-blue-500' },

  // Backend & APIs
  'Node.js': { Icon: SiNodedotjs, color: 'text-green-600 dark:text-green-400' },
  Express: { Icon: SiExpress, color: 'text-gray-700 dark:text-gray-300' },
  Firebase: { Icon: SiFirebase, color: 'text-amber-500' },
  'REST APIs': { Icon: RiPlugLine, color: 'text-emerald-600 dark:text-emerald-400' },

  // AI & Automation
  'Claude API': { Icon: SiAnthropic, color: 'text-amber-600 dark:text-amber-400' },
  'Anthropic SDK': { Icon: SiAnthropic, color: 'text-orange-600 dark:text-orange-400' },
  Cursor: { Icon: RiTerminalBoxLine, color: 'text-gray-800 dark:text-gray-200' },
  'AI Agents': { Icon: RiRobotLine, color: 'text-violet-500 dark:text-violet-400' },

  // Design & CAD Tools
  'Canva Pro': { Icon: RiBrushLine, color: 'text-cyan-500' },
  Photoshop: { Icon: RiImageEditLine, color: 'text-blue-600 dark:text-blue-400' },
  AutoCAD: { Icon: SiAutodesk, color: 'text-red-500' },
  Figma: { Icon: SiFigma, color: 'text-pink-500' },
};

const SKILL_GROUPS = [
  {
    id: 'landscape',
    title: 'Landscape & Agriculture',
    subtitle: 'Field engineering, irrigation & sustainable design',
    icon: RiLeafLine,
    badgeIconColor: 'text-emerald-600 dark:text-emerald-400',
    items: landscapeSkills.map((s) => ({ name: s.name, meta: `${s.label} (${s.level}%)` })),
  },
  {
    id: 'tech',
    title: 'Technology & Development',
    subtitle: 'Full-stack web, databases & AI workflows',
    icon: RiCodeSSlashLine,
    badgeIconColor: 'text-sky-600 dark:text-sky-400',
    items: techSkills.map((s) => ({ name: s.name, meta: `${s.label} (${s.level}%)` })),
  },
  {
    id: 'stack-frontend',
    title: 'Frontend Stack',
    subtitle: 'UI frameworks & styling',
    icon: SiReact,
    badgeIconColor: 'text-sky-500',
    items: techStack.Frontend.tags.map((t) => ({ name: t })),
  },
  {
    id: 'stack-backend',
    title: 'Backend & APIs',
    subtitle: 'Server, cloud & REST architecture',
    icon: SiNodedotjs,
    badgeIconColor: 'text-green-600 dark:text-green-400',
    items: techStack.Backend.tags.map((t) => ({ name: t })),
  },
  {
    id: 'stack-ai',
    title: 'AI & Automation',
    subtitle: 'LLM integrations & agentic tooling',
    icon: SiAnthropic,
    badgeIconColor: 'text-violet-600 dark:text-violet-400',
    items: techStack['AI & Automation'].tags.map((t) => ({ name: t })),
  },
  {
    id: 'stack-design',
    title: 'Design & CAD Tools',
    subtitle: 'Visual design, prototyping & drafting',
    icon: SiFigma,
    badgeIconColor: 'text-amber-600 dark:text-amber-400',
    items: techStack['Design & Tools'].tags.map((t) => ({ name: t })),
  },
];

export default function Skills() {
  const { ref, isVisible } = useScrollAnimation();
  const [openId, setOpenId] = useState(null);

  const handleToggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="skills"
      className="h-full rounded-2xl border border-emerald-100/90 dark:border-gray-800 bg-white/90 dark:bg-gray-900/80 p-6 sm:p-7 shadow-sm relative overflow-hidden"
    >
      <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-600 via-teal-500 to-sky-500 opacity-80" />
      <div className="w-full">
        <div ref={ref} className={`fade-up ${isVisible ? 'visible' : ''} mb-6`}>
          <h2 className="section-title mb-2">Skills</h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">
            Two decades of cross-disciplinary mastery
          </p>
        </div>

        {/* Collapsible Skill Categories (MagicUI-style rows + pill badges) */}
        <div className="w-full grid gap-4">
          {SKILL_GROUPS.map((group) => {
            const Icon = group.icon || RiToolsLine;
            const isOpen = openId === group.id;

            return (
              <div
                key={group.id}
                className="w-full"
                data-state={isOpen ? 'open' : 'closed'}
              >
                <button
                  type="button"
                  onClick={() => handleToggle(group.id)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-x-3 text-left cursor-pointer group p-0 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50"
                >
                  <div className="flex items-center gap-x-3 flex-1 min-w-0">
                    <div className="w-9 h-9 md:w-10 md:h-10 rounded-full border border-gray-200 dark:border-gray-700 ring-2 ring-gray-100 dark:ring-gray-800 shadow-sm overflow-hidden flex-none bg-white dark:bg-gray-800 flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
                      <Icon size={18} className={group.badgeIconColor} />
                    </div>

                    <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                      <div className="font-semibold text-sm sm:text-base leading-none text-gray-900 dark:text-white flex items-center gap-1.5">
                        <span className="truncate">{group.title}</span>
                        <span
                          className="relative inline-flex items-center justify-center w-3.5 h-3.5 text-gray-400 dark:text-gray-500 flex-none"
                          aria-hidden="true"
                        >
                          <RiArrowRightSLine
                            size={16}
                            className={`absolute transition-all duration-300 ease-out ${
                              isOpen
                                ? 'opacity-0 translate-x-0'
                                : 'opacity-0 translate-x-0 group-hover:opacity-100 group-hover:translate-x-1'
                            }`}
                          />
                          <RiArrowDownSLine
                            size={16}
                            className={`absolute transition-all duration-200 ${
                              isOpen ? 'opacity-100 rotate-180' : 'opacity-0 rotate-0'
                            }`}
                          />
                        </span>
                      </div>
                      <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 truncate">
                        {group.subtitle}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 text-xs tabular-nums text-gray-500 dark:text-gray-400 text-right flex-none">
                    <span>{group.items.length} skills</span>
                  </div>
                </button>

                {/* Expandable MagicUI-style Skill Pills */}
                <div
                  className={`grid transition-[grid-template-rows,opacity,margin] duration-300 ease-out ${
                    isOpen
                      ? 'grid-rows-[1fr] opacity-100 mt-3'
                      : 'grid-rows-[0fr] opacity-0 mt-0'
                  }`}
                  aria-hidden={!isOpen}
                >
                  <div className="overflow-hidden">
                    <div className="pl-12 md:pl-[52px] pb-1 flex flex-wrap gap-2">
                      {group.items.map((item) => {
                        const mapped = SKILL_ICON_MAP[item.name];
                        const ItemIcon = mapped ? mapped.Icon : Icon;
                        const itemColor = mapped ? mapped.color : group.badgeIconColor;
                        return (
                          <div
                            key={item.name}
                            title={item.meta || item.name}
                            className="border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-950 ring-2 ring-gray-200/30 dark:ring-gray-800/60 rounded-xl h-8 w-fit px-3.5 flex items-center gap-2"
                          >
                            <ItemIcon size={15} className={`flex-shrink-0 ${itemColor}`} aria-hidden="true" />
                            <span className="text-gray-900 dark:text-gray-100 text-xs sm:text-sm font-medium whitespace-nowrap">
                              {item.name}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
