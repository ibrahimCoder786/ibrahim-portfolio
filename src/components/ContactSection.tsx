import { useState } from "react";
import { ArrowUpRight, Check, Copy, Github, Mail, MapPin, Phone } from "lucide-react";
import { PROFILE } from "../data/portfolio";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="rounded-2xl border border-white/[0.08] bg-[#111114] p-8 sm:p-12">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#8B7CFF]">
                05 / Get In Touch
              </div>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-zinc-100 sm:text-5xl">
                Ready to ship your next{" "}
                <span className="font-serif-editorial text-[1.1em] font-normal italic text-[#C4BCFF]">
                  production system
                </span>
                .
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
                Available for full-stack engineering roles, ERP/POS architecture, and
                custom Next.js or WooCommerce client engagements.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-lg bg-zinc-100 px-5 py-3 text-sm font-medium text-zinc-950 transition-colors hover:bg-white"
              >
                <Mail className="h-4 w-4" />
                <span>Send Email</span>
              </a>
              <a
                href={PROFILE.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/[0.14] bg-[#0C0C0F] px-5 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-white/[0.28] hover:text-white"
              >
                <span>WhatsApp</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-4">
            <button
              type="button"
              onClick={copyEmail}
              className="flex flex-col items-start justify-between bg-[#0C0C0F] p-5 text-left transition-colors hover:bg-[#131318]"
            >
              <div className="flex w-full items-center justify-between text-zinc-500">
                <Mail className="h-4 w-4" />
                {copied ? (
                  <span className="inline-flex items-center gap-1 font-mono-tech text-[11px] text-emerald-400">
                    <Check className="h-3 w-3" /> Copied
                  </span>
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
              </div>
              <div className="mt-4">
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-zinc-500">
                  Email
                </div>
                <div className="mt-1 break-all text-xs font-medium text-zinc-200">
                  {PROFILE.email}
                </div>
              </div>
            </button>

            <a
              href={PROFILE.phoneHref}
              className="flex flex-col items-start justify-between bg-[#0C0C0F] p-5 transition-colors hover:bg-[#131318]"
            >
              <div className="flex w-full items-center justify-between text-zinc-500">
                <Phone className="h-4 w-4" />
                <ArrowUpRight className="h-3.5 w-3.5" />
              </div>
              <div className="mt-4">
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-zinc-500">
                  Phone / WhatsApp
                </div>
                <div className="mt-1 font-mono-tech text-xs font-medium text-zinc-200">
                  {PROFILE.phone}
                </div>
              </div>
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="flex flex-col items-start justify-between bg-[#0C0C0F] p-5 transition-colors hover:bg-[#131318]"
            >
              <div className="flex w-full items-center justify-between text-zinc-500">
                <Github className="h-4 w-4" />
                <ArrowUpRight className="h-3.5 w-3.5" />
              </div>
              <div className="mt-4">
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-zinc-500">
                  GitHub
                </div>
                <div className="mt-1 font-mono-tech text-xs font-medium text-zinc-200">
                  {PROFILE.githubHandle}
                </div>
              </div>
            </a>

            <div className="flex flex-col items-start justify-between bg-[#0C0C0F] p-5">
              <div className="flex w-full items-center justify-between text-zinc-500">
                <MapPin className="h-4 w-4" />
                <span className="font-mono-tech text-[10px] text-emerald-400">
                  {PROFILE.timezone}
                </span>
              </div>
              <div className="mt-4">
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-zinc-500">
                  Location
                </div>
                <div className="mt-1 text-xs font-medium text-zinc-200">
                  {PROFILE.location}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
