import Link from "next/link";
import { BRAND_INFO, NHANG_STORE_INFO } from "@/data/catalog";

export function Footer() {
  return (
    <footer className="bg-[#14110f] text-[#e8dfd3] border-t border-[#c5a880]/20">
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-4 gap-12">
        <div className="md:col-span-2 space-y-4">
          <div className="font-editorial text-3xl tracking-[0.28em]">DU JOUR</div>
          <p className="text-xs tracking-[0.22em] uppercase text-[#c5a880]">
            {BRAND_INFO.tagline}
          </p>
          <p className="text-sm text-[#b3a89c] max-w-md leading-relaxed">
            Thiết kế cao cấp số lượng giới hạn tại Hà Nội — tôn vinh vẻ đẹp thanh lịch vượt thời gian, phom dáng chuẩn chỉnh và dịch vụ tư vấn riêng 1:1.
          </p>
          <p className="text-xs text-[#c5a880]">{BRAND_INFO.policy}</p>
        </div>

        <div className="space-y-3">
          <h3 className="text-xs tracking-[0.24em] uppercase text-[#c5a880]">
            Showroom & Liên Hệ
          </h3>
          <p className="text-sm text-[#d4cabf] leading-relaxed">{BRAND_INFO.showroom}</p>
          <p className="text-sm text-[#d4cabf]">Hotline: {BRAND_INFO.hotlines.join(" · ")}</p>
          <p className="text-sm text-[#b3a89c]">{BRAND_INFO.email}</p>
        </div>

        <div className="space-y-3">
          <h3 className="text-xs tracking-[0.24em] uppercase text-[#c5a880]">
            Hệ Sinh Thái
          </h3>
          <ul className="space-y-2 text-sm text-[#d4cabf]">
            <li>
              <Link href="/collections" className="hover:text-[#c5a880] transition">
                Bộ Sưu Tập Trang Phục
              </Link>
            </li>
            <li>
              <Link href="/nhang-store" className="hover:text-[#c5a880] transition">
                Đối Tác Phụ Kiện · NHẮNG STORE
              </Link>
            </li>
            <li>
              <a href={BRAND_INFO.facebook} target="_blank" rel="noreferrer" className="hover:text-[#c5a880] transition">
                Facebook Du Jour
              </a>
            </li>
            <li>
              <a href={NHANG_STORE_INFO.facebookGroup} target="_blank" rel="noreferrer" className="hover:text-[#c5a880] transition">
                Group Nhắng Store ({NHANG_STORE_INFO.hotline})
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 px-6 text-center text-[11px] tracking-[0.18em] uppercase text-[#8f8479]">
        © {new Date().getFullYear()} DU JOUR DESIGN · LUXURY WOMENSWEAR HANOI · READY FOR WORDPRESS & VERCEL
      </div>
    </footer>
  );
}
