
import Link from "next/link";
import {
  Globe2,
  Ship,
  Package,
  Plane,
  ArrowLeft,
  ArrowUpLeft,
} from "lucide-react";

const markets = [
  {
    code: "CN",
    english: "CHINA",
    title: "چین",
    subtitle: "CHINA MARKET",
    description:
      "تأمین و خرید کالا از بازار چین و پیگیری نیازهای وارداتی متناسب با درخواست مشتریان.",
    icon: Package,
    accent: "from-red-500/20 to-orange-500/5",
  },
  {
    code: "AE",
    english: "UAE",
    title: "امارات متحده عربی",
    subtitle: "UNITED ARAB EMIRATES",
    description:
      "ارتباط با بازار تجاری امارات و استفاده از ظرفیت‌های بازرگانی و لجستیکی این کشور.",
    icon: Ship,
    accent: "from-teal-500/20 to-cyan-500/5",
  },
  {
    code: "OM",
    english: "OMAN",
    title: "عمان",
    subtitle: "OMAN MARKET",
    description:
      "پیگیری تأمین کالا و فرصت‌های تجاری از بازار عمان در مسیر واردات و تجارت منطقه‌ای.",
    icon: Globe2,
    accent: "from-amber-500/20 to-yellow-500/5",
  },
  {
    code: "GL",
    english: "GLOBAL",
    title: "سایر بازارهای جهانی",
    subtitle: "GLOBAL SOURCING",
    description:
      "امکان پیگیری سفارش‌ها و محموله‌ها از مبادی مختلف دنیا و کارگوهای بین‌المللی.",
    icon: Plane,
    accent: "from-blue-500/20 to-indigo-500/5",
  },
];

export default function Markets() {
  return (
    <section className="relative overflow-hidden bg-brand py-24">
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-secondary/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />

      <div className="container-custom relative">

        {/* Section Heading */}
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="text-sm font-bold text-accent">
              شبکه تأمین بین‌المللی
            </span>

            <h2 className="mt-5 text-3xl font-extrabold leading-[1.8] text-white md:text-4xl">
              دسترسی به بازارهای
              <span className="text-accent"> تأمین جهانی</span>
            </h2>

            <p className="mt-5 leading-9 text-white/70">
              بازرگانی صدف با تمرکز بر بازارهای چین، امارات و عمان
              و امکان پیگیری محموله‌ها از سایر نقاط جهان،
              در مسیر تأمین و واردات کالا همراه کسب‌وکارهاست.
            </p>
          </div>

          <Link
            href="/import"
            className="inline-flex shrink-0 items-center gap-2 font-bold text-accent transition hover:text-white"
          >
            آشنایی با خدمات واردات
            <ArrowLeft size={18} />
          </Link>
        </div>

        {/* Market Cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {markets.map((market) => {
            const Icon = market.icon;

            return (
              <article
                key={market.code}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.06] p-7 transition duration-300 hover:-translate-y-2 hover:border-accent/50 hover:bg-white/10"
              >
                {/* Decorative Background */}
                <div
                  className={`absolute -left-12 -top-12 h-40 w-40 rounded-full bg-gradient-to-br ${market.accent} blur-2xl transition duration-300 group-hover:scale-150`}
                />

                <div className="relative">
                  <div className="flex items-start justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white/10 text-accent">
                      <Icon size={27} strokeWidth={1.6} />
                    </div>

                    <span className="text-4xl font-extrabold tracking-wider text-white/10">
                      {market.code}
                    </span>
                  </div>

                  <p className="mt-8 text-[10px] font-bold tracking-[2px] text-accent">
                    {market.subtitle}
                  </p>

                  <h3 className="mt-3 min-h-14 text-xl font-bold leading-8 text-white">
                    {market.title}
                  </h3>

                  <p className="mt-4 min-h-24 text-sm leading-8 text-white/65">
                    {market.description}
                  </p>

                  <div className="mt-6 border-t border-white/10 pt-5">
                    <div className="flex items-center gap-2 text-sm font-medium text-white/70 transition group-hover:text-accent">
                      <span>مسیرهای تأمین کالا</span>
                      <ArrowUpLeft size={16} />
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom Message */}
        <div className="mt-12 flex flex-col justify-between gap-5 rounded-2xl border border-white/10 bg-white/[0.05] p-7 md:flex-row md:items-center">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary/20 text-accent">
              <Globe2 size={25} />
            </div>

            <div>
              <h3 className="font-bold text-white">
                تجارت بدون محدودیت در بازارهای جهانی
              </h3>

              <p className="mt-1 text-sm text-white/60">
                نیاز تجاری خود را با کارشناسان بازرگانی صدف مطرح کنید.
              </p>
            </div>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-secondary px-6 py-3 font-bold text-white transition hover:bg-secondary/80"
          >
            ارتباط با کارشناسان
            <ArrowLeft size={18} />
          </Link>
        </div>

      </div>
    </section>
  );
}
