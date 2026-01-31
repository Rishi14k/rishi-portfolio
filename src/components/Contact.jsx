import React, {useRef} from "react";

const social = [
  {label: "Github", href: "https://github.com/Rishi14k/"},
  {label: "LinkedIn", href: "https://www.linkedin.com/in/rishi-kothari-14k/"},
  {label: "Instagram", href: "https://instagram.com/Rishi14k/"},
];

const Contact = () => {
  const sectionRef = useRef < HTMLElement > null;
  const [isVisible, setIsVisible] = useState(false);
  const [mousePos, setMousePos] = useState({x: 0, y: 0});
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [focusedField, setFocusedField] = useState(null);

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

  const handleMouseMove = useCallback((e) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    setMousePos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative py-40 md:py-56 overflow-hidden"
      onMouseMove={handleMouseMove}
    >
      {/* Ambient gradient */}
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          background: `radial-gradient(ellipse 50% 50% at ${mousePos.x}% ${mousePos.y}%, oklch(0.75 0.15 60 / 0.1), transparent)`,
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 lg:gap-32">
          {/* Left: CTA */}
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
                Get in Touch
              </span>
            </div>

            <div className="overflow-hidden mb-8">
              <h2
                className={`text-4xl md:text-6xl lg:text-7xl font-display font-bold leading-[1.05] tracking-[-0.03em] transition-all duration-1000 ease-out ${
                  isVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-full opacity-0"
                }`}
                style={{transitionDelay: "100ms"}}
              >
                Have an idea?
                <br />
                <span className="text-accent">Let&apos;s build it.</span>
              </h2>
            </div>

            <p
              className={`text-lg text-muted-foreground mb-12 max-w-md leading-relaxed transition-all duration-700 ease-out ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-8 opacity-0"
              }`}
              style={{transitionDelay: "200ms"}}
            >
              Whether it&apos;s a product, a feature, or just a wild experiment—
              I&apos;m always interested in projects that push boundaries.
            </p>

            {/* Email link */}
            <a
              href="mailto:hello@example.com"
              className={`group inline-flex items-center gap-4 text-xl md:text-2xl font-display font-semibold hover:text-accent transition-all duration-500 ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-8 opacity-0"
              }`}
              style={{transitionDelay: "300ms"}}
            >
              <span>rishuright14@gmail.com</span>
              <svg
                className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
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
            </a>

            {/* Socials */}
            <div
              className={`flex gap-6 mt-16 transition-all duration-700 ease-out ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-8 opacity-0"
              }`}
              style={{transitionDelay: "400ms"}}
            >
              {social.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="text-sm text-muted-foreground hover:text-accent transition-colors duration-300 relative group"
                >
                  {social.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-accent group-hover:w-full transition-all duration-300" />
                </a>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div
            className={`lg:pt-8 transition-all duration-700 ease-out ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-12 opacity-0"
            }`}
            style={{transitionDelay: "300ms"}}
          >
            <form onSubmit={handleSubmit} className="space-y-10">
              {/* Name */}
              <div className="relative">
                <label
                  htmlFor="name"
                  className={`absolute left-0 transition-all duration-300 ease-out pointer-events-none text-muted-foreground ${
                    focusedField === "name" || formData.name
                      ? "-top-6 text-xs text-accent"
                      : "top-4"
                  }`}
                >
                  Your name
                </label>
                <input
                  id="name"
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({...formData, name: e.target.value})
                  }
                  onFocus={() => setFocusedField("name")}
                  onBlur={() => setFocusedField(null)}
                  className="w-full bg-transparent border-b border-border/50 py-4 text-foreground focus:border-accent transition-colors duration-300 outline-none"
                />
                <div
                  className="absolute bottom-0 left-0 h-px bg-accent origin-left transition-transform duration-500 ease-out"
                  style={{
                    transform: `scaleX(${focusedField === "name" ? 1 : 0})`,
                  }}
                />
              </div>

              {/* Email */}
              <div className="relative">
                <label
                  htmlFor="email"
                  className={`absolute left-0 transition-all duration-300 ease-out pointer-events-none text-muted-foreground ${
                    focusedField === "email" || formData.email
                      ? "-top-6 text-xs text-accent"
                      : "top-4"
                  }`}
                >
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({...formData, email: e.target.value})
                  }
                  onFocus={() => setFocusedField("email")}
                  onBlur={() => setFocusedField(null)}
                  className="w-full bg-transparent border-b border-border/50 py-4 text-foreground focus:border-accent transition-colors duration-300 outline-none"
                />
                <div
                  className="absolute bottom-0 left-0 h-px bg-accent origin-left transition-transform duration-500 ease-out"
                  style={{
                    transform: `scaleX(${focusedField === "email" ? 1 : 0})`,
                  }}
                />
              </div>

              {/* Message */}
              <div className="relative">
                <label
                  htmlFor="message"
                  className={`absolute left-0 transition-all duration-300 ease-out pointer-events-none text-muted-foreground ${
                    focusedField === "message" || formData.message
                      ? "-top-6 text-xs text-accent"
                      : "top-4"
                  }`}
                >
                  Project details
                </label>
                <textarea
                  id="message"
                  rows={3}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({...formData, message: e.target.value})
                  }
                  onFocus={() => setFocusedField("message")}
                  onBlur={() => setFocusedField(null)}
                  className="w-full bg-transparent border-b border-border/50 py-4 text-foreground focus:border-accent transition-colors duration-300 outline-none resize-none"
                />
                <div
                  className="absolute bottom-0 left-0 h-px bg-accent origin-left transition-transform duration-500 ease-out"
                  style={{
                    transform: `scaleX(${focusedField === "message" ? 1 : 0})`,
                  }}
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="group relative px-10 py-4 bg-foreground text-background font-medium overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-3">
                  Send Message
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
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
