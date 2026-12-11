/**
 * Headless WordPress / WooCommerce Connector (Ready for Production)
 * -----------------------------------------------------------------
 * Khi bạn muốn chuyển từ dữ liệu local sang quản trị sản phẩm trên WordPress:
 * 1. Thêm các biến môi trường vào `.env.local`:
 *      WOOCOMMERCE_URL=https://admin.dujour.vn
 *      WOOCOMMERCE_KEY=ck_...
 *      WOOCOMMERCE_SECRET=cs_...
 * 2. Gọi `fetchWooCommerceProducts()` trong Server Component để tự động đồng bộ.
 */

import { APPAREL_PRODUCTS, NHANG_STORE_PRODUCTS, type Product } from "@/data/catalog";

interface WooRawProduct {
  id: number;
  sku?: string;
  name: string;
  short_description?: string;
  description?: string;
  price?: string;
  categories?: { name: string; slug: string }[];
  images?: { src: string }[];
}

export async function fetchStorefrontProducts(
  scope: "apparel" | "nhang-store" = "apparel"
): Promise<Product[]> {
  const baseUrl = process.env.WOOCOMMERCE_URL;
  const key = process.env.WOOCOMMERCE_KEY;
  const secret = process.env.WOOCOMMERCE_SECRET;

  // Mặc định dùng dữ liệu thật đã tải từ Facebook khi chạy test / Vercel preview
  if (!baseUrl || !key || !secret) {
    return scope === "nhang-store" ? NHANG_STORE_PRODUCTS : APPAREL_PRODUCTS;
  }

  try {
    const auth = Buffer.from(`${key}:${secret}`).toString("base64");
    const res = await fetch(`${baseUrl}/wp-json/wc/v3/products?per_page=40&status=publish`, {
      headers: { Authorization: `Basic ${auth}` },
      next: { revalidate: 300 },
    });
    if (!res.ok) throw new Error(`WooCommerce HTTP ${res.status}`);
    const raw: WooRawProduct[] = await res.json();

    return raw.map((item) => ({
      id: `wc-${item.id}`,
      sku: item.sku || `DJ-${item.id}`,
      name: item.name,
      subtitle: (item.short_description || "").replace(/<[^>]+>/g, "").trim() || "Thiết kế cao cấp",
      brand: scope === "nhang-store" ? "nhang-store" : "du-jour",
      brandLabel: scope === "nhang-store" ? "NHẮNG STORE" : "Du Jour Design",
      category: item.categories?.[0]?.name || "Thiết Kế",
      priceDisplay: item.price
        ? `${Number(item.price).toLocaleString("vi-VN")} ₫`
        : "Liên hệ tư vấn riêng",
      priceNumeric: item.price ? Number(item.price) : undefined,
      sizes: scope === "nhang-store" ? ["35", "36", "37", "38", "39"] : ["S", "M", "L"],
      description: (item.description || "").replace(/<[^>]+>/g, "").trim(),
      highlights: ["Đồng bộ trực tiếp từ WordPress / WooCommerce"],
      images: item.images?.map((i) => i.src) || ["/media/du-jour/item-01.jpg"],
    }));
  } catch {
    return scope === "nhang-store" ? NHANG_STORE_PRODUCTS : APPAREL_PRODUCTS;
  }
}
