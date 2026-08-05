"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ShoppingCart, Search } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Products", href: "/products" },
    { label: "Exhibitions", href: "/exhibitions" },
  ];

  return (
    // <header
    //   id="header-sticky"
    //   className={`header-1 header-2 fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ${
    //     scrolled ? "bg-[#092210] shadow-md" : "bg-transparent"
    //   }`}
    //   style={!scrolled ? { background: "rgba(7, 47, 13, 0.42)" } : {}}
    // >
    <header
  id="header-sticky"
  className={`header-1 header-2 fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ${
    scrolled ? "bg-white shadow-md" : "bg-white"
  }`}
  style={{}}
>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mega-menu-wrapper">
          <div className="header-main flex items-center justify-between py-4">
            {/* Logo */}
            <Link href="/" className="logo inline-block" style={{padding:"4px", borderRadius:"10px"}}>
              <Image
                src="/images/logo-1.webp"
                alt="Rise & Shine Nursery"
                width={150}
                height={40}
                className="object-contain"
                priority
              />
            </Link>

            {/* Header Right Section */}
            <div className="header-right flex items-center justify-end gap-4 lg:gap-6">
              {/* Desktop Menu */}
              <div className="mean__menu-wrapper hidden lg:block">
                <div className="main-menu">
                  <nav id="mobile-menu" style={{ display: "block" }}>
                    <ul className="flex items-center gap-6 xl:gap-8">
                      {navLinks.map((link) => (
                        <li key={link.label}>
                          <Link
                            href={link.href}
                            className={`text-sm xl:text-base font-medium transition-colors duration-200 ${
                              scrolled ? "text-black" : "text-black"
                            } hover:text-[#C8E020]`}
                          >
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </nav>
                </div>
              </div>

              {/* Theme Button - Learn More */}
              <Link
                href="/#our-stores-section"
                className="theme-btn hidden md:inline-flex items-center gap-2 font-semibold bg-[#8fbe3c] hover:bg-[#8fbe3c] text-white px-5 md:px-6 py-2.5 md:py-3 rounded-full text-sm transition-all duration-300 group"
              >
                Contact
                <i className="fa-solid fa-plus inline-block transition-transform duration-300 group-hover:rotate-90 text-sm md:text-base">
                  +
                </i>
              </Link>

         

              {/* Mobile Hamburger Menu */}
             <div className="header__hamburger lg:hidden">
  <div className="sidebar__toggle">
    <button
      onClick={() => setIsOpen(!isOpen)}
      className="header-bar flex flex-col gap-1.5"
      aria-label="Toggle Menu"
    >
      <span
        className={`block w-5 h-0.5 rounded-full transition-all duration-300 bg-black ${
          isOpen ? "rotate-45 translate-y-2" : ""
        }`}
      />

      <span
        className={`block w-5 h-0.5 rounded-full transition-all duration-300 bg-black ${
          isOpen ? "opacity-0" : ""
        }`}
      />

      <span
        className={`block w-5 h-0.5 rounded-full transition-all duration-300 bg-black ${
          isOpen ? "-rotate-45 -translate-y-2" : ""
        }`}
      />
    </button>
  </div>
</div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
  className={`lg:hidden fixed left-0 right-0 bg-white shadow-xl transition-all duration-300 ease-in-out z-40 mt-[30px] lg:mt-0 ${
    isOpen ? "opacity-100 visible top-[68px]" : "opacity-0 invisible top-[68px]"
  }`}
  style={{ maxHeight: "calc(100vh - 68px)", overflowY: "auto" }}
>
  <div className="container mx-auto px-4 py-6">
    <nav className="flex flex-col">
      {navLinks.map((link) => (
        <Link
          key={link.label}
          href={link.href}
          onClick={() => setIsOpen(false)}
          className="text-gray-800 text-base font-medium hover:text-primary transition-colors py-3 border-b border-gray-100"
        >
          {link.label}
        </Link>
      ))}

      <Link
        href="/#our-stores-section"
        onClick={() => setIsOpen(false)}
        className="theme-btn inline-flex items-center justify-center gap-2 bg-[#8fbe3c] hover:bg-[#8fbe3c] text-[#fff] px-6 py-3 rounded-full font-semibold text-sm transition-all duration-300 w-full group mt-2"
      >
        Contact
        <i className="fa-solid fa-plus inline-block transition-transform duration-300 group-hover:rotate-90">
          +
        </i>
      </Link>
    </nav>
  </div>
</div>

      <style jsx>{`
        .header-1,
        .header-2 {
          transition: all 0.3s ease;
        }
        
        .theme-btn i,
        .group:hover i {
          transform: rotate(90deg);
        }
        
        .header-bar span {
          transition: all 0.3s ease;
        }
      `}</style>
    </header>
  );
}