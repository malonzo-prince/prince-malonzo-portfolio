"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Download, Menu, Moon, Sun } from "lucide-react";
import { navigation, profile } from "@/content/portfolio";
import { Button } from "@/components/ui/button";
import { CommandPalette, CommandPaletteTrigger } from "@/components/command-palette";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <Button
      variant="ghost"
      size="icon"
      className="theme-toggle"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      aria-label="Toggle light and dark theme"
      title="Toggle light and dark theme"
    >
      <Sun className="theme-sun" size={18} />
      <Moon className="theme-moon" size={18} />
    </Button>
  );
}

export function Brand() {
  return (
    <a href="#home" className="brand" aria-label="Prince Malonzo, back to top">
      <span className="brand-mark" aria-hidden="true">
        pm<span>.</span>
      </span>
      <span className="brand-name">Prince Malonzo</span>
    </a>
  );
}

export function Header() {
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(`#${entry.target.id}`);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    document.querySelectorAll("main section[id]").forEach((section) => observer.observe(section));
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="container header-inner">
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => {
            const isActive = active === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                className={isActive ? "active" : undefined}
                aria-current={isActive ? "location" : undefined}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
        <div className="header-actions">
          <CommandPaletteTrigger />
          <ThemeToggle />
          <Button asChild size="sm" className="header-resume">
            <a href={profile.resume} download>
              <Download size={15} />
              Resume
            </a>
          </Button>
          <Dialog>
            <DialogTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="mobile-menu-trigger"
                aria-label="Open navigation"
              >
                <Menu size={20} />
              </Button>
            </DialogTrigger>
            <DialogContent className="mobile-navigation">
              <DialogTitle className="sr-only">Navigation</DialogTitle>
              <DialogDescription className="sr-only">
                Jump to a section of Prince Malonzo’s portfolio.
              </DialogDescription>
              <nav aria-label="Mobile navigation">
                {navigation.map((item) => (
                  <DialogClose key={item.href} asChild>
                    <a href={item.href}>{item.label}</a>
                  </DialogClose>
                ))}
              </nav>
              <Button asChild>
                <a href={profile.resume} download>
                  <Download size={16} />
                  Download resume
                </a>
              </Button>
            </DialogContent>
          </Dialog>
        </div>
      </div>
      <CommandPalette />
    </header>
  );
}
