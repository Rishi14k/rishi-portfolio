import React from 'react'

const Footer = () => {
     const currentYear = new Date().getFullYear();
  return (
    <footer className="relative py-12 border-t border-border/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground">
              {currentYear} / Crafted with obsessive attention
            </span>
          </div>

          <div className="flex items-center gap-8">
            <button
              className="text-sm text-muted-foreground hover:text-accent transition-colors duration-300 cursor-pointer"
              onClick={() => {
                window.scrollTo({top: 0, behavior: "smooth"});
              }}
            >
              Back to top
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer
