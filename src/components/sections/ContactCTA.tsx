
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpLeft,
  Globe2,
  MessageCircle,
  Ship,
  Sparkles,
} from "lucide-react";

export default function ContactCTA() {
  return (
    <section className="relative isolate overflow-hidden bg-brand py-20 md:py-24">

      {/* Background Decorations */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-40 -z-10 h-96 w-96 rounded-full border border-white/10"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-24 -z-10 h-64 w-64 rounded-full border border-white/10"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-20 -z-10 h-96 w-96 rounded-full bg-secondary/20 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/3 top-0 -z-10 h-64 w-64 rounded-full bg-accent/10 blur-3xl"
      />

      <div className="container-custom">
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] p-7 md:p-12 lg:p-14">

          <div className="grid items-center gap-12 lg:grid-cols-[1.4fr_0.8fr]">

            {/* Main Content */}
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-2 text-xs font-bold text-accent">
                <Sparkles size={15} />
                شروع یک همکاری تجاری
              </div>

              <h2 className="mt-7 max-w-2xl text-3xl font-extrabold leading-[1.9] text-white md:text-4xl lg:text-5xl">
                برای تجارت خود،
                <span className="block text-accent">
                  مسیر مناسبی انتخاب کنید.
                </span>
              </h2>

              <p className="mt-6 max-w-xl text-sm leading-9 text-white/70 md:text-base">
                نیاز خود را در زمینه تأمین کالا، واردات یا خدمات ترخیص
                مطرح کنید. کارشناسان بازرگانی صدف آماده دریافت درخواست
                و بررسی زمینه‌های همکاری با شما هستند.
              </p>

              {/* Actions */}
              <div className="mt-9 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-3 rounded-xl bg-secondary px-7 py-4 font-bold text-white transition hover:bg-white hover:text-brand"
                >
                  ثبت درخواست همکاری
                  <ArrowLeft size={19} />
                </Link>

                <Link
                  href="/services"
                  className="inline-flex items-center gap-3 rounded-xl border border-white/20 px-7 py-4 font-bold text-white transition hover:border-accent hover:bg-white/10"
                >
                  آشنایی با خدمات
                  <ArrowUpLeft size={19} />
                </Link>
              </div>
            </div>

            {/* Visual Panel */}
            <div className="relative mx-auto w-full max-w-sm">

              <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#1B4565] to-[#0A2034] p-7 shadow-2xl">

                {/* Decorative Circle */}
                <div
                  aria-hidden="true"
                  className="absolute -left-12 -top-12 h-40 w-40 rounded-full border border-white/10"
                />

                <div className="relative">

                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-accent/30 bg-accent/10 text-accent">
                    <Ship size={34} strokeWidth={1.4} />
                  </div>

                  <p className="mt-8 text-xs font-bold tracking-[3px] text-accent">
                    SADAF TRADING
                  </p>

                  <h3 className="mt-3 text-2xl font-extrabold leading-10 text-white">
                    از تأمین کالا
                    <span className="block text-accent">
                      تا ترخیص
                    </span>
                  </h3>

                  <div className="mt-7 space-y-4 border-t border-white/10 pt-6">

                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-accent">
                        <Globe2 size={20} />
                      </div>

                      <div>
                        <p className="text-sm font-bold text-white">
                          بازارهای بین‌المللی
                        </p>
                        <p className="mt-1 text-xs text-white/50">
                          تأمین و واردات کالا
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-accent">
                        <MessageCircle size={20} />
                      </div>

                      <div>
                        <p className="text-sm font-bold text-white">
                          ارتباط با کارشناسان
                        </p>
                        <p className="mt-1 text-xs text-white/50">
                          دریافت و بررسی درخواست
                        </p>
                      </div>
                    </div>

                  </div>
                </div>
              </div>

              {/* Floating Label */}
              <div className="absolute -bottom-5 -right-4 rounded-xl border border-border bg-white px-5 py-3 shadow-xl md:-right-7">
                <p className="text-xs font-bold text-brand">
                  SADAF TRADING
                </p>
                <p className="mt-1 text-[10px] text-muted">
                  Connecting Global Markets
                </p>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
