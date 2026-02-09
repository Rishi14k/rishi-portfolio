"use client";

import {useEffect, useRef, useState, useCallback} from "react";

const projects = [
  {
    id: "01",
    title: "Live Bus Tracking System",
    subtitle: "Real-time public transport tracking platform",
    description:
      "A real-time bus tracking web application that displays live bus locations using WebSocket-based communication. Designed to reduce latency and provide accurate location updates with a responsive UI.",
    features: [
      "Real-time bus location updates",
      "WebSocket-based live data streaming",
      "Responsive and interactive UI",
      "Optimized for low-latency updates",
    ],
    stack: [
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "WebSocket",
      "MongoDB",
    ],
    links: {
      live: "https://github.com/Rishi14k/findBus", // add live link if deployed
      github: "https://github.com/Rishi14k/findBus", // add GitHub repo link
    },
    year: "2026",
  },
  {
    id: "02",
    title: "Hostel Data Management System",
    subtitle: "Daily grocery and vegetable entry system",
    description:
      "A web-based system built for hostels to manage daily grocery and vegetable records efficiently. Focused on structured data entry, updates, and easy record maintenance.",
    features: [
      "Daily grocery and vegetable data entry",
      "Edit and update existing records",
      "Structured data storage using MongoDB",
      "Simple and user-friendly interface",
      "User can download excel file.",
    ],
    stack: ["React", "Tailwind CSS", "Node.js", "Express.js", "MongoDB"],
    links: {
      live: "https://dataentry-wotc.onrender.com/",
      github: "https://github.com/Rishi14k/vegetablePurchase",
    },
    year: "2025",
  },
  {
    id: "03",
    title: "Idea Hub",
    subtitle: "Platform for sharing and exploring startup ideas",
    description:
      "A blog-style platform that allows users to post, explore, and manage startup ideas. Built with full CRUD functionality and authentication to support real user-generated content.",
    features: [
      "User authentication",
      "Create, edit, and delete posts",
      "Browse and explore startup ideas",
      "MongoDB-based content management",
    ],
    stack: ["React", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    links: {
      live: "https://ideahub-uj1o.onrender.com/",
      github: "https://github.com/Rishi14k/IdeaHub_project",
    },
    year: "2025",
  },
  {
    id: "04",
    title: "Cheat Code",
    subtitle: "HTML cheat sheet for quick reference",
    description:
      "A lightweight HTML cheat sheet website designed to help beginners quickly access commonly used tags and examples in a clean and readable format.",
    features: [
      "List of commonly used HTML tags",
      "Beginner-friendly layout",
      "Fast-loading static pages",
      "Simple and distraction-free UI",
    ],
    stack: ["HTML", "CSS"],
    links: {
      live: "https://rishi14k.github.io/Cheatsheet/",
      github: "https://github.com/Rishi14k/Cheatsheet",
    },
    year: "2024",
  },
  {
    id: "05",
    title: "Mobile Fix",
    subtitle: "Mobile repair service website",
    description:
      "A responsive business website created for a mobile repair service to showcase services, contact details, and service information clearly.",
    features: [
      "Responsive layout for all devices",
      "Service listing section",
      "Contact and inquiry information",
      "Clean and professional UI",
    ],
    stack: ["HTML", "CSS", "JavaScript"],
    links: {
      live: "https://rishi14k.github.io/MobileFix/",
      github: "https://github.com/Rishi14k/MobileFix",
    },
    year: "2024",
  },
];



function ProjectRow({project, index}) {
  const rowRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [mousePos, setMousePos] = useState({x: 0, y: 0});
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      {threshold: 0.2, rootMargin: "-5% 0px"},
    );
    if (rowRef.current) observer.observe(rowRef.current);
    return () => observer.disconnect();
  }, []);

  const handleMouseMove = useCallback((e) => {
    if (!rowRef.current) return;
    const rect = rowRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  }, []);

  return (
    <div
      ref={rowRef}
      className={`group relative border-t border-border/40 transition-all duration-1000 ease-out ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-16 opacity-0"
      }`}
      style={{transitionDelay: `${index * 150}ms`}}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Spotlight effect */}
      <div
        className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: isHovered
            ? `radial-gradient(800px circle at ${mousePos.x}px ${mousePos.y}px, oklch(0.75 0.15 60 / 0.06), transparent 50%)`
            : "none",
        }}
      />

      <a href="#" className="block relative py-12 md:py-16 cursor-pointer">
        <div className="grid grid-cols-12 gap-4 md:gap-8 items-center">
          {/* Number */}
          <div className="col-span-2 md:col-span-1">
            <span className="text-xs font-mono text-muted-foreground/60 group-hover:text-accent transition-colors duration-500">
              {project.id}
            </span>
          </div>

          {/* Title block */}
          <div className="col-span-10 md:col-span-4">
            <div className="overflow-hidden">
              <h3
                className="text-2xl md:text-3xl lg:text-4xl font-display font-bold tracking-[-0.02em] group-hover:text-accent transition-all duration-500"
                style={{
                  transform: isHovered ? "translateX(8px)" : "translateX(0)",
                }}
              >
                {project.title}
              </h3>
            </div>
            <span className="text-sm text-muted-foreground mt-1 block">
              {project.subtitle}
            </span>
          </div>

          {/* Description - hidden on mobile */}
          <div className="hidden md:block md:col-span-4">
            <p
              className="text-muted-foreground text-sm leading-relaxed transition-all duration-500"
              style={{
                opacity: isHovered ? 1 : 0.7,
                transform: isHovered ? "translateY(0)" : "translateY(4px)",
              }}
            >
              {project.description}
            </p>

            <ul
              className="mt-4 space-y-1 text-xs text-muted-foreground transition-all duration-500"
              style={{
                opacity: isHovered ? 1 : 0,
                transform: isHovered ? "translateY(0)" : "translateY(6px)",
              }}
            >
              {project.features?.slice(0, 3).map((feature, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-accent">▹</span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          {/* Meta */}
          <div className="hidden md:flex md:col-span-2 flex-col items-end gap-2">
            <span className="text-xs text-muted-foreground/60">
              {project.year}
            </span>
            <div className="flex flex-wrap gap-1.5 justify-end">
              {project.stack.slice(0, 2).map((tech) => (
                <span
                  key={tech}
                  className="text-[10px] px-2 py-0.5 bg-secondary/30 text-muted-foreground rounded-full"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="hidden md:flex md:col-span-2 flex-col items-end gap-3">
            {project.links?.live && (
              <a
                href={project.links.live}
                target="_blank"
                className="text-xs text-muted-foreground hover:text-accent transition-colors"
              >
                Live ↗
              </a>
            )}
            {project.links?.github && (
              <a
                href={project.links.github}
                target="_blank"
                className="text-xs text-muted-foreground hover:text-accent transition-colors"
              >
                GitHub ↗
              </a>
            )}

          </div>

          {/* Arrow */}
          <div className="hidden md:flex md:col-span-1 justify-end">
            <div
              className="w-10 h-10 rounded-full border border-border/40 flex items-center justify-center group-hover:border-accent group-hover:bg-accent transition-all duration-500"
              style={{
                transform: isHovered ? "scale(1.1)" : "scale(1)",
              }}
            >
              <svg
                className="w-4 h-4 text-muted-foreground group-hover:text-background transition-colors duration-500"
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
          </div>
        </div>
      </a>
    </div>
  );
}

export function ProjectSection() {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const [headerVisible, setHeaderVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setHeaderVisible(true);
      },
      {threshold: 0.3},
    );
    if (headerRef.current) observer.observe(headerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="projects" className="relative py-40 md:py-56">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div ref={headerRef} className="mb-20 md:mb-32">
          <div className="flex items-end justify-between">
            <div>
              <div className="overflow-hidden mb-4">
                <span
                  className={`inline-flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-muted-foreground transition-all duration-700 ease-out ${
                    headerVisible
                      ? "translate-y-0 opacity-100"
                      : "translate-y-full opacity-0"
                  }`}
                >
                  <span className="w-8 h-px bg-accent" />
                  Projects
                </span>
              </div>
              <div className="overflow-hidden">
                <h2
                  className={`text-4xl md:text-6xl lg:text-7xl font-display font-bold tracking-[-0.03em] transition-all duration-1000 ease-out ${
                    headerVisible
                      ? "translate-y-0 opacity-100"
                      : "translate-y-full opacity-0"
                  }`}
                  style={{transitionDelay: "100ms"}}
                >
                  Real-world work
                </h2>
              </div>
            </div>
            <div
              className={`hidden md:block transition-all duration-700 ease-out ${
                headerVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-8 opacity-0"
              }`}
              style={{transitionDelay: "200ms"}}
            >
              <span className="text-6xl font-display font-bold text-foreground/5">
                03
              </span>
            </div>
          </div>
        </div>

        {/* Project list */}
        <div className="border-b border-border/40">
          {projects.map((project, index) => (
            <ProjectRow key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
