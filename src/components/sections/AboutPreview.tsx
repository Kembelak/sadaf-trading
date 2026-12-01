
import Link from "next/link";
import {
    ArrowLeft,
    Building2,
    Globe2,
    Package,
    Ship,
    UserRound,
    UsersRound,
} from "lucide-react";

const specialists = [
    {
        initials: "م.ع",
        name: "محمدحسین علی شاهپور",
        role: "کارشناس بازرگانی",
    },
    {
        initials: "ع.پ",
        name: "علی پرویزی",
        role: "کارشناس بازرگانی",
    },
];

function PersonAvatar({
    initials,
    featured = false,
}: {
    initials: string;
    featured?: boolean;
}) {
    return (
        <div
            className={`relative flex shrink-0 items-center justify-center overflow-hidden border ${featured
                    ? "h-24 w-24 rounded-3xl border-accent/40 bg-gradient-to-br from-accent via-[#EACB88] to-[#B78C40] text-3xl text-brand shadow-xl"
                    : "h-16 w-16 rounded-2xl border-white/60 bg-gradient-to-br from-brand to-secondary text-xl text-white shadow-md"
                }`}
            aria-hidden="true"
        >
            <div
                className={`absolute inset-2 rounded-2xl border ${featured ? "border-brand/20" : "border-white/15"
                    }`}
            />
            <span className="relative font-extrabold">{initials}</span>
        </div>
    );
}

