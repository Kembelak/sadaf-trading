
import type { Metadata } from "next";
import Link from "next/link";
import {
  Anchor,
  ArrowLeft,
  ArrowUpLeft,
  Building2,
  CheckCircle2,
  ClipboardList,
  FileCheck2,
  Handshake,
  MapPin,
  Search,
  Ship,
} from "lucide-react";

export const metadata: Metadata = {
  title: "گمرکات منطقه اروند و خدمات ترخیص کالا",
  description:
    "معرفی حوزه فعالیت بازرگانی صدف در زمینه پیگیری امور ترخیص کالا و ظرفیت‌های گمرکی آبادان، خرمشهر، اروندکنار، چوئبده و شادگان.",
};

const customsPoints = [
  {
    number: "01",
    name: "آبادان",
    english: "ABADAN",
    icon: Building2,
    description:
      "یکی از محدوده‌های مورد توجه بازرگانی صدف در بررسی درخواست‌های مرتبط با امور گمرکی منطقه اروند.",
  },
  {
    number: "02",
    name: "خرمشهر",
    english: "KHORRAMSHAHR",
    icon: Ship,
    description:
      "بررسی درخواست‌های تجاری و هماهنگی امور مرتبط با مسیرهای گمرکی خرمشهر.",
  },
  {
    number: "03",
    name: "اروندکنار",
    english: "ARVANDKENAR",
    icon: Anchor,
    description:
      "یکی از نقاط منطقه‌ای مورد توجه در بررسی درخواست‌های مرتبط با گمرکات جنوب کشور.",
  },
  {
    number: "04",
    name: "چوئبده",
    english: "CHOUEBDEH",
    icon: Anchor,
    description:
      "بررسی ظرفیت‌های گمرکی و درخواست‌های مرتبط با محدوده چوئبده.",
  },
  {
    number: "05",
    name: "شادگان",
    english: "SHADEGAN",
    icon: Building2,
    description:
      "یکی از محدوده‌های مورد توجه در بررسی درخواست‌های بازرگانی و گمرکی منطقه.",
  },
];

const customsServices = [
  {
    icon: ClipboardList,
    number: "01",
    title: "بررسی اولیه محموله",
    description:
      "دریافت اطلاعات کالا، مشخصات محموله و شرایط اولیه درخواست مشتری برای بررسی مسیر مرتبط.",
  },
  {
    icon: FileCheck2,
    number: "02",
    title: "بررسی اسناد و مدارک",
    description:
      "بررسی مدارک تجاری و حمل ارائه‌شده و شناسایی اطلاعات تکمیلی موردنیاز، متناسب با نوع محموله.",
  },
  {
    icon: Search,
    number: "03",
    title: "بررسی مسیر ترخیص",
    description:
      "بررسی مسیر گمرکی مرتبط با کالا و شرایط سرزمین اصلی یا منطقه آزاد، بر اساس اطلاعات پرونده.",
  },
  {
    icon: Handshake,
    number: "04",
    title: "هماهنگی و پیگیری امور",
    description:
      "هماهنگی مراحل قابل پیگیری و ارتباط با مشتری در جریان بررسی و انجام امور مرتبط با درخواست.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "دریافت اطلاعات محموله",
    description:
      "نوع کالا، مبدأ، مقصد، مقدار و اطلاعات اولیه حمل دریافت می‌شود.",
  },
  {
    number: "02",
    title: "بررسی اسناد و شرایط",
    description:
      "اطلاعات و مدارک موجود با توجه به نوع کالا و مسیر موردنظر بررسی می‌شوند.",
  },
  {
    number: "03",
    title: "هماهنگی مسیر اجرایی",
    description:
      "مسیر و مراحل قابل پیگیری بر اساس شرایط محموله و ضوابط مربوط بررسی می‌شوند.",
  },
  {
    number: "04",
    title: "پیگیری درخواست",
    description:
      "هماهنگی‌های مرتبط با درخواست و اطلاع‌رسانی به مشتری انجام می‌شود.",
  },
];

const documents = [
  "مشخصات و شرح دقیق کالا",
  "فاکتور تجاری یا پیش‌فاکتور، در صورت وجود",
  "فهرست بسته‌بندی، در صورت وجود",
  "اطلاعات بارنامه و حمل، در صورت صدور",
  "کشور مبدأ و اطلاعات فروشنده",
  "مجوزها و اسناد تکمیلی، حسب مورد",
];

