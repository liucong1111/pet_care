import Image from "next/image";
import type { ReactNode } from "react";
import { BookingForm } from "@/components/booking-form";
import { gallerySlides, packages, services, steps } from "@/components/data";
import { GalleryCarousel } from "@/components/gallery-carousel";
import { PawMark, ServiceIcon } from "@/components/icons";
import { QuickBooking } from "@/components/quick-booking";

const navLinks = [
  { href: "#services", label: "洗护项目" },
  { href: "#ritual", label: "护理流程" },
  { href: "#pricing", label: "套餐价格" },
  { href: "#booking", label: "预约到店" }
];

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <ServicesSection />
        <RitualSection />
        <PricingSection />
        <BookingSection />
        <GallerySection />
      </main>
      <Footer />
    </>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-moss/15 bg-paper/85 px-4 py-3 backdrop-blur-xl md:px-[clamp(18px,4vw,56px)] md:py-4">
      <a className="inline-flex min-w-max items-center gap-2.5 font-display text-xl tracking-normal md:text-2xl" href="#top" aria-label="毛茸光年首页">
        <span className="grid h-8 w-8 place-items-center border border-ink/20 bg-white text-moss shadow-[5px_5px_0_rgba(201,155,85,.28)] md:h-9 md:w-9">
          <PawMark className="h-5 w-5" />
        </span>
        毛茸光年
      </a>
      <nav className="hidden items-center gap-[clamp(12px,3vw,34px)] text-sm text-muted lg:flex" aria-label="主导航">
        {navLinks.map((link) => (
          <a className="group relative py-2" href={link.href} key={link.href}>
            {link.label}
            <span className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-coral transition group-hover:scale-x-100" />
          </a>
        ))}
      </nav>
      <a
        className="inline-flex min-h-10 items-center justify-center rounded-brand border border-ink bg-ink px-3.5 text-sm text-paper shadow-offsetCoral transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[8px_8px_0_rgba(233,120,98,.32)] md:min-h-11 md:px-5 md:text-base"
        href="#booking"
      >
        立即预约
      </a>
    </header>
  );
}

