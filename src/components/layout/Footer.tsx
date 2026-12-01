
import Link from "next/link";
import {
  Ship,
  ArrowLeft,
  MapPin,
  Globe2,
  Building2,
  Package,
  FileCheck2,
  Phone,
  Mail,
} from "lucide-react";

const quickLinks = [
  { title: "صفحه اصلی", href: "/" },
  { title: "درباره ما", href: "/about" },
  { title: "خدمات بازرگانی", href: "/services" },
  { title: "واردات کالا", href: "/import" },
  { title: "گمرکات تخصصی", href: "/customs" },
  { title: "تماس با ما", href: "/contact" },
];

const serviceLinks = [
  { title: "تأمین کالا از بازارهای جهانی", href: "/import" },
  { title: "خدمات واردات کالا", href: "/import" },
  { title: "خدمات ترخیص کالا", href: "/services" },
  { title: "خدمات گمرکی منطقه اروند", href: "/customs" },
];

const markets = [
  "چین",
  "امارات متحده عربی",
  "عمان",
  "سایر بازارهای جهانی",
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#0B1F33] text-white">

      {/* Decorative Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full border border-white/[0.05]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-secondary/10 blur-3xl"
      />

      <div className="container-custom relative">

        {/* Main Footer */}
        <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4 lg:gap-10">

          {/* Brand Column */}
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary text-white">
                <Ship size={30} strokeWidth={1.6} />
              </div>

              <div>
                <p className="text-xl font-extrabold text-white">
                  بازرگانی صدف
                </p>

                <p className="mt-1 text-[10px] font-semibold tracking-[3px] text-accent">
                  SADAF TRADING
                </p>
              </div>
            </Link>

            <p className="mt-7 text-sm leading-9 text-white/60">
              بازرگانی صدف با تمرکز بر تأمین کالا از بازارهای
              بین‌المللی، واردات و خدمات بازرگانی و ترخیص کالا
              در سرزمین اصلی و منطقه آزاد اروند فعالیت می‌کند.
            </p>

            <div className="mt-6 flex items-center gap-2 text-xs text-white/50">
              <Globe2 size={17} className="text-accent" />
              <span>Connecting Global Markets</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-white">
              دسترسی سریع
            </h3>

            <div className="mb-6 mt-3 h-1 w-10 rounded-full bg-accent" />

            <ul className="space-y-4">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group flex items-center gap-2 text-sm text-white/60 transition hover:text-accent"
                  >
                    <ArrowLeft
                      size={14}
                      className="text-accent transition group-hover:-translate-x-1"
                    />
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services and Markets */}
          <div>
            <h3 className="text-lg font-bold text-white">
              خدمات و بازارها
            </h3>

            <div className="mb-6 mt-3 h-1 w-10 rounded-full bg-accent" />

            <ul className="space-y-4">
              {serviceLinks.map((item) => (
                <li key={item.title}>
                  <Link
                    href={item.href}
                    className="group flex items-center gap-2 text-sm text-white/60 transition hover:text-accent"
                  >
                    <Package
                      size={15}
                      className="shrink-0 text-accent"
                    />
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <p className="mb-4 text-sm font-bold text-white">
                بازارهای تأمین
              </p>

              <div className="flex flex-wrap gap-2">
                {markets.map((market) => (
                  <span
                    key={market}
                    className="rounded-lg border border-white/10 bg-white/[0.05] px-3 py-1.5 text-xs text-white/65"
                  >
                    {market}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="text-lg font-bold text-white">
              ارتباط با بازرگانی صدف
            </h3>

            <div className="mb-6 mt-3 h-1 w-10 rounded-full bg-accent" />

            <p className="text-sm leading-8 text-white/60">
              برای دریافت اطلاعات بیشتر درباره خدمات و بررسی
              زمینه‌های همکاری، درخواست خود را برای کارشناسان
              بازرگانی صدف ارسال کنید.
            </p>

            <div className="mt-6 space-y-5">

              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-accent">
                  <Building2 size={19} />
                </div>

                <div>
                  <p className="text-sm font-bold text-white">
                    حوزه فعالیت
                  </p>
                  <p className="mt-1 text-xs leading-7 text-white/50">
                    سرزمین اصلی و منطقه آزاد اروند
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-accent">
                  <MapPin size={19} />
                </div>

                <div>
                  <p className="text-sm font-bold text-white">
                    نمایندگی تجاری
                  </p>
                  <p className="mt-1 text-xs text-white/50">
                    جبل علی، امارات متحده عربی
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-accent">
                  <Phone size={19} />
                </div>

                <div>
                  <p className="text-sm font-bold text-white">
                    تماس و مشاوره
                  </p>
                  <p className="mt-1 text-xs text-white/50">
                    از طریق صفحه تماس با ما
                  </p>
                </div>
              </div>

            </div>

            <Link
              href="/contact"
              className="mt-8 inline-flex w-full items-center justify-between rounded-xl bg-secondary px-5 py-4 text-sm font-bold text-white transition hover:bg-white hover:text-brand"
            >
              <span>ارسال درخواست همکاری</span>
              <ArrowLeft size={18} />
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 py-6">
          <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-right">

            <p className="text-xs leading-7 text-white/45">
              © {new Date().getFullYear()} SADAF TRADING
              . تمامی حقوق محفوظ است.
            </p>

            <p className="text-xs text-white/45">
              طراحی و توسعه با تمرکز بر تجارت بین‌المللی
            </p>

          </div>
        </div>

      </div>
    </footer>
  );
}
