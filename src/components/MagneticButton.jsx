import React, {useRef} from "react";

export function MagneticButton({children, className = "", onClick, href}) {
  const buttonRef = useRef(null);

  const handleMouseMove = (e) => {
    const button = buttonRef.current;
    if (!button) return;

    const rect = button.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    button.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
  };

  const handleMouseLeave = () => {
    const button = buttonRef.current;
    if (!button) return;
    button.style.transform = "translate(0, 0)";
  };

  const baseClasses = `relative inline-flex items-center justify-center px-8 py-4 text-sm font-medium uppercase tracking-wider transition-all duration-300 ease-out ${className}`;

  if (href) {
    return (
      <a
        ref={buttonRef}
        href={href}
        className={baseClasses}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        data-magnetic
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={buttonRef}
      className={baseClasses}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-magnetic
    >
      {children}
    </button>
  );
}
