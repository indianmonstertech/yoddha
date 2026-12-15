"use client";

import { useEffect, useRef, useState } from "react";
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuLink,
} from "@/components/ui/navigation-menu";
import { gsap } from "@/lib/gsap";
import profile from "@/data/profile.json";
import styles from "@/styles/ui/Navbar.module.css";
import { FaBars, FaTimes } from "react-icons/fa";

// idx matches snap position in page.js (0=video,1=hero,2=about,3-4=projects,5=work-exp,6=publications,7=footer)
const NAV_ITEMS = [
  { label: "Home", idx: 0 },
  { label: "About Yoddha", idx: 2 },
  { label: "Our Facilities", idx: 3 },
  { label: "Training Programs", idx: 7 },
  { label: "Athlete Development", idx: 8 },
   { label: "Recovery Wellness", idx: 9 },
  { label: "Yoddha Achievers", idx: 10 },
];

function getIST() {
  return new Date()
    .toLocaleTimeString("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    })
    .toUpperCase();
}

export default function Navbar() {
  const [time, setTime] = useState(""); // '' on SSR - avoids hydration mismatch
  const [onIntro, setOnIntro] = useState(true);
  const [onHero, setOnHero] = useState(false);
  const [onDark, setOnDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef(null);
  const lastY = useRef(0);
  const hidden = useRef(false);
  const stopTimer = useRef(null);

  // Live clock - set immediately on mount, then every second
  useEffect(() => {
    setTime(getIST());
    const id = setInterval(() => setTime(getIST()), 1000);
    return () => clearInterval(id);
  }, []);

  // Auto-hide on scroll-down, reveal on scroll-up or scroll-stop
  useEffect(() => {
    const scroller = document.querySelector("main") ?? window;
    const vh = window.innerHeight;

    function showNavbar() {
      if (!hidden.current) return;
      gsap.to(headerRef.current, {
        y: "0%",
        duration: 0.35,
        ease: "power2.out",
      });
      hidden.current = false;
    }

    const onScroll = () => {
      const currentY = scroller.scrollTop ?? window.scrollY;
      const delta = currentY - lastY.current;

      const sectionIdx = Math.round(currentY / vh);
      setOnIntro(currentY < vh * 0.8);
      setOnHero(sectionIdx === 1);
      setOnDark(sectionIdx >= 3);

      if (delta > 8 && !hidden.current) {
        gsap.to(headerRef.current, {
          y: "-100%",
          duration: 0.35,
          ease: "power2.inOut",
        });
        hidden.current = true;
      } else if (delta < -6) {
        showNavbar();
      }

      lastY.current = currentY;

      // Show navbar 400 ms after scrolling stops
      clearTimeout(stopTimer.current);
      stopTimer.current = setTimeout(showNavbar, 400);
    };

    scroller.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      scroller.removeEventListener("scroll", onScroll);
      clearTimeout(stopTimer.current);
    };
  }, []);

  return (
    <>
      <header
        ref={headerRef}
        className={`${styles.header} ${onIntro ? styles.introMode : ""} ${onHero ? styles.heroMode : ""} ${onDark ? styles.darkMode : ""}`}
      >
        <span className={styles.time}>YODDHA</span>

        <NavigationMenu className={styles.navMenu}>
          <NavigationMenuList className="flex gap-6">
            {NAV_ITEMS.map(({ label, idx }) => (
              <NavigationMenuItem key={label}>
                <NavigationMenuLink
                  className={styles.navLink}
                  onClick={() => {
                    const scroller = document.querySelector("main");
                    if (scroller)
                      gsap.to(scroller, {
                        scrollTop: idx * window.innerHeight,
                        duration: 1.0,
                        ease: "power3.inOut",
                      });
                  }}
                  style={{ cursor: "pointer" }}
                >
                  {label}
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        <a
          href={`https://wa.me/${profile.phone.replace(/\D/g, "")}`}
          target="_blank"
          rel="noopener noreferrer"
          className={`${styles.emailBtn} rounded-full text-xs font-semibold px-5 h-8`}
        >
          Contact Me
        </a>

        <button
          className={styles.hamburger}
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <FaTimes size={18} /> : <FaBars size={18} />}
        </button>
      </header>

      {menuOpen && (
        <div className={styles.mobileMenu}>
          {NAV_ITEMS.map(({ label, idx }) => (
            <button
              key={label}
              className={styles.mobileNavLink}
              onClick={() => {
                const scroller = document.querySelector("main");
                if (scroller)
                  gsap.to(scroller, {
                    scrollTop: idx * window.innerHeight,
                    duration: 1.0,
                    ease: "power3.inOut",
                  });
                setMenuOpen(false);
              }}
            >
              {label}
            </button>
          ))}
          <a
           href={`https://wa.me/${profile.phone.replace(/\D/g, "")}`}
          target="_blank"
          rel="noopener noreferrer"
            className={styles.mobileMailLink}
            onClick={() => setMenuOpen(false)}
          >
            {profile.phone}
          </a>
        </div>
      )}
    </>
  );
}
