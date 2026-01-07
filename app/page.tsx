import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 py-20 overflow-hidden relative">
      {/* Wireframe geometric shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Circle - top left */}
        <svg className="absolute top-[15%] left-[8%] w-20 h-20 opacity-30">
          <circle cx="40" cy="40" r="38" fill="none" stroke="#94A3B8" strokeWidth="1.5" />
        </svg>

        {/* Square - top right, rotated */}
        <svg className="absolute top-[20%] right-[12%] w-14 h-14 rotate-12 opacity-25">
          <rect x="2" y="2" width="52" height="52" fill="none" stroke="#94A3B8" strokeWidth="1.5" />
        </svg>

        {/* Triangle - right side */}
        <svg className="absolute top-[45%] right-[6%] w-16 h-16 opacity-25">
          <polygon points="32,4 60,56 4,56" fill="none" stroke="#94A3B8" strokeWidth="1.5" />
        </svg>

        {/* Large circle - bottom left */}
        <svg className="absolute bottom-[20%] left-[5%] w-28 h-28 opacity-15">
          <circle cx="56" cy="56" r="54" fill="none" stroke="#94A3B8" strokeWidth="1" />
        </svg>

        {/* Small circle - bottom right */}
        <svg className="absolute bottom-[25%] right-[15%] w-10 h-10 opacity-30">
          <circle cx="20" cy="20" r="18" fill="none" stroke="#94A3B8" strokeWidth="1.5" />
        </svg>

        {/* Diamond - left */}
        <svg className="absolute top-[60%] left-[10%] w-12 h-12 rotate-45 opacity-20">
          <rect x="2" y="2" width="44" height="44" fill="none" stroke="#94A3B8" strokeWidth="1.5" />
        </svg>

        {/* Small triangle - top center-right */}
        <svg className="absolute top-[12%] right-[35%] w-8 h-8 opacity-25">
          <polygon points="16,2 30,28 2,28" fill="none" stroke="#94A3B8" strokeWidth="1.5" />
        </svg>
      </div>

      {/* Content - Single unified flow */}
      <div className="relative max-w-2xl mx-auto text-center">
        {/* Company name */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-semibold tracking-tight mb-6">
          TinyTurns.ai
        </h1>

        {/* Vision statement */}
        <p className="text-xl sm:text-2xl text-muted mb-8">
          Making education accessible through AI.
        </p>

        {/* Product info */}
        <p className="text-lg text-muted/80 mb-10 max-w-lg mx-auto">
          Currently building{" "}
          <span className="text-primary font-medium">TinyConcepts.in</span> —
          a learning platform that simplifies complex topics.
        </p>

        {/* CTA */}
        <a
          href="https://tinyconcepts.in"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white font-medium rounded-lg hover:opacity-90 transition-opacity mb-16"
        >
          Check it out
          <ArrowRight className="w-4 h-4" />
        </a>

        {/* Contact */}
        <div className="pt-8">
          <a
            href="mailto:hello@tinyturns.ai"
            className="text-muted hover:text-primary transition-colors"
          >
            hello@tinyturns.ai
          </a>
        </div>
      </div>
    </main>
  );
}
