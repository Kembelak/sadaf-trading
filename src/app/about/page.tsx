
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpLeft,
  Building2,
  Globe2,
  Package,
  Ship,
  FileCheck2,
  Handshake,
  MapPin,
  UsersRound,
  Compass,
  Network,
} from "lucide-react";

export const metadata: Metadata = {
  title: "درباره بازرگانی صدف",
  description:
    "آشنایی با بازرگانی صدف، زمینه‌های فعالیت در واردات و تأمین کالا، بازارهای بین‌المللی، خدمات بازرگانی و ظرفیت‌های منطقه آزاد اروند.",
};

const businessAreas = [
  {
    icon: Globe2,
    number: "01",
    title: "تأمین بین‌المللی کالا",
    description:
      "پیگیری نیازهای تأمین و خرید کالا از بازارهای چین، امارات، عمان و سایر نقاط جهان.",
  },
  {
    icon: Package,
    number: "02",
    title: "واردات کالا",
    description:
      "هماهنگی امور بازرگانی و پیگیری فرایند واردات متناسب با نوع کالا و نیاز مشتری.",
  },
  {
    icon: FileCheck2,
    number: "03",
    title: "خدمات ترخیص",
    description:
      "پیگیری امور ترخیص کالا در سرزمین اصلی و منطقه آزاد اروند.",
  },
  {
    icon: Handshake,
    number: "04",
    title: "همکاری تجاری",
    description:
      "بررسی درخواست‌های تجاری و ایجاد ارتباط میان نیاز بازار و ظرفیت‌های تأمین.",
  },
];

const markets = [
  { code: "CN", name: "چین", subtitle: "CHINA" },
  { code: "AE", name: "امارات", subtitle: "UAE" },
  { code: "OM", name: "عمان", subtitle: "OMAN" },
  { code: "GL", name: "بازارهای جهانی", subtitle: "GLOBAL" },
];

const customs = [
  "آبادان",
  "خرمشهر",
  "اروندکنار",
  "چوئبده",
  "شادگان",
];

const team = [
  {
    initials: "س.ع",
    name: "سیامک علی شاهپور",
    role: "بنیان‌گذار بازرگانی صدف",
    type: "FOUNDER",
    featured: true,
  },
  {
    initials: "م.ع",
    name: "محمدحسین علی شاهپور",
    role: "کارشناس بازرگانی",
    type: "TRADE SPECIALIST",
    featured: false,
  },
  {
    initials: "ع.پ",
    name: "علی پرویزی",
    role: "کارشناس بازرگانی",
    type: "TRADE SPECIALIST",
    featured: false,
  },
];

