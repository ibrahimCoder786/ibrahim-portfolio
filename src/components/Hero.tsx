import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, FileText } from "lucide-react";
import HeroCanvas from "./HeroCanvas";
import { HERO_METRICS, PROFILE } from "../data/portfolio";

export default function Hero() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-white/[0.08] pt-28 pb-16 sm:pt-36 sm:pb-24"
    >
      {/* Subtle top studio radial wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-[radial-gradient(ellipse_70%_55%_at_65%_20%,rgba(139,124,255,0.09),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-white/[0.08] bg-[#111114] px-3.5 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#8B7CFF]" />
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-zinc-300">
                {PROFILE.role} &middot; {PROFILE.location}
              </span>
            </div>

            <h1 className="font-display text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-zinc-100 sm:text-5xl lg:text-[3.75rem]">
              Engineering production{" "}
              <span className="font-serif-editorial text-[1.12em] font-normal italic text-[#C4BCFF]">
                ERP systems
              </span>{" "}
              &amp; modern web commerce.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-[17px]">
              I&apos;m <span className="text-zinc-200 font-medium">{PROFILE.name}</span>, a
              full-stack developer with 2+ years of experience shipping Django &amp; Next.js
              platforms, custom e-commerce storefronts, and end-to-end production deployments.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-lg bg-zinc-100 px-5 py-2.5 text-sm font-medium text-zinc-950 transition-all hover:bg-white"
              >
                <span>Selected Work</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href="#resume"
                className="inline-flex items-center gap-2 rounded-lg border border-white/[0.12] bg-[#111114] px-5 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-white/[0.24] hover:text-white"
              >
                <FileText className="h-4 w-4 text-zinc-400" />
                <span>View CV</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-transparent px-4 py-2.5 font-mono-tech text-xs text-zinc-400 transition-colors hover:border-white/[0.16] hover:text-zinc-200"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copied email</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>{PROFILE.email}</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>

          {/* Right Three.js Architectural Sculpture */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative h-[340px] sm:h-[420px] lg:col-span-5 lg:h-[480px]"
          >
            <div className="absolute inset-0 rounded-2xl border border-white/[0.06] bg-[#111114]/40 backdrop-blur-[2px]">
              <HeroCanvas />
              <div className="pointer-events-none absolute inset-x-4 bottom-4 flex items-center justify-between border-t border-white/[0.07] pt-3 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-zinc-500">
                <span>SYS.MODEL // THREE.JS</span>
                <span>DJANGO · NEXT.JS · POSTGRES</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Hairline Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 grid grid-cols-2 overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.08] gap-px md:grid-cols-4"
        >
          {HERO_METRICS.map((metric) => (
            <div key={metric.label} className="bg-[#0C0C0F] px-5 py-5 sm:px-6">
              <div className="font-display text-2xl font-semibold tracking-tight text-zinc-100 sm:text-3xl">
                {metric.value}
              </div>
              <div className="mt-1 text-xs font-medium text-zinc-300">
                {metric.label}
              </div>
              <div className="mt-0.5 font-mono-tech text-[11px] text-zinc-500">
                {metric.detail}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
