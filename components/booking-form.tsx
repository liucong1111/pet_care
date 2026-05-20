"use client";

import type { FormEvent, ReactNode } from "react";
import { useMemo, useState } from "react";

export function BookingForm() {
  const [message, setMessage] = useState("");
  const minDate = useMemo(() => new Date().toISOString().slice(0, 10), []);

  const submitBooking = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim() || "您好";
    const pet = String(data.get("pet") ?? "");
    const service = String(data.get("service") ?? "");
    const date = String(data.get("date") ?? "");
    const time = String(data.get("time") ?? "");
    setMessage(`${name}，已收到 ${pet}「${service}」预约：${date} ${time}。门店会在 20 分钟内联系您确认。`);
    form.reset();
  };

  return (
    <form className="grid grid-cols-1 gap-3.5 sm:grid-cols-2" onSubmit={submitBooking}>
      <Field label="主人姓名">
        <input
          name="name"
          autoComplete="name"
          placeholder="例如：陈小姐"
          required
        />
      </Field>
      <Field label="联系电话">
        <input
          name="phone"
          inputMode="tel"
          autoComplete="tel"
          placeholder="用于确认档期"
          required
        />
      </Field>
      <Field label="宠物类型">
        <select name="pet" required>
          <option value="">请选择</option>
          <option>猫咪</option>
          <option>小型犬</option>
          <option>中型犬</option>
          <option>大型犬</option>
        </select>
      </Field>
      <Field label="想做项目">
        <select name="service" required>
          <option value="">请选择</option>
          <option>基础洁净浴</option>
          <option>造型精修</option>
          <option>毛发 SPA</option>
          <option>敏感皮护理</option>
        </select>
      </Field>
      <Field label="期望日期">
        <input
          name="date"
          type="date"
          min={minDate}
          required
        />
      </Field>
      <Field label="期望时段">
        <select name="time" required>
          <option value="">请选择</option>
          <option>10:00 - 12:00</option>
          <option>13:00 - 15:00</option>
          <option>15:00 - 17:00</option>
          <option>18:00 - 20:00</option>
        </select>
      </Field>
      <Field className="sm:col-span-2" label="备注">
        <input
          name="note"
          placeholder="例如：怕吹风、皮肤敏感、希望修短一点"
        />
      </Field>
      <button
        className="sm:col-span-2 inline-flex min-h-12 items-center justify-center rounded-brand border border-ink bg-ink px-5 text-paper shadow-offsetCoral transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[8px_8px_0_rgba(233,120,98,.32)]"
        type="submit"
      >
        提交预约
      </button>
      <p className="min-h-7 text-moss font-bold leading-relaxed sm:col-span-2" aria-live="polite">
        {message}
      </p>
    </form>
  );
}

function Field({
  label,
  className = "",
  children
}: {
  label: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <label className={`grid gap-2 text-sm text-muted ${className}`}>
      {label}
      <span className="contents [&>input]:min-h-12 [&>input]:w-full [&>input]:rounded-brand [&>input]:border [&>input]:border-ink/20 [&>input]:bg-[#fffdf7] [&>input]:px-3.5 [&>input]:text-ink [&>input]:outline-none [&>input:focus]:border-moss [&>input:focus]:shadow-[0_0_0_4px_rgba(138,167,143,.2)] [&>select]:min-h-12 [&>select]:w-full [&>select]:rounded-brand [&>select]:border [&>select]:border-ink/20 [&>select]:bg-[#fffdf7] [&>select]:px-3.5 [&>select]:text-ink [&>select]:outline-none [&>select:focus]:border-moss [&>select:focus]:shadow-[0_0_0_4px_rgba(138,167,143,.2)]">
        {children}
      </span>
    </label>
  );
}
