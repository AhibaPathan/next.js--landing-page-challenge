"use client";

import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-background border-t border-primary/20 py-12">
      {/* Ambient Blur Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle,#3b82f615_0%,transparent_65%)] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 flex flex-col gap-10 lg:flex-row justify-between items-center z-10">

        {/* Branding */}
        <div className="text-center lg:text-left">
          <h3 className="text-2xl font-bold text-foreground">AutoDrive</h3>
          <p className="text-muted-foreground text-sm mt-2 max-w-xs">
            AI-powered smart mobility —  
            Automating the way the world moves.
          </p>
        </div>

        {/* Navigation */}
        <ul className="flex gap-6 text-sm text-muted-foreground">
          {["Home", "Features", "Pricing", "Contact"].map((item) => (
            <li
              key={item}
              className="hover:text-primary cursor-pointer transition"
            >
              {item}
            </li>
          ))}
        </ul>

        {/* Social Icons */}
        <div className="flex gap-4">
          {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
            <a
              key={i}
              href="#"
              className="w-10 h-10 flex items-center justify-center rounded-full border border-primary/20 text-muted-foreground hover:text-primary hover:border-primary transition backdrop-blur-md bg-background/40"
            >
              <Icon size={18} />
            </a>
          ))}
        </div>
      </div>

      {/* Bottom Text */}
      <div className="mt-10 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} AutoDrive. All Rights Reserved.
      </div>
    </footer>
  );
}
