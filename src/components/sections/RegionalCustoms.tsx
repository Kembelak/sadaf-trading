
import Link from "next/link";
import {
  MapPin,
  Anchor,
  Building2,
  ArrowLeft,
  ArrowUpLeft,
} from "lucide-react";

const customs = [
  {
    number: "01",
    name: "آبادان",
    subtitle: "ABADAN CUSTOMS",
    icon: Building2,
  },
  {
    number: "02",
    name: "خرمشهر",
    subtitle: "KHORRAMSHAHR CUSTOMS",
    icon: Anchor,
  },
  {
    number: "03",
    name: "اروندکنار",
    subtitle: "ARVANDKENAR",
    icon: MapPin,
  },
  {
    number: "04",
    name: "چوئبده",
    subtitle: "CHOUEBDEH",
    icon: Anchor,
  },
  {
    number: "05",
    name: "شادگان",
    subtitle: "SHADEGAN",
    icon: Building2,
  },
];

export default function RegionalCustoms() {
  return (
    <section className="bg-background-soft py-24">
      <div className="container-custom">

        {/* Heading */}
        <div className="mb-14 max-w-3xl">
          <span className="text-sm font-bold text-secondary">
            ظرفیت‌های منطقه‌ای
          </span>

          <h2 className="mt-4 text-3xl font-extrabold leading-[1.8] text-brand md:text-4xl">
            شناخت ظرفیت‌های گمرکی
            <span className="text-secondary"> منطقه اروند</span>
          </h2>

          <p className="mt-5 leading-9 text-muted">
            موقعیت جغرافیایی و ظرفیت‌های تجاری منطقه اروند،
            آن را به یکی از حوزه‌های مهم در فعالیت‌های بازرگانی
            و لجستیکی جنوب کشور تبدیل کرده است.
            آشنایی با مبادی گمرکی این منطقه، در برنامه‌ریزی
            مسیر واردات و ترخیص کالا اهمیت دارد.
          </p>
        </div>

        {/* Customs Cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {customs.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.number}
                className="group relative overflow-hidden rounded-2xl border border-border bg-white p-6 transition duration-300 hover:-translate-y-2 hover:border-secondary/40 hover:shadow-xl"
              >
                <div className="absolute -left-10 -top-10 h-28 w-28 rounded-full bg-background-soft transition duration-300 group-hover:scale-150 group-hover:bg-secondary/10" />

                <div className="relative">
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-background-soft text-secondary transition group-hover:bg-secondary group-hover:text-white">
                      <Icon size={24} strokeWidth={1.7} />
                    </div>

                    <span className="text-2xl font-extrabold text-slate-200">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="mt-8 text-xl font-bold text-brand">
                    {item.name}
                  </h3>

                  <p className="mt-2 text-[10px] font-semibold tracking-wider text-muted">
                    {item.subtitle}
                  </p>

                  <div className="mt-6 flex items-center gap-2 border-t border-border pt-4 text-xs font-medium text-secondary">
                    <MapPin size={15} />
                    <span>منطقه اروند</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom Information */}
        <div className="mt-12 overflow-hidden rounded-2xl bg-brand p-8 md:p-10">
          <div className="flex flex-col justify-between gap-7 md:flex-row md:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-accent">
                <Anchor size={26} />
              </div>

              <div>
                <h3 className="text-lg font-bold text-white">
                  منطقه اروند؛ پیوند تجارت، گمرک و حمل‌ونقل
                </h3>

                <p className="mt-2 max-w-2xl text-sm leading-8 text-white/65">
                  بازرگانی صدف با تمرکز بر ظرفیت‌های گمرکی این منطقه،
                  در مسیر امور بازرگانی، واردات و ترخیص کالا فعالیت می‌کند.
                </p>
              </div>
            </div>

            <Link
              href="/customs"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-secondary px-6 py-3 font-bold text-white transition hover:bg-secondary/80"
            >
              اطلاعات بیشتر
              <ArrowLeft size={18} />
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
