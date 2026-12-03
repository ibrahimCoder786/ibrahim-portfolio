import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowUpRight, CheckCircle2, Layers } from "lucide-react";
import { ProjectItem } from "../data/portfolio";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          <motion.div
            key="modal-panel"
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/[0.12] bg-[#111114] shadow-2xl"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/[0.08] bg-[#111114]/90 px-6 py-4 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <span className="font-mono-tech text-xs text-[#8B7CFF]">
                  CASE STUDY // {project.index}
                </span>
                <span className="text-zinc-600">&bull;</span>
                <span className="font-mono-tech text-xs text-zinc-400">
                  {project.category}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.1] bg-white/[0.03] text-zinc-400 transition-colors hover:border-white/[0.2] hover:text-zinc-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#09090B]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>

              <div className="mt-6 flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3
                    id="modal-project-title"
                    className="font-display text-2xl font-semibold tracking-tight text-zinc-100 sm:text-3xl"
                  >
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {project.summary}
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 font-mono-tech text-[11px] text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  {project.status}
                </span>
              </div>

              <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-white/[0.08] bg-[#0C0C0F] p-5">
                  <div className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-zinc-500">
                    System Scope &amp; Challenge
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                    {project.challenge}
                  </p>
                </div>
                <div className="rounded-xl border border-white/[0.08] bg-[#0C0C0F] p-5">
                  <div className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-zinc-500">
                    Architecture &amp; Stack
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                    {project.architecture}
                  </p>
                </div>
              </div>

              <div className="mt-6 rounded-xl border border-white/[0.08] bg-[#0C0C0F] p-5">
                <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-zinc-500">
                  <Layers className="h-3.5 w-3.5 text-[#8B7CFF]" />
                  Key Deliverables
                </div>
                <ul className="mt-3 space-y-2.5">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-zinc-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#8B7CFF]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6">
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono-tech text-xs text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {project.liveLinks.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {project.liveLinks.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-100 px-4 py-2 text-xs font-medium text-zinc-950 transition-colors hover:bg-white"
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
