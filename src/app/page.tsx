"use client";

import { useState, useEffect } from "react";

const APPS = [
  { name: "YouTube", color: "#FF0000", icon: "▶" },
  { name: "WhatsApp", color: "#25D366", icon: "💬" },
  { name: "Maps", color: "#4285F4", icon: "📍" },
  { name: "Instagram", color: "#E1306C", icon: "📷" },
  { name: "Spotify", color: "#1DB954", icon: "🎵" },
  { name: "Uber", color: "#000000", icon: "🚗" },
  { name: "Gmail", color: "#EA4335", icon: "✉" },
  { name: "Chrome", color: "#4285F4", icon: "🌐" },
  { name: "Wolt", color: "#009DE0", icon: "🍔" },
  { name: "Phone", color: "#34C759", icon: "📞" },
  { name: "Settings", color: "#8E8E93", icon: "⚙" },
];

const DEMO_COMMANDS = [
  '"Hey, play Lo-Fi beats on Spotify"',
  '"Send mom a WhatsApp — running 10 min late"',
  '"Find the nearest sushi place and get me an Uber"',
  '"Search YouTube for Next.js tutorials"',
  '"Navigate home on Google Maps"',
  '"Set my phone to silent mode"',
  '"Order from that Thai place on Wolt"',
];

function useTypewriter(texts: string[], typingSpeed = 50, pause = 2500) {
  const [display, setDisplay] = useState("");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const text = texts[index];
    let charIdx = 0;
    let deleting = false;
    let timeout: NodeJS.Timeout;

    const tick = () => {
      if (!deleting) {
        setDisplay(text.slice(0, charIdx + 1));
        charIdx++;
        if (charIdx >= text.length) {
          deleting = true;
          timeout = setTimeout(tick, pause);
          return;
        }
        timeout = setTimeout(tick, typingSpeed);
      } else {
        setDisplay(text.slice(0, charIdx));
        charIdx--;
        if (charIdx < 0) {
          setIndex((i) => (i + 1) % texts.length);
          return;
        }
        timeout = setTimeout(tick, typingSpeed / 2);
      }
    };

    timeout = setTimeout(tick, 300);
    return () => clearTimeout(timeout);
  }, [index, texts, typingSpeed, pause]);

  return display;
}

