import { ArrowUp, ArrowUpRight, Download, Github, Mail, Phone } from "lucide-react";
import { PROFILE } from "../data/portfolio";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Selected Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Resume", href: "#resume" },
  { label: "Contact", href: "#contact" },
];

const LIVE_DEPLOYMENTS = [
  { label: "MyThriftKart", url: "https://mythriftkart.com" },
  { label: "Bluefordge", url: "https://bluefordgellc.com" },
  { label: "MBS Safety Tools", url: "https://mbssafetytools.com" },
  { label: "Henna Station", url: "https://hennastationbymunira.com" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#070709]">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-10 py-14 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <a
              href="#home"
              className="inline-flex items-center gap-3 text-sm font-medium tracking-tight text-zinc-100"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] bg-[#111114] font-display text-xs font-semibold tracking-tight text-zinc-100">
                {PROFILE.monogram}
                <span className="text-[#8B7CFF]">.</span>
              </span>
              <div>
                <div className="font-display text-sm font-semibold text-zinc-100">
                  {PROFILE.name}
                </div>
                <div className="text-xs text-zinc-500">{PROFILE.role}</div>
              </div>
            </a>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-400">
              Building production ERP &amp; POS systems, custom Next.js e-commerce
              storefronts, and scalable web applications.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-[#111114] px-3 py-1 text-xs text-zinc-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span>Available for opportunities &middot; Karachi, PK</span>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-zinc-500">
              Navigation
            </div>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-zinc-400 transition-colors hover:text-zinc-100"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Live Deployments Column */}
          <div className="lg:col-span-2">
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-zinc-500">
              Live Work
            </div>
            <ul className="mt-4 space-y-2.5">
              {LIVE_DEPLOYMENTS.map((site) => (
                <li key={site.url}>
                  <a
                    href={site.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-1 text-sm text-zinc-400 transition-colors hover:text-zinc-100"
                  >
                    <span>{site.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact Column */}
          <div className="lg:col-span-3">
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-zinc-500">
              Direct Contact
            </div>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 text-sm text-zinc-300 transition-colors hover:text-white"
                >
                  <Mail className="h-3.5 w-3.5 text-zinc-500" />
                  <span className="break-all">{PROFILE.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.phoneHref}
                  className="inline-flex items-center gap-2 font-mono-tech text-xs text-zinc-300 transition-colors hover:text-white"
                >
                  <Phone className="h-3.5 w-3.5 text-zinc-500" />
                  <span>{PROFILE.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 font-mono-tech text-xs text-zinc-300 transition-colors hover:text-white"
                >
                  <Github className="h-3.5 w-3.5 text-zinc-500" />
                  <span>{PROFILE.githubHandle}</span>
                </a>
              </li>
              <li className="pt-1">
                <a
                  href={PROFILE.cvPath}
                  download={PROFILE.cvFilename}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.12] bg-[#111114] px-3.5 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-white/[0.25] hover:text-white"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download CV (PDF)</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Utility Bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] py-6 sm:flex-row">
          <div className="text-xs text-zinc-500">
            &copy; {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
          </div>

          <div className="flex items-center gap-5">
            <span className="font-mono-tech text-xs text-zinc-500">
              {PROFILE.location} ({PROFILE.timezone})
            </span>
            <a
              href="#home"
              className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.08] bg-[#111114] px-3 py-1.5 text-xs text-zinc-300 transition-colors hover:border-white/[0.22] hover:text-white"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
