
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpLeft,
  Globe2,
  Package,
  FileCheck2,
  Handshake,
  Ship,
  ClipboardCheck,
  Search,
  CheckCircle2,
  Boxes,
  MapPin,
  Building2,
} from "lucide-react";

export const metadata: Metadata = {
  title: "خدمات بازرگانی",
  description:
    "آشنایی با خدمات بازرگانی صدف در زمینه تأمین کالا از بازارهای بین‌المللی، واردات، پیگیری امور ترخیص و هماهنگی فرایندهای تجاری در منطقه اروند.",
};

const services = [
  {
    number: "01",
    icon: Globe2,
    eyebrow: "INTERNATIONAL SOURCING",
    title: "تأمین کالا از بازارهای جهانی",
    description:
      "پیگیری نیازهای تأمین کالا از بازارهای بین‌المللی با تمرکز بر چین، امارات، عمان و سایر مراکز تجاری.",
    features: [
      "بررسی درخواست تأمین کالا",
      "پیگیری ارتباط با بازارهای هدف",
      "هماهنگی اولیه خرید و تأمین",
    ],
  },
  {
    number: "02",
    icon: Package,
    eyebrow: "IMPORT SERVICES",
    title: "خدمات واردات کالا",
    description:
      "هماهنگی امور بازرگانی مرتبط با واردات کالا و بررسی نیازهای مشتری در مسیر تأمین خارجی.",
    features: [
      "بررسی نوع و مشخصات کالا",
      "هماهنگی امور مرتبط با خرید",
      "پیگیری مراحل بازرگانی واردات",
    ],
  },
  {
    number: "03",
    icon: FileCheck2,
    eyebrow: "CUSTOMS SERVICES",
    title: "پیگیری امور ترخیص کالا",
    description:
      "بررسی و هماهنگی امور مرتبط با ترخیص کالا در سرزمین اصلی و منطقه آزاد اروند، متناسب با شرایط هر محموله.",
    features: [
      "بررسی اطلاعات و مشخصات محموله",
      "پیگیری امور مرتبط با ترخیص",
      "هماهنگی مراحل اجرایی مربوطه",
    ],
  },
  {
    number: "04",
    icon: Handshake,
    eyebrow: "TRADE COORDINATION",
    title: "هماهنگی امور بازرگانی",
    description:
      "بررسی نیازهای تجاری و ایجاد ارتباط میان درخواست مشتری، بازارهای تأمین و ظرفیت‌های اجرایی.",
    features: [
      "دریافت و بررسی درخواست مشتری",
      "شناسایی مسیر مناسب همکاری",
      "هماهنگی مراحل مرتبط با سفارش",
    ],
  },
];

const steps = [
  {
    number: "01",
    icon: ClipboardCheck,
    title: "دریافت درخواست",
    description:
      "مشخصات اولیه کالا، نیاز تجاری و اطلاعات موردنیاز مشتری دریافت می‌شود.",
  },
  {
    number: "02",
    icon: Search,
    title: "بررسی و ارزیابی",
    description:
      "درخواست از نظر نوع کالا، مبدأ تأمین و مسیر موردنظر بررسی می‌شود.",
  },
  {
    number: "03",
    icon: Handshake,
    title: "هماهنگی همکاری",
    description:
      "زمینه‌های همکاری و مراحل قابل پیگیری با مشتری هماهنگ می‌شوند.",
  },
];