export default function AboutPage() {
  return (
    <main>

      {/* 1. Page Hero */}
      <section className="relative isolate overflow-hidden bg-brand py-24 md:py-32">

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 -top-32 -z-10 h-96 w-96 rounded-full bg-secondary/20 blur-3xl"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 right-1/3 -z-10 h-96 w-96 rounded-full bg-accent/10 blur-3xl"
        />

        <div className="container-custom">

          <div className="max-w-3xl">

            <div className="mb-6 flex items-center gap-3 text-sm text-white/50">
              <Link href="/" className="transition hover:text-accent">
                صفحه اصلی
              </Link>
              <span>/</span>
              <span className="text-accent">درباره ما</span>
            </div>

            <div className="inline-flex items-center gap-3 text-sm font-bold text-accent">
              <span className="h-px w-9 bg-accent" />
              ABOUT SADAF TRADING
            </div>

            <h1 className="mt-6 text-4xl font-extrabold leading-[1.8] text-white md:text-5xl lg:text-6xl">
              شناخت بازار،
              <span className="block text-accent">
                ارتباطی فراتر از مرزها
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-9 text-white/70">
              بازرگانی صدف با تمرکز بر تأمین بین‌المللی کالا،
              واردات و خدمات بازرگانی و ترخیص در سرزمین اصلی
              و منطقه آزاد اروند فعالیت می‌کند.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/services"
                className="inline-flex items-center gap-3 rounded-xl bg-secondary px-6 py-4 font-bold text-white transition hover:bg-white hover:text-brand"
              >
                آشنایی با خدمات
                <ArrowLeft size={18} />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-3 rounded-xl border border-white/20 px-6 py-4 font-bold text-white transition hover:border-accent hover:bg-white/10"
              >
                ارتباط با ما
                <ArrowUpLeft size={18} />
              </Link>
            </div>

          </div>

        </div>
      </section>

      {/* 2. Company Introduction */}
      <section className="bg-white py-24">
        <div className="container-custom">

          <div className="grid items-center gap-14 lg:grid-cols-2">

            <div>
              <span className="text-sm font-bold text-secondary">
                هویت بازرگانی صدف
              </span>

              <h2 className="mt-5 text-3xl font-extrabold leading-[1.8] text-brand md:text-4xl">
                پیوند میان
                <span className="text-secondary">
                  {" "}نیاز بازار و ظرفیت تأمین
                </span>
              </h2>

              <p className="mt-6 text-sm leading-9 text-muted md:text-base">
                فعالیت در تجارت بین‌المللی، مستلزم شناخت بازارهای
                تأمین، آگاهی از فرایندهای بازرگانی و توجه به مسیر
                واردات و ترخیص کالا است.
              </p>

              <p className="mt-4 text-sm leading-9 text-muted md:text-base">
                بازرگانی صدف با تمرکز بر بازارهای چین، امارات و عمان
                و همچنین ظرفیت‌های تجاری و گمرکی منطقه اروند،
                در زمینه تأمین کالا، واردات و خدمات بازرگانی فعالیت می‌کند.
              </p>

              <p className="mt-4 text-sm leading-9 text-muted md:text-base">
                پارچه و لوازم یدکی خودرو از جمله زمینه‌های کالایی
                فعالیت این مجموعه هستند و ارتباط با بازارهای جهانی،
                مسیر توسعه همکاری‌های تجاری را فراهم می‌کند.
              </p>

              <Link
                href="/contact"
                className="mt-8 inline-flex items-center gap-3 font-bold text-secondary transition hover:text-brand"
              >
                گفت‌وگو درباره فرصت‌های همکاری
                <ArrowLeft size={19} />
              </Link>
            </div>

            {/* Graphic Company Panel */}
            <div className="relative">

              <div className="relative overflow-hidden rounded-[2rem] bg-brand p-8 md:p-10">

                <div
                  aria-hidden="true"
                  className="absolute -left-20 -top-20 h-72 w-72 rounded-full border border-white/10"
                />

                <div
                  aria-hidden="true"
                  className="absolute -left-8 -top-8 h-48 w-48 rounded-full border border-white/10"
                />

                <div className="relative">

                  <div className="flex items-center justify-between">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary text-white">
                      <Ship size={34} />
                    </div>

                    <span className="text-xs font-bold tracking-[3px] text-accent">
                      SADAF TRADING
                    </span>
                  </div>

                  <div className="py-16 text-center">
                    <Globe2
                      size={110}
                      strokeWidth={0.8}
                      className="mx-auto text-white/80"
                    />

                    <h3 className="mt-7 text-2xl font-extrabold text-white">
                      تجارت بدون مرز
                    </h3>

                    <p className="mt-3 text-sm text-white/50">
                      Connecting Global Markets
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3">

                    <div className="rounded-xl border border-white/10 bg-white/[0.06] p-4">
                      <Globe2 className="text-accent" size={22} />
                      <p className="mt-3 text-xs font-bold text-white">
                        بازارهای جهانی
                      </p>
                    </div>

                    <div className="rounded-xl border border-white/10 bg-white/[0.06] p-4">
                      <MapPin className="text-accent" size={22} />
                      <p className="mt-3 text-xs font-bold text-white">
                        منطقه اروند
                      </p>
                    </div>

                  </div>

                </div>
              </div>

              <div className="absolute -bottom-5 -right-4 rounded-xl border border-border bg-white px-5 py-4 shadow-xl md:-right-7">
                <p className="text-xs font-bold text-brand">
                  SADAF TRADING
                </p>
                <p className="mt-1 text-[10px] text-muted">
                  تجارت و تأمین بین‌المللی
                </p>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* 3. Business Areas */}
      <section className="bg-background-soft py-24">
        <div className="container-custom">

          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-sm font-bold text-secondary">
              زمینه‌های فعالیت
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-[1.8] text-brand md:text-4xl">
              خدمات و حوزه‌های تخصصی
            </h2>

            <p className="mt-4 text-sm leading-8 text-muted">
              فعالیت‌های بازرگانی صدف در مسیر تأمین کالا،
              واردات و پیگیری امور تجاری تعریف می‌شوند.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {businessAreas.map((area) => {
              const Icon = area.icon;

              return (
                <article
                  key={area.number}
                  className="group rounded-2xl border border-border bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-secondary/40 hover:shadow-xl"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-background-soft text-secondary transition group-hover:bg-secondary group-hover:text-white">
                      <Icon size={27} />
                    </div>

                    <span className="text-3xl font-extrabold text-slate-200">
                      {area.number}
                    </span>
                  </div>

                  <h3 className="mt-7 text-lg font-bold leading-8 text-brand">
                    {area.title}
                  </h3>

                  <p className="mt-4 text-sm leading-8 text-muted">
                    {area.description}
                  </p>
                </article>
              );
            })}
          </div>

        </div>
      </section>

      {/* 4. Markets and Regional Coverage */}
      <section className="bg-white py-24">
        <div className="container-custom">

          <div className="grid gap-12 lg:grid-cols-2">

            {/* Markets */}
            <div>
              <div className="mb-8">
                <span className="text-sm font-bold text-secondary">
                  INTERNATIONAL SOURCING
                </span>

                <h2 className="mt-4 text-3xl font-extrabold leading-[1.8] text-brand">
                  بازارهای تأمین کالا
                </h2>

                <p className="mt-4 text-sm leading-8 text-muted">
                  تمرکز بر بازارهای تجاری بین‌المللی و امکان
                  پیگیری تأمین کالا از مبادی مختلف جهان.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {markets.map((market) => (
                  <div
                    key={market.code}
                    className="group rounded-2xl border border-border bg-background-soft p-6 transition hover:border-secondary/40 hover:bg-white hover:shadow-lg"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand text-sm font-extrabold tracking-wider text-accent">
                      {market.code}
                    </div>

                    <h3 className="mt-5 font-bold text-brand">
                      {market.name}
                    </h3>

                    <p className="mt-2 text-[10px] font-bold tracking-widest text-muted">
                      {market.subtitle}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Regional Coverage */}
            <div className="rounded-[2rem] bg-brand p-7 md:p-9">

              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-accent">
                  <MapPin size={25} />
                </div>

                <div>
                  <span className="text-xs font-bold text-accent">
                    ARVAND FREE ZONE
                  </span>
                  <h2 className="mt-1 text-xl font-extrabold text-white">
                    ظرفیت‌های گمرکی منطقه اروند
                  </h2>
                </div>
              </div>

              <p className="mt-6 text-sm leading-8 text-white/65">
                توجه به موقعیت جغرافیایی و ظرفیت‌های گمرکی منطقه اروند،
                بخشی از تمرکز فعالیت‌های بازرگانی صدف است.
              </p>

              <div className="mt-8 space-y-3">
                {customs.map((name, index) => (
                  <div
                    key={name}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.05] px-5 py-4 transition hover:bg-white/10"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-bold text-accent">
                        0{index + 1}
                      </span>

                      <span className="text-sm font-bold text-white">
                        {name}
                      </span>
                    </div>

                    <MapPin size={17} className="text-white/40" />
                  </div>
                ))}
              </div>

              <Link
                href="/customs"
                className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-accent transition hover:text-white"
              >
                آشنایی با گمرکات منطقه
                <ArrowLeft size={17} />
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* 5. Team */}
      <section className="bg-background-soft py-24">
        <div className="container-custom">

          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <span className="text-sm font-bold text-secondary">
                OUR TEAM
              </span>

              <h2 className="mt-4 text-3xl font-extrabold text-brand md:text-4xl">
                تیم بازرگانی صدف
              </h2>

              <p className="mt-4 max-w-2xl text-sm leading-8 text-muted">
                معرفی بنیان‌گذار و کارشناسان بازرگانی مجموعه.
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm font-semibold text-secondary">
              <UsersRound size={20} />
              <span>سرمایه انسانی مجموعه</span>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {team.map((person) => (
              <article
                key={person.name}
                className={`group relative overflow-hidden rounded-3xl border p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl ${
                  person.featured
                    ? "border-brand bg-brand text-white"
                    : "border-border bg-white text-brand"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] font-bold tracking-[2px] ${
                    person.featured ? "text-accent" : "text-secondary"
                  }`}>
                    {person.type}
                  </span>

                  <Network
                    size={21}
                    className={person.featured ? "text-white/30" : "text-slate-300"}
                  />
                </div>

                <div
                  className={`mt-8 flex h-24 w-24 items-center justify-center rounded-3xl border text-2xl font-extrabold shadow-md ${
                    person.featured
                      ? "border-accent/30 bg-accent text-brand"
                      : "border-secondary/20 bg-brand text-white"
                  }`}
                  aria-hidden="true"
                >
                  {person.initials}
                </div>

                <h3 className="mt-7 text-xl font-extrabold">
                  {person.name}
                </h3>

                <p className={`mt-3 text-sm font-semibold ${
                  person.featured ? "text-accent" : "text-secondary"
                }`}>
                  {person.role}
                </p>

                <div className={`mt-7 border-t pt-5 ${
                  person.featured ? "border-white/10" : "border-border"
                }`}>
                  <span className={`text-xs ${
                    person.featured ? "text-white/50" : "text-muted"
                  }`}>
                    SADAF TRADING
                  </span>
                </div>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* 6. Final CTA */}
      <section className="bg-white py-20">
        <div className="container-custom">

          <div className="relative overflow-hidden rounded-[2rem] bg-brand px-7 py-12 text-center md:px-12 md:py-16">

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-32 h-72 w-72 rounded-full border border-white/10"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-40 -left-20 h-80 w-80 rounded-full bg-secondary/20 blur-3xl"
            />

            <div className="relative">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-accent">
                <Compass size={29} />
              </div>

              <h2 className="mt-7 text-2xl font-extrabold leading-[1.8] text-white md:text-4xl">
                برای شروع همکاری آماده‌ایم.
              </h2>

              <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-white/65">
                درخواست تجاری خود را با کارشناسان بازرگانی صدف مطرح کنید
                تا زمینه‌های همکاری بررسی شوند.
              </p>

              <Link
                href="/contact"
                className="mt-8 inline-flex items-center gap-3 rounded-xl bg-secondary px-8 py-4 font-bold text-white transition hover:bg-white hover:text-brand"
              >
                ارتباط با کارشناسان
                <ArrowLeft size={19} />
              </Link>
            </div>
          </div>

        </div>
      </section>

    </main>
  );
}
