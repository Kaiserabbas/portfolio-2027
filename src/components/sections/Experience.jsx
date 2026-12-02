import { useRef, useEffect, useState } from 'react';
import {
  RiMapPinLine,
  RiCheckboxCircleLine,
  RiArrowRightSLine,
  RiArrowDownSLine,
  RiBriefcaseLine,
} from 'react-icons/ri';
import { experiences } from '../../data/experience';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

function ExperienceItem({ exp, index, isOpen, onToggle }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visible');
          observer.unobserve(el);
        }
      },
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const imageSrc =
    exp.image && !exp.image.startsWith('http') && !exp.image.startsWith('/')
      ? `/${exp.image}`
      : exp.image;

  return (
    <div
      ref={ref}
      className="fade-up w-full"
      style={{ transitionDelay: `${index * 60}ms` }}
      data-state={isOpen ? 'open' : 'closed'}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full flex items-center justify-between gap-x-3 text-left cursor-pointer group p-0 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50"
      >
        <div className="flex items-center gap-x-3 flex-1 min-w-0">
          {/* Circular Company/Project Icon */}
          <div className="w-9 h-9 md:w-10 md:h-10 rounded-full border border-gray-200 dark:border-gray-700 ring-2 ring-gray-100 dark:ring-gray-800 shadow-sm overflow-hidden flex-none bg-white dark:bg-gray-800 flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
            {imageSrc ? (
              <img
                src={imageSrc}
                alt={exp.company}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            ) : (
              <RiBriefcaseLine className="w-4 h-4 text-primary-500" />
            )}
          </div>

          {/* Company Name + Dual Chevron & Role */}
          <div className="flex-1 min-w-0 flex flex-col gap-0.5">
            <div className="font-semibold text-sm sm:text-base leading-none text-gray-900 dark:text-white flex items-center gap-1.5">
              <span className="truncate">{exp.company}</span>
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
              {exp.title}
            </div>
          </div>
        </div>

        {/* Date Range */}
        <div className="flex items-center gap-1 text-xs tabular-nums text-gray-500 dark:text-gray-400 text-right flex-none">
          <span>{exp.period}</span>
        </div>
      </button>

      {/* Expandable Details */}
      <div
        className={`grid transition-[grid-template-rows,opacity,margin] duration-300 ease-out ${
          isOpen
            ? 'grid-rows-[1fr] opacity-100 mt-3'
            : 'grid-rows-[0fr] opacity-0 mt-0'
        }`}
        aria-hidden={!isOpen}
      >
        <div className="overflow-hidden">
          <div className="pl-12 md:pl-[52px] space-y-3 pb-1">
            {/* Location */}
            <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
              <RiMapPinLine size={13} className="flex-shrink-0" />
              <span>{exp.location}</span>
            </div>

            {/* Description */}
            <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm leading-relaxed">
              {exp.description}
            </p>

            {/* Highlights */}
            {exp.highlights && exp.highlights.length > 0 && (
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-1.5">
                  Key Projects
                </p>
                <ul className="space-y-1">
                  {exp.highlights.map((hl) => (
                    <li
                      key={hl}
                      className="flex items-start gap-2 text-xs sm:text-sm text-gray-700 dark:text-gray-300"
                    >
                      <RiCheckboxCircleLine
                        size={15}
                        className="text-primary-500 flex-shrink-0 mt-0.5"
                      />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Tags */}
            {exp.tags && exp.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {exp.tags.map((tag, j) => (
                  <span
                    key={tag}
                    className={exp.tagTypes[j] === 'tech' ? 'tag-blue' : 'tag-green'}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Experience() {
  const { ref, isVisible } = useScrollAnimation();
  const [openId, setOpenId] = useState(null);

  const handleToggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="experience"
      className="h-full rounded-2xl border border-emerald-100/90 dark:border-gray-800 bg-white/90 dark:bg-gray-900/80 p-6 sm:p-7 shadow-sm relative overflow-hidden"
    >
      <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-600 via-teal-500 to-sky-500 opacity-80" />
      <div className="w-full">
        <div ref={ref} className={`fade-up ${isVisible ? 'visible' : ''} mb-6`}>
          <h2 className="section-title mb-2">Work Experience</h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">
            20+ years delivering landmark landscape projects across the UAE &amp; beyond
          </p>
        </div>

        <div className="w-full grid gap-4">
          {experiences.map((exp, i) => (
            <ExperienceItem
              key={exp.id}
              exp={exp}
              index={i}
              isOpen={openId === exp.id}
              onToggle={() => handleToggle(exp.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
