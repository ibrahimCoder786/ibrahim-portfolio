import { Download, ExternalLink, Printer, FileCheck2 } from "lucide-react";
import { CAPABILITIES, EXPERIENCES, PROFILE, PROJECTS } from "../data/portfolio";

export default function ResumeSection() {
  return (
    <section id="resume" className="border-b border-white/[0.08] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 pb-8 md:flex-row md:items-end no-print">
          <div>
            <div className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#8B7CFF]">
              04 / Curriculum Vitae
            </div>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-zinc-100 sm:text-4xl">
              Verified{" "}
              <span className="font-serif-editorial text-[1.1em] font-normal italic text-zinc-300">
                resume &amp; credentials
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={PROFILE.cvPath}
              download={PROFILE.cvFilename}
              className="inline-flex items-center gap-2 rounded-lg bg-zinc-100 px-4 py-2.5 text-xs font-semibold text-zinc-950 transition-colors hover:bg-white"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download PDF</span>
            </a>
            <a
              href={PROFILE.cvPath}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/[0.12] bg-[#111114] px-4 py-2.5 text-xs font-medium text-zinc-200 transition-colors hover:border-white/[0.24] hover:text-white"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Open PDF</span>
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-lg border border-white/[0.12] bg-[#111114] px-4 py-2.5 text-xs font-medium text-zinc-200 transition-colors hover:border-white/[0.24] hover:text-white"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print</span>
            </button>
          </div>
        </div>

        {/* Framed Document Toolbar + A4 Interactive Sheet */}
        <div className="overflow-hidden rounded-2xl border border-white/[0.1] bg-[#111114] shadow-2xl">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-[#141418] px-5 py-3 no-print">
            <div className="flex items-center gap-2.5">
              <FileCheck2 className="h-4 w-4 text-emerald-400" />
              <span className="font-mono-tech text-xs text-zinc-300">
                {PROFILE.cvFilename}
              </span>
            </div>
            <span className="font-mono-tech text-[11px] text-zinc-500">
              A4 &middot; 1 Page Vector PDF Ready
            </span>
          </div>

          <div className="bg-[#0B0B0E] p-4 sm:p-8 lg:p-10">
            <div
              id="resume-sheet"
              className="mx-auto max-w-[820px] rounded-lg bg-white p-6 text-zinc-900 shadow-xl sm:p-11"
            >
              {/* CV Header */}
              <div className="text-center">
                <h3 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
                  {PROFILE.name}
                </h3>
                <p className="mt-1 text-xs text-zinc-600 sm:text-sm">
                  {PROFILE.role} &bull; {PROFILE.educationShort} &bull;{" "}
                  {PROFILE.location}
                </p>
                <div className="mt-1.5 flex flex-wrap items-center justify-center gap-2 text-xs font-medium text-[#1D6FA5] sm:text-sm">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="hover:underline"
                  >
                    {PROFILE.email}
                  </a>
                  <span className="text-zinc-400">|</span>
                  <a href={PROFILE.phoneHref} className="hover:underline">
                    {PROFILE.phone}
                  </a>
                </div>
              </div>

              {/* Summary */}
              <div className="mt-6">
                <div className="border-b border-zinc-300 pb-1 text-xs font-bold uppercase tracking-wider text-[#1D6FA5]">
                  Professional Summary
                </div>
                <p className="mt-2 text-xs leading-relaxed text-zinc-800 sm:text-[13px]">
                  {PROFILE.summary}
                </p>
              </div>

              {/* Technical Skills */}
              <div className="mt-5">
                <div className="border-b border-zinc-300 pb-1 text-xs font-bold uppercase tracking-wider text-[#1D6FA5]">
                  Technical Skills
                </div>
                <div className="mt-2 space-y-1.5 text-xs sm:text-[13px]">
                  {[
                    ["Front-End", CAPABILITIES[0].skills.join(", ")],
                    ["Back-End", CAPABILITIES[1].skills.join(", ")],
                    ["Databases", CAPABILITIES[2].skills.join(", ")],
                    ["CMS and E-Commerce", CAPABILITIES[3].skills.join(", ")],
                    ["Deployment and Tools", CAPABILITIES[4].skills.join(", ")],
                    ["Additional", CAPABILITIES[5].skills.join(", ")],
                  ].map(([label, val]) => (
                    <div
                      key={label}
                      className="grid grid-cols-1 gap-0.5 sm:grid-cols-[165px_1fr] sm:gap-3"
                    >
                      <span className="font-medium text-zinc-600">{label}</span>
                      <span className="text-zinc-900">{val}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Experience */}
              <div className="mt-5">
                <div className="border-b border-zinc-300 pb-1 text-xs font-bold uppercase tracking-wider text-[#1D6FA5]">
                  Professional Experience
                </div>
                <div className="mt-2.5 space-y-3.5">
                  {EXPERIENCES.map((exp) => (
                    <div key={exp.id}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div className="text-xs sm:text-[13px]">
                          <span className="font-bold text-zinc-900">
                            {exp.role}
                          </span>{" "}
                          <span className="text-zinc-600">
                            | {exp.company}
                            {exp.location && !exp.company.includes(exp.location)
                              ? `, ${exp.location}`
                              : ""}
                          </span>
                        </div>
                        <span className="text-xs italic text-zinc-500">
                          {exp.period}
                        </span>
                      </div>
                      <ul className="mt-1 list-disc space-y-0.5 pl-4 text-xs text-zinc-800 sm:text-[12.5px]">
                        {exp.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Projects */}
              <div className="mt-5">
                <div className="border-b border-zinc-300 pb-1 text-xs font-bold uppercase tracking-wider text-[#1D6FA5]">
                  Projects
                </div>
                <div className="mt-2 space-y-1.5 text-xs sm:text-[12.5px]">
                  {[
                    {
                      name: "Fakhri Traders ERP",
                      stack: "Django / Next.js / Node.js / PostgreSQL",
                      desc: "Inventory, order management and reporting. Live in production.",
                      links: PROJECTS[0].liveLinks,
                    },
                    {
                      name: "Yousufi Traders ERP",
                      stack: "Django / Next.js",
                      desc: "Complete ERP system deployed on a production server.",
                      links: PROJECTS[2].liveLinks,
                    },
                    {
                      name: "MBS Safety Tools POS",
                      stack: "Django / Next.js",
                      desc: "Complete point-of-sale system for a safety equipment business.",
                      links: PROJECTS[3].liveLinks,
                    },
                    {
                      name: "MyThriftKart",
                      stack: "Next.js / WooCommerce",
                      desc: "Custom e-commerce storefront connected to WooCommerce.",
                      links: PROJECTS[1].liveLinks,
                    },
                    {
                      name: "Bluefordge",
                      stack: "Next.js",
                      desc: "Custom e-commerce storefront.",
                      links: PROJECTS[4].liveLinks,
                    },
                    {
                      name: "WordPress Websites",
                      stack: "WordPress / WooCommerce",
                      desc: "Live client sites:",
                      links: PROJECTS[5].liveLinks,
                    },
                  ].map((item) => (
                    <div
                      key={item.name}
                      className="grid grid-cols-1 gap-0.5 sm:grid-cols-[155px_1fr] sm:gap-2"
                    >
                      <span className="font-bold text-zinc-900">
                        {item.name}
                      </span>
                      <div className="text-zinc-800">
                        <span className="mr-1.5 italic text-[#1D6FA5]">
                          {item.stack}
                        </span>
                        <span>{item.desc} </span>
                        {item.links.map((l, i) => (
                          <span key={l.url}>
                            {i > 0 ? ", " : ""}
                            <a
                              href={l.url}
                              target="_blank"
                              rel="noreferrer"
                              className="text-[#1D6FA5] hover:underline"
                            >
                              {l.label}
                            </a>
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Education */}
              <div className="mt-5">
                <div className="border-b border-zinc-300 pb-1 text-xs font-bold uppercase tracking-wider text-[#1D6FA5]">
                  Education
                </div>
                <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2 text-xs sm:text-[13px]">
                  <div>
                    <div className="font-bold text-zinc-900">
                      Bachelor of Science in Computer Science (BSCS)
                    </div>
                    <div className="text-zinc-600">{PROFILE.university}</div>
                  </div>
                  <span className="italic text-zinc-500">
                    Final Year, 8th Semester
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
