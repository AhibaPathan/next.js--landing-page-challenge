"use client";
import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background to-accent/10">
      {/* Subtle grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0ea5e920_1px,transparent_1px),linear-gradient(to_bottom,#0ea5e920_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_110%)]" />

      {/* Radial gradient glow effect */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#0ea5e915_0%,transparent_70%)]" />

      <div className="relative z-10 flex flex-col items-center justify-center px-4 text-center">
        {/* AI Badge */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm text-primary backdrop-blur-sm">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary"></span>
          </span>
          AI-Powered Automation
        </div>

        {/* Main Heading */}
        <h1 className="mb-6 max-w-4xl font-sans text-5xl font-bold leading-tight tracking-tight text-foreground text-balance md:text-6xl lg:text-7xl">
          Drive the Future with{" "}
          <span className="bg-gradient-to-r from-primary via-chart-2 to-primary bg-clip-text text-transparent">
            AutoBotWA
          </span>
        </h1>

        {/* Description */}
        <p className="mb-10 max-w-2xl text-lg leading-relaxed text-muted-foreground text-pretty md:text-xl">
          Revolutionary AI automation solution designed for smart vehicles. Experience seamless integration, intelligent
          control, and next-generation automotive technology.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col items-center gap-4 sm:flex-row">
          <Button
            size="lg"
            className="group relative overflow-hidden bg-primary px-8 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/40 hover:scale-[1.02]"
          >
            <span className="relative z-10">Get Started</span>
            <div className="absolute inset-0 -z-0 bg-gradient-to-r from-chart-2 to-primary opacity-0 transition-opacity group-hover:opacity-100" />
          </Button>

          <Button
            size="lg"
            variant="outline"
            className="border-primary/30 bg-background/50 px-8 text-base font-semibold backdrop-blur-sm transition-all hover:border-primary/60 hover:bg-primary/5 hover:scale-[1.02]"
          >
            Learn More
          </Button>
        </div>

        {/* Decorative elements */}
        <div className="absolute left-1/4 top-1/4 h-64 w-64 rounded-full bg-primary/10 blur-[100px] animate-pulse" />
        <div
          className="absolute right-1/4 bottom-1/4 h-64 w-64 rounded-full bg-chart-2/10 blur-[100px] animate-pulse"
          style={{ animationDelay: "1s" }}
        />
      </div>
    </main>
  )
}
