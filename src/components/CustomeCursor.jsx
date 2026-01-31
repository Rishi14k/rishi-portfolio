import React, { useEffect, useRef, useState } from 'react'

const CustomeCursor = () => {

    const cursorRef = useRef(null);
    const cursorDotRef = useRef(null);
    const [isHovering,setIsHovering] = useState(false);
    const [isVisible,setIsVisible] = useState(false);

    useEffect(()=>{
        const cursor = cursorRef.current;
        const cursorDot = cursorDotRef.current;

        if(!cursor || !cursorDot) return;

        let mouseX = 0;
        let mouseY = 0;
        let cursorX = 0;
        let cursorY = 0;

        const handleMouseMove = (e)=>{
            mouseX = e.clientX;
            mouseY = e.clientY;
            setIsVisible(true)
        }

    const handleMouseEnter = () => setIsVisible(true);
    const handleMouseLeave = () => setIsVisible(false);

    const animate = ()=>{
        const dx = mouseX - cursorX;
        const dy = mouseY-cursorY;

        cursorX+=dx*0.15;
        cursorY+=dy*0.15;

         cursor.style.transform = `translate(${cursorX - 20}px, ${cursorY - 20}px)`;
         cursorDot.style.transform = `translate(${mouseX - 4}px, ${mouseY - 4}px)`;
         requestAnimationFrame(animate);
    }

     const handleHoverStart = () => setIsHovering(true);
     const handleHoverEnd = () => setIsHovering(false);

     document.addEventListener("mousemove", handleMouseMove);
     document.addEventListener("mouseenter", handleMouseEnter);
     document.addEventListener("mouseleave", handleMouseLeave);

     const interactiveElements = document.querySelectorAll(
       "a, button, [data-magnetic]",
     );
     interactiveElements.forEach((el) => {
       el.addEventListener("mouseenter", handleHoverStart);
       el.addEventListener("mouseleave", handleHoverEnd);
     });

     animate();

     return () => {
       document.removeEventListener("mousemove", handleMouseMove);
       document.removeEventListener("mouseenter", handleMouseEnter);
       document.removeEventListener("mouseleave", handleMouseLeave);
       interactiveElements.forEach((el) => {
         el.removeEventListener("mouseenter", handleHoverStart);
         el.removeEventListener("mouseleave", handleHoverEnd);
       });
     };

    },[]);



  return (
    <>
      <div
        ref={cursorRef}
        className={`fixed top-0 left-0 w-10 h-10 rounded-full border border-foreground/30 pointer-events-none z-[9999] mix-blend-difference transition-all duration-300 ease-out hidden lg:block ${
          isVisible ? "opacity-100" : "opacity-0"
        } ${isHovering ? "scale-150 bg-foreground/10" : "scale-100"}`}
      />
      <div
        ref={cursorDotRef}
        className={`fixed top-0 left-0 w-2 h-2 rounded-full bg-foreground pointer-events-none z-[9999] hidden lg:block ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
      />
    </>
  );
}

export default CustomeCursor
