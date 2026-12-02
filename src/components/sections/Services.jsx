import { useState } from 'react';
import {
  RiPlantLine,
  RiDropLine,
  RiTreeLine,
  RiEarthLine,
  RiHomeSmile2Line,
  RiBuilding4Line,
  RiSeedlingLine,
  RiCpuLine,
  RiArrowRightSLine,
  RiArrowDownSLine,
} from 'react-icons/ri';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

const services = [
  {
    icon: RiPlantLine,
    title: 'Master Landscape Design & Execution',
    description: 'Complete landscape transformations combining biophilic principles, hardscape construction, softscape palettes, and specimen plant selections for luxury villas, hospitality, and commercial sites.',
    badge: 'Landscape Architecture',
    color: 'green',
    border: 'border-green-200 dark:border-green-800',
    iconColor: 'text-green-600 dark:text-green-400',
    bg: 'hover:bg-green-50 dark:hover:bg-green-900/20',
  },
  {
    icon: RiDropLine,
    title: 'Smart & Sub-Surface Irrigation Engineering',
    description: 'Hydraulic flow calculations, automated drip and bubbler networks, weather-based smart controllers, and micro-irrigation systems delivering 35% to 40% water savings in arid UAE conditions.',
    badge: 'Water Conservation',
    color: 'blue',
    border: 'border-blue-200 dark:border-blue-800',
    iconColor: 'text-blue-600 dark:text-blue-400',
    bg: 'hover:bg-blue-50 dark:hover:bg-blue-900/20',
  },
  {
    icon: RiTreeLine,
    title: 'Date Palm Plantation & Mature Tree Care',
    description: 'Large-scale date palm installation, root aeration, integrated pest management for Red Palm Weevil prevention, crane-assisted transplanting, and specialized tree surgery.',
    badge: 'Arboriculture',
    color: 'emerald',
    border: 'border-emerald-200 dark:border-emerald-800',
    iconColor: 'text-emerald-600 dark:text-emerald-400',
    bg: 'hover:bg-emerald-50 dark:hover:bg-emerald-900/20',
  },
  {
    icon: RiEarthLine,
    title: 'Soil Health, Agritech & Lite-Soil Substrates',
    description: 'Salinity remediation, soil testing, lightweight substrate integration (Lite-Soil), hydrogel conditioning, and scientific fertigation regimes to support healthy root systems in desert soils.',
    badge: 'Soil Science & R&D',
    color: 'amber',
    border: 'border-amber-200 dark:border-amber-800',
    iconColor: 'text-amber-600 dark:text-amber-400',
    bg: 'hover:bg-amber-50 dark:hover:bg-amber-900/20',
  },
  {
    icon: RiHomeSmile2Line,
    title: 'Villa & Community Landscape Maintenance',
    description: 'Long-term grounds maintenance programs for premier master-planned communities including Al Barari, Dubai Hills, Emirates Hills, and Meadows, covering manicured turf care, IPM, and seasonal planting.',
    badge: 'Estate Management',
    color: 'teal',
    border: 'border-teal-200 dark:border-teal-800',
    iconColor: 'text-teal-600 dark:text-teal-400',
    bg: 'hover:bg-teal-50 dark:hover:bg-teal-900/20',
  },
  {
    icon: RiBuilding4Line,
    title: 'Commercial Biophilic Interiors & Atriums',
    description: 'High-rise residential and corporate interior planting, living vertical walls, ramp planters, and custom architectural planter solutions for iconic towers such as 1JBR Tower at Jumeirah Beach Residence.',
    badge: 'Biophilic Interiors',
    color: 'cyan',
    border: 'border-cyan-200 dark:border-cyan-800',
    iconColor: 'text-cyan-600 dark:text-cyan-400',
    bg: 'hover:bg-cyan-50 dark:hover:bg-cyan-900/20',
  },
  {
    icon: RiSeedlingLine,
    title: 'Greenhouse & Controlled Agriculture Hubs',
    description: 'Turnkey setup and maintenance of climate-controlled research greenhouses, evaporative cooling pads, fogging mist systems, nursery supply pipelines, and urban farming hubs (e.g. DM Warsan).',
    badge: 'Controlled Environment',
    color: 'purple',
    border: 'border-purple-200 dark:border-purple-800',
    iconColor: 'text-purple-600 dark:text-purple-400',
    bg: 'hover:bg-purple-50 dark:hover:bg-purple-900/20',
  },
  {
    icon: RiCpuLine,
    title: 'AI-Powered Estimating & Field Telemetry',
    description: 'Bridging landscape engineering with modern technology: generative AI proposal generators, real-time IoT soil moisture telemetry, and automated BOQ material estimation for contractors.',
    badge: 'Smart Agritech',
    color: 'indigo',
    border: 'border-indigo-200 dark:border-indigo-800',
    iconColor: 'text-indigo-600 dark:text-indigo-400',
    bg: 'hover:bg-indigo-50 dark:hover:bg-indigo-900/20',
  },
];

export default function Services() {
  const { ref, isVisible } = useScrollAnimation();
  const [openTitle, setOpenTitle] = useState(null);

  const handleToggle = (title) => {
    setOpenTitle((prev) => (prev === title ? null : title));
  };

  return (
    <section id="services" className="py-8 sm:py-10 px-6 sm:px-8 bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className={`fade-up ${isVisible ? 'visible' : ''} mb-8`}>
          <h2 className="section-title mb-2">Services I Offer</h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base max-w-2xl">
            Specialized landscape engineering, water conservation systems, and intelligent agritech solutions
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
          {services.map(({ icon: Icon, title, description, badge, iconColor }) => {
            const isOpen = openTitle === title;
            return (
              <div
                key={title}
                className="w-full rounded-xl p-2 transition-colors hover:bg-gray-50/70 dark:hover:bg-gray-900/50"
                data-state={isOpen ? 'open' : 'closed'}
              >
                <button
                  type="button"
                  onClick={() => handleToggle(title)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-x-3 text-left cursor-pointer group p-0 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50"
                >
                  <div className="flex items-center gap-x-3 flex-1 min-w-0">
                    <div className="w-9 h-9 md:w-10 md:h-10 rounded-full border border-gray-200 dark:border-gray-700 ring-2 ring-gray-100 dark:ring-gray-800 shadow-sm overflow-hidden flex-none bg-white dark:bg-gray-800 flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
                      <Icon size={18} className={iconColor} />
                    </div>

                    <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                      <div className="font-semibold text-sm sm:text-base leading-snug text-gray-900 dark:text-white flex items-center gap-1.5">
                        <span className="truncate">{title}</span>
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
                        {badge}
                      </div>
                    </div>
                  </div>
                </button>

                {/* Expandable Description */}
                <div
                  className={`grid transition-[grid-template-rows,opacity,margin] duration-300 ease-out ${
                    isOpen
                      ? 'grid-rows-[1fr] opacity-100 mt-3'
                      : 'grid-rows-[0fr] opacity-0 mt-0'
                  }`}
                  aria-hidden={!isOpen}
                >
                  <div className="overflow-hidden">
                    <p className="pl-12 md:pl-[52px] pb-1 text-gray-600 dark:text-gray-400 text-xs sm:text-sm leading-relaxed">
                      {description}
                    </p>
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
