"use client";

import {useEffect, useRef, useState, useCallback} from "react";

const capabilities = [
  {
    label: "Frontend Development",
    skills: [
      "React.js",
      "JavaScript (ES6+)",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
      "Responsive Design",
      "State Management",
      "GSAP"
    ],
  },
  {
    label: "Backend Development",
    skills: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST APIs",
      "Authentication & Authorization",
      "Socket.IO",
    ],
  },
  {
    label: "Tools & Workflow",
    skills: ["Git & GitHub", "Postman", "VS Code", "API Testing", "Debugging"],
  },
  {
    label: "Programming & Other Skills",
    skills: ["Python", "Basic Data Structures", "Problem Solving"],
  },
];


export function SkillsSection() {
  const sectionRef = useRef(null);
  const marqueeRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(null);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      {threshold: 0.2},
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleScroll = useCallback(() => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const progress = -rect.top / window.innerHeight;
    setScrollY(progress);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, {passive: true});
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  const marqueeText = "React Node MongoDB Next.js Express GSAP Tailwind HTML CSS Python";

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative py-20  md:py-56 overflow-hidden"
    >
      {/* Horizontal scrolling marquee */}
      <div
        ref={marqueeRef}
        className="absolute top-1/2 -translate-y-1/2 whitespace-nowrap text-[15vw] font-display text-2xl font-bold text-foreground/[0.02] pointer-events-none select-none"
        style={{
          transform: `translateX(${-scrollY * 200}px) translateY(-50%)`,
        }}
      >
        {marqueeText.repeat(4)}
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="mb-20 md:mb-32">
          <div className="overflow-hidden mb-4">
            <span
              className={`inline-flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-muted-foreground transition-all duration-700 ease-out ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-full opacity-0"
              }`}
            >
              <span className="w-8 h-px bg-accent" />
              Technical Skills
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
              Technologies I use
            </h2>
          </div>
        </div>

        {/* Skills accordion */}
        <div className="max-w-4xl">
          {capabilities.map((cap, index) => (
            <div
              key={cap.label}
              className={`border-t border-border/40 transition-all duration-700 ease-out ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-12 opacity-0"
              }`}
              style={{transitionDelay: `${200 + index * 100}ms`}}
            >
              <button
                className="w-full py-8 md:py-10 flex items-center justify-between group cursor-pointer"
                onClick={() =>
                  setActiveIndex(activeIndex === index ? null : index)
                }
                onMouseEnter={() => setActiveIndex(index)}
              >
                <div className="flex items-center gap-6">
                  <span className="text-xs font-mono text-muted-foreground/50">
                    0{index + 1}
                  </span>
                  <span
                    className={`text-2xl md:text-3xl font-display font-semibold tracking-[-0.02em] transition-colors duration-300 ${
                      activeIndex === index ? "text-accent" : "text-foreground"
                    }`}
                  >
                    {cap.label}
                  </span>
                </div>
                <div
                  className={`w-8 h-8 rounded-full border border-border/40 flex items-center justify-center transition-all duration-300 ${
                    activeIndex === index ? "rotate-45 border-accent" : ""
                  }`}
                >
                  <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M8 3v10M3 8h10"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </button>

              {/* Expandable content */}
              <div
                className="overflow-hidden transition-all duration-500 ease-out"
                style={{
                  maxHeight: activeIndex === index ? "200px" : "0",
                  opacity: activeIndex === index ? 1 : 0,
                }}
              >
                <div className="pb-8 pl-12 md:pl-16">
                  <div className="flex flex-wrap gap-3">
                    {cap.skills.map((skill, skillIndex) => (
                      <span
                        key={skill}
                        className="px-4 py-2 bg-secondary/30 text-sm text-muted-foreground rounded-full transition-all duration-300 hover:bg-accent/10 hover:text-accent"
                        style={{
                          transitionDelay:
                            activeIndex === index
                              ? `${skillIndex * 50}ms`
                              : "0ms",
                          transform:
                            activeIndex === index
                              ? "translateY(0)"
                              : "translateY(8px)",
                          opacity: activeIndex === index ? 1 : 0,
                        }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