export default function ServicesPage() {
  return (
    <main>

      {/* 1. Hero */}
      <section className="relative isolate overflow-hidden bg-brand py-24 md:py-32">

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 -top-40 -z-10 h-96 w-96 rounded-full bg-secondary/20 blur-3xl"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 right-1/3 -z-10 h-96 w-96 rounded-full bg-accent/10 blur-3xl"
        />

        <div className="container-custom">

          <div className="mb-7 flex items-center gap-3 text-sm text-white/50">
            <Link href="/" className="transition hover:text-accent">
              صفحه اصلی
            </Link>
            <span>/</span>
            <span className="text-accent">خدمات بازرگانی</span>
          </div>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-3 text-sm font-bold text-accent">
              <span className="h-px w-9 bg-accent" />
              SADAF BUSINESS SERVICES
            </div>

            <h1 className="mt-6 text-4xl font-extrabold leading-[1.8] text-white md:text-5xl lg:text-6xl">
              راهکارهای بازرگانی
              <span className="block text-accent">
                برای توسعه تجارت شما
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-9 text-white/70">
              بازرگانی صدف در زمینه تأمین کالا از بازارهای جهانی،
              واردات و پیگیری امور تجاری و ترخیص فعالیت می‌کند.
              هدف ما بررسی نیاز مشتری و هماهنگی مسیر مناسب همکاری است.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 rounded-xl bg-secondary px-7 py-4 font-bold text-white transition hover:bg-white hover:text-brand"
              >
                درخواست مشاوره
                <ArrowLeft size={19} />
              </Link>

              <Link
                href="/about"
                className="inline-flex items-center gap-3 rounded-xl border border-white/20 px-7 py-4 font-bold text-white transition hover:border-accent hover:bg-white/10"
              >
                درباره بازرگانی صدف
                <ArrowUpLeft size={18} />
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* 2. Introduction */}
      <section className="bg-white py-20 md:py-24">
        <div className="container-custom">

          <div className="grid items-center gap-12 lg:grid-cols-2">

            <div>
              <span className="text-sm font-bold text-secondary">
                BUSINESS SOLUTIONS
              </span>

              <h2 className="mt-5 text-3xl font-extrabold leading-[1.8] text-brand md:text-4xl">
                از شناخت نیاز بازار
                <span className="text-secondary"> تا پیگیری مسیر تأمین</span>
              </h2>

              <p className="mt-6 text-sm leading-9 text-muted md:text-base">
                انتخاب مسیر مناسب برای تأمین و واردات کالا،
                به شناخت بازار هدف، مشخصات محصول و شرایط
                بازرگانی بستگی دارد.
              </p>

              <p className="mt-4 text-sm leading-9 text-muted md:text-base">
                خدمات بازرگانی صدف با توجه به نوع درخواست مشتری
                تعریف می‌شوند تا مسیرهای قابل بررسی برای تأمین،
                واردات و ترخیص کالا مشخص شوند.
              </p>
            </div>

            {/* Graphic Panel */}
            <div className="relative overflow-hidden rounded-[2rem] bg-background-soft p-7 md:p-10">

              <div
                aria-hidden="true"
                className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-secondary/10"
              />

              <div className="relative">
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand text-accent">
                    <Ship size={29} />
                  </div>

                  <span className="text-xs font-bold tracking-[3px] text-secondary">
                    SADAF TRADING
                  </span>
                </div>

                <div className="mt-12 space-y-4">

                  <div className="flex items-center gap-4 rounded-2xl border border-border bg-white p-5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-background-soft text-secondary">
                      <Globe2 size={24} />
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-brand">بازارهای بین‌المللی</p>
                      <p className="mt-1 text-xs text-muted">
                        چین، امارات، عمان و سایر بازارها
                      </p>
                    </div>
                    <ArrowLeft size={17} className="text-secondary" />
                  </div>

                  <div className="mr-6 flex items-center gap-4 rounded-2xl border border-border bg-white p-5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-background-soft text-secondary">
                      <Package size={24} />
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-brand">تأمین و واردات</p>
                      <p className="mt-1 text-xs text-muted">
                        پیگیری نیازهای تجاری
                      </p>
                    </div>
                    <ArrowLeft size={17} className="text-secondary" />
                  </div>

                  <div className="mr-12 flex items-center gap-4 rounded-2xl border border-border bg-white p-5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-background-soft text-secondary">
                      <FileCheck2 size={24} />
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-brand">پیگیری امور ترخیص</p>
                      <p className="mt-1 text-xs text-muted">
                        سرزمین اصلی و منطقه اروند
                      </p>
                    </div>
                    <ArrowLeft size={17} className="text-secondary" />
                  </div>

                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 3. Services */}
      <section className="bg-background-soft py-24">
        <div className="container-custom">

          <div className="mb-14 max-w-2xl">
            <span className="text-sm font-bold text-secondary">
              OUR SERVICES
            </span>

            <h2 className="mt-5 text-3xl font-extrabold leading-[1.8] text-brand md:text-4xl">
              خدمات اصلی بازرگانی صدف
            </h2>

            <p className="mt-5 text-sm leading-9 text-muted">
              چهار محور اصلی فعالیت مجموعه که بر اساس نیاز مشتری
              و شرایط هر درخواست قابل بررسی و پیگیری هستند.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">

            {services.map((service) => {
              const Icon = service.icon;

              return (
                <article
                  key={service.number}
                  className="group relative overflow-hidden rounded-3xl border border-border bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-secondary/40 hover:shadow-xl md:p-9"
                >
                  <div className="absolute -left-12 -top-12 h-40 w-40 rounded-full bg-background-soft transition group-hover:scale-150 group-hover:bg-secondary/10" />

                  <div className="relative">

                    <div className="flex items-start justify-between">
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-background-soft text-secondary transition group-hover:bg-secondary group-hover:text-white">
                        <Icon size={29} strokeWidth={1.6} />
                      </div>

                      <span className="text-4xl font-extrabold text-slate-200">
                        {service.number}
                      </span>
                    </div>

                    <p className="mt-8 text-[10px] font-bold tracking-[2px] text-secondary">
                      {service.eyebrow}
                    </p>

                    <h3 className="mt-3 text-xl font-extrabold leading-9 text-brand">
                      {service.title}
                    </h3>

                    <p className="mt-4 text-sm leading-8 text-muted">
                      {service.description}
                    </p>

                    <div className="mt-7 space-y-3 border-t border-border pt-6">
                      {service.features.map((feature) => (
                        <div
                          key={feature}
                          className="flex items-start gap-3 text-sm text-foreground"
                        >
                          <CheckCircle2
                            size={17}
                            className="mt-1 shrink-0 text-secondary"
                          />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>

                    <Link
                      href="/contact"
                      className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-secondary transition group-hover:gap-3"
                    >
                      درخواست بررسی این خدمت
                      <ArrowLeft size={17} />
                    </Link>

                  </div>
                </article>
              );
            })}

          </div>

        </div>
      </section>

      {/* 4. Product Categories */}
      <section className="bg-white py-24">
        <div className="container-custom">

          <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">

            <div>
              <span className="text-sm font-bold text-secondary">
                PRODUCT CATEGORIES
              </span>

              <h2 className="mt-5 text-3xl font-extrabold leading-[1.8] text-brand">
                زمینه‌های کالایی فعالیت
              </h2>

              <p className="mt-5 text-sm leading-9 text-muted">
                بازرگانی صدف در زمینه‌های کالایی مختلف فعالیت دارد.
                در حال حاضر پارچه و لوازم یدکی خودرو از جمله
                حوزه‌های مورد توجه این مجموعه هستند.
              </p>

              <Link
                href="/contact"
                className="mt-8 inline-flex items-center gap-2 font-bold text-secondary transition hover:text-brand"
              >
                استعلام درباره تأمین کالا
                <ArrowLeft size={18} />
              </Link>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">

              <article className="rounded-3xl border border-border bg-background-soft p-7 transition hover:bg-white hover:shadow-lg">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand text-accent">
                  <Boxes size={28} />
                </div>

                <h3 className="mt-7 text-xl font-extrabold text-brand">
                  پارچه و منسوجات
                </h3>

                <p className="mt-4 text-sm leading-8 text-muted">
                  پیگیری نیازهای تأمین و واردات انواع پارچه
                  بر اساس مشخصات و درخواست مشتری.
                </p>
              </article>

              <article className="rounded-3xl border border-border bg-background-soft p-7 transition hover:bg-white hover:shadow-lg">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand text-accent">
                  <Package size={28} />
                </div>

                <h3 className="mt-7 text-xl font-extrabold text-brand">
                  لوازم یدکی خودرو
                </h3>

                <p className="mt-4 text-sm leading-8 text-muted">
                  بررسی و پیگیری درخواست‌های تأمین قطعات
                  و لوازم یدکی خودرو.
                </p>
              </article>

            </div>
          </div>
        </div>
      </section>

      {/* 5. Cooperation Process */}
      <section className="bg-brand py-24">
        <div className="container-custom">

          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-sm font-bold text-accent">
              COOPERATION PROCESS
            </span>

            <h2 className="mt-5 text-3xl font-extrabold leading-[1.8] text-white md:text-4xl">
              مسیر شروع همکاری
            </h2>

            <p className="mt-4 text-sm leading-8 text-white/60">
              مراحل اولیه بررسی درخواست و هماهنگی همکاری بازرگانی.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <article
                  key={step.number}
                  className="rounded-2xl border border-white/10 bg-white/[0.05] p-7 transition hover:-translate-y-1 hover:bg-white/10"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-secondary/20 text-accent">
                      <Icon size={27} />
                    </div>

                    <span className="text-3xl font-extrabold text-white/20">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="mt-7 text-xl font-bold text-white">
                    {step.title}
                  </h3>

                  <p className="mt-4 text-sm leading-8 text-white/60">
                    {step.description}
                  </p>
                </article>
              );
            })}
          </div>

        </div>
      </section>

      {/* 6. What We Need From You */}
      <section className="bg-white py-20">
        <div className="container-custom">

          <div className="rounded-3xl border border-border bg-background-soft p-7 md:p-10">

            <div className="grid items-center gap-9 lg:grid-cols-2">

              <div>
                <span className="text-sm font-bold text-secondary">
                  START YOUR REQUEST
                </span>

                <h2 className="mt-4 text-2xl font-extrabold leading-[1.8] text-brand md:text-3xl">
                  برای بررسی درخواست شما چه اطلاعاتی لازم است؟
                </h2>

                <p className="mt-4 text-sm leading-8 text-muted">
                  هرچه اطلاعات اولیه درخواست دقیق‌تر باشد،
                  بررسی نیاز و انتخاب مسیر همکاری آسان‌تر خواهد بود.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  "نام و مشخصات کالا",
                  "کشور یا بازار مبدأ",
                  "مقدار و حجم موردنیاز",
                  "مشخصات فنی یا تجاری",
                  "مقصد یا محل تحویل",
                  "نوع خدمات موردنیاز",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-xl border border-border bg-white p-4"
                  >
                    <CheckCircle2 size={18} className="shrink-0 text-secondary" />
                    <span className="text-sm font-medium text-brand">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* 7. CTA */}
      <section className="bg-white pb-24">
        <div className="container-custom">
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-l from-[#173C59] to-brand p-8 text-center md:p-14">

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-32 h-72 w-72 rounded-full border border-white/10"
            />

            <div className="relative">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-accent">
                <Building2 size={27} />
              </div>

              <h2 className="mt-7 text-2xl font-extrabold leading-[1.8] text-white md:text-4xl">
                درخواست تجاری خود را مطرح کنید.
              </h2>

              <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-white/65">
                برای بررسی زمینه‌های همکاری در تأمین کالا،
                واردات و خدمات بازرگانی با کارشناسان صدف ارتباط بگیرید.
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
