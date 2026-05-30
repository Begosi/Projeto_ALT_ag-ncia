"use client";

import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-surface-container-lowest w-full py-16 border-t border-outline-variant">
      <div className="flex flex-col md:flex-row justify-between items-center px-margin-mobile md:px-margin-desktop gap-6 w-full max-w-container-max mx-auto">
        <div className="mb-8 md:mb-0 relative w-24 h-10">
          <Image
            alt="ALT Logo"
            fill
            className="object-contain opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-300"
            src="/logo.png"
          />
        </div>
        
        <nav className="flex gap-8 mb-8 md:mb-0">
          <a
            className="font-label-mono text-xs uppercase text-on-secondary-fixed-variant hover:text-on-surface transition-colors interactive-hover"
            href="#"
          >
            INSTAGRAM
          </a>
          <a
            className="font-label-mono text-xs uppercase text-on-secondary-fixed-variant hover:text-on-surface transition-colors interactive-hover"
            href="#"
          >
            VIMEO
          </a>
          <a
            className="font-label-mono text-xs uppercase text-on-secondary-fixed-variant hover:text-on-surface transition-colors interactive-hover"
            href="#"
          >
            LINKEDIN
          </a>
          <a
            className="font-label-mono text-xs uppercase text-on-secondary-fixed-variant hover:text-on-surface transition-colors interactive-hover"
            href="#"
          >
            PRIVACY
          </a>
        </nav>
        
        <div className="font-label-mono text-xs uppercase text-on-secondary-fixed-variant">
          © 2024 AGENCIA ALT. CINEMATIC DISRUPTION.
        </div>
      </div>
    </footer>
  );
}