export default function CustomsPage() {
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
          <div className="mb-7 flex flex-wrap items-center gap-3 text-sm text-white/50">
            <Link href="/" className="transition hover:text-accent">
              صفحه اصلی
            </Link>
            <span>/</span>
            <span className="text-accent">گمرکات و خدمات ترخیص</span>
          </div>

          <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">

            <div>
              <div className="inline-flex items-center gap-3 text-sm font-bold text-accent">
                <span className="h-px w-9 bg-accent" />
                CUSTOMS & CLEARANCE
              </div>

              <h1 className="mt-6 text-4xl font-extrabold leading-[1.8] text-white md:text-5xl lg:text-6xl">
                شناخت مسیرهای گمرکی
                <span className="block text-accent">
                  در منطقه اروند
                </span>
              </h1>

              <p className="mt-7 max-w-2xl text-base leading-9 text-white/70">
                بازرگانی صدف با تمرکز بر ظرفیت‌های گمرکی آبادان،
                خرمشهر، اروندکنار، چوئبده و شادگان، در زمینه
                بررسی درخواست‌ها و پیگیری امور مرتبط با ترخیص
                کالا در سرزمین اصلی و منطقه آزاد اروند فعالیت می‌کند.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-3 rounded-xl bg-secondary px-7 py-4 font-bold text-white transition hover:bg-white hover:text-brand"
                >
                  درخواست بررسی محموله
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

              <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#1B4565] to-[#0A2034] p-8 md:p-10">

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
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary text-white">
                      <Anchor size={32} />
                    </div>

                    <span className="text-xs font-bold tracking-[3px] text-accent">
                      ARVAND REGION
                    </span>
                  </div>

                  <div className="py-14 text-center">
                    <Ship
                      size={105}
                      strokeWidth={0.9}
                      className="mx-auto text-white/80"
                    />

                    <h2 className="mt-7 text-2xl font-extrabold text-white">
                      خدمات گمرکی و ترخیص
                    </h2>

                    <p className="mt-3 text-sm text-white/50">
                      CUSTOMS & TRADE SERVICES
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl border border-white/10 bg-white/[0.06] p-4">
                      <MapPin size={22} className="text-accent" />
                      <p className="mt-3 text-xs font-bold text-white">
                        محدوده منطقه اروند
                      </p>
                    </div>

                    <div className="rounded-xl border border-white/10 bg-white/[0.06] p-4">
                      <FileCheck2 size={22} className="text-accent" />
                      <p className="mt-3 text-xs font-bold text-white">
                        بررسی امور ترخیص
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
                  Regional Customs Services
                </p>
              </div>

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
                REGIONAL CUSTOMS COVERAGE
              </span>

              <h2 className="mt-5 text-3xl font-extrabold leading-[1.8] text-brand md:text-4xl">
                اهمیت شناخت مسیر گمرکی
                <span className="text-secondary"> هر محموله</span>
              </h2>

              <p className="mt-6 text-sm leading-9 text-muted md:text-base">
                بررسی امور گمرکی تنها به محل ورود کالا محدود نیست.
                نوع کالا، مبدأ، مقصد، اسناد تجاری، شرایط حمل و
                مقررات مرتبط با سرزمین اصلی یا منطقه آزاد،
                در تعیین مسیر مناسب اهمیت دارند.
              </p>

              <p className="mt-4 text-sm leading-9 text-muted md:text-base">
                به همین دلیل، پیش از هرگونه اقدام، اطلاعات اولیه
                محموله و شرایط درخواست باید بررسی شود تا مراحل
                قابل پیگیری مشخص شوند.
              </p>

              <Link
                href="/contact"
                className="mt-8 inline-flex items-center gap-3 font-bold text-secondary transition hover:text-brand"
              >
                بررسی درخواست گمرکی
                <ArrowLeft size={18} />
              </Link>
            </div>

            {/* Information Panel */}
            <div className="rounded-[2rem] bg-background-soft p-7 md:p-9">

              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand text-accent">
                  <Building2 size={29} />
                </div>

                <div>
                  <h3 className="text-xl font-extrabold text-brand">
                    دو محدوده اصلی فعالیت
                  </h3>
                  <p className="mt-1 text-xs text-muted">
                    CUSTOMS FRAMEWORK
                  </p>
                </div>
              </div>

              <div className="mt-8 space-y-4">

                <div className="rounded-2xl border border-border bg-white p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-background-soft text-secondary">
                      <Building2 size={23} />
                    </div>
                    <h4 className="font-bold text-brand">
                      سرزمین اصلی
                    </h4>
                  </div>

                  <p className="mt-4 text-sm leading-8 text-muted">
                    بررسی امور مرتبط با واردات و ترخیص کالا
                    در چارچوب مقررات و رویه‌های سرزمین اصلی.
                  </p>
                </div>

                <div className="rounded-2xl border border-border bg-white p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-background-soft text-secondary">
                      <Ship size={23} />
                    </div>
                    <h4 className="font-bold text-brand">
                      منطقه آزاد اروند
                    </h4>
                  </div>

                  <p className="mt-4 text-sm leading-8 text-muted">
                    بررسی درخواست‌ها با توجه به شرایط و ضوابط
                    مرتبط با فعالیت‌های تجاری در منطقه آزاد اروند.
                  </p>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Customs Locations */}
      <section className="bg-background-soft py-24">
        <div className="container-custom">

          <div className="mb-14 max-w-3xl">
            <span className="text-sm font-bold text-secondary">
              CUSTOMS LOCATIONS
            </span>

            <h2 className="mt-5 text-3xl font-extrabold leading-[1.8] text-brand md:text-4xl">
              پنج محدوده گمرکی مورد توجه
              <span className="text-secondary"> بازرگانی صدف</span>
            </h2>

            <p className="mt-5 text-sm leading-9 text-muted">
              شناخت نقاط گمرکی منطقه، یکی از مبانی بررسی
              درخواست‌های واردات و ترخیص کالا است.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">

            {customsPoints.map((point) => {
              const Icon = point.icon;

              return (
                <article
                  key={point.number}
                  className="group relative overflow-hidden rounded-2xl border border-border bg-white p-6 transition duration-300 hover:-translate-y-2 hover:border-secondary/40 hover:shadow-xl"
                >
                  <div
                    aria-hidden="true"
                    className="absolute -left-10 -top-10 h-32 w-32 rounded-full bg-background-soft transition group-hover:scale-150 group-hover:bg-secondary/10"
                  />

                  <div className="relative">
                    <div className="flex items-center justify-between">
                      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-brand text-accent transition group-hover:bg-secondary group-hover:text-white">
                        <Icon size={26} />
                      </div>

                      <span className="text-3xl font-extrabold text-slate-200">
                        {point.number}
                      </span>
                    </div>

                    <h3 className="mt-8 text-xl font-extrabold text-brand">
                      {point.name}
                    </h3>

                    <p className="mt-2 text-[10px] font-bold tracking-wider text-secondary">
                      {point.english}
                    </p>

                    <p className="mt-5 min-h-28 text-xs leading-8 text-muted">
                      {point.description}
                    </p>

                    <Link
                      href="/contact"
                      className="mt-6 flex items-center gap-2 border-t border-border pt-5 text-xs font-bold text-secondary transition group-hover:gap-3"
                    >
                      بررسی درخواست
                      <ArrowLeft size={15} />
                    </Link>
                  </div>
                </article>
              );
            })}

          </div>

          <p className="mt-7 text-xs leading-7 text-muted">
            محدوده گمرکی مناسب و امکان انجام عملیات مرتبط با هر محموله،
            پس از بررسی نوع کالا و مقررات قابل اعمال مشخص می‌شود.
          </p>

        </div>
      </section>

      {/* 4. Services */}
      <section className="bg-white py-24">
        <div className="container-custom">

          <div className="mb-14 max-w-2xl">
            <span className="text-sm font-bold text-secondary">
              CUSTOMS SUPPORT
            </span>

            <h2 className="mt-5 text-3xl font-extrabold leading-[1.8] text-brand md:text-4xl">
              حوزه‌های پیگیری امور گمرکی
            </h2>

            <p className="mt-5 text-sm leading-9 text-muted">
              بررسی درخواست و هماهنگی مراحل مرتبط با ترخیص،
              متناسب با اطلاعات محموله و شرایط هر پرونده انجام می‌شود.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">

            {customsServices.map((service) => {
              const Icon = service.icon;

              return (
                <article
                  key={service.number}
                  className="group rounded-2xl border border-border bg-background-soft p-7 transition duration-300 hover:-translate-y-1 hover:border-secondary/40 hover:bg-white hover:shadow-xl"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-brand text-accent">
                      <Icon size={27} />
                    </div>

                    <span className="text-3xl font-extrabold text-slate-200">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="mt-7 text-xl font-extrabold text-brand">
                    {service.title}
                  </h3>

                  <p className="mt-4 text-sm leading-9 text-muted">
                    {service.description}
                  </p>
                </article>
              );
            })}

          </div>
        </div>
      </section>

      {/* 5. Process */}
      <section className="bg-brand py-24">
        <div className="container-custom">

          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-sm font-bold text-accent">
              CLEARANCE PROCESS
            </span>

            <h2 className="mt-5 text-3xl font-extrabold leading-[1.8] text-white md:text-4xl">
              مراحل بررسی و پیگیری محموله
            </h2>

            <p className="mt-5 text-sm leading-8 text-white/60">
              مراحل اولیه بررسی درخواست گمرکی از دریافت اطلاعات
              تا هماهنگی امور مرتبط با محموله.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {processSteps.map((step) => (
              <article
                key={step.number}
                className="rounded-2xl border border-white/10 bg-white/[0.05] p-6 transition hover:-translate-y-1 hover:bg-white/10"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-secondary/20 text-accent">
                    <FileCheck2 size={26} />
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
            ))}

          </div>

        </div>
      </section>

      {/* 6. Documents Checklist */}
      <section className="bg-white py-24">
        <div className="container-custom">

          <div className="grid items-center gap-12 lg:grid-cols-2">

            <div>
              <span className="text-sm font-bold text-secondary">
                REQUIRED INFORMATION
              </span>

              <h2 className="mt-5 text-3xl font-extrabold leading-[1.8] text-brand">
                برای بررسی محموله چه مدارکی لازم است؟
              </h2>

              <p className="mt-5 text-sm leading-9 text-muted">
                برای بررسی اولیه، ارائه اطلاعات و اسناد موجود
                درباره کالا و حمل آن کمک می‌کند تا شرایط درخواست
                دقیق‌تر ارزیابی شود.
              </p>

              <div className="mt-7 rounded-2xl border border-amber-200 bg-amber-50 p-5">
                <p className="text-sm font-bold text-amber-900">
                  توجه
                </p>

                <p className="mt-2 text-xs leading-8 text-amber-800">
                  مدارک لازم برای هر محموله یکسان نیست.
                  اسناد نهایی و مجوزهای احتمالی بر اساس نوع کالا،
                  رویه گمرکی و مقررات مربوط تعیین می‌شوند.
                </p>
              </div>

              <Link
                href="/contact"
                className="mt-8 inline-flex items-center gap-3 rounded-xl bg-brand px-7 py-4 font-bold text-white transition hover:bg-secondary"
              >
                ارسال اطلاعات محموله
                <ArrowLeft size={18} />
              </Link>
            </div>

            <div className="rounded-3xl border border-border bg-background-soft p-6 md:p-8">

              <div className="mb-7 flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand text-accent">
                  <ClipboardList size={28} />
                </div>

                <div>
                  <h3 className="font-extrabold text-brand">
                    اطلاعات اولیه موردنیاز
                  </h3>

                  <p className="mt-1 text-xs text-muted">
                    INITIAL DOCUMENT CHECKLIST
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {documents.map((document, index) => (
                  <div
                    key={document}
                    className="flex items-start gap-3 rounded-xl border border-border bg-white p-4"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-background-soft text-xs font-bold text-secondary">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="pt-1 text-sm leading-7 text-brand">
                      {document}
                    </span>

                    <CheckCircle2
                      size={17}
                      className="mr-auto mt-1 shrink-0 text-secondary"
                    />
                  </div>
                ))}
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* 7. CTA */}
      <section className="bg-background-soft py-20">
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
                <Ship size={28} />
              </div>

              <h2 className="mt-7 text-2xl font-extrabold leading-[1.8] text-white md:text-4xl">
                درباره محموله خود با ما گفت‌وگو کنید.
              </h2>

              <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-white/65">
                اطلاعات اولیه کالا و مسیر موردنظر را ارسال کنید
                تا زمینه‌های همکاری و امکان پیگیری درخواست بررسی شود.
              </p>

              <Link
                href="/contact"
                className="mt-8 inline-flex items-center gap-3 rounded-xl bg-secondary px-8 py-4 font-bold text-white transition hover:bg-white hover:text-brand"
              >
                ثبت درخواست بررسی
                <ArrowLeft size={19} />
              </Link>
            </div>

          </div>
        </div>
      </section>

    </main>
  );
}
