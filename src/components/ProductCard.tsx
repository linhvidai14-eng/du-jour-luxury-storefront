"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Eye, Plus, Sparkles } from "lucide-react";
import type { Product } from "@/data/catalog";

interface Props {
  product: Product;
  dark?: boolean;
  onQuickView: (p: Product) => void;
  onQuickAdd: (p: Product) => void;
}

export function ProductCard({ product, dark = false, onQuickView, onQuickAdd }: Props) {
  const secondImg = product.images[1] || product.images[0];

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col"
    >
      <div
        onClick={() => onQuickView(product)}
        className={`relative aspect-[3/4] overflow-hidden cursor-pointer ${
          dark ? "bg-[#221a16]" : "bg-[#ede4d6]"
        }`}
      >
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
        />
        <img
          src={secondImg}
          alt={`${product.name} alternate`}
          className="absolute inset-0 w-full h-full object-cover opacity-0 transition-all duration-700 ease-out group-hover:opacity-100 group-hover:scale-105"
        />

        {product.tag && (
          <span
            className={`absolute top-3 left-3 px-3 py-1 text-[10px] tracking-[0.2em] uppercase backdrop-blur-md ${
              dark
                ? "bg-[#18120f]/80 text-[#e6c896] border border-[#c5a880]/30"
                : "bg-[#f7f3ec]/90 text-[#1a1614]"
            }`}
          >
            {product.tag}
          </span>
        )}

        {/* Direct 3D Virtual Fitting Room button */}
        <Link
          href={`/fitting-room?product=${product.id}`}
          onClick={(e) => e.stopPropagation()}
          className="absolute top-3 right-3 px-2.5 py-1.5 bg-[#1a1614]/85 text-[#e5cfa9] hover:bg-[#c5a880] hover:text-[#1a1614] backdrop-blur-md text-[10px] tracking-[0.14em] uppercase flex items-center gap-1 transition"
          title="Chuyển ngay sang Phòng Thay Đồ Ảo 3D"
        >
          <Sparkles className="w-3 h-3" />
          Thử Đồ
        </Link>

        {/* Hover action bar */}
        <div className="absolute inset-x-3 bottom-3 flex gap-2 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="flex-1 py-2.5 bg-[#f7f3ec]/95 text-[#1a1614] hover:bg-white text-[11px] tracking-[0.16em] uppercase flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            Xem Nhanh
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onQuickAdd(product);
            }}
            className="px-3.5 py-2.5 bg-[#1a1614] text-[#f7f3ec] hover:bg-[#c5a880] hover:text-[#1a1614] transition cursor-pointer"
            title="Thêm vào túi chọn mẫu"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="pt-4 flex flex-col gap-1">
        <div className="flex items-center justify-between text-[10px] tracking-[0.22em] uppercase opacity-65">
          <span>{product.brandLabel}</span>
          <span>{product.sku}</span>
        </div>
        <Link
          href={`/product/${product.id}`}
          className={`font-editorial text-xl tracking-wide transition-colors ${
            dark ? "text-[#f5efe6] hover:text-[#e6c896]" : "text-[#1a1614] hover:text-[#8f6e40]"
          }`}
        >
          {product.name}
        </Link>
        <p className={`text-xs line-clamp-1 ${dark ? "text-[#b8ab9e]" : "text-[#6f655c]"}`}>
          {product.subtitle}
        </p>
        <p
          className={`text-xs mt-1 tracking-[0.1em] uppercase font-medium ${
            dark ? "text-[#d9bc8c]" : "text-[#1a1614]"
          }`}
        >
          {product.priceDisplay}
        </p>
      </div>
    </motion.article>
  );
}
