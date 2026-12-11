"use client";

import { use, useState } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Sparkles, Check, Ruler, ShieldCheck, Truck, RefreshCw, MessageCircle } from "lucide-react";
import { APPAREL_PRODUCTS, NHANG_STORE_PRODUCTS, BRAND_INFO, NHANG_STORE_INFO } from "@/data/catalog";
import { useCart } from "@/components/CartContext";

const SIZE_GUIDE = [
  { size: "S", bust: "82 – 86 cm", waist: "64 – 68 cm", hip: "88 – 92 cm", weight: "44 – 50 kg" },
  { size: "M", bust: "86 – 90 cm", waist: "68 – 72 cm", hip: "92 – 96 cm", weight: "50 – 56 kg" },
  { size: "L", bust: "90 – 95 cm", waist: "72 – 77 cm", hip: "96 – 101 cm", weight: "56 – 63 kg" },
];

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const all = [...APPAREL_PRODUCTS, ...NHANG_STORE_PRODUCTS];
  const product = all.find((p) => p.id === id);

  if (!product) notFound();

  const isNhang = product.brand === "nhang-store";
  const [activeImg, setActiveImg] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const { addItem } = useCart();

  const recommendedPairing = isNhang ? APPAREL_PRODUCTS.slice(0, 4) : NHANG_STORE_PRODUCTS.slice(0, 4);

  return (
    <div className={`min-h-screen pt-28 pb-24 ${isNhang ? "bg-[#15100d] text-[#f5efe6]" : "bg-[#f7f3ec] text-[#1a1614]"}`}>
      <div className="max-w-7xl mx-auto px-6">
        <Link
          href={isNhang ? "/nhang-store" : "/collections"}
          className="inline-flex items-center gap-2 text-[11px] tracking-[0.22em] uppercase text-[#a38152] hover:opacity-75 mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Quay Lại {isNhang ? "Nhắng Store" : "Bộ Sưu Tập"}
        </Link>

        <div className="grid lg:grid-cols-12 gap-12">
          {/* Left: High-res gallery */}
          <div className="lg:col-span-6 space-y-4">
            <div className="aspect-[3/4] overflow-hidden bg-[#ede4d6]">
              <img
                src={product.images[activeImg] || product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto">
                {product.images.map((src, i) => (
                  <button
                    key={src}
                    onClick={() => setActiveImg(i)}
                    className={`w-20 h-26 shrink-0 overflow-hidden border-2 cursor-pointer ${
                      activeImg === i ? "border-[#c5a880]" : "border-transparent opacity-60"
                    }`}
                  >
                    <img src={src} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Full Product Info & Try-On CTA */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-[11px] tracking-[0.28em] uppercase text-[#c5a880]">
                {product.brandLabel} · Mã {product.sku} · {product.category}
              </p>
              <h1 className="font-editorial text-4xl sm:text-5xl mt-2">{product.name}</h1>
              <p className="text-sm opacity-75 mt-2">{product.subtitle}</p>
              <p className="text-lg font-semibold tracking-[0.12em] uppercase text-[#c5a880] mt-4">
                {product.priceDisplay}
              </p>
            </div>

            <p className="text-sm leading-relaxed opacity-90">{product.description}</p>

            <ul className="space-y-2 border-y border-current/10 py-5">
              {product.highlights.map((h) => (
                <li key={h} className="text-xs flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#c5a880] shrink-0 mt-0.5" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            {/* Size selector */}
            <div>
              <p className="text-[11px] tracking-[0.2em] uppercase opacity-70 mb-2.5">Chọn Kích Cỡ</p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setSelectedSize(sz)}
                    className={`px-4 py-2 text-xs border transition cursor-pointer ${
                      selectedSize === sz
                        ? "bg-[#c5a880] text-[#15100d] border-[#c5a880] font-semibold"
                        : "border-current/25 hover:border-[#c5a880]"
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Action buttons including direct jump to 3D Fitting Room */}
            <div className="grid sm:grid-cols-2 gap-3 pt-2">
              <Link
                href={`/fitting-room?product=${product.id}`}
                className="py-4 px-6 bg-[#c5a880] text-[#15100d] hover:bg-[#dfc39a] transition text-xs tracking-[0.2em] uppercase font-semibold flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                Thử Đồ Trong Phòng 3D
              </Link>
              <button
                onClick={() => addItem(product, selectedSize)}
                className={`py-4 px-6 text-xs tracking-[0.2em] uppercase font-semibold cursor-pointer transition ${
                  isNhang
                    ? "border border-[#f5efe6] hover:bg-[#f5efe6] hover:text-[#15100d]"
                    : "bg-[#1a1614] text-[#f7f3ec] hover:bg-[#312925]"
                }`}
              >
                Thêm Túi Chọn Mẫu ({selectedSize})
              </button>
            </div>

            <a
              href={isNhang ? NHANG_STORE_INFO.facebookGroup : BRAND_INFO.facebook}
              target="_blank"
              rel="noreferrer"
              className="w-full py-3.5 border border-current/25 hover:border-[#c5a880] transition text-xs tracking-[0.18em] uppercase flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              Nhắn Tư Vấn Riêng 1:1
            </a>

            {/* Service assurances */}
            <div className="grid grid-cols-3 gap-3 pt-4 text-[11px] opacity-85">
              <div className="p-3 border border-current/10 space-y-1">
                <Truck className="w-4 h-4 text-[#c5a880]" />
                <p className="font-medium">Ship Toàn Quốc</p>
              </div>
              <div className="p-3 border border-current/10 space-y-1">
                <ShieldCheck className="w-4 h-4 text-[#c5a880]" />
                <p className="font-medium">Xem Hàng Tại Nhà</p>
              </div>
              <div className="p-3 border border-current/10 space-y-1">
                <RefreshCw className="w-4 h-4 text-[#c5a880]" />
                <p className="font-medium">Đổi Size 7 Ngày</p>
              </div>
            </div>

            {/* Size Guide Table (Apparel) */}
            {!isNhang && (
              <div className="pt-4">
                <p className="text-xs tracking-[0.2em] uppercase font-semibold flex items-center gap-2 mb-3">
                  <Ruler className="w-4 h-4 text-[#a38152]" />
                  Bảng Quy Đổi Số Đo Chuẩn Du Jour
                </p>
                <div className="overflow-x-auto border border-[#1a1614]/15 text-xs">
                  <table className="w-full text-left">
                    <thead className="bg-[#ede4d6]">
                      <tr>
                        <th className="p-2.5">Size</th>
                        <th className="p-2.5">Ngực</th>
                        <th className="p-2.5">Eo</th>
                        <th className="p-2.5">Mông</th>
                        <th className="p-2.5">Cân nặng</th>
                      </tr>
                    </thead>
                    <tbody>
                      {SIZE_GUIDE.map((row) => (
                        <tr key={row.size} className="border-t border-[#1a1614]/10">
                          <td className="p-2.5 font-semibold">{row.size}</td>
                          <td className="p-2.5">{row.bust}</td>
                          <td className="p-2.5">{row.waist}</td>
                          <td className="p-2.5">{row.hip}</td>
                          <td className="p-2.5">{row.weight}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Cross-Brand Styling Recommendation */}
        <section className="mt-24 pt-14 border-t border-current/15">
          <p className="text-[11px] tracking-[0.28em] uppercase text-[#c5a880]">
            Complete The Look · Gợi Ý Phối Đồ
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl mt-1 mb-8">
            {isNhang ? "Phối Hoàn Hảo Cùng Thiết Kế Du Jour" : "Phối Sang Trọng Cùng Phụ Kiện Nhắng Store"}
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {recommendedPairing.map((item) => (
              <Link key={item.id} href={`/product/${item.id}`} className="group block">
                <div className="aspect-[3/4] overflow-hidden bg-[#ede4d6]">
                  <img
                    src={item.images[0]}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <p className="text-[10px] tracking-[0.2em] uppercase opacity-65 mt-3">{item.brandLabel}</p>
                <p className="font-editorial text-lg mt-0.5 group-hover:text-[#c5a880] transition">{item.name}</p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
