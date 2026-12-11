import Link from "next/link";
import { MapPin, PhoneCall, Clock, Sparkles, Award, Scissors } from "lucide-react";
import { BRAND_INFO, NHANG_STORE_INFO } from "@/data/catalog";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#f7f3ec] text-[#1a1614] pt-32 pb-24">
      <div className="max-w-6xl mx-auto px-6 space-y-20">
        <section className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-[11px] tracking-[0.32em] uppercase text-[#a38152]">
              Câu Chuyện Thương Hiệu · Hà Nội
            </p>
            <h1 className="font-editorial text-5xl sm:text-6xl leading-tight">
              Du Jour Design &amp; Tinh Thần Quiet Elegance
            </h1>
            <p className="text-sm text-[#4a413a] leading-relaxed">
              Khởi nguồn từ niềm đam mê với những đường cắt tinh xảo và nghệ thuật thêu đính thủ công tại Hà Nội, <strong>Du Jour Design</strong> tạo nên những thiết kế số lượng giới hạn dành riêng cho người phụ nữ hiện đại — những quý cô yêu sự thanh lịch vượt thời gian, phom dáng chuẩn chỉnh và chất liệu cao cấp như Ruby Hàn, Tapta Chanel hay lụa nhập khẩu.
            </p>
            <p className="text-sm text-[#4a413a] leading-relaxed">
              Song hành cùng dòng trang phục thiết kế và <strong>Haute Atelier (May đo cao cấp)</strong>, hệ sinh thái của chúng tôi kết nối trực tiếp với đối tác phụ kiện uy tín 11 năm — <strong>NHẮNG STORE (Brand Nội Địa Cao Cấp)</strong> — giúp nàng hoàn thiện trọn vẹn từ chiếc đầm dự tiệc đến đôi bốt da bò hay túi xách FULLBOX tinh tế.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/fitting-room"
                className="px-7 py-3.5 bg-[#1a1614] text-[#f7f3ec] hover:bg-[#c5a880] hover:text-[#1a1614] transition text-xs tracking-[0.2em] uppercase inline-flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                Trải Nghiệm Phòng Thay Đồ 3D
              </Link>
              <Link
                href="/collections"
                className="px-7 py-3.5 border border-[#1a1614] text-xs tracking-[0.2em] uppercase hover:bg-[#1a1614] hover:text-white transition"
              >
                Xem Bộ Sưu Tập
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <img
              src="/media/banners/editorial-atelier.jpg"
              alt="Du Jour Atelier Story"
              className="w-full h-[460px] object-cover shadow-xl"
            />
          </div>
        </section>

        <section className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: Scissors,
              title: "Rập Chuẩn & May Đo Riêng",
              desc: "Mỗi thiết kế đều được cân chỉnh tỷ lệ riêng cho vóc dáng phụ nữ Việt — tôn eo gọn gàng và che khuyết điểm tinh tế.",
            },
            {
              icon: Award,
              title: "Chất Liệu Tuyển Chọn",
              desc: "Ưu tiên vải Ruby Hàn, Tapta Chanel, lụa mềm đứng phom kết hợp chi tiết thêu tay và đính kết thủ công tỉ mỉ.",
            },
            {
              icon: Sparkles,
              title: "Dịch Vụ Tận Tâm 1:1",
              desc: "Ship toàn quốc, mở xem hàng tại nhà trước khi thanh toán và hỗ trợ đổi size linh hoạt trong 7 ngày.",
            },
          ].map((item) => (
            <div key={item.title} className="p-7 bg-[#ede4d6]/70 border border-[#1a1614]/10 space-y-3">
              <item.icon className="w-5 h-5 text-[#8f6e40]" />
              <h2 className="font-editorial text-2xl">{item.title}</h2>
              <p className="text-xs text-[#4f463f] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </section>

        <section className="bg-[#181513] text-[#f7f3ec] p-8 sm:p-12 grid md:grid-cols-2 gap-10 items-center">
          <div className="space-y-4">
            <p className="text-[11px] tracking-[0.3em] uppercase text-[#c5a880]">Flagship Showroom</p>
            <h2 className="font-editorial text-4xl">Ghé Thăm Atelier Tại Hà Nội</h2>
            <div className="space-y-2.5 text-sm text-[#d4cabf]">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#c5a880] shrink-0 mt-1" />
                <span>{BRAND_INFO.showroom}</span>
              </p>
              <p className="flex items-start gap-2.5">
                <PhoneCall className="w-4 h-4 text-[#c5a880] shrink-0 mt-1" />
                <span>Du Jour: {BRAND_INFO.hotlines.join(" · ")}</span>
              </p>
              <p className="flex items-start gap-2.5">
                <PhoneCall className="w-4 h-4 text-[#c5a880] shrink-0 mt-1" />
                <span>Đối tác Phụ kiện Nhắng Store: {NHANG_STORE_INFO.hotline}</span>
              </p>
              <p className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#c5a880] shrink-0 mt-1" />
                <span>Mở cửa hàng ngày · Nhận đặt lịch thử đồ &amp; may đo riêng</span>
              </p>
            </div>
          </div>

          <div className="space-y-3 bg-white/5 p-6 border border-[#c5a880]/25">
            <h3 className="font-editorial text-2xl text-[#e5cfa9]">Chính Sách Đặc Quyền</h3>
            <ul className="text-xs text-[#d4cabf] space-y-2 leading-relaxed">
              <li>• Giao hàng toàn quốc, kiểm tra phom &amp; chất liệu tại nhà.</li>
              <li>• Đổi size miễn phí trong vòng 7 ngày kể từ khi nhận hàng.</li>
              <li>• Hỗ trợ chỉnh sửa số đo trực tiếp tại Showroom Tô Hiệu.</li>
              <li>• Tặng ngay 10 lượt thử đồ 3D AI khi đăng ký thành viên trên website.</li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}
