"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const navItems = [
  { href: "/events", label: "Events" },
  { href: "/teams", label: "Teams" },
  { href: "/about-us", label: "About Us" },
];

const Navbar = () => {
  const pathname = usePathname();

  const [paddingClasses, setPaddingClasses] = useState("py-4 md:py-6");
  const [logoSize, setLogoSize] = useState(30);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isActivePath = (path: string) => pathname === path;

  // Shrink navbar on scroll
  const handleScroll = () => {
    if (window.scrollY > 80) {
      setPaddingClasses("py-2 md:py-3");
    } else {
      setPaddingClasses("py-4 md:py-6");
    }
  };

  useEffect(() => {
    const width = window.innerWidth;
    setLogoSize(width < 768 ? 30 : 46);

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* ===== NAVBAR ===== */}
      <div className="fixed top-4 md:top-6 left-1/2 -translate-x-1/2 w-full z-50 px-4">
        <div className="mx-auto xl:max-w-6xl">
          <div
            className={`w-full flex items-center justify-between bg-white/10 backdrop-blur-md border border-white/20 shadow-xl rounded-2xl px-5 md:px-6 text-white transition-all duration-300 ${paddingClasses}`}
          >
            {/* LOGO */}
            <Link href="/" className="flex items-center gap-3">
              <Image
                src="/Logo2.png"
                alt="Systematic Chaos logo"
                width={logoSize}
                height={logoSize}
                priority
              />
              <h4 className="hidden sm:block text-lg md:text-2xl uppercase tracking-wide">
                systematic chaos
              </h4>
            </Link>

            {/* MOBILE MENU ICON */}
            <button
              onClick={() => setIsMenuOpen(true)}
              className="lg:hidden p-2 rounded-lg bg-white/20 border border-white/30"
            >
              <Image
                src="/icons/menu.svg"
                alt="menu"
                width={22}
                height={22}
              />
            </button>

            {/* DESKTOP MENU */}
            <nav className="hidden lg:flex gap-8">
              {navItems.map((item) => {
                const active = isActivePath(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="relative py-1 text-base capitalize tracking-wide hover:drop-shadow-[0_0_6px_#ffffff]"
                  >
                    {item.label}
                    {active && (
                      <motion.span
                        layoutId="navbar-underline"
                        className="absolute left-0 -bottom-1 h-[2px] w-full bg-ternary rounded-full"
                        transition={{
                          type: "spring",
                          stiffness: 500,
                          damping: 30,
                        }}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      </div>

      {/* ===== MOBILE DRAWER ===== */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-50">
          {/* Overlay */}
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setIsMenuOpen(false)}
          />

          {/* Drawer */}
          <div className="absolute right-0 top-0 h-full w-[85%] max-w-sm bg-white/10 backdrop-blur-xl border-l border-white/20 flex flex-col items-center justify-center gap-6 text-lg text-white">
            {["/", "/events", "/teams", "/about-us"].map((path) => (
              <Link
                key={path}
                href={path}
                onClick={() => setIsMenuOpen(false)}
                className={`px-8 py-3 rounded-xl border border-white/30 bg-white/20 ${
                  isActivePath(path) ? "bg-white/40" : ""
                }`}
              >
                {path === "/" ? "Home" : path.replace("/", "")}
              </Link>
            ))}

            <button
              onClick={() => setIsMenuOpen(false)}
              className="mt-8 px-8 py-3 rounded-xl border border-white/30 bg-white/20"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
