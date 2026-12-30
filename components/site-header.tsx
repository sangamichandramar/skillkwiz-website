
"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div className="fixed top-0 left-0 z-50 w-full">
      <nav className="relative mx-auto flex w-[95%] max-w-6xl flex-col rounded-b-3xl bg-[#335f92] text-white shadow-lg md:w-[90%] lg:w-[85%]">
        <div className="flex items-center justify-between px-4 py-2">
          {/* Mobile Logo */}
          <Link
            href="/"
            className="relative flex items-center py-1 md:hidden"
            aria-label="SkillKwiz Home"
          >
            <Image
              src="/images/logo.png"
              alt="SkillKwiz Logo"
              width={160}
              height={50}
              className="h-14 w-auto max-w-[180px] object-contain"
              priority
            />
          </Link>

          {/* Mobile Menu Button */}
          <button
            className="z-20 ml-auto text-white focus:outline-none md:hidden"
            onClick={toggleMenu}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>

          {/* Desktop Navigation */}
          <div className="hidden flex-1 items-center justify-center md:flex">
            {/* Desktop Logo */}
            <Link
              href="/"
              className="relative flex items-center px-3"
              aria-label="SkillKwiz Home"
            >
              <Image
                src="/images/logo.png"
                alt="SkillKwiz Logo"
                width={160}
                height={50}
                className="h-14 w-auto max-w-[180px] object-contain"
                priority
              />
            </Link>

            <Link
              href="/"
              className={`relative group px-4 py-4 text-sm transition-all lg:text-base ${
                pathname === "/"
                  ? "font-semibold text-yellow-400"
                  : "text-white"
              }`}
            >
              <span>Home</span>
              <span className="absolute bottom-0 left-0 h-0.5 w-full origin-left scale-x-0 transform bg-gradient-to-r from-blue-600 to-yellow-400 transition-transform duration-300 group-hover:scale-x-100"></span>
            </Link>

            <Link
              href="/about"
              className={`relative group px-4 py-4 text-sm transition-all lg:text-base ${
                pathname === "/about"
                  ? "font-semibold text-yellow-400"
                  : "text-white"
              }`}
            >
              <span>About Us</span>
              <span className="absolute bottom-0 left-0 h-0.5 w-full origin-left scale-x-0 transform bg-gradient-to-r from-blue-600 to-yellow-400 transition-transform duration-300 group-hover:scale-x-100"></span>
            </Link>

            <Link
              href="/services"
              className={`relative group px-4 py-4 text-sm transition-all lg:text-base ${
                pathname === "/services"
                  ? "font-semibold text-yellow-400"
                  : "text-white"
              }`}
            >
              <span>Services</span>
              <span className="absolute bottom-0 left-0 h-0.5 w-full origin-left scale-x-0 transform bg-gradient-to-r from-blue-600 to-yellow-400 transition-transform duration-300 group-hover:scale-x-100"></span>
            </Link>

            <Link
              href="/blog"
              className={`relative group px-4 py-4 text-sm transition-all lg:text-base ${
                pathname === "/blog"
                  ? "font-semibold text-yellow-400"
                  : "text-white"
              }`}
            >
              <span>Blog</span>
              <span className="absolute bottom-0 left-0 h-0.5 w-full origin-left scale-x-0 transform bg-gradient-to-r from-blue-600 to-yellow-400 transition-transform duration-300 group-hover:scale-x-100"></span>
            </Link>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="absolute left-0 top-full flex w-full flex-col items-center rounded-b-3xl bg-[#335f92] py-4 shadow-lg transition-all duration-300 ease-in-out md:hidden">
            <Link
              href="/"
              className="group relative w-full py-3 text-center text-lg text-white"
              onClick={() => setIsMenuOpen(false)}
            >
              <span>Home</span>
              <span className="absolute bottom-0 left-1/4 h-0.5 w-1/2 origin-left scale-x-0 transform bg-gradient-to-r from-blue-600 to-yellow-400 transition-transform duration-300 group-hover:scale-x-100"></span>
            </Link>

            <Link
              href="/about"
              className="group relative w-full py-3 text-center text-lg text-white"
              onClick={() => setIsMenuOpen(false)}
            >
              <span>About Us</span>
              <span className="absolute bottom-0 left-1/4 h-0.5 w-1/2 origin-left scale-x-0 transform bg-gradient-to-r from-blue-600 to-yellow-400 transition-transform duration-300 group-hover:scale-x-100"></span>
            </Link>

            <Link
              href="/services"
              className="group relative w-full py-3 text-center text-lg text-white"
              onClick={() => setIsMenuOpen(false)}
            >
              <span>Services</span>
              <span className="absolute bottom-0 left-1/4 h-0.5 w-1/2 origin-left scale-x-0 transform bg-gradient-to-r from-blue-600 to-yellow-400 transition-transform duration-300 group-hover:scale-x-100"></span>
            </Link>

            <Link
              href="/blog"
              className="group relative w-full py-3 text-center text-lg text-white"
              onClick={() => setIsMenuOpen(false)}
            >
              <span>Blog</span>
              <span className="absolute bottom-0 left-1/4 h-0.5 w-1/2 origin-left scale-x-0 transform bg-gradient-to-r from-blue-600 to-yellow-400 transition-transform duration-300 group-hover:scale-x-100"></span>
            </Link>
          </div>
        )}
      </nav>
    </div>
  );
}
