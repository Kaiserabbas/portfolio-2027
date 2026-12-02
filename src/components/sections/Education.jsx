import { useState, useRef, useEffect } from 'react';
import {
  RiGraduationCapLine,
  RiMapPinLine,
  RiExternalLinkLine,
  RiShieldCheckLine,
  RiArrowRightSLine,
  RiArrowDownSLine,
} from 'react-icons/ri';
import { education } from '../../data/education';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

function EducationItem({ edu, index, isOpen, onToggle }) {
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
          {/* Circular Institution Icon */}
          <div className="w-9 h-9 md:w-10 md:h-10 rounded-full border border-gray-200 dark:border-gray-700 ring-2 ring-gray-100 dark:ring-gray-800 shadow-sm overflow-hidden flex-none bg-white dark:bg-gray-800 flex items-center justify-center p-1 text-primary-500 dark:text-emerald-400 transition-transform duration-200 group-hover:scale-105">
            {edu.logo ? (
              <img
                src={edu.logo}
                alt={edu.institution}
                className="w-full h-full object-contain rounded-full"
                loading="lazy"
              />
            ) : (
              <RiGraduationCapLine size={18} />
            )}
          </div>

          {/* Institution + Dual Chevron & Degree */}
          <div className="flex-1 min-w-0 flex flex-col gap-0.5">
            <div className="font-semibold text-sm sm:text-base leading-none text-gray-900 dark:text-white flex items-center gap-1.5">
              <span className="truncate">{edu.institution}</span>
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
              {edu.degree}
            </div>
          </div>
        </div>

        {/* Year */}
        <div className="flex items-center gap-1 text-xs tabular-nums text-gray-500 dark:text-gray-400 text-right flex-none">
          <span>{edu.year}</span>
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
          <div className="pl-12 md:pl-[52px] space-y-2.5 pb-1">
            <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
              <RiMapPinLine size={13} className="flex-shrink-0" />
              <span>{edu.location}</span>
            </div>

            <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm leading-relaxed">
              {edu.description}
            </p>

            {edu.credentialUrl && (
              <div className="pt-1">
                <a
                  href={edu.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-500 dark:text-emerald-400 hover:underline"
                >
                  <RiShieldCheckLine size={15} />
                  <span>Verify Credential on Credential.net</span>
                  <RiExternalLinkLine size={13} />
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Education() {
  const { ref, isVisible } = useScrollAnimation();
  const [openId, setOpenId] = useState(null);

  const handleToggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="education"
      className="h-full rounded-2xl border border-emerald-100/90 dark:border-gray-800 bg-gray-50/70 dark:bg-gray-900/80 p-6 sm:p-7 shadow-sm relative overflow-hidden"
    >
      <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-600 via-teal-500 to-sky-500 opacity-80" />
      <div className="w-full">
        <div ref={ref} className={`fade-up ${isVisible ? 'visible' : ''} mb-6`}>
          <h2 className="section-title mb-2">Education</h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">
            Academic foundations and professional development
          </p>
        </div>

        <div className="w-full grid gap-4">
          {education.map((edu, i) => (
            <EducationItem
              key={edu.id}
              edu={edu}
              index={i}
              isOpen={openId === edu.id}
              onToggle={() => handleToggle(edu.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