export default function AboutPreview() {
    return (
        <section className="relative overflow-hidden bg-white py-24 md:py-28">

            {/* Background Decoration */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-secondary/[0.04] blur-3xl"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-32 left-0 h-96 w-96 rounded-full bg-accent/[0.06] blur-3xl"
            />

            <div className="container-custom relative">

                {/* Section Heading */}
                <div className="mb-14 max-w-3xl">
                    <div className="mb-5 inline-flex items-center gap-3">
                        <span className="h-px w-9 bg-accent" />
                        <span className="text-sm font-bold text-secondary">
                            هویت و سرمایه انسانی
                        </span>
                    </div>

                    <h2 className="text-3xl font-extrabold leading-[1.8] text-brand md:text-4xl">
                        تجارت، با تکیه بر
                        <span className="text-secondary"> ارتباطات انسانی</span>
                    </h2>

                    <p className="mt-5 max-w-2xl text-base leading-9 text-muted">
                        پشت هر مسیر تجاری موفق، شناخت بازار و ارتباطات حرفه‌ای
                        قرار دارد. بازرگانی صدف با تمرکز بر تأمین بین‌المللی،
                        واردات و خدمات بازرگانی در منطقه اروند فعالیت می‌کند.
                    </p>
                </div>

                {/* Main Content */}
                <div className="grid items-stretch gap-7 lg:grid-cols-2">

                    {/* Company Profile Panel */}
                    <div className="group relative isolate flex min-h-[560px] flex-col overflow-hidden rounded-[2rem] bg-brand p-8 shadow-xl shadow-brand/10 md:p-10">

                        {/* Decorative Shapes */}
                        <div
                            aria-hidden="true"
                            className="absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full border border-white/10"
                        />
                        <div
                            aria-hidden="true"
                            className="absolute -right-12 -top-12 -z-10 h-56 w-56 rounded-full border border-white/10"
                        />
                        <div
                            aria-hidden="true"
                            className="absolute -bottom-32 -left-24 -z-10 h-80 w-80 rounded-full bg-secondary/20 blur-3xl"
                        />

                        {/* Brand Identity */}
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-accent">
                                    <Ship size={29} strokeWidth={1.5} />
                                </div>

                                <div>
                                    <p className="text-lg font-extrabold text-white">
                                        بازرگانی صدف
                                    </p>
                                    <p className="mt-1 text-[10px] font-semibold tracking-[3px] text-white/50">
                                        SADAF TRADING
                                    </p>
                                </div>
                            </div>

                            <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1.5 text-[10px] font-bold tracking-widest text-accent">
                                COMPANY PROFILE
                            </span>
                        </div>

                        {/* Company Message */}
                        <div className="mt-16">
                            <span className="text-sm font-semibold text-accent">
                                از بازارهای جهانی تا منطقه اروند
                            </span>


                            <h3 className="mt-5 max-w-lg text-3xl font-extrabold leading-[1.8] text-white md:text-4xl">
                                <span className="block">
                                    همراه تجارت شما،
                                </span>

                                <span className="mt-2 block text-accent">
                                    در مسیر تأمین تا ترخیص
                                </span>
                            </h3>


                            <p className="mt-6 max-w-lg text-sm leading-9 text-white/70">
                                بازرگانی صدف در زمینه واردات و تأمین کالا،
                                خدمات بازرگانی و پیگیری امور ترخیص در سرزمین اصلی
                                و منطقه آزاد اروند فعالیت دارد.
                            </p>
                        </div>

                        {/* Business Information */}
                        <div className="mt-auto pt-12">
                            <div className="grid gap-3 sm:grid-cols-2">

                                <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-5 transition hover:bg-white/10">
                                    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-secondary/20 text-accent">
                                        <Globe2 size={21} />
                                    </div>

                                    <p className="text-xs font-semibold text-white/50">
                                        بازارهای تأمین
                                    </p>

                                    <p className="mt-2 text-sm font-bold leading-7 text-white">
                                        چین، امارات، عمان و بازارهای جهانی
                                    </p>
                                </div>

                                <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-5 transition hover:bg-white/10">
                                    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-secondary/20 text-accent">
                                        <Package size={21} />
                                    </div>

                                    <p className="text-xs font-semibold text-white/50">
                                        زمینه‌های فعالیت
                                    </p>

                                    <p className="mt-2 text-sm font-bold leading-7 text-white">
                                        پارچه و لوازم یدکی خودرو
                                    </p>
                                </div>

                            </div>

                            <Link
                                href="/about"
                                className="mt-6 inline-flex w-full items-center justify-between rounded-xl bg-secondary px-6 py-4 font-bold text-white transition hover:bg-white hover:text-brand"
                            >
                                <span>بیشتر درباره بازرگانی صدف</span>
                                <ArrowLeft size={19} />
                            </Link>
                        </div>
                    </div>

                    {/* Team Section */}
                    <div className="flex flex-col rounded-[2rem] border border-border bg-background-soft/70 p-6 md:p-8">

                        {/* Team Heading */}
                        <div className="mb-8 flex items-center justify-between">
                            <div>
                                <div className="mb-3 inline-flex items-center gap-2 text-secondary">
                                    <UsersRound size={18} />
                                    <span className="text-xs font-bold">
                                        سرمایه انسانی
                                    </span>
                                </div>

                                <h3 className="text-2xl font-extrabold text-brand">
                                    تیم بازرگانی صدف
                                </h3>
                            </div>

                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-secondary shadow-sm">
                                <Building2 size={23} />
                            </div>
                        </div>

                        {/* Founder Card */}
                        <article className="group relative isolate overflow-hidden rounded-3xl bg-gradient-to-l from-[#173C59] to-brand p-6 shadow-lg shadow-brand/10 md:p-7">

                            <div
                                aria-hidden="true"
                                className="absolute -left-12 -top-20 -z-10 h-52 w-52 rounded-full border border-white/10"
                            />
                            <div
                                aria-hidden="true"
                                className="absolute -left-4 -top-12 -z-10 h-36 w-36 rounded-full border border-white/10"
                            />

                            <div className="mb-6 flex items-center justify-between">
                                <span className="text-xs font-bold tracking-widest text-accent">
                                    FOUNDER
                                </span>

                                <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] text-white/70">
                                    بنیان‌گذار مجموعه
                                </span>
                            </div>

                            <div className="flex flex-col items-center gap-5 sm:flex-row">
                                <PersonAvatar initials="س.ع" featured />

                                <div className="text-center sm:text-right">
                                    <h4 className="text-xl font-extrabold text-white">
                                        سیامک علی شاهپور
                                    </h4>

                                    <p className="mt-2 text-sm font-semibold text-accent">
                                        بنیان‌گذار بازرگانی صدف
                                    </p>

                                    <p className="mt-3 text-xs leading-7 text-white/55">
                                        بنیان‌گذار و شکل‌دهنده مسیر فعالیت مجموعه
                                    </p>
                                </div>
                            </div>

                            <div className="mt-7 flex items-center gap-2 border-t border-white/10 pt-5 text-xs text-white/55">
                                <Building2 size={15} className="text-accent" />
                                <span>SADAF TRADING</span>
                            </div>
                        </article>

                        {/* Specialists Heading */}
                        <div className="mb-5 mt-9 flex items-center justify-between">
                            <h4 className="font-bold text-brand">
                                کارشناسان بازرگانی
                            </h4>

                            <span className="text-[10px] font-semibold tracking-widest text-muted">
                                OUR SPECIALISTS
                            </span>
                        </div>

                        {/* Specialists Cards */}
                        <div className="grid gap-4 sm:grid-cols-2">
                            {specialists.map((person) => (
                                <article
                                    key={person.name}
                                    className="group flex flex-col items-center rounded-2xl border border-border bg-white p-5 text-center transition duration-300 hover:-translate-y-1 hover:border-secondary/30 hover:shadow-lg"
                                >
                                    <PersonAvatar initials={person.initials} />

                                    <h5 className="mt-5 text-sm font-extrabold leading-7 text-brand">
                                        {person.name}
                                    </h5>

                                    <span className="mt-2 rounded-full bg-background-soft px-3 py-1.5 text-xs font-semibold text-secondary">
                                        {person.role}
                                    </span>

                                    <div className="mt-5 h-1 w-10 rounded-full bg-accent/70 transition-all group-hover:w-16" />
                                </article>
                            ))}
                        </div>

                        {/* Team Footer */}
                        <div className="mt-auto flex items-center gap-3 border-t border-border pt-6">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-secondary">
                                <UserRound size={20} />
                            </div>

                            <p className="text-xs leading-7 text-muted">
                                ارتباط مستقیم با کارشناسان برای پیگیری درخواست‌های بازرگانی
                            </p>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}
