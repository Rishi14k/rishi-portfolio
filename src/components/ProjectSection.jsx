import React, {useRef, useState, useEffect, useCallback} from "react";
const projects = [
  {
    id: "01",
    title: "Kinetic Dashboard",
    subtitle: "Real-time Analytics Platform",
    description:
      "Data visualization that breathes. Real-time streaming with contextual micro-interactions that make numbers feel human.",
    stack: ["React", "D3.js", "Node.js", "WebSocket"],
    year: "2025",
  },
  {
    id: "02",
    title: "Spatial Commerce",
    subtitle: "Immersive Product Experience",
    description:
      "3D product configuration with gesture controls and AR preview. Making digital products feel tangible.",
    stack: ["Next.js", "Three.js", "GSAP", "Stripe"],
    year: "2024",
  },
  {
    id: "03",
    title: "Flow Editor",
    subtitle: "Visual Programming Interface",
    description:
      "Drag-and-drop automation builder with real-time execution preview. Complexity made accessible.",
    stack: ["TypeScript", "React Flow", "MongoDB"],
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

          {/* Title */}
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

          {/* Description */}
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

const ProjectSection = () => {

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
                  Selected Work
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
                  Featured projects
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
};

export default ProjectSection;
