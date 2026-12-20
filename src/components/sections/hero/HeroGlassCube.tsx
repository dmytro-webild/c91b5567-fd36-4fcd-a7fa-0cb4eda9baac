import { useState } from "react";
import LaserFlow from "@/components/showcase/LaserFlow";
import BlurReveal from "@/components/kit/BlurReveal";
import { Sparkles, Layers, Box, ArrowUpRight, CircleDot } from "lucide-react";

type TitleLine = { text: string };
type Button = { text: string; href: string };

type HeroGlassCubeProps = {
  titleLines?: TitleLine[];
  primaryButton?: Button;
  tag?: string;
  statement?: string;
  label?: string;
  description?: string;
  shape?: string;
  shapeDef?: unknown;
  finish?: "glass" | "metal";
  introDelay?: number;
  className?: string;
};

const FEATURED_OBJECTS = [
  {
    title: "Cast Glass Vase No. 04",
    category: "Small Run Series",
    edition: "Run of 50",
    specs: "Height 280mm • Weight 3.8kg",
    imageSrc: "https://img.b2bpic.net/free-photo/vertical-shot-dried-hydrangeas-isolated-dark-wall_181624-39581.jpg",
    imageAlt: "Vertical shot of dried hydrangeas isolated on a dark wall",
  },
  {
    title: "Pendant Shade Arc",
    category: "Lighting Collection",
    edition: "Edition of 30",
    specs: "Diameter 340mm • Custom tint",
    imageSrc: "https://img.b2bpic.net/free-photo/ornate-lamp-art-nouveau-style_23-2150975517.jpg",
    imageAlt: "Ornate lamp in art nouveau style",
  },
  {
    title: "Solid Glass Weight",
    category: "Desk Objects",
    edition: "Open series",
    specs: "Diameter 110mm • Weight 1.4kg",
    imageSrc: "https://img.b2bpic.net/free-photo/abstract-prism-lights-copy-space_23-2148771724.jpg",
    imageAlt: "Abstract prism and lights copy space",
  },
  {
    title: "Architectural Fluted Slab",
    category: "Custom Commissions",
    edition: "Bespoke mould",
    specs: "Custom dimensions • 38 Shades",
    imageSrc: "https://img.b2bpic.net/free-photo/modern-office-building-facade_158595-5091.jpg",
    imageAlt: "Modern office building facade",
  },
];

