import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { EXPERIENCES, PROFILE } from "../data/portfolio";

export default function ExperienceSection() {
  return (
    <section id="experience" className="border-b border-white/[0.08] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Sticky Rail */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <div className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#8B7CFF]">
                02 / Experience &amp; Education
              </div>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-zinc-100 sm:text-4xl">
                Delivering in{" "}
                <span className="font-serif-editorial text-[1.1em] font-normal italic text-zinc-300">
                  production
                </span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                2+ years shipping custom ERP/POS platforms, headless Next.js commerce
                storefronts, WordPress security recovery, and end-to-end production server
                deployments.
              </p>

              {/* Education Card */}
              <div className="mt-8 rounded-2xl border border-white/[0.08] bg-[#111114] p-6">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.1] bg-[#16161A]">
                    <GraduationCap className="h-4 w-4 text-[#8B7CFF]" />
                  </div>
                  <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5 font-mono-tech text-[11px] text-zinc-300">
                    8th Semester
                  </span>
                </div>
                <div className="mt-4 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-zinc-500">
                  Education
                </div>
                <h3 className="mt-1.5 font-display text-base font-semibold text-zinc-100">
                  Bachelor of Science in Computer Science (BSCS)
                </h3>
                <p className="mt-1 text-sm text-zinc-400">{PROFILE.university}</p>
                <div className="mt-4 border-t border-white/[0.06] pt-3 font-mono-tech text-[11px] text-zinc-500">
                  Final Year Candidate &middot; {PROFILE.location}
                </div>
              </div>
            </div>
          </div>

          {/* Right Chronological Ledger */}
          <div className="lg:col-span-8">
            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {EXPERIENCES.map((exp, idx) => (
                <motion.article
                  key={exp.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  className="group py-7 transition-colors first:pt-6 last:pb-6 sm:px-4 sm:hover:bg-white/[0.015]"
                >
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                    <div>
                      <h3 className="font-display text-lg font-semibold tracking-tight text-zinc-100">
                        {exp.role}
                      </h3>
                      <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-zinc-400">
                        <span className="text-zinc-200">{exp.company}</span>
                        <span className="text-zinc-600">&bull;</span>
                        <span>{exp.location}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5 self-start sm:self-auto">
                      <span className="rounded border border-white/[0.08] bg-[#111114] px-2 py-0.5 font-mono-tech text-[10px] uppercase tracking-wider text-zinc-400">
                        {exp.type}
                      </span>
                      <span className="font-mono-tech text-xs text-zinc-400">
                        {exp.period}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-zinc-400">
                    {exp.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-500 transition-colors group-hover:bg-[#8B7CFF]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
