import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SvsrMonogram } from "@/components/SvsrMonogram";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-architectural-dark text-[#f4f4f0] flex flex-col justify-between p-6 md:p-12">
      <header className="flex items-center justify-between border-b border-[#f4f4f0]/12 pb-6">
        <Link
          href="/"
          className="inline-flex items-center gap-3 group focus:outline-none"
        >
          <SvsrMonogram size="sm" />
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#9e9e98] group-hover:text-[#f4f4f0] transition-colors">
            Shaurya Veer Singh Rohta
          </span>
        </Link>
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#9e9e98]">
          Error / 404
        </span>
      </header>

      <div className="max-w-3xl my-auto py-20">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#9e9e98] mb-6">
          Route Not Found
        </p>
        <h1 className="font-display text-6xl sm:text-8xl font-bold tracking-tight leading-none mb-6">
          404
        </h1>
        <p className="text-lg sm:text-xl text-[#9e9e98] max-w-xl leading-relaxed mb-10">
          The page you are looking for does not exist or has been moved. Return
          to the main portfolio to explore projects, skills, and background.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-3 px-6 py-3.5 bg-[#f4f4f0] text-[#0c0c0b] font-mono text-xs uppercase tracking-[0.18em] font-medium hover:bg-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Portfolio
        </Link>
      </div>

      <footer className="border-t border-[#f4f4f0]/12 pt-6 flex items-center justify-between font-mono text-xs text-[#9e9e98]">
        <span>SVSR · Portfolio</span>
        <span>Status 404</span>
      </footer>
    </main>
  );
}
