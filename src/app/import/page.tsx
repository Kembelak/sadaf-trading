
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpLeft,
  Globe2,
  Package,
  Shirt,
  CarFront,
  Search,
  ClipboardList,
  FileCheck2,
  Handshake,
  CheckCircle2,
  Ship,
  MapPin,
  Boxes,
} from "lucide-react";

export const metadata: Metadata = {
  title: "واردات و تأمین کالا",
  description:
    "خدمات بازرگانی صدف در زمینه بررسی درخواست واردات، تأمین کالا از چین، امارات، عمان و سایر بازارهای جهانی، با تمرکز بر پارچه و لوازم یدکی خودرو.",
};

const markets = [
  {
    code: "CN",
    title: "چین",
    subtitle: "CHINA",
    description:
      "یکی از بازارهای مورد توجه برای پیگیری درخواست‌های تأمین کالا و خرید خارجی.",
    icon: Package,
  },
  {
    code: "AE",
    title: "امارات متحده عربی",
    subtitle: "UNITED ARAB EMIRATES",
    description:
      "بازار منطقه‌ای مهم برای بررسی فرصت‌های تجاری و مسیرهای تأمین کالا.",
    icon: Ship,
  },
  {
    code: "OM",
    title: "عمان",
    subtitle: "OMAN",
    description:
      "یکی دیگر از بازارهای منطقه‌ای مورد توجه در درخواست‌های بازرگانی.",
    icon: Globe2,
  },
  {
    code: "GL",
    title: "سایر بازارهای جهانی",
    subtitle: "GLOBAL MARKETS",
    description:
      "امکان بررسی درخواست‌های تأمین کالا از سایر مبدأهای بین‌المللی.",
    icon: MapPin,
  },
];

const productCategories = [
  {
    number: "01",
    title: "پارچه و منسوجات",
    subtitle: "TEXTILE & FABRIC",
    icon: Shirt,
    description:
      "بررسی درخواست تأمین انواع پارچه بر اساس مشخصات محصول، نوع مصرف، کیفیت و مقدار موردنیاز مشتری.",
    details: [
      "نوع و مشخصات پارچه",
      "ترکیب الیاف و ویژگی‌های محصول",
      "عرض، وزن و مقدار موردنیاز",
      "کشور مبدأ موردنظر",
    ],
  },
  {
    number: "02",
    title: "لوازم یدکی خودرو",
    subtitle: "AUTOMOTIVE SPARE PARTS",
    icon: CarFront,
    description:
      "بررسی درخواست تأمین قطعات و لوازم یدکی خودرو با توجه به مشخصات فنی و اطلاعات موردنیاز سفارش.",
    details: [
      "نام و نوع قطعه",
      "برند و سازنده موردنظر",
      "شماره فنی یا Part Number",
      "مدل خودرو و تعداد موردنیاز",
    ],
  },
];

const process = [
  {
    number: "01",
    icon: ClipboardList,
    title: "دریافت مشخصات کالا",
    description:
      "اطلاعات اولیه محصول، مقدار موردنیاز و بازار مبدأ ترجیحی دریافت می‌شود.",
  },
  {
    number: "02",
    icon: Search,
    title: "بررسی درخواست",
    description:
      "مشخصات کالا و امکان پیگیری درخواست از نظر تجاری و شرایط مرتبط بررسی می‌شود.",
  },
  {
    number: "03",
    icon: FileCheck2,
    title: "بررسی مسیر واردات",
    description:
      "مراحل و اطلاعات موردنیاز برای ادامه فرایند بازرگانی بررسی و هماهنگ می‌شوند.",
  },
  {
    number: "04",
    icon: Handshake,
    title: "هماهنگی همکاری",
    description:
      "نتیجه بررسی و زمینه‌های قابل پیگیری با مشتری مطرح می‌شود.",
  },
];

const requestChecklist = [
  "نام و مشخصات دقیق کالا",
  "کشور یا بازار مبدأ ترجیحی",
  "مقدار یا حجم سفارش",
  "مشخصات فنی و استانداردهای موردنیاز",
  "برند یا تولیدکننده موردنظر",
  "مقصد و شرایط تحویل",
];

