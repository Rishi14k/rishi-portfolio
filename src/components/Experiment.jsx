"use client";

import {useEffect, useRef, useState, useCallback} from "react";

const experiments = [
  {
    title: "Particle Field",
    tag: "WebGL",
    description:
      "GPU-accelerated particle system with cursor attraction and repulsion physics.",
  },
  {
    title: "Liquid Morph",
    tag: "Shaders",
    description:
      "Metaball-style fluid simulation using fragment shaders and signed distance functions.",
  },
  {
    title: "Kinetic Type",
    tag: "GSAP",
    description:
      "Text deconstruction and reconstruction triggered by scroll velocity.",
  },
  {
    title: "Depth Viewer",
    tag: "Three.js",
    description:
      "Parallax depth effect using displacement maps from 2D images.",
  },
];

function ExperimentCard({experiment, index, isVisible}) {
  const cardRef = useRef(null);
  const [transform, setTransform] = useState({rotateX: 0, rotateY: 0});
  const [glowPos, setGlowPos] = useState({x: 50, y: 50});
  const [isHovered, setIsHovered] = useState(false);
  const rafRef = useRef(0);
  const targetTransform = useRef({rotateX: 0, rotateY: 0});
  const currentTransform = useRef({rotateX: 0, rotateY: 0});

  const animate = useCallback(() => {
    const ease = 0.1;
    currentTransform.current.rotateX +=
      (targetTransform.current.rotateX - currentTransform.current.rotateX) *
      ease;
    currentTransform.current.rotateY +=
      (targetTransform.current.rotateY - currentTransform.current.rotateY) *
      ease;
    setTransform({...currentTransform.current});
    rafRef.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [animate]);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    targetTransform.current = {
      rotateX: (y - 0.5) * -20,
      rotateY: (x - 0.5) * 20,
    };
    setGlowPos({x: x * 100, y: y * 100});
  };

  const handleMouseLeave = () => {
    targetTransform.current = {rotateX: 0, rotateY: 0};
    setIsHovered(false);
  };

  return (
    <div
      ref={cardRef}
      className={`group relative transition-all duration-1000 ease-out ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-16 opacity-0"
      }`}
      style={{
        transitionDelay: `${index * 150}ms`,
        perspective: "1000px",
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className="relative aspect-[4/3] bg-card/50 border border-border/30 overflow-hidden cursor-pointer"
        style={{
          transform: `rotateX(${transform.rotateX}deg) rotateY(${transform.rotateY}deg)`,
          transformStyle: "preserve-3d",
        }}
      >
        {/* Inner glow */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: `radial-gradient(circle at ${glowPos.x}% ${glowPos.y}%, oklch(0.75 0.15 60 / 0.15) 0%, transparent 50%)`,
          }}
        />

        {/* Scanline effect */}
        <div
          className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-30 transition-opacity duration-500"
          style={{
            backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 2px, oklch(0.75 0.15 60 / 0.03) 2px, oklch(0.75 0.15 60 / 0.03) 4px)`,
          }}
        />

        {/* Content */}
        <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-between">
          <div className="flex items-start justify-between">
            <span className="text-[10px] uppercase tracking-[0.2em] text-accent font-mono px-2 py-1 bg-accent/10 rounded">
              {experiment.tag}
            </span>
            <svg
              className={`w-5 h-5 text-muted-foreground transition-all duration-300 ${
                isHovered
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 -translate-x-2"
              }`}
              viewBox="0 0 16 16"
              fill="none"
            >
              <path
                d="M4 12L12 4M12 4H6M12 4V10"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div>
            <h3
              className="text-xl md:text-2xl font-display font-bold mb-2 transition-colors duration-300 group-hover:text-accent"
              style={{transform: "translateZ(20px)"}}
            >
              {experiment.title}
            </h3>
            <p
              className={`text-sm text-muted-foreground leading-relaxed transition-all duration-500 ${
                isHovered
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4"
              }`}
            >
              {experiment.description}
            </p>
          </div>
        </div>

        {/* Border glow on hover */}
        <div
          className={`absolute inset-0 border transition-opacity duration-300 pointer-events-none ${
            isHovered
              ? "opacity-100 border-accent/50"
              : "opacity-0 border-transparent"
          }`}
        />
      </div>
    </div>
  );
}

export function Experiment() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      {threshold: 0.1},
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="experiments"
      className="relative py-40 md:py-56"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-20 md:mb-32">
          <div>
            <div className="overflow-hidden mb-4">
              <span
                className={`inline-flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-muted-foreground transition-all duration-700 ease-out ${
                  isVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-full opacity-0"
                }`}
              >
                <span className="w-8 h-px bg-accent" />
                Laboratory
              </span>
            </div>
            <div className="overflow-hidden">
              <h2
                className={`text-4xl md:text-6xl font-display font-bold tracking-[-0.03em] transition-all duration-1000 ease-out ${
                  isVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-full opacity-0"
                }`}
                style={{transitionDelay: "100ms"}}
              >
                Creative experiments
              </h2>
            </div>
          </div>
          <p
            className={`text-muted-foreground max-w-sm mt-6 md:mt-0 leading-relaxed transition-all duration-700 ease-out ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`}
            style={{transitionDelay: "200ms"}}
          >
            Where I push boundaries and break things on purpose.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {experiments.map((experiment, index) => (
            <ExperimentCard
              key={experiment.title}
              experiment={experiment}
              index={index}
              isVisible={isVisible}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