function HeroSection() {
  const command = useTypewriter(DEMO_COMMANDS);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_#1a0533_0%,_#000_60%)]" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-[120px]" />
      <div className="absolute top-1/3 left-1/3 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[100px]" />

      <div className="relative z-10 text-center max-w-4xl mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-8 text-sm text-gray-400">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          Android prototype live
        </div>

        {/* Headline */}
        <h1 className="text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight mb-2">
          <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent">
            Mo
          </span>
          <span className="text-white">APPS</span>
        </h1>
        <p className="text-lg sm:text-xl text-gray-500 font-medium mb-6 tracking-wide">
          Mother of All Apps
        </p>
        <p className="text-xl sm:text-2xl lg:text-3xl text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed">
          One AI agent that controls{" "}
          <span className="text-white font-semibold">every app</span> on your
          phone. Just speak.
        </p>

        {/* Typewriter command demo */}
        <div className="relative mx-auto max-w-xl mb-12">
          <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl px-6 py-4 backdrop-blur-sm">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center shrink-0 shadow-lg shadow-red-500/20">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="white"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z" />
                <path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z" />
              </svg>
            </div>
            <span className="text-gray-300 text-left text-lg">
              {command}
              <span className="animate-pulse text-purple-400">|</span>
            </span>
          </div>
        </div>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#features"
            className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold text-lg hover:from-purple-500 hover:to-pink-500 transition-all shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40"
          >
            See How It Works
          </a>
          <a
            href="#apps"
            className="px-8 py-3.5 rounded-xl border border-white/15 text-gray-300 font-medium text-lg hover:bg-white/5 transition-all"
          >
            Supported Apps
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <div className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center p-1.5">
          <div className="w-1.5 h-3 rounded-full bg-white/40 animate-bounce" />
        </div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  const features = [
    {
      icon: (
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="text-red-400"
        >
          <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z" />
          <path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z" />
        </svg>
      ),
      title: "Push-to-Talk",
      description:
        "Hold the button, say what you need, release. The AI handles the rest — planning, navigating, and executing across apps.",
      gradient: "from-red-500/20 to-orange-500/20",
    },
    {
      icon: (
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="text-blue-400"
        >
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
        </svg>
      ),
      title: "43 App Shortcuts",
      description:
        "Direct deep-link actions for 11 apps. Tap to browse, fill parameters, execute — no voice needed. All real intents.",
      gradient: "from-blue-500/20 to-cyan-500/20",
    },
    {
      icon: (
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="text-purple-400"
        >
          <path d="M12 2L2 7l10 5 10-5-10-5z" />
          <path d="M2 17l10 5 10-5" />
          <path d="M2 12l10 5 10-5" />
        </svg>
      ),
      title: "AI Task Planning",
      description:
        "Natural language is parsed into structured step-by-step plans. The agent knows which app to open, what to search, and where to tap.",
      gradient: "from-purple-500/20 to-pink-500/20",
    },
    {
      icon: (
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="text-green-400"
        >
          <path d="M9 12l2 2 4-4" />
          <circle cx="12" cy="12" r="10" />
        </svg>
      ),
      title: "Safe Confirmation",
      description:
        "Configurable approval before any action executes. Auto-confirm with countdown, or require manual approval every time.",
      gradient: "from-green-500/20 to-emerald-500/20",
    },
    {
      icon: (
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="text-yellow-400"
        >
          <path d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      title: "Real Execution",
      description:
        "Not a simulator. MoAPPS actually opens apps, triggers deep links, changes device settings, and navigates screens for you.",
      gradient: "from-yellow-500/20 to-amber-500/20",
    },
    {
      icon: (
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="text-pink-400"
        >
          <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
          <path d="M12 6v6l4 2" />
        </svg>
      ),
      title: "Priority Queue",
      description:
        "Urgent tasks jump the queue. Async tasks wait their turn. Every task has a lifecycle — queued, planning, executing, done.",
      gradient: "from-pink-500/20 to-rose-500/20",
    },
  ];

  return (
    <section id="features" className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            How it works
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Voice in, automation out. MoAPPS bridges the gap between what you
            say and what your phone does.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div
              key={i}
              className="group relative rounded-2xl border border-white/10 bg-white/[0.02] p-8 hover:bg-white/[0.05] transition-all hover:border-white/20"
            >
              <div
                className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${f.gradient} opacity-0 group-hover:opacity-100 transition-opacity`}
              />
              <div className="relative">
                <div className="mb-5">{f.icon}</div>
                <h3 className="text-xl font-semibold text-white mb-3">
                  {f.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {f.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AppsSection() {
  return (
    <section id="apps" className="relative py-32 px-6">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_#0a0a2e_0%,_#000_60%)]" />
      <div className="relative max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            11 apps. 43 actions.
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Deep-link integrations that actually open apps and do things. More
            added every week.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          {APPS.map((app) => (
            <div
              key={app.name}
              className="flex items-center gap-3 px-5 py-3 rounded-xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.08] transition-all group"
            >
              <span className="text-2xl">{app.icon}</span>
              <span className="text-white font-medium">{app.name}</span>
            </div>
          ))}
        </div>

        {/* Architecture flow */}
        <div className="mt-20 p-8 rounded-2xl border border-white/10 bg-white/[0.02]">
          <h3 className="text-xl font-semibold text-white mb-6 text-center">
            Execution Flow
          </h3>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
            {[
              { label: "Voice", sub: "Push-to-Talk", color: "text-red-400" },
              { label: "AI Plan", sub: "Task Steps", color: "text-purple-400" },
              {
                label: "Confirm",
                sub: "User Approval",
                color: "text-green-400",
              },
              {
                label: "Execute",
                sub: "Real Intents",
                color: "text-blue-400",
              },
              { label: "Done", sub: "Task Complete", color: "text-yellow-400" },
            ].map((step, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-14 h-14 rounded-full border border-white/20 bg-white/5 flex items-center justify-center ${step.color} font-bold text-lg`}
                  >
                    {i + 1}
                  </div>
                  <p className="text-white font-medium mt-2">{step.label}</p>
                  <p className="text-gray-500 text-sm">{step.sub}</p>
                </div>
                {i < 4 && (
                  <span className="hidden sm:block text-gray-600 text-2xl">
                    →
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="relative py-32 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
          Stop app-hopping.
          <br />
          <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Start commanding.
          </span>
        </h2>
        <p className="text-xl text-gray-400 mb-10 max-w-xl mx-auto">
          MoAPPS is in active development. An Android prototype with real
          app control is already running. Stay tuned.
        </p>
        <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full border border-white/10 bg-white/5 text-gray-400">
          <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
          Building in public — updates coming soon
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="text-xl font-bold">
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Mo
            </span>
            <span className="text-white">APPS</span>
          </span>
          <span className="text-gray-600 text-sm">
            Mother of All Apps
          </span>
        </div>
        <p className="text-gray-600 text-sm">
          &copy; {new Date().getFullYear()} MoAPPS. Built with AI.
        </p>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      <HeroSection />
      <FeaturesSection />
      <AppsSection />
      <CTASection />
      <Footer />
    </main>
  );
}
