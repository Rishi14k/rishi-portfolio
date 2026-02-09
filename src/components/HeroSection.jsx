"use client";

import {useEffect, useRef, useState, useCallback} from "react";

export function HeroSection() {
  const containerRef = useRef(null);
  const rafRef = useRef(0);
  const targetMouse = useRef({x: 0.5, y: 0.5});
  const currentMouse = useRef({x: 0.5, y: 0.5});
  const [mousePos, setMousePos] = useState({x: 0.5, y: 0.5});
  const [isLoaded, setIsLoaded] = useState(false);
  const [revealStage, setRevealStage] = useState(0);

  // Staggered cinematic reveal
  useEffect(() => {
    const delays = [100, 600, 1100, 1600, 2100, 2600];
    delays.forEach((delay, i) => {
      setTimeout(() => setRevealStage(i + 1), delay);
    });
    setTimeout(() => setIsLoaded(true), 300);
  }, []);

  // Smooth mouse tracking with lerp
  const animate = useCallback(() => {
    const ease = 0.08;
    currentMouse.current.x +=
      (targetMouse.current.x - currentMouse.current.x) * ease;
    currentMouse.current.y +=
      (targetMouse.current.y - currentMouse.current.y) * ease;
    setMousePos({...currentMouse.current});
    rafRef.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [animate]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        targetMouse.current = {
          x: (e.clientX - rect.left) / rect.width,
          y: (e.clientY - rect.top) / rect.height,
        };
      }
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const offsetX = (mousePos.x - 0.5) * 100;
  const offsetY = (mousePos.y - 0.5) * 100;

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Cinematic vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 80% 60% at 50% 50%, transparent 0%, var(--background) 100%)`,
        }}
      />

      {/* Floating grain texture */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Ambient glow orbs */}
      <div
        className="absolute w-[800px] h-[800px] rounded-full opacity-30"
        style={{
          background: `radial-gradient(circle, oklch(0.75 0.15 60 / 0.15) 0%, transparent 60%)`,
          transform: `translate(${offsetX * 0.3}px, ${offsetY * 0.3}px)`,
          left: "10%",
          top: "-20%",
        }}
      />
      <div
        className="absolute w-[600px] h-[600px] rounded-full opacity-20"
        style={{
          background: `radial-gradient(circle, oklch(0.6 0.1 200 / 0.2) 0%, transparent 60%)`,
          transform: `translate(${offsetX * -0.2}px, ${offsetY * -0.2}px)`,
          right: "-10%",
          bottom: "-10%",
        }}
      />

      {/* Reactive wireframe sphere */}
      <div
        className="absolute w-[600px] h-[600px] md:w-[800px] md:h-[800px]"
        style={{
          transform: `translate(${offsetX * 0.5}px, ${offsetY * 0.5}px)`,
        }}
      >
        <svg viewBox="0 0 400 400" className="w-full h-full opacity-20">
          <defs>
            <linearGradient id="wireGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop
                offset="0%"
                stopColor="var(--foreground)"
                stopOpacity="0.3"
              />
              <stop
                offset="100%"
                stopColor="var(--foreground)"
                stopOpacity="0.05"
              />
            </linearGradient>
          </defs>
          <ellipse
            cx="200"
            cy="200"
            rx="180"
            ry="180"
            fill="none"
            stroke="url(#wireGrad)"
            strokeWidth="0.5"
            style={{
              transform: `rotateX(${(mousePos.y - 0.5) * 40}deg) rotateY(${(mousePos.x - 0.5) * 40}deg)`,
              transformOrigin: "center",
            }}
          />
          <ellipse
            cx="200"
            cy="200"
            rx="180"
            ry="60"
            fill="none"
            stroke="url(#wireGrad)"
            strokeWidth="0.5"
            style={{
              transform: `rotateX(${75 + (mousePos.y - 0.5) * 20}deg) rotateY(${(mousePos.x - 0.5) * 20}deg)`,
              transformOrigin: "center",
            }}
          />
          <ellipse
            cx="200"
            cy="200"
            rx="60"
            ry="180"
            fill="none"
            stroke="url(#wireGrad)"
            strokeWidth="0.5"
            style={{
              transform: `rotateY(${(mousePos.x - 0.5) * 40}deg)`,
              transformOrigin: "center",
            }}
          />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Eyebrow */}
        <div className="overflow-hidden mb-6">
          <div
            className={`flex items-center gap-4 transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              revealStage >= 1
                ? "translate-y-0 opacity-100"
                : "translate-y-full opacity-0"
            }`}
          >
            <div className="w-12 h-px bg-accent" />
            <span className="text-xs uppercase tracking-[0.4em] text-muted-foreground">
              MERN Stack Developer
            </span>
          </div>
        </div>

        {/* Main headline - split reveal */}
        <h1 className="mb-8">
          <span className="block overflow-hidden">
            <span
              className={`block text-[clamp(2.5rem,10vw,8rem)] font-display font-bold leading-[0.95] tracking-[-0.03em] transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                revealStage >= 2
                  ? "translate-y-0 opacity-100"
                  : "translate-y-full opacity-0"
              }`}
            >
              I build
            </span>
          </span>
          <span className="block overflow-hidden">
            <span
              className={`block text-[clamp(2.5rem,10vw,8rem)] font-display font-bold leading-[0.95] tracking-[-0.03em] transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                revealStage >= 3
                  ? "translate-y-0 opacity-100"
                  : "translate-y-full opacity-0"
              }`}
              style={{
                background: `linear-gradient(135deg, var(--foreground) 0%, oklch(0.75 0.15 60) 50%, var(--foreground) 100%)`,
                backgroundSize: "200% 100%",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                animation: isLoaded
                  ? "shimmer 3s ease-in-out infinite"
                  : "none",
              }}
            >
              production-ready web apps
            </span>
          </span>
        </h1>

        {/* Subtext */}
        <div className="overflow-hidden mb-12 max-w-xl">
          <p
            className={`text-lg md:text-xl text-muted-foreground leading-relaxed transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              revealStage >= 4
                ? "translate-y-0 opacity-100"
                : "translate-y-full opacity-0"
            }`}
          >
            MERN stack developer with real-world project experience and a
            6-month internship at Glithchover, focused on building scalable,
            high-performance web applications.
          </p>
        </div>

        {/* CTAs */}
        <div
          className={`flex flex-wrap gap-6 transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            revealStage >= 5
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <a
            href="#projects"
            className="group relative px-8 py-4 bg-foreground text-background font-medium overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-3">
              View Projects
              <svg
                className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                viewBox="0 0 16 16"
                fill="none"
              >
                <path
                  d="M3 8h10M9 4l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <div className="absolute inset-0 bg-accent translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" />
          </a>
          <a
            href="#contact"
            className="group px-8 py-4 border border-foreground/20 text-foreground font-medium relative overflow-hidden hover:border-accent transition-colors duration-300"
          >
            <span className="relative z-10 group-hover:text-accent transition-colors duration-300">
              Get in Touch
            </span>
          </a>
        </div>
      </div>

      {/* Scroll cue */}
      <div
        className={`absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 transition-all duration-1000 ${
          revealStage >= 6
            ? "translate-y-0 opacity-100"
            : "translate-y-8 opacity-0"
        }`}
      >
        <div className="relative w-5 h-8 border border-foreground/30 rounded-full">
          <div
            className="absolute top-2 left-1/2 -translate-x-1/2 w-1 h-1 bg-accent rounded-full"
            style={{animation: "scrollBounce 2s ease-in-out infinite"}}
          />
        </div>
      </div>

      <style jsx>{`
        @keyframes shimmer {
          0%,
          100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }
        @keyframes scrollBounce {
          0%,
          100% {
            transform: translateX(-50%) translateY(0);
            opacity: 1;
          }
          50% {
            transform: translateX(-50%) translateY(12px);
            opacity: 0.3;
          }
        }
      `}</style>
    </section>
  );
}