export default function ImportPage() {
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

          {/* Breadcrumb */}
          <div className="mb-7 flex items-center gap-3 text-sm text-white/50">
            <Link href="/" className="transition hover:text-accent">
              صفحه اصلی
            </Link>
            <span>/</span>
            <span className="text-accent">واردات کالا</span>
          </div>

          <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">

            <div>
              <div className="inline-flex items-center gap-3 text-sm font-bold text-accent">
                <span className="h-px w-9 bg-accent" />
                INTERNATIONAL IMPORT
              </div>

              <h1 className="mt-6 text-4xl font-extrabold leading-[1.8] text-white md:text-5xl lg:text-6xl">
                مسیر تأمین کالا
                <span className="block text-accent">
                  از بازارهای جهانی
                </span>
              </h1>

              <p className="mt-7 max-w-2xl text-base leading-9 text-white/70">
                بازرگانی صدف با تمرکز بر بازارهای چین، امارات و عمان
                و امکان بررسی سایر بازارهای تأمین، درخواست‌های مرتبط
                با واردات و تأمین کالا را پیگیری می‌کند.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-3 rounded-xl bg-secondary px-7 py-4 font-bold text-white transition hover:bg-white hover:text-brand"
                >
                  ثبت درخواست واردات
                  <ArrowLeft size={19} />
                </Link>

                <Link
                  href="/services"
                  className="inline-flex items-center gap-3 rounded-xl border border-white/20 px-7 py-4 font-bold text-white transition hover:border-accent hover:bg-white/10"
                >
                  سایر خدمات
                  <ArrowUpLeft size={18} />
                </Link>
              </div>
            </div>

            {/* Graphic Panel */}
            <div className="relative mx-auto w-full max-w-md">

              <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#1B4565] to-[#0A2034] p-7 md:p-9">

                <div
                  aria-hidden="true"
                  className="absolute -left-16 -top-16 h-64 w-64 rounded-full border border-white/10"
                />

                <div
                  aria-hidden="true"
                  className="absolute -left-6 -top-6 h-44 w-44 rounded-full border border-white/10"
                />

                <div className="relative">
                  <div className="flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary text-white">
                      <Globe2 size={30} />
                    </div>

                    <span className="text-xs font-bold tracking-[3px] text-accent">
                      GLOBAL SOURCING
                    </span>
                  </div>

                  <div className="py-14 text-center">
                    <Globe2
                      size={110}
                      strokeWidth={0.8}
                      className="mx-auto text-white/80"
                    />

                    <h2 className="mt-6 text-2xl font-extrabold text-white">
                      ارتباط با بازارهای جهانی
                    </h2>

                    <p className="mt-3 text-sm text-white/50">
                      SOURCING & IMPORT
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl border border-white/10 bg-white/[0.06] p-4">
                      <Package size={22} className="text-accent" />
                      <p className="mt-3 text-xs font-bold text-white">
                        تأمین کالا
                      </p>
                    </div>

                    <div className="rounded-xl border border-white/10 bg-white/[0.06] p-4">
                      <Ship size={22} className="text-accent" />
                      <p className="mt-3 text-xs font-bold text-white">
                        واردات کالا
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-5 -right-4 rounded-xl bg-white px-5 py-4 shadow-xl md:-right-7">
                <p className="text-xs font-extrabold text-brand">
                  SADAF TRADING
                </p>
                <p className="mt-1 text-[10px] text-muted">
                  Connecting Global Markets
                </p>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* 2. Markets */}
      <section className="bg-white py-24">
        <div className="container-custom">

          <div className="mb-14 max-w-2xl">
            <span className="text-sm font-bold text-secondary">
              SOURCING DESTINATIONS
            </span>

            <h2 className="mt-5 text-3xl font-extrabold leading-[1.8] text-brand md:text-4xl">
              بازارهای تأمین و مبدأ واردات
            </h2>

            <p className="mt-5 text-sm leading-9 text-muted">
              انتخاب بازار مبدأ به نوع کالا، مشخصات محصول،
              شرایط تأمین و نیاز مشتری بستگی دارد.
              بازرگانی صدف درخواست‌های مرتبط با بازارهای زیر
              را بررسی می‌کند.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {markets.map((market) => {
              const Icon = market.icon;

              return (
                <article
                  key={market.code}
                  className="group rounded-2xl border border-border bg-background-soft p-6 transition duration-300 hover:-translate-y-2 hover:border-secondary/40 hover:bg-white hover:shadow-xl"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-brand text-accent transition group-hover:bg-secondary group-hover:text-white">
                      <Icon size={26} />
                    </div>

                    <span className="text-3xl font-extrabold text-slate-200">
                      {market.code}
                    </span>
                  </div>

                  <h3 className="mt-7 text-lg font-extrabold text-brand">
                    {market.title}
                  </h3>

                  <p className="mt-2 text-[10px] font-bold tracking-widest text-secondary">
                    {market.subtitle}
                  </p>

                  <p className="mt-4 min-h-20 text-sm leading-8 text-muted">
                    {market.description}
                  </p>
                </article>
              );
            })}
          </div>

          {/* Jebel Ali Note */}
          <div className="mt-8 flex items-start gap-4 rounded-2xl border border-secondary/20 bg-secondary/[0.05] p-6">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-secondary">
              <MapPin size={24} />
            </div>

            <div>
              <h3 className="font-bold text-brand">
                ارتباط تجاری در جبل علی
              </h3>

              <p className="mt-2 text-sm leading-8 text-muted">
                بازرگانی صدف دارای نمایندگی در جبل علی امارات است.
                این ارتباط بخشی از ظرفیت‌های منطقه‌ای مجموعه در زمینه فعالیت‌های تجاری است.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* 3. Product Categories */}
      <section className="bg-background-soft py-24">
        <div className="container-custom">

          <div className="mb-14">
            <span className="text-sm font-bold text-secondary">
              PRODUCT CATEGORIES
            </span>

            <h2 className="mt-5 text-3xl font-extrabold leading-[1.8] text-brand md:text-4xl">
              گروه‌های کالایی مورد توجه
            </h2>

            <p className="mt-4 max-w-2xl text-sm leading-9 text-muted">
              برای بررسی دقیق درخواست تأمین، مشخصات فنی و تجاری
              هر کالا اهمیت دارد. دو حوزه زیر از زمینه‌های فعلی
              فعالیت بازرگانی صدف هستند.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {productCategories.map((product) => {
              const Icon = product.icon;

              return (
                <article
                  key={product.number}
                  className="group overflow-hidden rounded-3xl border border-border bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl md:p-9"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand text-accent">
                      <Icon size={32} />
                    </div>

                    <span className="text-4xl font-extrabold text-slate-200">
                      {product.number}
                    </span>
                  </div>

                  <p className="mt-8 text-[10px] font-bold tracking-[2px] text-secondary">
                    {product.subtitle}
                  </p>

                  <h3 className="mt-3 text-2xl font-extrabold text-brand">
                    {product.title}
                  </h3>

                  <p className="mt-5 text-sm leading-9 text-muted">
                    {product.description}
                  </p>

                  <div className="mt-7 rounded-2xl bg-background-soft p-5">
                    <h4 className="mb-4 text-sm font-bold text-brand">
                      اطلاعات موردنیاز برای بررسی
                    </h4>

                    <div className="grid gap-3 sm:grid-cols-2">
                      {product.details.map((detail) => (
                        <div
                          key={detail}
                          className="flex items-start gap-2 text-xs leading-7 text-muted"
                        >
                          <CheckCircle2
                            size={16}
                            className="mt-1 shrink-0 text-secondary"
                          />
                          <span>{detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Link
                    href="/contact"
                    className="mt-7 inline-flex items-center gap-2 font-bold text-secondary transition group-hover:gap-3"
                  >
                    ثبت درخواست تأمین
                    <ArrowLeft size={18} />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Import Process */}
      <section className="bg-brand py-24">
        <div className="container-custom">

          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-sm font-bold text-accent">
              IMPORT REQUEST PROCESS
            </span>

            <h2 className="mt-5 text-3xl font-extrabold leading-[1.8] text-white md:text-4xl">
              مسیر بررسی درخواست واردات
            </h2>

            <p className="mt-5 text-sm leading-8 text-white/60">
              از دریافت اطلاعات اولیه تا بررسی زمینه‌های همکاری،
              مراحل زیر مبنای سازمان‌دهی درخواست مشتری هستند.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((step) => {
              const Icon = step.icon;

              return (
                <article
                  key={step.number}
                  className="rounded-2xl border border-white/10 bg-white/[0.05] p-6 transition hover:-translate-y-1 hover:bg-white/10"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-secondary/20 text-accent">
                      <Icon size={26} />
                    </div>

                    <span className="text-3xl font-extrabold text-white/20">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="mt-7 text-lg font-extrabold text-white">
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

      {/* 5. Customer Checklist */}
      <section className="bg-white py-24">
        <div className="container-custom">

          <div className="grid items-center gap-12 lg:grid-cols-2">

            <div>
              <span className="text-sm font-bold text-secondary">
                IMPORT REQUEST CHECKLIST
              </span>

              <h2 className="mt-5 text-3xl font-extrabold leading-[1.8] text-brand">
                برای ثبت درخواست واردات چه اطلاعاتی لازم است؟
              </h2>

              <p className="mt-5 text-sm leading-9 text-muted">
                برای اینکه درخواست شما با دقت بیشتری بررسی شود،
                بهتر است اطلاعات اولیه کالا و نیاز تجاری خود را
                تا حد امکان مشخص کنید.
              </p>

              <Link
                href="/contact"
                className="mt-8 inline-flex items-center gap-3 rounded-xl bg-brand px-7 py-4 font-bold text-white transition hover:bg-secondary"
              >
                تکمیل فرم درخواست
                <ArrowLeft size={18} />
              </Link>
            </div>

            <div className="rounded-3xl border border-border bg-background-soft p-6 md:p-8">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand text-accent">
                  <ClipboardList size={25} />
                </div>

                <div>
                  <h3 className="font-bold text-brand">
                    چک‌لیست اطلاعات اولیه
                  </h3>
                  <p className="mt-1 text-xs text-muted">
                    INFORMATION CHECKLIST
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {requestChecklist.map((item, index) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-xl border border-border bg-white p-4"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-background-soft text-xs font-bold text-secondary">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="text-sm font-medium text-brand">
                      {item}
                    </span>

                    <CheckCircle2
                      size={17}
                      className="mr-auto shrink-0 text-secondary"
                    />
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 6. Customs Connection */}
      <section className="bg-background-soft py-20">
        <div className="container-custom">

          <div className="flex flex-col justify-between gap-7 rounded-3xl border border-border bg-white p-7 md:flex-row md:items-center md:p-10">

            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand text-accent">
                <Ship size={29} />
              </div>

              <div>
                <h2 className="text-xl font-extrabold text-brand">
                  واردات و پیگیری امور گمرکی
                </h2>

                <p className="mt-3 max-w-2xl text-sm leading-8 text-muted">
                  در کنار خدمات واردات، امور مرتبط با ترخیص کالا
                  در سرزمین اصلی و منطقه آزاد اروند نیز از حوزه‌های
                  فعالیت بازرگانی صدف است.
                </p>
              </div>
            </div>

            <Link
              href="/customs"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-secondary px-6 py-4 font-bold text-secondary transition hover:bg-secondary hover:text-white"
            >
              آشنایی با گمرکات
              <ArrowLeft size={18} />
            </Link>

          </div>
        </div>
      </section>

      {/* 7. CTA */}
      <section className="bg-white py-20">
        <div className="container-custom">

          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-l from-[#173C59] to-brand p-8 text-center md:p-14">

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
                <Boxes size={28} />
              </div>

              <h2 className="mt-7 text-2xl font-extrabold leading-[1.8] text-white md:text-4xl">
                درخواست تأمین یا واردات کالای خود را مطرح کنید.
              </h2>

              <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-white/65">
                مشخصات کالای موردنیاز خود را برای بررسی و
                هماهنگی اولیه به کارشناسان بازرگانی صدف ارسال کنید.
              </p>

              <Link
                href="/contact"
                className="mt-8 inline-flex items-center gap-3 rounded-xl bg-secondary px-8 py-4 font-bold text-white transition hover:bg-white hover:text-brand"
              >
                ثبت درخواست همکاری
                <ArrowLeft size={19} />
              </Link>
            </div>

          </div>
        </div>
      </section>

    </main>
  );
}