function Hero() {
  return (
    <section className="grid min-h-[calc(100vh-74px)] grid-cols-1 items-center gap-8 px-4 pb-8 pt-11 md:px-[clamp(18px,5vw,76px)] lg:grid-cols-[minmax(0,1.02fr)_minmax(340px,.98fr)] lg:gap-[clamp(28px,5vw,70px)] lg:py-[clamp(40px,6vw,86px)_34px]">
      <div>
        <Eyebrow className="animate-rise">宠物洗护 · 美容 · 皮毛护理</Eyebrow>
        <h1 className="max-w-[780px] animate-rise font-display text-[clamp(48px,8vw,112px)] leading-[.96] tracking-normal opacity-0 [animation-delay:.08s]">
          把洗澡变成一场安静的小旅行
        </h1>
        <p className="mt-6 max-w-[620px] animate-rise text-[clamp(17px,2vw,21px)] leading-[1.85] text-muted opacity-0 [animation-delay:.18s]">
          毛茸光年为猫犬提供低应激洗护、造型修剪、SPA 泥膜、除浮毛和皮肤状态记录。我们让每只小客人被温柔对待，也让主人看得见护理过程。
        </p>
        <div className="mt-8 flex animate-rise flex-wrap gap-3.5 opacity-0 [animation-delay:.28s]">
          <ButtonLink href="#booking" tone="dark">
            预约本周档期
          </ButtonLink>
          <ButtonLink href="#services" tone="light">
            查看服务
          </ButtonLink>
        </div>
        <QuickBooking />
        <div className="mt-11 grid max-w-[640px] animate-rise grid-cols-1 gap-3.5 opacity-0 [animation-delay:.28s] sm:grid-cols-3" aria-label="门店亮点">
          {[
            ["1v1", "独立洗护间"],
            ["32°C", "恒温舒缓水浴"],
            ["20min", "护理报告同步"]
          ].map(([value, label]) => (
            <div className="border-t border-ink/20 p-4" key={value}>
              <strong className="block text-[clamp(24px,3vw,34px)] leading-none text-moss">{value}</strong>
              <span className="mt-2 block text-sm text-muted">{label}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="relative min-h-[468px] md:min-h-[540px] lg:min-h-[630px]" aria-label="宠物洗护环境展示">
        <figure className="absolute right-0 top-1.5 h-[350px] w-full overflow-hidden rounded-[76px_8px_8px_8px] border-[10px] border-paper bg-neutral-200 shadow-petCard md:h-[470px] md:w-[min(88%,540px)] md:rounded-[120px_8px_8px_8px]">
          <Image className="object-cover transition duration-700 hover:scale-105" src="/assets/store-bathing-suite.png" alt="高端宠物洗护店的独立洗护区" fill sizes="(min-width: 1024px) 45vw, 100vw" priority />
        </figure>
        <figure className="absolute bottom-5 left-0 h-[214px] w-44 overflow-hidden rounded-[8px_8px_92px_8px] border-[10px] border-[#fdf4e5] bg-neutral-200 shadow-petCard md:bottom-14 md:h-[290px] md:w-[248px]">
          <Image className="object-cover transition duration-700 hover:scale-105" src="/assets/store-reception.png" alt="宠物洗护店的接待等候区" fill sizes="260px" />
        </figure>
        <aside className="absolute bottom-0 right-0 w-[calc(100%-42px)] rounded-brand border border-ink/15 bg-paper/90 p-4 shadow-[12px_14px_0_rgba(138,167,143,.22)] backdrop-blur md:bottom-16 md:right-7 md:w-[min(82%,390px)] md:p-6">
          <b className="block text-lg">低应激洗护标准</b>
          <p className="mt-2.5 text-sm leading-relaxed text-muted">香氛不过量、吹风分阶段、每次服务记录毛结、皮屑、耳道和爪垫状态。</p>
        </aside>
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section className="bg-gradient-to-b from-paper/45 to-[#edf5ee]/90 px-4 py-[clamp(62px,8vw,118px)] md:px-[clamp(18px,5vw,76px)]" id="services">
      <SectionHead
        title="为不同毛孩子，安排不同节奏"
        copy="洗护师会先评估年龄、体型、毛量和当日情绪，再决定水温、吹风距离、梳理工具与休息节点。"
      />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        {services.map((service) => (
          <article className="min-h-60 rounded-brand border border-ink/15 bg-[#fffdf7]/70 p-6 shadow-[0_16px_40px_rgba(54,48,37,.08)] transition hover:-translate-y-2 hover:bg-[#fffdf7] xl:min-h-[300px]" key={service.title}>
            <ServiceIcon icon={service.icon} />
            <h3 className="m-0 text-2xl font-bold">{service.title}</h3>
            <p className="mt-3.5 text-[15px] leading-relaxed text-muted">{service.description}</p>
            <span className="mt-6 block font-black text-coral">{service.price}</span>
          </article>
        ))}
      </div>
    </section>
  );
}

function RitualSection() {
  return (
    <section className="grid grid-cols-1 items-center gap-8 bg-ink px-4 py-[clamp(62px,8vw,118px)] text-paper md:px-[clamp(18px,5vw,76px)] lg:grid-cols-[.8fr_1.2fr] lg:gap-[clamp(24px,5vw,62px)]" id="ritual">
      <div className="relative min-h-[420px] overflow-hidden rounded-[8px_100px_8px_8px] shadow-[16px_16px_0_rgba(201,155,85,.22)] lg:min-h-[560px] lg:rounded-[8px_140px_8px_8px]">
        <Image className="object-cover" src="/assets/store-grooming-studio.png" alt="宠物美容师使用的造型护理区" fill sizes="(min-width: 1024px) 40vw, 100vw" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/55 to-transparent" />
      </div>
      <div>
        <Eyebrow>SERVICE RITUAL</Eyebrow>
        <h2 className="font-display text-[clamp(36px,5vw,70px)] leading-[1.05] tracking-normal">每一步都有可解释的理由</h2>
        <div className="ritual-steps mt-8 grid gap-3">
          {steps.map((step) => (
            <article className="ritual-step grid grid-cols-[54px_1fr] gap-4 border-t border-paper/20 py-5 before:font-display before:text-4xl before:leading-none before:text-gold md:grid-cols-[74px_1fr]" key={step.title}>
              <div>
                <h3 className="m-0 text-2xl">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-paper/70">{step.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function PricingSection() {
  return (
    <section className="bg-paper px-4 py-[clamp(62px,8vw,118px)] md:px-[clamp(18px,5vw,76px)]" id="pricing">
      <SectionHead title="常选套餐" copy="实际价格会根据体型、毛量、毛结程度调整，到店评估后再开始服务。" />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {packages.map((item) => {
          const isDark = item.dark || item.featured;

          return (
            <article
              className={`overflow-hidden rounded-brand border border-ink/15 p-7 shadow-[0_20px_55px_rgba(54,48,37,.1)] ${
                isDark ? "bg-moss text-paper" : "bg-[#fffdf7] text-ink"
              }`}
              key={item.title}
            >
              <small className={isDark ? "font-black text-[#ffd28c]" : "font-black text-coral"}>{item.label}</small>
              <h3 className="my-3 text-3xl font-bold">{item.title}</h3>
              <p className="mb-4 text-4xl font-black">
                {item.amount} <span className="text-base opacity-70">/ 起</span>
              </p>
              <p className={`mb-5 min-h-12 leading-relaxed ${isDark ? "text-paper/80" : "text-muted"}`}>{item.note}</p>
              <ul className="grid gap-3">
                {item.items.map((feature) => (
                  <li className={`leading-relaxed before:mr-2 before:font-black before:text-coral before:content-['✓'] ${isDark ? "text-paper/80" : "text-muted"}`} key={feature}>
                    {feature}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function BookingSection() {
  return (
    <section className="grid grid-cols-1 items-start gap-8 bg-[linear-gradient(110deg,rgba(233,120,98,.11),transparent_36%),#edf5ee] px-4 py-[clamp(62px,8vw,118px)] md:px-[clamp(18px,5vw,76px)] lg:grid-cols-[.86fr_1.14fr] lg:gap-[clamp(24px,5vw,60px)]" id="booking">
      <div>
        <Eyebrow>BOOK A VISIT</Eyebrow>
        <h2 className="font-display text-[clamp(36px,5vw,70px)] leading-[1.05] tracking-normal">预约一个让它舒服的时间</h2>
        <div className="mt-7 grid gap-4">
          <VisitItem title="营业时间">周二至周日 10:00 - 20:00，周一进行设备消杀与培训。</VisitItem>
          <VisitItem title="门店地址">武汉市江岸区保成路 5 号楼 58 号，认准毛茸光年门店标记。</VisitItem>
          <VisitItem title="到店提醒">首次到店建议携带疫苗记录；胆小宠物可提前备注，我们会预留安静时段。</VisitItem>
        </div>
        <PetMap />
      </div>
      <div className="rounded-brand border border-ink/15 bg-[#fffdf7]/80 p-5 shadow-offsetSage md:p-8">
        <BookingForm />
      </div>
    </section>
  );
}

function GallerySection() {
  return (
    <section className="bg-paper px-4 pb-[clamp(38px,6vw,80px)] pt-[clamp(62px,8vw,118px)] md:px-[clamp(18px,5vw,76px)]" aria-label="门店相册">
      <SectionHead
        title="店内环境"
        copy="从接待等候、独立洗护到造型吹护，门店动线为低应激护理和主人可视化体验服务。"
      />
      <GalleryCarousel slides={gallerySlides} />
    </section>
  );
}

function PetMap() {
  return (
    <div
      className="pet-map relative mt-6 min-h-[360px] overflow-hidden rounded-brand border border-ink/15 bg-[linear-gradient(90deg,rgba(255,255,255,.34)_1px,transparent_1px),linear-gradient(rgba(255,255,255,.36)_1px,transparent_1px),linear-gradient(145deg,#f8eddc_0%,#e7f3ec_58%,#dff0f3_100%)] bg-[length:34px_34px,34px_34px,auto] shadow-[12px_12px_0_rgba(201,155,85,.18)] md:min-h-[330px]"
      role="img"
      aria-label="毛茸光年位于武汉市江岸区保成路5号楼58号的可爱风格门店地图"
    >
      {["社区入口", "咖啡小铺", "便民超市", "停车点"].map((label, index) => (
        <div
          className={`absolute z-[2] grid min-h-12 min-w-[70px] place-items-center rounded-brand border border-moss/15 bg-paper/75 p-2.5 text-center text-xs text-ink/70 shadow-[6px_7px_0_rgba(146,189,199,.14)] md:min-h-[54px] md:min-w-[82px] md:text-[13px] ${
            ["left-6 top-7", "right-8 top-7", "bottom-7 left-9", "bottom-8 right-9"][index]
          }`}
          key={label}
        >
          {label}
        </div>
      ))}
      <span className="absolute left-6 top-[154px] z-[2] -rotate-[8deg] text-[13px] font-black text-moss/60">保成路</span>
      <span className="absolute right-5 top-[88px] z-[2] rotate-[103deg] text-[13px] font-black text-moss/60">江岸小巷</span>
      <div className="absolute left-[30%] top-[61%] z-[3] flex -rotate-[18deg] gap-4 text-lg text-coral/60" aria-hidden="true">
        <span>爪</span>
        <span className="-translate-y-2 rotate-12">爪</span>
        <span>爪</span>
      </div>
      <div className="absolute left-1/2 top-[42%] z-[5] w-[min(78%,250px)] -translate-x-1/2 -translate-y-1/2 rounded-brand border-2 border-ink bg-[#fffdf7] p-4 shadow-[9px_9px_0_rgba(233,120,98,.36)] after:absolute after:-bottom-[13px] after:left-1/2 after:h-6 after:w-6 after:-translate-x-1/2 after:rotate-45 after:border-b-2 after:border-r-2 after:border-ink after:bg-[#fffdf7] md:left-[47%] md:top-[39%] md:w-[min(45%,235px)]">
        <span className="mb-2.5 inline-grid h-11 w-11 place-items-center rounded-full bg-coral text-xl text-paper shadow-[0_0_0_7px_rgba(233,120,98,.14)]" aria-hidden="true">
          爪
        </span>
        <b className="relative z-[1] block text-lg leading-snug">毛茸光年 Pet Spa</b>
        <span className="relative z-[1] mt-2 block text-[13px] leading-relaxed text-muted">保成路 5 号楼 58 号</span>
      </div>
      <p className="absolute bottom-4 left-3.5 right-3.5 z-[4] rounded-brand border border-ink/15 bg-[#fffdf7]/85 p-3 text-[13px] leading-relaxed text-moss md:left-auto md:max-w-[190px]">
        顺着保成路看见清爽门头，就到毛孩子的放松站。
      </p>
    </div>
  );
}

function VisitItem({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="border-t border-ink/15 py-4">
      <b className="mb-1.5 block">{title}</b>
      <span className="leading-relaxed text-muted">{children}</span>
    </div>
  );
}

function SectionHead({ title, copy }: { title: string; copy: string }) {
  return (
    <div className="mb-8 grid grid-cols-1 items-end gap-6 lg:grid-cols-[minmax(0,.86fr)_minmax(260px,.52fr)]">
      <h2 className="m-0 font-display text-[clamp(36px,5vw,70px)] leading-[1.05] tracking-normal">{title}</h2>
      <p className="m-0 leading-relaxed text-muted">{copy}</p>
    </div>
  );
}

function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`mb-6 inline-flex items-center gap-2.5 text-[15px] font-bold text-moss before:h-px before:w-10 before:bg-moss ${className}`}>
      {children}
    </p>
  );
}

function ButtonLink({ href, tone, children }: { href: string; tone: "dark" | "light"; children: ReactNode }) {
  const classes =
    tone === "dark"
      ? "border-ink bg-ink text-paper shadow-offsetCoral"
      : "border-ink bg-white/60 text-ink shadow-[5px_5px_0_rgba(71,107,85,.16)]";

  return (
    <a
      className={`inline-flex min-h-11 items-center justify-center rounded-brand border px-5 transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[8px_8px_0_rgba(233,120,98,.32)] ${classes}`}
      href={href}
    >
      {children}
    </a>
  );
}

function Footer() {
  return (
    <footer className="flex flex-col items-start justify-between gap-5 bg-ink px-4 py-7 text-paper/70 md:flex-row md:items-center md:px-[clamp(18px,5vw,76px)]">
      <strong className="font-display text-2xl font-medium text-paper">毛茸光年 Pet Spa</strong>
      <span>电话 021-6608-2026 · 微信 MR-Lightyear</span>
    </footer>
  );
}
