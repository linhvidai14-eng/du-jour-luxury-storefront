"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useSpring } from "framer-motion";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useCart } from "./CartContext";

export function Navbar() {
  const pathname = usePathname();
  const isNhang = pathname === "/nhang-store";
  const { totalCount, openCart } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Trang Chủ" },
    { href: "/collections", label: "Bộ Sưu Tập" },
    { href: "/fitting-room", label: "Phòng Thay Đồ 3D" },
    { href: "/nhang-store", label: "Nhắng Store" },
    { href: "/about", label: "Thương Hiệu" },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? isNhang
            ? "bg-[#140f0c]/90 backdrop-blur-md border-b border-[#c5a880]/20 text-[#f5efe6]"
            : "bg-[#f7f3ec]/90 backdrop-blur-md border-b border-[#1a1614]/10 text-[#1a1614]"
          : isNhang
          ? "bg-transparent text-[#f5efe6]"
          : pathname === "/"
          ? "bg-gradient-to-b from-black/45 to-transparent text-white"
          : "bg-[#f7f3ec]/80 backdrop-blur-md text-[#1a1614]"
      }`}
    >
      {/* Luxury champagne scroll progress bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-[#c5a880] origin-left z-50"
      />

      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex flex-col leading-none group">
          <span className="font-editorial text-2xl md:text-3xl tracking-[0.26em] font-semibold">
            DU JOUR
          </span>
          <span className="text-[9px] tracking-[0.38em] uppercase opacity-75 mt-1">
            Luxury Womenswear · Hanoi
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-10 text-xs tracking-[0.22em] uppercase">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className="relative py-1 transition-opacity hover:opacity-75"
              >
                {link.label}
                {active && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#c5a880]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-4">
          <button
            onClick={openCart}
            className="relative flex items-center gap-2 text-xs tracking-[0.18em] uppercase px-4 py-2 rounded-full border border-current/25 hover:border-[#c5a880] transition-colors cursor-pointer"
            aria-label="Mở túi chọn mẫu"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">Chọn Mẫu</span>
            {totalCount > 0 && (
              <span className="ml-0.5 w-5 h-5 rounded-full bg-[#c5a880] text-[#1a1614] text-[10px] font-bold flex items-center justify-center">
                {totalCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden p-2 cursor-pointer"
            aria-label="Menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-[#181513] text-[#f7f3ec] px-6 py-6 space-y-4 border-t border-[#c5a880]/20"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block text-xs tracking-[0.22em] uppercase py-2 border-b border-white/10"
            >
              {link.label}
            </Link>
          ))}
        </motion.div>
      )}
    </header>
  );
}