export default function HeroGlassCube({
  titleLines = [{ text: "Objects for rooms" }, { text: "that are lived in." }],
  primaryButton = { text: "View objects", href: "#services" },
  tag = "Hand-cast glass",
  statement = "Small runs, heavy glass, quiet form.",
  label = "Lisbon studio",
  description = "We design and cast glass objects in our Lisbon studio. Small runs, solid weight, made to last.",
  className = "",
}: HeroGlassCubeProps) {
  const [activeObjectIndex, setActiveObjectIndex] = useState(0);

  const activeObject = FEATURED_OBJECTS[activeObjectIndex];

  return (
    <section className={`relative isolate min-h-svh w-full overflow-hidden bg-background pt-[5.5rem] pb-[clamp(3rem,6vh,5rem)] text-foreground flex flex-col justify-between ${className}`}>
      {/* Background glow ambiance */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="facet-glow-soft absolute top-0 left-1/2 -translate-x-1/2 h-[500px] w-full max-w-[1200px] opacity-40 blur-3xl" />
        <div className="facet-grain absolute inset-0 opacity-15" />
      </div>

      <div className="w-[var(--container)] mx-auto flex flex-col flex-1">
        {/* Top Header Text Section */}
        <div className="grid grid-cols-1 gap-y-6 lg:grid-cols-12 lg:gap-x-[var(--gap)] lg:items-end mb-8 lg:mb-10">
          <div className="lg:col-span-7 flex flex-col gap-4">
            {tag && (
              <BlurReveal delay={0.1}>
                <div className="inline-flex items-center gap-2">
                  <span className="inline-block size-2 rounded-full bg-[var(--primary-cta)] animate-pulse" />
                  <p className="whitespace-nowrap rounded-full border border-[color-mix(in_srgb,var(--foreground)_22%,transparent)] px-4 py-1.5 text-[length:var(--text-small)] font-medium text-[color-mix(in_srgb,var(--foreground)_80%,transparent)]">
                    {tag}
                  </p>
                  {label && (
                    <span className="text-[length:var(--text-small)] text-[color-mix(in_srgb,var(--foreground)_50%,transparent)] uppercase tracking-wider font-semibold">
                      • {label}
                    </span>
                  )}
                </div>
              </BlurReveal>
            )}

            {titleLines.length > 0 && (
              <BlurReveal delay={0.2} as="h1" className="text-balance text-[length:var(--text-h1)] leading-[0.98] tracking-[-0.035em] font-[family-name:var(--font-heading)]">
                {titleLines.map((line, i) => (
                  <span key={i} className="block">
                    {line.text}
                  </span>
                ))}
              </BlurReveal>
            )}
          </div>

          <div className="lg:col-span-5 flex flex-col gap-4 lg:pb-2">
            {statement && (
              <BlurReveal delay={0.3}>
                <p className="text-[length:var(--text-h3)] leading-[1.25] text-foreground font-medium">
                  {statement}
                </p>
              </BlurReveal>
            )}
            {description && (
              <BlurReveal delay={0.4}>
                <p className="text-[length:var(--text-body)] leading-[1.5] text-[color-mix(in_srgb,var(--foreground)_65%,transparent)]">
                  {description}
                </p>
              </BlurReveal>
            )}
            {primaryButton && (
              <BlurReveal delay={0.5} className="mt-2">
                <a href={primaryButton.href} className="btn-arrow pointer-events-auto group">
                  <span>{primaryButton.text}</span>
                  <div aria-hidden="true" className="btn-arrow-dot">
                    <svg viewBox="0 0 14 14" className="size-3.5">
                      <path d="M4 10 10 4M5.5 4H10v4.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </a>
              </BlurReveal>
            )}
          </div>
        </div>

        {/* LaserFlow Dashboard Section - Full width in page flow */}
        <BlurReveal delay={0.6} className="w-full flex-1 flex flex-col justify-center">
          <LaserFlow
            color="var(--primary-cta)"
            beam={0.5}
            fog={1}
            followPointer={true}
            ariaLabel="Lisbon Glass Studio Dashboard"
            className="w-full py-4"
            surfaceClassName="kit-card rounded-[var(--radius-card)] border border-[color-mix(in_srgb,var(--foreground)_18%,transparent)] bg-[#141412]/95 backdrop-blur-xl p-5 sm:p-7 lg:p-8 shadow-2xl transition-all duration-300"
          >
            {/* Dashboard Control Panel Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-[color-mix(in_srgb,var(--foreground)_12%,transparent)]">
              <div className="flex items-center gap-3">
                <div className="size-9 rounded-full bg-[color-mix(in_srgb,var(--primary-cta)_15%,transparent)] border border-[color-mix(in_srgb,var(--primary-cta)_30%,transparent)] flex items-center justify-center text-[var(--primary-cta)]">
                  <Box className="size-4" />
                </div>
                <div>
                  <h2 className="text-[length:var(--text-small)] font-bold tracking-wider uppercase text-foreground">
                    {label.toUpperCase()} CATALOG DASHBOARD
                  </h2>
                  <p className="text-[length:var(--text-label)] text-[color-mix(in_srgb,var(--foreground)_55%,transparent)]">
                    Hand-Cast Studio Collection & Limited Editions
                  </p>
                </div>
              </div>

              {/* Status Pill & Order Link */}
              <div className="flex items-center gap-3 text-[length:var(--text-label)]">
                <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-background border border-[color-mix(in_srgb,var(--foreground)_12%,transparent)] text-[color-mix(in_srgb,var(--foreground)_80%,transparent)]">
                  <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>STUDIO POURING IN PROGRESS</span>
                </div>
                <a href="#pricing" className="btn-primary min-h-[2.25rem] px-4 text-[length:var(--text-label)]">
                  View Editions & Pricing
                </a>
              </div>
            </div>

            {/* Dashboard Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Active Glass Object Display / Feature Panel */}
              <div className="lg:col-span-7 flex flex-col justify-between gap-6 p-5 sm:p-6 rounded-[var(--radius-card)] bg-background/80 border border-[color-mix(in_srgb,var(--foreground)_10%,transparent)]">
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
                  <div className="relative size-28 sm:size-32 shrink-0 rounded-[var(--radius-image)] overflow-hidden border border-[color-mix(in_srgb,var(--foreground)_15%,transparent)] group bg-black/40">
                    <img
                      src={activeObject.imageSrc}
                      alt={activeObject.imageAlt}
                      className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-[color-mix(in_srgb,var(--primary-cta)_15%,transparent)] text-[var(--primary-cta)] text-[length:var(--text-label)] font-semibold mb-2">
                      <Sparkles className="size-3" /> FEATURED STUDIO PIECE
                    </div>
                    <h3 className="text-[length:var(--text-h2)] font-bold text-foreground truncate">
                      {activeObject.title}
                    </h3>
                    <p className="text-[length:var(--text-small)] text-[color-mix(in_srgb,var(--foreground)_65%,transparent)] mt-1">
                      {activeObject.category} • {activeObject.edition}
                    </p>
                    <p className="text-[length:var(--text-label)] text-[color-mix(in_srgb,var(--foreground)_50%,transparent)] mt-0.5">
                      {activeObject.specs}
                    </p>
                  </div>
                </div>

                {/* Craftsmanship Highlights Bar */}
                <div className="flex flex-col gap-3 pt-2">
                  <div className="flex items-center justify-between text-[length:var(--text-label)] text-[color-mix(in_srgb,var(--foreground)_60%,transparent)] font-mono">
                    <span>MATERIAL SPECIFICATIONS</span>
                    <span>38 COLOUR PALETTE</span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 p-3 bg-background rounded-lg border border-[color-mix(in_srgb,var(--foreground)_10%,transparent)] text-[length:var(--text-label)] text-center">
                    <div>
                      <p className="text-[color-mix(in_srgb,var(--foreground)_50%,transparent)]">Finish</p>
                      <p className="font-semibold text-foreground">Hand-polished</p>
                    </div>
                    <div className="border-x border-[color-mix(in_srgb,var(--foreground)_10%,transparent)]">
                      <p className="text-[color-mix(in_srgb,var(--foreground)_50%,transparent)]">Origin</p>
                      <p className="font-semibold text-foreground">Lisbon Studio</p>
                    </div>
                    <div>
                      <p className="text-[color-mix(in_srgb,var(--foreground)_50%,transparent)]">Edition</p>
                      <p className="font-semibold text-foreground">Numbered</p>
                    </div>
                  </div>

                  {/* Actions Bar */}
                  <div className="flex items-center justify-between pt-2">
                    <a
                      href="#services"
                      className="btn-arrow pointer-events-auto group"
                    >
                      <span>Explore Collection</span>
                      <div aria-hidden="true" className="btn-arrow-dot">
                        <svg viewBox="0 0 14 14" className="size-3.5">
                          <path d="M4 10 10 4M5.5 4H10v4.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </div>
                    </a>

                    <a
                      href="#pricing"
                      className="btn-link"
                    >
                      <span>Inquire Piece</span>
                      <ArrowUpRight className="size-4" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Object Catalog Selector List */}
              <div className="lg:col-span-5 flex flex-col justify-between gap-3 p-5 sm:p-6 rounded-[var(--radius-card)] bg-background/80 border border-[color-mix(in_srgb,var(--foreground)_10%,transparent)]">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-[length:var(--text-small)] font-semibold tracking-wider text-[color-mix(in_srgb,var(--foreground)_75%,transparent)] uppercase flex items-center gap-2">
                      <Layers className="size-4 text-[var(--primary-cta)]" />
                      SELECT OBJECT CATEGORY
                    </h4>
                    <span className="text-[length:var(--text-label)] text-[var(--primary-cta)] font-medium">
                      4 Categories
                    </span>
                  </div>

                  <div className="flex flex-col gap-2">
                    {FEATURED_OBJECTS.map((obj, i) => (
                      <button
                        key={obj.title}
                        onClick={() => setActiveObjectIndex(i)}
                        className={`w-full flex items-center justify-between p-3 rounded-lg border text-left transition-all ${
                          activeObjectIndex === i
                            ? "bg-[color-mix(in_srgb,var(--primary-cta)_12%,transparent)] border-[var(--primary-cta)] text-foreground"
                            : "bg-background/50 border-[color-mix(in_srgb,var(--foreground)_10%,transparent)] hover:border-[color-mix(in_srgb,var(--foreground)_25%,transparent)] text-[color-mix(in_srgb,var(--foreground)_75%,transparent)]"
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className={`size-7 rounded-full flex items-center justify-center text-[length:var(--text-label)] font-bold ${
                            activeObjectIndex === i
                              ? "bg-[var(--primary-cta)] text-black"
                              : "bg-[color-mix(in_srgb,var(--foreground)_10%,transparent)] text-foreground"
                          }`}>
                            0{i + 1}
                          </span>
                          <div className="min-w-0">
                            <p className="text-[length:var(--text-small)] font-semibold truncate">
                              {obj.title}
                            </p>
                            <p className="text-[length:var(--text-label)] text-[color-mix(in_srgb,var(--foreground)_55%,transparent)]">
                              {obj.category}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <CircleDot className={`size-4 ${activeObjectIndex === i ? "text-[var(--primary-cta)]" : "text-muted-foreground/30"}`} />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Studio Quality Guarantee Quick Bar */}
                <div className="pt-3 border-t border-[color-mix(in_srgb,var(--foreground)_10%,transparent)] flex items-center justify-between text-[length:var(--text-label)]">
                  <span className="text-[color-mix(in_srgb,var(--foreground)_60%,transparent)]">CRAFTED IN LISBON:</span>
                  <div className="flex items-center gap-2 font-medium">
                    <span className="text-foreground">Runs of 50</span>
                    <span className="text-[color-mix(in_srgb,var(--foreground)_30%,transparent)]">•</span>
                    <span className="text-[var(--primary-cta)]">38 Colours</span>
                    <span className="text-[color-mix(in_srgb,var(--foreground)_30%,transparent)]">•</span>
                    <span className="text-foreground">Signed</span>
                  </div>
                </div>
              </div>
            </div>
          </LaserFlow>
        </BlurReveal>
      </div>
    </section>
  );
}
