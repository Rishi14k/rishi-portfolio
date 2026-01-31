import React, { useCallback, useEffect, useState } from "react";

const navItems = [
  {label: "About", href: "#about"},
  {label: "Work", href: "#projects"},
  {label: "Skills", href: "#skills"},
  {label: "Lab", href: "#experiments"},
  {label: "Contact", href: "#contact"},
];

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);

      // Determine active section
      const sections = navItems.map((item) => item.href.replace("#", ""));
      for (const section of sections.reverse()) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.3) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, {passive: true});
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = useCallback((e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const offset = 100;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({top, behavior: "smooth"});
    }
    setIsMenuOpen(false);
  }, []);

   return (
     <>
       <header
         className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
           isScrolled
             ? "py-4 bg-background/70 backdrop-blur-xl border-b border-border/10"
             : "py-6"
         }`}
       >
         <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between">
           {/* Logo */}
           <a
             href="#"
             className="relative text-lg font-display font-bold tracking-tight group"
             onClick={(e) => {
               e.preventDefault();
               window.scrollTo({top: 0, behavior: "smooth"});
             }}
           >
             <span className="relative z-10">
               RISHI
               <span className="text-accent">.</span>
             </span>
             <span className="absolute inset-0 bg-accent/10 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
           </a>

           {/* Desktop Navigation */}
           <ul className="hidden md:flex items-center gap-10">
             {navItems.map((item) => (
               <li key={item.href}>
                 <a
                   href={item.href}
                   onClick={(e) => handleNavClick(e, item.href)}
                   className={`relative text-sm uppercase tracking-[0.15em] transition-colors duration-300 ${
                     activeSection === item.href.replace("#", "")
                       ? "text-accent"
                       : "text-muted-foreground hover:text-foreground"
                   }`}
                 >
                   {item.label}
                   <span
                     className={`absolute -bottom-1 left-0 h-px bg-accent transition-all duration-300 ${
                       activeSection === item.href.replace("#", "")
                         ? "w-full"
                         : "w-0"
                     }`}
                   />
                 </a>
               </li>
             ))}
           </ul>

           {/* Mobile Menu Toggle */}
           <button
             className="md:hidden relative w-10 h-10 flex items-center justify-center"
             onClick={() => setIsMenuOpen(!isMenuOpen)}
             aria-label={isMenuOpen ? "Close menu" : "Open menu"}
           >
             <div className="relative w-6 h-4">
               <span
                 className={`absolute left-0 w-full h-px bg-foreground transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                   isMenuOpen ? "top-1/2 rotate-45" : "top-0"
                 }`}
               />
               <span
                 className={`absolute left-0 top-1/2 w-full h-px bg-foreground transition-all duration-300 ${
                   isMenuOpen
                     ? "opacity-0 scale-x-0"
                     : "opacity-100 scale-x-100"
                 }`}
               />
               <span
                 className={`absolute left-0 w-full h-px bg-foreground transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                   isMenuOpen ? "top-1/2 -rotate-45" : "bottom-0"
                 }`}
               />
             </div>
           </button>
         </nav>
       </header>

       {/* Mobile Menu Overlay */}
       <div
         className={`fixed inset-0 z-40 bg-background md:hidden transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
           isMenuOpen
             ? "opacity-100 pointer-events-auto"
             : "opacity-0 pointer-events-none"
         }`}
       >
         <nav className="h-full flex flex-col items-center justify-center">
           <ul className="space-y-6 text-center">
             {navItems.map((item, index) => (
               <li key={item.href} className="overflow-hidden">
                 <a
                   href={item.href}
                   onClick={(e) => handleNavClick(e, item.href)}
                   className={`block text-4xl font-display font-bold tracking-tight hover:text-accent transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                     isMenuOpen
                       ? "translate-y-0 opacity-100"
                       : "translate-y-full opacity-0"
                   }`}
                   style={{
                     transitionDelay: isMenuOpen ? `${index * 80}ms` : "0ms",
                   }}
                 >
                   {item.label}
                 </a>
               </li>
             ))}
           </ul>

           {/* Menu footer */}
           <div
             className={`absolute bottom-12 left-0 right-0 px-6 flex justify-between items-center text-sm text-muted-foreground transition-all duration-700 ${
               isMenuOpen
                 ? "translate-y-0 opacity-100"
                 : "translate-y-8 opacity-0"
             }`}
             style={{transitionDelay: isMenuOpen ? "400ms" : "0ms"}}
           >
             <span>rishuright14@gmail.com</span>
             <div className="flex gap-4">
               <a
                 href="https://github.com/Rishi14k/"
                 className="hover:text-accent transition-colors"
               >
                 GH
               </a>
               <a
                 href="#"
                 className="https://www.linkedin.com/in/rishi-kothari-14k/"
               >
                 LI
               </a>
               <a href="#" className="https://instagram.com/Rishi14k/">
                 IN
               </a>
             </div>
           </div>
         </nav>
       </div>
     </>
   );
};

export default Navigation;
