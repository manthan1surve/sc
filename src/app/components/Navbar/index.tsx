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
  const [classes, setClasses] = useState("py-6");
  const [logoIconSize, setLogoIconSize] = useState(30);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isActivePath = (key: string) => pathname === key;

  const onScroll = () => {
    if (window.scrollY > 80) {
      setClasses("py-2 lg:py-4 shadow-2xl bg-primary");
    } else {
      setClasses("py-6");
    }
  };

  useEffect(() => {
    const viewPortWidth = document.body.clientWidth;
    viewPortWidth < 768 ? setLogoIconSize(30) : setLogoIconSize(46);

    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className={`w-full fixed z-50 inset-x-0 top-0 transition-all ${classes}`}>
      <div className="w-full flex justify-between items-center px-4 xl:px-0 xl:max-w-6xl mx-auto">
        {/* LOGO */}
        <Link
          key="home"
          href="/"
          className="justify-center items-center gap-2 md:gap-3 flex"
        >
          <Image
            src="/Logo.png"
            alt="systematic chaos logo"
            width={logoIconSize}
            height={logoIconSize}
            priority
            loading="eager"
            quality={100}
          />
          <h4 className="text-lg md:text-xl font-heading uppercase">
            systematic chaos
          </h4>
        </Link>

        {/* MOBILE MENU ICON */}
        <Image
          src="/icons/menu.svg"
          alt="menu"
          width={28}
          height={28}
          priority
          loading="eager"
          quality={100}
          className="block lg:hidden p-1 bg-ternary cursor-pointer"
          onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
        />

        {/* MOBILE MENU */}
        <div
          className={`w-full fixed inset-y-0 transition-all ${
            isMenuOpen ? "right-0" : "-right-full"
          } flex flex-col justify-center items-center gap-4 bg-ternary`}
        >
          <Link
            key="/"
            href="/"
            className={`w-full p-2 text-center text-base font-normal capitalize bg-opacity-30 ${
              isActivePath("/") && "bg-primary"
            }`}
            onClick={() => setIsMenuOpen(false)}
            onKeyDown={(e) => e.key === "Enter" && setIsMenuOpen(false)}
          >
            Home
          </Link>

          <Link
            key="/events"
            href="/events"
            className={`w-full p-2 text-center text-base font-normal capitalize bg-opacity-30 ${
              isActivePath("/events") && "bg-primary"
            }`}
            onClick={() => setIsMenuOpen(false)}
            onKeyDown={(e) => e.key === "Enter" && setIsMenuOpen(false)}
          >
            Events
          </Link>

          <Link
            key="/teams"
            href="/teams"
            className={`w-full p-2 text-center text-base font-normal capitalize bg-opacity-30 ${
              isActivePath("/teams") && "bg-primary"
            }`}
            onClick={() => setIsMenuOpen(false)}
            onKeyDown={(e) => e.key === "Enter" && setIsMenuOpen(false)}
          >
            Teams
          </Link>

          <Link
            key="/about-us"
            href="/about-us"
            className={`w-full p-2 text-center text-base font-normal capitalize bg-opacity-30 ${
              isActivePath("/about-us") && "bg-primaryImg"
            }`}
            onClick={() => setIsMenuOpen(false)}
            onKeyDown={(e) => e.key === "Enter" && setIsMenuOpen(false)}
          >
            About Us
          </Link>

          <span
            className="w-full p-2 text-center text-base font-normal capitalize bg-opacity-30 cursor-pointer"
            onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
            onKeyDown={(e) =>
              e.key === "Enter" && setIsMenuOpen((isOpen) => !isOpen)
            }
          >
            Close
          </span>
        </div>

        {/* DESKTOP MENU WITH ANIMATED UNDERLINE */}
        <div className="hidden lg:flex justify-center items-center gap-7">
          {navItems.map((item) => {
            const active = isActivePath(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className="relative py-1 text-base font-normal capitalize transition duration-200 hover:drop-shadow-[0_0_6px_#ffffff]"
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
        </div>
      </div>
    </div>
  );
};

export default Navbar;
