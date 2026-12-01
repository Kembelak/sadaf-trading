
import Link from "next/link";
import { ArrowLeft, ArrowUpLeft, Globe2 } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-brand">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-secondary/20 blur-3xl" />
        <div className="absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute inset-0 bg-gradient-to-l from-brand via-brand/95 to-brand/70" />
      </div>

      <div className="container-custom grid min-h-[620px] items-center gap-12 py-20 lg:grid-cols-2">

        {/* Text Content */}
        <div className="max-w-2xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-white">
            <Globe2 size={16} className="text-accent" />
            <span>تجارت بین‌المللی، ارتباط جهانی</span>
          </div>

          <h1 className="text-4xl font-extrabold leading-[1.7] text-white md:text-5xl lg:text-6xl">
            مسیر مطمئن شما در
            <span className="block text-accent">
              تجارت بین‌المللی
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-9 text-white/75 md:text-lg">
            بازرگانی صدف با تمرکز بر تأمین کالا از بازارهای جهانی،
            واردات و ارائه خدمات تخصصی ترخیص کالا در سرزمین اصلی
            و منطقه آزاد اروند، همراه مطمئن کسب‌وکار شماست.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 rounded-xl bg-secondary px-7 py-4 font-bold text-white transition hover:bg-secondary/80"
            >
              درخواست مشاوره
              <ArrowLeft size={18} />
            </Link>

            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-7 py-4 font-bold text-white transition hover:bg-white/10"
            >
              مشاهده خدمات
              <ArrowUpLeft size={18} />
            </Link>
          </div>

          <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/15 pt-7 text-sm text-white/70">
            <span>تأمین کالا از بازارهای جهانی</span>
            <span>خدمات گمرکی منطقه اروند</span>
          </div>
        </div>

        {/* Visual Content */}
        <div className="relative hidden lg:block">
          <div className="relative mx-auto aspect-[5/4] max-w-xl overflow-hidden rounded-[2rem] border border-white/15 bg-white/5 p-3">
            <div className="flex h-full items-center justify-center rounded-[1.5rem] bg-gradient-to-br from-secondary/30 via-white/5 to-accent/20">
              <div className="text-center">
                <Globe2
                  size={110}
                  strokeWidth={0.8}
                  className="mx-auto text-white/80"
                />
                <p className="mt-5 text-xl font-bold text-white">
                  SADAF TRADING
                </p>
                <p className="mt-2 text-sm text-white/60">
                  Connecting Markets, Creating Opportunities
                </p>
              </div>
            </div>
          </div>

          <div className="absolute -bottom-6 -right-6 rounded-2xl border border-white/15 bg-white p-5 shadow-xl">
            <p className="text-sm font-bold text-brand">
              از تأمین تا ترخیص
            </p>
            <p className="mt-1 text-xs text-muted">
              همراه تجارت شما
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
