import React, { useCallback, useEffect, useRef, useState } from 'react'

const principles = [
  {
    id: "01",
    title: "Motion with purpose",
    body: "Animation isn't decoration—it's communication. Every transition guides attention and creates meaning.",
  },
  {
    id: "02",
    title: "Performance as craft",
    body: "Silky 60fps isn't a feature, it's respect for the user. Jank is a broken promise.",
  },
  {
    id: "03",
    title: "Details compound",
    body: "The magic lives in the margins. A hover state, a loading skeleton, a micro-copy tweak.",
  },
];

const About = () => {

    const sectionRef = useRef<HTMLElement>(null);
    const textRef = useRef<HTMLDivElement>(null);

    const [scrollProgress,setScrollProgress] = useState(0);
    const [visibleItem,setVisibleItem] = useState([]);

    const handleScroll = useCallback(()=>{
        if(!sectionRef.currrent) return;
        const rect = sectionRef.currrent.getBoundingClientRect()
        const windowHeight = window.innerHeight
         const progress = Math.max(
           0,
           Math.min(
             1,
             (windowHeight - rect.top) / (windowHeight + rect.height * 0.5),
           ),
         );
         setScrollProgress(progress);
    },[])

    useEffect(()=>{
        window.addEventListener('scroll',handleScroll,{passive:true});
        handleScroll();
        return ()=>{
            window.removeEventListener('scroll',handleScroll)
        }

    },[handleScroll])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = Number(entry.target.getAttribute("data-index"));
          if (entry.isIntersecting) {
            setVisibleItem((prev) => [...new Set([...prev, index])]);
          }
        });
      },
      {threshold: 0.3, rootMargin: "-10% 0px"},
    );

    document
      .querySelectorAll("[data-principle]")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

    const clipPath = `inset(0 ${100 - scrollProgress * 100}% 0 0)`;


 return (
   <section
     ref={sectionRef}
     id="about"
     className="relative py-40 md:py-56 overflow-hidden"
   >
     {/* Background texture */}
     <div className="absolute inset-0 opacity-[0.02]">
       <div
         className="absolute inset-0"
         style={{
           backgroundImage: `radial-gradient(circle at 1px 1px, var(--foreground) 1px, transparent 0)`,
           backgroundSize: "48px 48px",
         }}
       />
     </div>

     <div className="max-w-7xl mx-auto px-6">
       {/* Large statement */}
       <div ref={textRef} className="mb-32 md:mb-48">
         <div className="relative">
           {/* Ghost text */}
           <h2 className="text-[clamp(2rem,6vw,5rem)] font-display font-bold leading-[1.1] tracking-[-0.02em] text-foreground/10">
             I don&apos;t just write code.
             <br />I orchestrate experiences.
           </h2>
           {/* Revealed text */}
           <h2
             className="absolute inset-0 text-[clamp(2rem,6vw,5rem)] font-display font-bold leading-[1.1] tracking-[-0.02em]"
             style={{clipPath}}
           >
             I don&apos;t just write code.
             <br />
             <span className="text-accent">I orchestrate experiences.</span>
           </h2>
         </div>
       </div>

       {/* Two-column layout */}
       <div className="grid lg:grid-cols-12 gap-16 lg:gap-8">
         {/* Left: Bio */}
         <div className="lg:col-span-5 lg:sticky lg:top-32 lg:self-start">
           <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
             <p
               className={`transition-all duration-700 ease-out ${
                 scrollProgress > 0.2
                   ? "translate-y-0 opacity-100"
                   : "translate-y-8 opacity-0"
               }`}
             >
               Full-stack engineer with an obsession for the intersection of
               code and design. I build with React, Node, and an unhealthy
               attention to how things move.
             </p>
             <p
               className={`transition-all duration-700 ease-out ${
                 scrollProgress > 0.3
                   ? "translate-y-0 opacity-100"
                   : "translate-y-8 opacity-0"
               }`}
               style={{transitionDelay: "100ms"}}
             >
               Currently focused on creating interfaces that feel
               inevitable—where complexity hides behind simplicity, and users
               never wonder what to do next.
             </p>
           </div>
         </div>

         {/* Right: Principles */}
         <div className="lg:col-span-6 lg:col-start-7">
           <div className="space-y-1">
             {principles.map((principle, index) => (
               <div
                 key={principle.id}
                 data-principle
                 data-index={index}
                 className={`group py-8 border-b border-border/50 transition-all duration-700 ease-out ${
                   visibleItem.includes(index)
                     ? "translate-y-0 opacity-100"
                     : "translate-y-12 opacity-0"
                 }`}
                 style={{transitionDelay: `${index * 150}ms`}}
               >
                 <div className="flex gap-6">
                   <span className="text-xs font-mono text-accent mt-1.5">
                     {principle.id}
                   </span>
                   <div>
                     <h3 className="text-xl md:text-2xl font-display font-semibold mb-3 group-hover:text-accent transition-colors duration-300">
                       {principle.title}
                     </h3>
                     <p className="text-muted-foreground leading-relaxed">
                       {principle.body}
                     </p>
                   </div>
                 </div>
               </div>
             ))}
           </div>
         </div>
       </div>
     </div>
   </section>
 );
}

export default About
