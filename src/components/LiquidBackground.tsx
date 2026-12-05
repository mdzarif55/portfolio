"use client";

export function LiquidBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-20 overflow-hidden pointer-events-none select-none print:hidden"
    >
      {/* Subtle architectural mesh grid */}
      <div
        className="absolute inset-0 opacity-[0.32] dark:opacity-[0.16]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(148, 163, 184, 0.28) 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Top-left morphing liquid orb (Cobalt -> Cyan) */}
      <div
        className="absolute -top-32 -left-24 w-[480px] h-[480px] sm:w-[620px] sm:h-[620px] bg-gradient-to-br from-blue-500/20 via-cyan-400/15 to-indigo-500/15 dark:from-blue-600/22 dark:via-cyan-500/15 dark:to-indigo-600/15 blur-3xl animate-liquid-morph"
        style={{ willChange: "border-radius, transform" }}
      />

      {/* Top-right drifting liquid orb (Violet -> Fuchsia) */}
      <div
        className="absolute top-[12%] -right-28 w-[420px] h-[420px] sm:w-[560px] sm:h-[560px] bg-gradient-to-tr from-violet-500/18 via-indigo-400/12 to-sky-400/15 dark:from-violet-600/20 dark:via-purple-500/12 dark:to-blue-500/14 blur-3xl animate-liquid-drift"
        style={{ willChange: "transform" }}
      />

      {/* Mid-page organic emerald/cyan pool */}
      <div
        className="absolute top-[48%] left-1/3 -translate-x-1/2 w-[500px] h-[380px] bg-gradient-to-r from-emerald-400/12 via-teal-400/10 to-blue-500/14 dark:from-emerald-500/12 dark:via-cyan-500/10 dark:to-blue-600/14 blur-3xl animate-liquid-morph"
        style={{ animationDelay: "-5s", willChange: "border-radius" }}
      />

      {/* Bottom ambient pool */}
      <div
        className="absolute -bottom-32 right-1/4 w-[520px] h-[420px] bg-gradient-to-tl from-indigo-500/16 via-blue-500/12 to-cyan-400/14 dark:from-indigo-600/18 dark:via-blue-600/14 dark:to-cyan-500/12 blur-3xl animate-liquid-drift"
        style={{ animationDelay: "-9s", willChange: "transform" }}
      />
    </div>
  );
}
