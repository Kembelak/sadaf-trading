
import Link from "next/link";
import {
  Globe2,
  Package,
  FileCheck2,
  Ship,
  ArrowLeft,
} from "lucide-react";

const services = [
  {
    number: "01",
    title: "تأمین کالا از بازارهای جهانی",
    description:
      "شناسایی و تأمین کالا از بازارهای بین‌المللی با تمرکز بر چین، امارات، عمان و سایر مراکز تجاری.",
    icon: Globe2,
  },
  {
    number: "02",
    title: "واردات کالا",
    description:
      "هماهنگی امور بازرگانی و پیگیری فرایند واردات کالا متناسب با نیاز کسب‌وکارها.",
    icon: Package,
  },
  {
    number: "03",
    title: "خدمات ترخیص کالا",
    description:
      "ارائه خدمات و پیگیری امور ترخیص کالا در گمرکات سرزمین اصلی و منطقه آزاد اروند.",
    icon: FileCheck2,
  },
  {
    number: "04",
    title: "خدمات گمرکی منطقه اروند",
    description:
      "بهره‌گیری از ظرفیت گمرکات آبادان، خرمشهر، اروندکنار، چوئبده و شادگان.",
    icon: Ship,
  },
];

export default function Services() {
  return (
    <section className="bg-background-soft py-24">
      <div className="container-custom">

        {/* Section Heading */}
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="text-sm font-bold text-secondary">
              خدمات بازرگانی صدف
            </span>

            <h2 className="mt-4 text-3xl font-extrabold text-brand md:text-4xl">
              راهکارهای تجاری برای
              <span className="text-secondary"> ارتباط با بازارهای جهانی</span>
            </h2>

            <p className="mt-5 leading-9 text-muted">
              از تأمین کالا در بازارهای بین‌المللی تا پیگیری امور واردات
              و ترخیص؛ بازرگانی صدف در مسیر تجارت همراه شماست.
            </p>
          </div>

          <Link
            href="/services"
            className="inline-flex shrink-0 items-center gap-2 font-bold text-secondary transition hover:text-brand"
          >
            مشاهده تمام خدمات
            <ArrowLeft size={18} />
          </Link>
        </div>

        {/* Service Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article
                key={service.number}
                className="group rounded-2xl border border-border bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-secondary/40 hover:shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-background-soft text-secondary transition group-hover:bg-secondary group-hover:text-white">
                    <Icon size={27} strokeWidth={1.7} />
                  </div>

                  <span className="text-3xl font-bold text-slate-200">
                    {service.number}
                  </span>
                </div>

                <h3 className="mt-8 text-lg font-bold leading-8 text-brand">
                  {service.title}
                </h3>

                <p className="mt-4 min-h-24 text-sm leading-8 text-muted">
                  {service.description}
                </p>

                <Link
                  href="/services"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-secondary transition group-hover:gap-3"
                >
                  اطلاعات بیشتر
                  <ArrowLeft size={16} />
                </Link>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}
