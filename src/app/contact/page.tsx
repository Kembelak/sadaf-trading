
import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/sections/ContactForm";
import {
  ArrowLeft,
  Building2,
  Globe2,
  MapPin,
  Ship,
  Package,
  Handshake,
} from "lucide-react";

export const metadata: Metadata = {
  title: "تماس با ما",
  description:
    "ارتباط با بازرگانی صدف برای درخواست تأمین کالا، واردات و خدمات ترخیص در منطقه آزاد اروند.",
};

const businessMarkets = [
  "چین",
  "امارات متحده عربی",
  "عمان",
  "سایر بازارهای جهانی",
];

export default function ContactPage() {
  return (
    <main>

      {/* Page Hero */}
      <section className="relative isolate overflow-hidden bg-brand py-20 md:py-28">

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 -top-40 -z-10 h-96 w-96 rounded-full bg-secondary/20 blur-3xl"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -bottom-40 -z-10 h-96 w-96 rounded-full bg-accent/10 blur-3xl"
        />

        <div className="container-custom">

          <div className="max-w-3xl">

            <div className="mb-5 inline-flex items-center gap-3 text-sm font-bold text-accent">
              <span className="h-px w-9 bg-accent" />
              ارتباط با بازرگانی صدف
            </div>

            <h1 className="text-4xl font-extrabold leading-[1.8] text-white md:text-5xl">
              آماده شروع یک
              <span className="block text-accent">
                همکاری تجاری هستیم.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-9 text-white/70">
              برای تأمین کالا، واردات، خدمات بازرگانی و ترخیص
              درخواست خود را مطرح کنید. بازرگانی صدف در مسیر
              بررسی نیاز و زمینه‌های همکاری همراه شماست.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-xl bg-secondary px-6 py-3 font-bold text-white transition hover:bg-white hover:text-brand"
              >
                مشاهده خدمات
                <ArrowLeft size={18} />
              </Link>

              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-6 py-3 font-bold text-white transition hover:bg-white/10"
              >
                درباره شرکت
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="bg-background-soft py-20">
        <div className="container-custom">

          <div className="grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr]">

            {/* Company Information */}
            <div className="space-y-7">

              <div>
                <span className="text-sm font-bold text-secondary">
                  BUSINESS INFORMATION
                </span>

                <h2 className="mt-4 text-3xl font-extrabold leading-[1.7] text-brand">
                  ارتباطی فراتر از مرزها
                </h2>

                <p className="mt-4 text-sm leading-9 text-muted">
                  بازرگانی صدف در زمینه تأمین کالا از بازارهای جهانی،
                  واردات و خدمات بازرگانی در سرزمین اصلی و منطقه
                  آزاد اروند فعالیت دارد.
                </p>
              </div>

              {/* Business Areas */}
              <div className="rounded-3xl bg-brand p-7 text-white shadow-xl shadow-brand/10">

                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-accent">
                    <Building2 size={24} />
                  </div>

                  <div>
                    <h3 className="font-bold">
                      حوزه فعالیت شرکت
                    </h3>
                    <p className="mt-1 text-xs text-white/50">
                      BUSINESS COVERAGE
                    </p>
                  </div>
                </div>

                <div className="mt-7 flex items-start gap-3 border-t border-white/10 pt-6">
                  <MapPin size={20} className="mt-1 shrink-0 text-accent" />

                  <div>
                    <p className="font-bold">سرزمین اصلی و منطقه آزاد اروند</p>
                    <p className="mt-2 text-sm leading-7 text-white/55">
                      تمرکز بر ظرفیت‌های بازرگانی و گمرکی منطقه جنوب کشور.
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex items-start gap-3 border-t border-white/10 pt-6">
                  <Globe2 size={20} className="mt-1 shrink-0 text-accent" />

                  <div>
                    <p className="font-bold">بازارهای تأمین بین‌المللی</p>

                    <div className="mt-3 flex flex-wrap gap-2">
                      {businessMarkets.map((market) => (
                        <span
                          key={market}
                          className="rounded-lg border border-white/10 bg-white/[0.06] px-3 py-2 text-xs text-white/75"
                        >
                          {market}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex items-start gap-3 border-t border-white/10 pt-6">
                  <Ship size={20} className="mt-1 shrink-0 text-accent" />

                  <div>
                    <p className="font-bold">نمایندگی تجاری جبل علی</p>
                    <p className="mt-2 text-sm text-white/55">
                      امارات متحده عربی
                    </p>
                  </div>
                </div>
              </div>

              {/* Business Fields */}
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-border bg-white p-5">
                  <Package size={25} className="text-secondary" />
                  <h3 className="mt-4 font-bold text-brand">
                    تأمین و واردات
                  </h3>
                  <p className="mt-2 text-xs leading-7 text-muted">
                    پارچه و لوازم یدکی خودرو
                  </p>
                </div>

                <div className="rounded-2xl border border-border bg-white p-5">
                  <Handshake size={25} className="text-secondary" />
                  <h3 className="mt-4 font-bold text-brand">
                    همکاری تجاری
                  </h3>
                  <p className="mt-2 text-xs leading-7 text-muted">
                    بررسی درخواست‌های بازرگانی
                  </p>
                </div>
              </div>

            </div>

            {/* Contact Form */}
            <ContactForm />

          </div>
        </div>
      </section>

    </main>
  );
}
