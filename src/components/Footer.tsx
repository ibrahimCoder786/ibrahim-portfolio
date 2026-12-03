import { ArrowUp } from "lucide-react";
import { PROFILE } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.08] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
        <div className="font-mono-tech text-xs text-zinc-500">
          &copy; {new Date().getFullYear()} {PROFILE.name}. Built with React, TypeScript
          &amp; Three.js.
        </div>

        <div className="flex items-center gap-6">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="font-mono-tech text-xs text-zinc-400 transition-colors hover:text-zinc-100"
          >
            GitHub
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="font-mono-tech text-xs text-zinc-400 transition-colors hover:text-zinc-100"
          >
            Email
          </a>
          <a
            href="#home"
            className="inline-flex items-center gap-1 rounded-md border border-white/[0.08] bg-[#111114] px-2.5 py-1 font-mono-tech text-[11px] text-zinc-300 transition-colors hover:border-white/[0.2] hover:text-white"
          >
            <span>Top</span>
            <ArrowUp className="h-3 w-3" />
          </a>
        </div>
      </div>
    </footer>
  );
}
