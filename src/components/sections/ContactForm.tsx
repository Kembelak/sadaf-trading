
"use client";

import { useState } from "react";
import { ArrowLeft, Send, CheckCircle2 } from "lucide-react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="rounded-3xl border border-border bg-white p-6 shadow-xl shadow-brand/5 md:p-9">

      <div className="mb-8">
        <span className="text-sm font-bold text-secondary">
          CONTACT FORM
        </span>

        <h2 className="mt-3 text-2xl font-extrabold text-brand">
          درخواست همکاری
        </h2>

        <p className="mt-3 text-sm leading-8 text-muted">
          اطلاعات اولیه درخواست خود را ثبت کنید تا زمینه همکاری
          موردنظر مشخص شود.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >
        <div className="grid gap-5 sm:grid-cols-2">

          <div>
            <label
              htmlFor="fullName"
              className="mb-2 block text-sm font-semibold text-brand"
            >
              نام و نام خانوادگی
            </label>

            <input
              id="fullName"
              name="fullName"
              type="text"
              required
              placeholder="نام خود را وارد کنید"
              className="w-full rounded-xl border border-border bg-background-soft px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-secondary focus:bg-white focus:ring-2 focus:ring-secondary/10"
            />
          </div>

          <div>
            <label
              htmlFor="phone"
              className="mb-2 block text-sm font-semibold text-brand"
            >
              شماره تماس
            </label>

            <input
              id="phone"
              name="phone"
              type="tel"
              required
              dir="ltr"
              placeholder="09xxxxxxxxx"
              className="w-full rounded-xl border border-border bg-background-soft px-4 py-3.5 text-left text-sm outline-none transition placeholder:text-slate-400 focus:border-secondary focus:bg-white focus:ring-2 focus:ring-secondary/10"
            />
          </div>

        </div>

        <div>
          <label
            htmlFor="email"
            className="mb-2 block text-sm font-semibold text-brand"
          >
            ایمیل (اختیاری)
          </label>

          <input
            id="email"
            name="email"
            type="email"
            dir="ltr"
            placeholder="example@email.com"
            className="w-full rounded-xl border border-border bg-background-soft px-4 py-3.5 text-left text-sm outline-none transition placeholder:text-slate-400 focus:border-secondary focus:bg-white focus:ring-2 focus:ring-secondary/10"
          />
        </div>

        <div>
          <label
            htmlFor="service"
            className="mb-2 block text-sm font-semibold text-brand"
          >
            موضوع درخواست
          </label>

          <select
            id="service"
            name="service"
            required
            defaultValue=""
            className="w-full rounded-xl border border-border bg-background-soft px-4 py-3.5 text-sm text-foreground outline-none transition focus:border-secondary focus:bg-white focus:ring-2 focus:ring-secondary/10"
          >
            <option value="" disabled>
              موضوع موردنظر را انتخاب کنید
            </option>
            <option value="sourcing">تأمین کالا از خارج کشور</option>
            <option value="import">واردات کالا</option>
            <option value="customs">ترخیص کالا</option>
            <option value="fabric">تأمین پارچه</option>
            <option value="automotive">لوازم یدکی خودرو</option>
            <option value="other">سایر درخواست‌ها</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="message"
            className="mb-2 block text-sm font-semibold text-brand"
          >
            توضیحات درخواست
          </label>

          <textarea
            id="message"
            name="message"
            rows={5}
            required
            placeholder="لطفاً جزئیات درخواست خود را توضیح دهید..."
            className="w-full resize-y rounded-xl border border-border bg-background-soft px-4 py-3.5 text-sm leading-8 outline-none transition placeholder:text-slate-400 focus:border-secondary focus:bg-white focus:ring-2 focus:ring-secondary/10"
          />
        </div>

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-3 rounded-xl bg-secondary px-6 py-4 font-bold text-white transition hover:bg-brand"
        >
          ارسال درخواست
          <ArrowLeft size={19} />
        </button>

        {submitted && (
          <div
            role="status"
            className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-7 text-amber-900"
          >
            <CheckCircle2
              size={21}
              className="mt-1 shrink-0"
            />

            <p>
              فرم از نظر ظاهری و اعتبارسنجی آماده است؛
              اما در نسخه فعلی اطلاعات به سرور ارسال نمی‌شود.
              اتصال سیستم ارسال درخواست در مرحله راه‌اندازی بک‌اند انجام خواهد شد.
            </p>
          </div>
        )}

      </form>
    </div>
  );
}
