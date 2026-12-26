import React from 'react';
import { PROJECTS } from '../data/catalog';
import { SafeImage } from './SafeImage';

export const ProjectsSection: React.FC = () => {
  const featured = PROJECTS[0];
  const others = PROJECTS.slice(1);

  return (
    <section id="projects" className="py-16 lg:py-24 bg-white border-b border-[#DCE1DE]">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-[13px] font-medium text-[#0F6A4A] mb-2">
            Completed installations
          </p>
          <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-tight text-[#0F1916] text-balance">
            Documented performance across Pakistani utility grids
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#43504B]">
            Selected residential, healthcare, and industrial deployments engineered to handle summer ambient heat, voltage fluctuations, and extended load-shedding.
          </p>
        </div>

        {/* Featured Project Horizontal Split */}
        <article className="grid grid-cols-1 lg:grid-cols-12 border border-[#DCE1DE] rounded-lg overflow-hidden bg-[#F7F8F7] mb-8">
          <div className="lg:col-span-7 aspect-[16/10] lg:aspect-auto bg-[#EEF1EF] overflow-hidden">
            {featured.image && (
              <SafeImage
                src={featured.image}
                alt={featured.imageAlt || featured.title}
                fallbackTitle={featured.title}
                className="w-full h-full object-cover"
              />
            )}
          </div>
          <div className="lg:col-span-5 p-6 lg:p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs text-[#66736E] font-mono">
                {featured.location} · {featured.utility}
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-[#0F1916]">
                {featured.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#43504B]">
                {featured.challenge}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#0F1916]">
                {featured.outcome}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#DCE1DE] flex items-end justify-between gap-4">
              <div>
                <p className="font-mono text-3xl font-bold text-[#0F6A4A] tabular-nums">
                  {featured.primaryMetric}
                </p>
                <p className="text-xs text-[#43504B] mt-1 max-w-[26ch]">
                  {featured.metricLabel}
                </p>
              </div>
              <div className="text-right text-xs font-mono text-[#66736E] tabular-nums">
                <span className="block text-[#0F1916] font-medium">{featured.systemSize}</span>
                <span className="block mt-0.5">{featured.storageSize}</span>
                <span className="block mt-1">{featured.timeframe}</span>
              </div>
            </div>
          </div>
        </article>

        {/* Secondary Case Studies */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {others.map((project) => (
            <article
              key={project.id}
              className="p-6 lg:p-8 border border-[#DCE1DE] rounded-lg bg-white flex flex-col justify-between"
            >
              <div>
                <p className="text-xs text-[#66736E] font-mono">
                  {project.location} · {project.utility}
                </p>
                <h3 className="mt-2 font-display text-xl font-bold text-[#0F1916]">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#43504B]">
                  {project.challenge}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#0F1916]">
                  {project.outcome}
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-[#EEF1EF] flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="font-mono text-2xl font-bold text-[#0F6A4A] tabular-nums">
                    {project.primaryMetric}
                  </p>
                  <p className="text-xs text-[#43504B] mt-1 max-w-[30ch]">
                    {project.metricLabel}
                  </p>
                </div>
                <div className="text-right text-xs font-mono text-[#66736E] tabular-nums">
                  <span className="block text-[#0F1916] font-medium">{project.systemSize}</span>
                  <span className="block mt-0.5">{project.storageSize}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
