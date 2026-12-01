
import {
  Globe2,
  MapPinned,
  FileCheck2,
  Handshake,
  ArrowLeft,
} from "lucide-react";
import Link from "next/link";

const advantages = [
  {
    icon: Globe2,
    title: "ارتباط با بازارهای جهانی",
    description:
      "امکان تأمین و پیگیری خرید کالا از بازارهای تجاری چین، امارات، عمان و سایر نقاط جهان.",
  },
  {
    icon: MapPinned,
    title: "تمرکز بر منطقه اروند",
    description:
      "شناخت ظرفیت‌های تجاری، گمرکی و لجستیکی منطقه آزاد اروند و بنادر پیرامونی.",
  },
  {
    icon: FileCheck2,
    title: "شناخت فرایندهای گمرکی",
    description:
      "آشنایی با ظرفیت گمرکات آبادان، خرمشهر، اروندکنار، چوئبده و شادگان.",
  },
  {
    icon: Handshake,
    title: "همراهی کارشناسان بازرگانی",
    description:
      "پیگیری امور تجاری با همراهی کارشناسان و ارتباط مستقیم برای هماهنگی مراحل همکاری.",
  },
];

export default function WhySadaf() {
  return (
    <section className="bg-white py-24">
      <div className="container-custom">

        <div className="grid items-center gap-16 lg:grid-cols-2">

          {/* Introduction */}
          <div>
            <span className="text-sm font-bold text-secondary">
              چرا بازرگانی صدف؟
            </span>

            <h2 className="mt-5 text-3xl font-extrabold leading-[1.8] text-brand md:text-4xl">
              شناخت بازار،
              <span className="text-secondary"> تسلط بر مسیر تجارت</span>
            </h2>

            <p className="mt-6 leading-9 text-muted">
              تجارت بین‌المللی تنها به خرید و فروش کالا محدود نمی‌شود.
              شناخت بازارهای تأمین، آگاهی از فرایندهای واردات و ترخیص
              و انتخاب مسیر مناسب، نقش مهمی در موفقیت یک فعالیت تجاری دارد.
            </p>

            <p className="mt-4 leading-9 text-muted">
              بازرگانی صدف با تمرکز بر ارتباطات بین‌المللی و ظرفیت‌های
              منطقه اروند، در مسیر تأمین و واردات کالا همراه فعالان اقتصادی است.
            </p>

            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-brand px-6 py-4 font-bold text-white transition hover:bg-secondary"
            >
              آشنایی بیشتر با ما
              <ArrowLeft size={18} />
            </Link>
          </div>

          {/* Advantages */}
          <div className="grid gap-5 sm:grid-cols-2">
            {advantages.map((item, index) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className={`rounded-2xl border border-border p-6 transition hover:border-secondary/40 hover:shadow-lg ${
                    index % 2 === 1 ? "sm:translate-y-8" : ""
                  }`}
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-background-soft text-secondary">
                    <Icon size={27} strokeWidth={1.7} />
                  </div>

                  <h3 className="mt-6 text-lg font-bold text-brand">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-8 text-muted">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
