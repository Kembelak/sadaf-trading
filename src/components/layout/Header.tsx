
"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Menu,
  X,
  Phone,
  Mail,
  Ship,
  ChevronDown,
} from "lucide-react";

const navigation = [
  { title: "صفحه اصلی", href: "/" },
  { title: "درباره ما", href: "/about" },
  { title: "خدمات بازرگانی", href: "/services" },
  { title: "واردات کالا", href: "/import" },
  { title: "گمرکات تخصصی", href: "/customs" },
  { title: "تماس با ما", href: "/contact" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-sm">

      {/* Top Bar */}
      <div className="hidden bg-brand text-white md:block">
        <div className="container-custom flex min-h-10 items-center justify-between text-sm">

          <p className="text-white/80">
            واردات، تأمین و ترخیص کالا در منطقه آزاد اروند
          </p>

          <div className="flex items-center gap-6">

            <a
              href="tel:+980000000000"
              className="flex items-center gap-2 transition hover:text-accent"
            >
              <Phone size={15} />
              <span>تماس با کارشناسان</span>
            </a>

            <a
              href="mailto:info@example.com"
              className="flex items-center gap-2 transition hover:text-accent"
            >
              <Mail size={15} />
              <span>ایمیل شرکت</span>
            </a>

          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="container-custom flex min-h-[82px] items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">

          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand text-white">
            <Ship size={28} strokeWidth={1.7} />
          </div>

          <div>
            <div className="text-xl font-bold text-brand">
              بازرگانی صدف
            </div>

            <div className="text-[10px] font-medium tracking-[2px] text-muted">
              SADAF TRADING
            </div>
          </div>

        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-6 lg:flex">

          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-sm font-medium text-foreground transition hover:text-secondary"
            >
              {item.title}
            </Link>
          ))}

        </nav>

        {/* Contact Button */}
        <Link
          href="/contact"
          className="hidden items-center gap-2 rounded-lg bg-secondary px-5 py-3 text-sm font-bold text-white transition hover:bg-brand md:flex"
        >
          درخواست مشاوره
          <ChevronDown size={16} />
        </Link>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label={mobileMenuOpen ? "بستن منو" : "باز کردن منو"}
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="rounded-lg p-2 text-brand hover:bg-background-soft lg:hidden"
        >
          {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>

      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <nav className="border-t border-border bg-white p-4 lg:hidden">

          <div className="container-custom flex flex-col gap-1">

            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-4 py-3 text-sm font-medium text-brand transition hover:bg-background-soft hover:text-secondary"
              >
                {item.title}
              </Link>
            ))}

            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 rounded-lg bg-secondary px-4 py-3 text-center font-bold text-white"
            >
              درخواست مشاوره
            </Link>

          </div>

        </nav>
      )}

    </header>
  );
}
