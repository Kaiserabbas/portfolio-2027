import { useState } from 'react';
import {
  RiZoomInLine,
  RiExternalLinkLine,
  RiAndroidLine,
  RiGlobalLine,
  RiArrowRightSLine,
  RiArrowDownSLine,
} from 'react-icons/ri';
import ProjectModal from '../ui/ProjectModal';

export default function ProjectCard({ project, delay = 0 }) {
  const [showModal, setShowModal] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div
        className="project-card flex flex-col justify-between"
        style={{ animationDelay: `${delay}ms` }}
        data-state={isOpen ? 'open' : 'closed'}
      >
        <div>
          {/* Image (kept as-is, opens modal on click) */}
          <div
            className="relative overflow-hidden bg-gray-100 dark:bg-gray-900 cursor-pointer group"
            onClick={() => setShowModal(true)}
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center shadow-lg">
                <RiZoomInLine className="text-primary-500" size={22} />
              </div>
            </div>

            {/* Quick Live Link Button on top of image */}
            {(project.liveUrl || project.studyUrl) && (
              <a
                href={project.liveUrl || project.studyUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="absolute top-3 right-3 z-10 flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-white/95 dark:bg-gray-900/95 text-primary-500 dark:text-emerald-400 shadow-md hover:bg-primary-500 hover:text-white dark:hover:bg-emerald-500 dark:hover:text-gray-900 transition-all duration-200"
                title={`Open ${project.title} in new tab`}
              >
                <span>{project.studyUrl ? 'Live Study & App' : 'Live App'}</span>
                <RiExternalLinkLine size={13} />
              </a>
            )}
          </div>

          {/* Body: Clickable Title Header + Dropdown Details */}
          <div className="p-4 sm:p-5">
            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-expanded={isOpen}
              className="w-full text-left group/toggle cursor-pointer focus:outline-none"
            >
              <div className="flex items-center justify-between gap-2 flex-wrap mb-2">
                <span className={`${project.sectorClass} text-xs font-semibold px-2.5 py-0.5 rounded-full`}>
                  {project.sectorLabel}
                </span>

                {project.platform === 'both' && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
                    <RiAndroidLine size={12} />
                    <span>Web &amp; Android</span>
                  </span>
                )}
                {project.platform === 'webapp' && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 border border-blue-200 dark:border-blue-800">
                    <RiGlobalLine size={12} />
                    <span>Web App</span>
                  </span>
                )}
              </div>

              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white group-hover/toggle:text-primary-500 transition-colors leading-snug">
                  {project.title}
                </h3>
                <span
                  className="relative inline-flex items-center justify-center w-4 h-4 text-gray-400 dark:text-gray-500 flex-none"
                  aria-hidden="true"
                >
                  <RiArrowRightSLine
                    size={17}
                    className={`absolute transition-all duration-300 ease-out ${
                      isOpen
                        ? 'opacity-0 translate-x-0'
                        : 'opacity-70 translate-x-0 group-hover/toggle:opacity-100 group-hover/toggle:translate-x-1'
                    }`}
                  />
                  <RiArrowDownSLine
                    size={17}
                    className={`absolute transition-all duration-200 ${
                      isOpen ? 'opacity-100 rotate-180' : 'opacity-0 rotate-0'
                    }`}
                  />
                </span>
              </div>
            </button>

            {/* Dropdown Text & Actions */}
            <div
              className={`grid transition-[grid-template-rows,opacity,margin] duration-300 ease-out ${
                isOpen
                  ? 'grid-rows-[1fr] opacity-100 mt-3'
                  : 'grid-rows-[0fr] opacity-0 mt-0'
              }`}
              aria-hidden={!isOpen}
            >
              <div className="overflow-hidden">
                <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm mb-3 leading-relaxed">
                  {project.description}
                </p>

                {/* Quick meta */}
                <div className="space-y-1 text-xs text-gray-500 dark:text-gray-400 mb-3">
                  <p><span className="font-semibold text-gray-700 dark:text-gray-300">Client:</span> {project.client}</p>
                  <p><span className="font-semibold text-gray-700 dark:text-gray-300">Result:</span> {project.result}</p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {project.tags.slice(0, 3).map(tag => (
                    <span key={tag} className={`${project.tagClass} text-xs`}>{tag}</span>
                  ))}
                  {project.tags.length > 3 && (
                    <span className="inline-block px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 rounded text-xs">
                      +{project.tags.length - 3} more
                    </span>
                  )}
                </div>

                {/* Action Button(s) */}
                {(project.liveUrl || project.studyUrl) ? (
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setShowModal(true)}
                      className="w-full py-2 text-xs font-semibold rounded-lg border-2 border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:border-primary-500 hover:text-primary-500 dark:hover:border-primary-500 dark:hover:text-primary-500 transition-all duration-200"
                    >
                      Details
                    </button>
                    <a
                      href={project.liveUrl || project.studyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cta-btn text-xs py-2 px-3 justify-center text-center"
                    >
                      <span>{project.studyUrl ? 'Open Study' : 'Open App'}</span>
                      <RiExternalLinkLine size={13} className="flex-shrink-0" />
                    </a>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowModal(true)}
                    className="mt-1 w-full py-2 text-xs font-semibold rounded-lg border-2 border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-300 hover:border-primary-500 hover:text-primary-500 dark:hover:border-primary-500 dark:hover:text-primary-500 transition-all duration-200"
                  >
                    View Full Case Study →
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {showModal && (
        <ProjectModal project={project} onClose={() => setShowModal(false)} />
      )}
    </>
  );
}
