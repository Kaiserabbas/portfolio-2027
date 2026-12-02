import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  RiMedalLine, RiAwardLine, RiLeafLine, RiShieldLine,
  RiGraduationCapLine, RiIdCardLine, RiBriefcaseLine,
  RiCodeSSlashLine, RiExternalLinkLine, RiVerifiedBadgeFill,
  RiEyeLine, RiCloseLine, RiArrowRightLine,
  RiArrowRightSLine, RiArrowDownSLine,
} from 'react-icons/ri';
import { certifications } from '../../data/certifications';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

const iconMap = {
  code: RiCodeSSlashLine,
  certificate: RiMedalLine,
  award: RiAwardLine,
  leaf: RiLeafLine,
  shield: RiShieldLine,
  graduation: RiGraduationCapLine,
  'id-card': RiIdCardLine,
  briefcase: RiBriefcaseLine,
};

export default function Certifications() {
  const { ref, isVisible } = useScrollAnimation();
  const [activeTab, setActiveTab] = useState('all');
  const [openId, setOpenId] = useState(null);
  const [activeModalCert, setActiveModalCert] = useState(null);

  const filteredCerts = certifications.filter((cert) => {
    if (activeTab === 'all') return true;
    if (activeTab === 'software') return cert.category === 'software';
    if (activeTab === 'engineering') return cert.category !== 'software';
    return true;
  });

  const handleToggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="certifications" className="py-12 sm:py-14 px-4 bg-white dark:bg-gray-950">
      <div className="max-w-4xl mx-auto">
        <div ref={ref} className={`fade-up ${isVisible ? 'visible' : ''} mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4`}>
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60 mb-3">
              <RiVerifiedBadgeFill size={14} />
              <span>Verified Qualifications</span>
            </div>
            <h2 className="section-title mb-2">Certifications &amp; Credentials</h2>
            <p className="text-gray-600 dark:text-gray-400 text-base sm:text-lg">
              Software engineering credentials verified on Credential.net and specialized industry training
            </p>
          </div>

          <Link
            to="/credentials"
            className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 dark:text-emerald-400 hover:text-emerald-900 dark:hover:text-emerald-300 transition group self-start md:self-auto flex-shrink-0"
          >
            <span>View Full Gallery</span>
            <RiArrowRightLine size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Tab Filters */}
        <div className="flex flex-wrap gap-2 mb-6">
          <button
            onClick={() => { setActiveTab('all'); setOpenId(null); }}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition ${
              activeTab === 'all'
                ? 'bg-gradient-to-r from-emerald-700 to-teal-600 text-white shadow-sm'
                : 'bg-gray-100 dark:bg-gray-900 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-800'
            }`}
          >
            All Credentials ({certifications.length})
          </button>
          <button
            onClick={() => { setActiveTab('software'); setOpenId(null); }}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition ${
              activeTab === 'software'
                ? 'bg-gradient-to-r from-emerald-700 to-teal-600 text-white shadow-sm'
                : 'bg-gray-100 dark:bg-gray-900 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-800'
            }`}
          >
            Software Development ({certifications.filter(c => c.category === 'software').length})
          </button>
          <button
            onClick={() => { setActiveTab('engineering'); setOpenId(null); }}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition ${
              activeTab === 'engineering'
                ? 'bg-gradient-to-r from-emerald-700 to-teal-600 text-white shadow-sm'
                : 'bg-gray-100 dark:bg-gray-900 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-800'
            }`}
          >
            Engineering &amp; Training ({certifications.filter(c => c.category !== 'software').length})
          </button>
        </div>

        {/* Collapsible Certifications List */}
        <div className="w-full grid gap-5">
          {filteredCerts.map((cert) => {
            const Icon = iconMap[cert.icon] || RiMedalLine;
            const isSoftware = cert.category === 'software';
            const isOpen = openId === cert.id;

            return (
              <div
                key={cert.id}
                className="w-full"
                data-state={isOpen ? 'open' : 'closed'}
              >
                <button
                  type="button"
                  onClick={() => handleToggle(cert.id)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-x-3 text-left cursor-pointer group p-0 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50"
                >
                  <div className="flex items-center gap-x-3 flex-1 min-w-0">
                    {/* Circular Icon */}
                    <div
                      className={`w-9 h-9 md:w-10 md:h-10 rounded-full border border-gray-200 dark:border-gray-700 ring-2 ring-gray-100 dark:ring-gray-800 shadow-sm overflow-hidden flex-none bg-white dark:bg-gray-800 flex items-center justify-center transition-transform duration-200 group-hover:scale-105 ${
                        isSoftware
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-orange-500 dark:text-orange-400'
                      }`}
                    >
                      <Icon size={18} />
                    </div>

                    {/* Title + Dual Chevron & Issuer */}
                    <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                      <div className="font-semibold text-sm sm:text-base leading-none text-gray-900 dark:text-white flex items-center gap-1.5">
                        <span className="truncate">{cert.title}</span>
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
                        {cert.issuer || (isSoftware ? 'Microverse' : 'Verified')}
                      </div>
                    </div>
                  </div>

                  {/* Year */}
                  <div className="flex items-center gap-1 text-xs tabular-nums text-gray-500 dark:text-gray-400 text-right flex-none">
                    <span>{cert.year}</span>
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
                      <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm leading-relaxed">
                        {cert.description}
                      </p>
                      {cert.detail && (
                        <p className="text-xs text-gray-400 dark:text-gray-500 font-mono">
                          {cert.detail}
                        </p>
                      )}

                      <div className="flex flex-wrap items-center gap-4 pt-1">
                        {cert.link && (
                          <a
                            href={cert.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
                          >
                            <RiVerifiedBadgeFill size={14} />
                            <span>Verify on Credential.net</span>
                            <RiExternalLinkLine size={12} />
                          </a>
                        )}

                        {cert.imageUrl && (
                          <button
                            type="button"
                            onClick={() => setActiveModalCert(cert)}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition"
                          >
                            <RiEyeLine size={14} />
                            <span>Preview Certificate</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Modal for certificate preview */}
      {activeModalCert && (
        <div
          className="fixed inset-0 z-50 bg-gray-950/80 backdrop-blur-sm flex items-center justify-center p-4 animate-[fadeIn_0.2s_ease-out]"
          onClick={() => setActiveModalCert(null)}
        >
          <div
            className="bg-white dark:bg-gray-900 rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl border border-gray-200 dark:border-gray-800 max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 sm:p-5 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5 min-w-0">
                <RiVerifiedBadgeFill className="text-emerald-600 dark:text-emerald-400 flex-shrink-0" size={20} />
                <div className="min-w-0">
                  <h3 className="font-bold text-gray-900 dark:text-white text-base truncate">
                    {activeModalCert.title}
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {activeModalCert.issuer} · {activeModalCert.issueDate || activeModalCert.year}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setActiveModalCert(null)}
                className="w-9 h-9 flex items-center justify-center rounded-xl text-gray-500 hover:text-gray-900 dark:hover:text-white bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition"
                aria-label="Close modal"
              >
                <RiCloseLine size={20} />
              </button>
            </div>

            <div className="p-4 sm:p-6 overflow-y-auto flex-1 flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-950">
              {activeModalCert.imageUrl && (
                <img
                  src={activeModalCert.imageUrl}
                  alt={activeModalCert.title}
                  className="max-h-[60vh] max-w-full object-contain rounded-xl shadow-lg border border-gray-200 dark:border-gray-800"
                />
              )}
              <div className="mt-4 text-center">
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
                  {activeModalCert.description}
                </p>
                <p className="text-2xs sm:text-xs font-mono text-gray-400 mt-1">
                  {activeModalCert.detail}
                </p>
              </div>
            </div>

            <div className="p-4 sm:p-5 border-t border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 flex items-center justify-end gap-3 flex-wrap">
              <button
                onClick={() => setActiveModalCert(null)}
                className="px-5 py-2.5 rounded-xl text-xs font-semibold text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
              >
                Close
              </button>
              {activeModalCert.link && (
                <a
                  href={activeModalCert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-emerald-700 to-teal-600 hover:from-emerald-800 hover:to-teal-700 transition shadow-sm"
                >
                  <span>Open Official Credential on Credential.net</span>
                  <RiExternalLinkLine size={15} />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
