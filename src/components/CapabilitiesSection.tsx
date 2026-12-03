import { useState } from "react";
import { motion } from "framer-motion";
import { CAPABILITIES, CapabilityGroup } from "../data/portfolio";

function CapabilityCell({
  group,
  index,
}: {
  group: CapabilityGroup;
  index: number;
}) {
  const [coords, setCoords] = useState({ x: 0, y: 0, active: false });

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay: index * 0.05 }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setCoords({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
          active: true,
        });
      }}
      onMouseLeave={() => setCoords((prev) => ({ ...prev, active: false }))}
      className="relative overflow-hidden bg-[#0C0C0F] p-7 transition-colors"
    >
      {/* Subtle radial spotlight following pointer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: coords.active ? 1 : 0,
          background: `radial-gradient(320px circle at ${coords.x}px ${coords.y}px, rgba(139, 124, 255, 0.09), transparent 70%)`,
        }}
      />

      <div className="relative z-10 flex h-full flex-col justify-between">
        <div>
          <div className="flex items-center justify-between">
            <span className="font-mono-tech text-xs text-[#8B7CFF]">
              {group.index}
            </span>
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-zinc-600">
              STACK
            </span>
          </div>

          <h3 className="mt-4 font-display text-lg font-semibold tracking-tight text-zinc-100">
            {group.title}
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-zinc-400">
            {group.focus}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-1.5">
          {group.skills.map((skill) => (
            <span
              key={skill}
              className="rounded-md border border-white/[0.08] bg-[#141418] px-2.5 py-1 font-mono-tech text-[11px] text-zinc-300 transition-colors hover:border-white/[0.18] hover:text-white"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function CapabilitiesSection() {
  return (
    <section id="capabilities" className="border-b border-white/[0.08] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <div className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#8B7CFF]">
            03 / Technical Capabilities
          </div>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-zinc-100 sm:text-4xl">
            Full-stack architecture from{" "}
            <span className="font-serif-editorial text-[1.1em] font-normal italic text-zinc-300">
              UI to production host
            </span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            Every layer required to design, build, secure, and deploy real client systems —
            actively expanding into DevOps and Cloud Computing.
          </p>
        </div>

        {/* Hairline Architectural Bento Matrix */}
        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] md:grid-cols-2 lg:grid-cols-3">
          {CAPABILITIES.map((group, idx) => (
            <CapabilityCell key={group.index} group={group} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
