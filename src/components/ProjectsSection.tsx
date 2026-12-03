import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Layers3 } from "lucide-react";
import { PROJECTS, ProjectCategory, ProjectItem } from "../data/portfolio";
import ProjectModal from "./ProjectModal";

type FilterOption = "All" | ProjectCategory;

const FILTERS: FilterOption[] = ["All", "ERP & POS", "E-Commerce", "WordPress"];

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filtered = useMemo(() => {
    if (activeFilter === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  const flagship = useMemo(() => {
    if (activeFilter !== "All") return [];
    return filtered.filter((p) => p.featured);
  }, [activeFilter, filtered]);

  const gridItems = useMemo(() => {
    if (activeFilter !== "All") return filtered;
    return filtered.filter((p) => !p.featured);
  }, [activeFilter, filtered]);

  return (
    <section id="work" className="border-b border-white/[0.08] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        {/* Editorial Header + Filter Bar */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-8 md:flex-row md:items-end">
          <div>
            <div className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#8B7CFF]">
              01 / Selected Work
            </div>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-zinc-100 sm:text-4xl">
              Production systems &amp; live{" "}
              <span className="font-serif-editorial text-[1.1em] font-normal italic text-zinc-300">
                commerce builds
              </span>
            </h2>
          </div>

          <div
            className="inline-flex flex-wrap gap-1 rounded-xl border border-white/[0.08] bg-[#111114] p-1"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {FILTERS.map((filter) => {
              const isSelected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(filter)}
                  className={`relative rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    isSelected ? "text-zinc-950" : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-zinc-100"
                    />
                  )}
                  <span className="relative z-10">{filter}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Flagship Asymmetric Feature Cards */}
        {flagship.length > 0 && (
          <div className="mt-12 space-y-10">
            {flagship.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className="group grid grid-cols-1 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111114] transition-colors hover:border-white/[0.16] lg:grid-cols-12"
              >
                <div
                  className={`relative overflow-hidden bg-[#09090B] lg:col-span-7 ${
                    idx % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <img
                    src={project.image}
                    alt={`${project.title} interface showcase`}
                    className="aspect-[16/10] h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    loading="lazy"
                  />
                </div>

                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono-tech text-xs text-zinc-500">
                        {project.index} &mdash; {project.category}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono-tech text-[11px] text-emerald-300">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        {project.status}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-zinc-100">
                      {project.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                      {project.summary}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-white/[0.06] pt-4 text-xs text-zinc-300">
                      {project.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#8B7CFF]" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono-tech text-[11px] text-zinc-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.14] bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-zinc-100 transition-colors hover:border-white/[0.28] hover:bg-white/[0.08]"
                      >
                        <Layers3 className="h-3.5 w-3.5 text-[#8B7CFF]" />
                        <span>Case Study</span>
                      </button>

                      {project.liveLinks.map((link) => (
                        <a
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg bg-zinc-100 px-3.5 py-2 text-xs font-medium text-zinc-950 transition-colors hover:bg-white"
                        >
                          <span>{link.label}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}

        {/* Two-Column Project Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {gridItems.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111114] transition-colors hover:border-white/[0.16]"
            >
              <div className="overflow-hidden border-b border-white/[0.06] bg-[#09090B]">
                <img
                  src={project.image}
                  alt={`${project.title} interface showcase`}
                  className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  loading="lazy"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-xs text-zinc-500">
                      {project.index} &mdash; {project.category}
                    </span>
                    <span className="font-mono-tech text-[11px] text-emerald-300">
                      {project.status}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-zinc-100">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-6">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono-tech text-[11px] text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-white/[0.06] pt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.12] bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-zinc-100 transition-colors hover:border-white/[0.24] hover:bg-white/[0.08]"
                    >
                      <Layers3 className="h-3.5 w-3.5 text-[#8B7CFF]" />
                      <span>Inspect Architecture</span>
                    </button>

                    {project.liveLinks.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg border border-white/[0.12] px-3 py-1.5 font-mono-tech text-[11px] text-zinc-200 transition-colors hover:border-white/[0.3] hover:bg-white/[0.06]"
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
