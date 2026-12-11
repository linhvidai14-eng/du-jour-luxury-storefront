import type { Metadata } from "next";
import { Cormorant_Garamond, Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";
import { CartProvider } from "@/components/CartContext";
import { AuthProvider } from "@/components/AuthContext";
import { Navbar } from "@/components/Navbar";
import { CartDrawer } from "@/components/CartDrawer";
import { Footer } from "@/components/Footer";

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
});

const beVietnam = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-be-vietnam",
});

export const metadata: Metadata = {
  title: "DU JOUR DESIGN — Luxury Womenswear & Haute Atelier | Hà Nội",
  description:
    "Thương hiệu thời trang thiết kế cao cấp Du Jour Hà Nội — Quiet Elegance, Haute Atelier & Đối tác phụ kiện cao cấp Nhắng Store.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={`${cormorant.variable} ${beVietnam.variable}`}>
      <body className="bg-[#f7f3ec] text-[#1a1614] selection:bg-[#c5a880]/30">
        <AuthProvider>
          <CartProvider>
            <SmoothScroll>
              <Navbar />
              <main>{children}</main>
              <Footer />
              <CartDrawer />
            </SmoothScroll>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
