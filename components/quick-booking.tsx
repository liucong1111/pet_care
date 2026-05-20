"use client";

import type { FormEvent } from "react";
import { useMemo, useState } from "react";

const quickServices = ["基础洁净浴", "造型精修", "毛发 SPA", "敏感皮护理"];
const quickPets = ["猫咪", "小型犬", "中型犬", "大型犬"];
const quickTimes = ["今天 18:00 前", "明天上午", "明天下午", "本周末"];

export function QuickBooking() {
  const [message, setMessage] = useState("");
  const minDate = useMemo(() => new Date().toISOString().slice(0, 10), []);

  const submitQuickBooking = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const service = String(data.get("quick-service") ?? "");
    const pet = String(data.get("quick-pet") ?? "");
    const phone = String(data.get("quick-phone") ?? "").trim();
    const date = String(data.get("quick-date") ?? "");
    const time = String(data.get("quick-time") ?? "");

    setMessage(`已为${pet}记录「${service}」预约意向：${date} ${time}。我们会通过 ${phone} 尽快确认档期。`);
    form.reset();
  };

  return (
    <form
      className="mt-7 max-w-[700px] animate-rise rounded-brand border border-ink/15 bg-[#fffdf7]/78 p-4 opacity-0 shadow-[10px_12px_0_rgba(138,167,143,.16)] backdrop-blur [animation-delay:.34s] md:p-5"
      onSubmit={submitQuickBooking}
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <b className="text-lg">快速预约</b>
        <span className="rounded-full border border-moss/20 bg-moss/10 px-3 py-1 text-xs font-bold text-moss">20 分钟内确认</span>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1.1fr_.95fr_auto]">
        <label className="grid gap-1.5 text-sm text-muted">
          项目
          <select className="quick-field" name="quick-service" required defaultValue="">
            <option value="" disabled>
              选择服务
            </option>
            {quickServices.map((service) => (
              <option key={service}>{service}</option>
            ))}
          </select>
        </label>
        <label className="grid gap-1.5 text-sm text-muted">
          宠物
          <select className="quick-field" name="quick-pet" required defaultValue="">
            <option value="" disabled>
              选择类型
            </option>
            {quickPets.map((pet) => (
              <option key={pet}>{pet}</option>
            ))}
          </select>
        </label>
        <label className="grid gap-1.5 text-sm text-muted">
          电话
          <input className="quick-field" name="quick-phone" inputMode="tel" autoComplete="tel" placeholder="联系方式" required />
        </label>
        <label className="grid gap-1.5 text-sm text-muted">
          日期
          <input className="quick-field" name="quick-date" type="date" min={minDate} required />
        </label>
        <label className="grid gap-1.5 text-sm text-muted sm:col-span-2 lg:col-span-1">
          时段
          <select className="quick-field" name="quick-time" required defaultValue="">
            <option value="" disabled>
              选择时段
            </option>
            {quickTimes.map((time) => (
              <option key={time}>{time}</option>
            ))}
          </select>
        </label>
        <button
          className="min-h-12 rounded-brand border border-ink bg-coral px-5 font-bold text-paper shadow-[5px_5px_0_rgba(36,49,44,.18)] transition hover:-translate-x-0.5 hover:-translate-y-0.5 sm:col-span-2 lg:col-span-5"
          type="submit"
        >
          发送预约
        </button>
      </div>
      <p className="min-h-6 pt-3 text-sm font-bold leading-relaxed text-moss" aria-live="polite">
        {message}
      </p>
    </form>
  );
}
