"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Mail, Plus } from "lucide-react";
import { works } from "./data/works";

function cn(...classes: string[]) {
  return classes.filter(Boolean).join(" ");
}

type GalleryTone =
  | "peach"
  | "blue"
  | "magenta"
  | "gold"
  | "orange"
  | "mono"
  | "pink"
  | "skin"
  | "amber"
  | "teal"
  | "ice"
  | "gray"
  | "orangeDeep"
  | "amberDark"
  | "charcoal"
  | "paper"
  | "fire"
  | "aqua"
  | "obsidian"
  | "silver"
  | "orangeLite"
  | "green"
  | "military"
  | "steel"
  | "cream"
  | "violet"
  | "orangeHero"
  | "mist";

type GallerySize = "short" | "mid" | "tall";

const galleryItems: {
  id: number;
  title: string;
  size: GallerySize;
  tone: GalleryTone;
  slug: string;
  badge?: string;
}[] = [
  { id: 1, title: "Oddy", size: "tall", tone: "peach", slug: "oddy", badge: "精选" },
  { id: 2, title: "Core Device", size: "tall", tone: "blue", slug: "core-device" },
  { id: 3, title: "Pink Capsule", size: "tall", tone: "magenta", slug: "pink-capsule" },
  { id: 4, title: "Golden Knight", size: "tall", tone: "gold", slug: "oddy" },
  { id: 5, title: "Creature", size: "mid", tone: "orange", slug: "core-device" },
  { id: 6, title: "Sketch Mask", size: "mid", tone: "mono", slug: "pink-capsule" },
  { id: 7, title: "Cyber Cat", size: "mid", tone: "pink", slug: "oddy" },
  { id: 8, title: "Soft Figure", size: "mid", tone: "skin", slug: "core-device" },
  { id: 9, title: "Lamp World", size: "tall", tone: "amber", slug: "pink-capsule" },
  { id: 10, title: "Whale", size: "mid", tone: "teal", slug: "oddy" },
  { id: 11, title: "Surfing Girl", size: "mid", tone: "ice", slug: "core-device" },
  { id: 12, title: "Scout Bot", size: "mid", tone: "gray", slug: "pink-capsule" },
  { id: 13, title: "Spy", size: "tall", tone: "orangeDeep", slug: "oddy" },
  { id: 14, title: "Treasure", size: "mid", tone: "amberDark", slug: "core-device" },
  { id: 15, title: "Toy Battle", size: "mid", tone: "charcoal", slug: "pink-capsule" },
  { id: 16, title: "Campboy", size: "mid", tone: "paper", slug: "oddy" },
  { id: 17, title: "Machine", size: "mid", tone: "fire", slug: "core-device" },
  { id: 18, title: "Orb", size: "mid", tone: "aqua", slug: "pink-capsule" },
  { id: 19, title: "Tank", size: "mid", tone: "obsidian", slug: "oddy" },
  { id: 20, title: "White Robot", size: "tall", tone: "silver", slug: "core-device" },
  { id: 21, title: "Blue Character", size: "mid", tone: "orangeLite", slug: "pink-capsule" },
  { id: 22, title: "Window World", size: "mid", tone: "green", slug: "oddy" },
  { id: 23, title: "Vehicle", size: "mid", tone: "military", slug: "core-device" },
  { id: 24, title: "Superow", size: "mid", tone: "steel", slug: "pink-capsule" },
  { id: 25, title: "Reading Boy", size: "mid", tone: "cream", slug: "oddy" },
  { id: 26, title: "Knight Girl", size: "tall", tone: "violet", slug: "core-device" },
  { id: 27, title: "Hi You", size: "tall", tone: "orangeHero", slug: "pink-capsule" },
  { id: 28, title: "Float Seat", size: "short", tone: "mist", slug: "oddy" },
];

const experiences = [
  {
    year: "2024 - 至今",
    title: "独立设计师 / 3D 导演",
    company: "个人项目 / 品牌视觉合作",
    desc: "聚焦潮玩角色、IP 视觉、主 KV 与官网展示资产，负责从概念、建模、材质、灯光到最终呈现的完整输出。",
  },
  {
    year: "2022 - 2024",
    title: "高级视觉设计师",
    company: "品牌实验室 / 数字内容团队",
    desc: "主导商业活动主视觉、产品包装延展、角色概念图与 3D 海报执行，服务消费电子、潮流玩具与内容品牌。",
  },
  {
    year: "2020 - 2022",
    title: "3D 设计师",
    company: "CG 视觉与动效团队",
    desc: "参与角色设定、资产建模、材质 LookDev、视觉包装和展示站点设计，形成完整数字视觉交付流程。",
  },
];

function toneStyle(tone: GalleryTone) {
  const map: Record<GalleryTone, string> = {
    peach: "from-[#f2c6b5] via-[#cf896d] to-[#1b0d0a]",
    blue: "from-[#2147ff] via-[#3c74ff] to-[#060818]",
    magenta: "from-[#ff3ea8] via-[#7b174e] to-[#0e0911]",
    gold: "from-[#8c6427] via-[#b7833d] to-[#141107]",
    orange: "from-[#ff7b31] via-[#da4912] to-[#120807]",
    mono: "from-[#f4f4f4] via-[#7d7d7d] to-[#111111]",
    pink: "from-[#ff85d7] via-[#d92492] to-[#12050c]",
    skin: "from-[#fde2db] via-[#c6a39f] to-[#100b0b]",
    amber: "from-[#ff8c33] via-[#6a210c] to-[#090606]",
    teal: "from-[#52dfff] via-[#0c7192] to-[#041216]",
    ice: "from-[#eef7ff] via-[#93bce9] to-[#0c1521]",
    gray: "from-[#edf2f7] via-[#9ba5b2] to-[#101318]",
    orangeDeep: "from-[#ff9a3d] via-[#88370b] to-[#120806]",
    amberDark: "from-[#ffc066] via-[#9d4e0c] to-[#120805]",
    charcoal: "from-[#272727] via-[#616161] to-[#090909]",
    paper: "from-[#f8f3ea] via-[#d8d0c4] to-[#17120e]",
    fire: "from-[#ff7a00] via-[#862500] to-[#0d0808]",
    aqua: "from-[#a8ffff] via-[#49cad2] to-[#071518]",
    obsidian: "from-[#4b4b4b] via-[#202020] to-[#090909]",
    silver: "from-[#f7f7f7] via-[#b8bec7] to-[#16181b]",
    orangeLite: "from-[#ffb16c] via-[#f26c12] to-[#1b0c07]",
    green: "from-[#a0ff8a] via-[#1d8f53] to-[#08110b]",
    military: "from-[#93a67c] via-[#53624b] to-[#111411]",
    steel: "from-[#ff8f3b] via-[#5c6167] to-[#141518]",
    cream: "from-[#fff1dd] via-[#bfa27e] to-[#17110d]",
    violet: "from-[#8f97ff] via-[#4a4bc4] to-[#0a0b16]",
    orangeHero: "from-[#ff9d33] via-[#ff7a00] to-[#22140c]",
    mist: "from-[#daeefe] via-[#9db8d7] to-[#151922]",
  };

  return map[tone];
}

function masonryColumns<T extends { size: string }>(items: T[], columnCount = 4) {
  const columns: T[][] = Array.from({ length: columnCount }, () => []);
  const heights = Array.from({ length: columnCount }, () => 0);
  const weights: Record<string, number> = { short: 1, mid: 1.65, tall: 2.4 };

  items.forEach((item) => {
    const minIndex = heights.indexOf(Math.min(...heights));
    columns[minIndex].push(item);
    heights[minIndex] += weights[item.size] || 1.6;
  });

  return columns;
}

function HeroFigure() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,.98)_0%,rgba(0,0,0,.78)_28%,rgba(0,0,0,.25)_58%,rgba(255,255,255,.04)_100%)]" />
      <div className="absolute right-[-4%] top-[-4%] h-[820px] w-[86%] rounded-bl-[220px] bg-[radial-gradient(circle_at_58%_17%,rgba(255,255,255,.18),transparent_14%),radial-gradient(circle_at_49%_38%,rgba(84,166,255,.30),transparent_8%),radial-gradient(circle_at_51%_42%,rgba(255,0,106,.18),transparent_11%),linear-gradient(180deg,#7f716b_0%,#675d58_12%,#443d39_28%,#2b2523_46%,#151211_68%,#080808_100%)] opacity-95" />
      <div className="absolute right-[6%] top-[8%] h-[220px] w-[220px] rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,.35),rgba(255,255,255,0)_70%)] blur-[20px]" />
      <div className="absolute right-[18%] top-[30%] h-[74px] w-[74px] rounded-full border border-[#5470ff]/40 bg-[radial-gradient(circle_at_55%_50%,#7de4ff,transparent_18%),radial-gradient(circle_at_45%_45%,#345cff,transparent_60%),#0d1228] shadow-[0_0_30px_rgba(63,107,255,.28)]" />
      <div className="absolute right-[31%] top-[33%] h-[90px] w-[120px] rounded-full bg-[radial-gradient(circle_at_30%_50%,rgba(255,34,108,.28),transparent_38%),radial-gradient(circle_at_65%_50%,rgba(63,123,255,.22),transparent_36%)] blur-[8px]" />
      <div className="absolute bottom-[8%] right-[8%] h-[240px] w-[180px] rotate-[12deg] rounded-[90px] bg-[linear-gradient(180deg,rgba(255,226,214,.18),rgba(160,95,65,.08),rgba(0,0,0,0))]" />
      <div className="absolute bottom-[2%] right-[0%] h-[280px] w-[280px] rounded-t-[150px] bg-[linear-gradient(180deg,rgba(255,180,130,.10),rgba(255,120,60,.08),rgba(0,0,0,0))] blur-[10px]" />
    </div>
  );
}

function GalleryCard({
  item,
  index,
}: {
  item: (typeof galleryItems)[number];
  index: number;
}) {
  const heightMap: Record<GallerySize, string> = {
    short: "h-[110px]",
    mid: "h-[180px]",
    tall: "h-[285px]",
  };

  const matchedWork = works.find((w) => w.slug === item.slug);

  function handleMove(e: React.MouseEvent<HTMLElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    e.currentTarget.style.setProperty("--mx", `${x}%`);
    e.currentTarget.style.setProperty("--my", `${y}%`);
  }

  return (
    <Link href={`/work/${item.slug}`}>
      <motion.article
        onMouseMove={handleMove}
        whileHover={{ y: -8, scale: 1.015 }}
        transition={{ type: "spring", stiffness: 180, damping: 18 }}
        className={cn(
          "hover-glow-card group relative mb-3 overflow-hidden rounded-[8px] border border-white/10 bg-[#0f0f10] hover:border-[#ff7a00]/30 hover:shadow-[0_24px_80px_rgba(0,0,0,.45)]",
          heightMap[item.size]
        )}
      >
        {matchedWork?.cover ? (
          <>
            <img
              src={matchedWork.cover}
              alt={matchedWork.title}
              className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.06]"
            />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(255,255,255,.18),transparent_26%),linear-gradient(180deg,rgba(0,0,0,.10),rgba(0,0,0,.68))]" />
          </>
        ) : (
          <>
            <div className={cn("absolute inset-0 bg-gradient-to-br", toneStyle(item.tone))} />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_15%,rgba(255,255,255,.25),transparent_30%),radial-gradient(circle_at_80%_20%,rgba(255,122,0,.24),transparent_25%),linear-gradient(180deg,transparent,rgba(0,0,0,.62))]" />
          </>
        )}

        <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_0%,transparent_45%,rgba(0,0,0,.45)_100%)] opacity-80" />

        <div className="relative flex h-full flex-col justify-between p-3">
          <div className="flex items-start justify-between text-[10px] uppercase tracking-[0.22em] text-white/80">
            <span>{String(index + 1).padStart(2, "0")}</span>
            {item.badge ? (
              <span className="rounded-full border border-[#ff8a19]/60 bg-[#ff7a00]/10 px-2 py-1 text-[9px] text-[#ff9d42]">
                {item.badge}
              </span>
            ) : (
              <Plus className="h-3.5 w-3.5 opacity-70 transition group-hover:rotate-90" />
            )}
          </div>

          <div className="translate-y-2 transition duration-300 group-hover:translate-y-0">
            <div className="mb-2 h-[1px] w-10 bg-[#ff7a00]/80 transition group-hover:w-16" />
            <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-white/95">
              {matchedWork?.title || item.title}
            </h3>
            <p className="mt-1 text-[10px] text-white/60">
              {matchedWork?.category || "Stylized 3D / Character Design"}
            </p>
          </div>
        </div>
      </motion.article>
    </Link>
  );
}

function HighlightStrip() {
  const [activeId, setActiveId] = useState(1);

  const stripItems = [
    {
      id: 1,
      title: works[0]?.title || "Oddy",
      desc:
        works[0]?.description ||
        "以强视觉风格、材质层次与角色叙事为核心，构建兼具展示感与品牌辨识度的作品表达。",
      slug: works[0]?.slug || "oddy",
      cover: works[0]?.cover,
      tone: "from-[#1b120f] via-[#0d0d10] to-[#090909]",
    },
    {
      id: 2,
      title: works[1]?.title || "Core Device",
      desc: works[1]?.description || "装置类视觉表达与品牌氛围塑造。",
      slug: works[1]?.slug || "core-device",
      cover: works[1]?.cover,
      tone: "from-[#5f250c] via-[#22110b] to-[#090909]",
    },
    {
      id: 3,
      title: works[2]?.title || "Pink Capsule",
      desc: works[2]?.description || "高饱和视觉实验与造型识别度研究。",
      slug: works[2]?.slug || "pink-capsule",
      cover: works[2]?.cover,
      tone: "from-[#11151f] via-[#141722] to-[#090909]",
    },
    {
      id: 4,
      title: "Golden Knight",
      desc: "角色与金属材质氛围塑造。",
      slug: works[0]?.slug || "oddy",
      cover: works[0]?.cover,
      tone: "from-[#6e2b0c] via-[#25110b] to-[#090909]",
    },
    {
      id: 5,
      title: "Scout Bot",
      desc: "未来感角色与工业设计结合。",
      slug: works[1]?.slug || "core-device",
      cover: works[1]?.cover,
      tone: "from-[#131823] via-[#131720] to-[#090909]",
    },
    {
      id: 6,
      title: "Hi You",
      desc: "高对比度商业视觉风格探索。",
      slug: works[2]?.slug || "pink-capsule",
      cover: works[2]?.cover,
      tone: "from-[#7a310d] via-[#25110b] to-[#090909]",
    },
  ];

  return (
    <div className="mt-10 flex h-[460px] gap-3 overflow-hidden">
      {stripItems.map((item, index) => {
        const isActive = activeId === item.id;
        const activeIndex = stripItems.findIndex((x) => x.id === activeId);
        const distance = Math.abs(activeIndex - index);
        const isNear = distance === 1;

        return (
          <motion.button
            key={item.id}
            type="button"
            onClick={() => setActiveId(item.id)}
            whileHover={{ scale: isActive ? 1.005 : 1.02, y: -3 }}
            animate={{
              flex: isActive ? 1.9 : isNear ? 0.3 : 0.36,
              filter: isActive ? "brightness(1)" : isNear ? "brightness(0.9)" : "brightness(0.82)",
            }}
            transition={{
              flex: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
              filter: { duration: 0.35 },
              scale: { duration: 0.2 },
              y: { duration: 0.2 },
            }}
            className="relative min-w-[72px] overflow-hidden rounded-[10px] border border-white/10 bg-[#111112] text-left"
          >
            {item.cover ? (
              <>
                <motion.img
                  src={item.cover}
                  alt={item.title}
                  animate={{
                    scale: isActive ? 1 : isNear ? 1.04 : 1.07,
                    opacity: isActive ? 1 : isNear ? 0.7 : 0.58,
                  }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <motion.div
                  animate={{ opacity: isActive ? 1 : 0.88 }}
                  transition={{ duration: 0.4 }}
                  className={cn(
                    "absolute inset-0",
                    isActive
                      ? "bg-[radial-gradient(circle_at_28%_20%,rgba(255,255,255,.18),transparent_18%),linear-gradient(135deg,rgba(0,0,0,.08)_0%,rgba(0,0,0,.42)_52%,rgba(0,0,0,.76)_100%)]"
                      : "bg-[linear-gradient(180deg,rgba(255,255,255,.04),rgba(0,0,0,.60))]"
                  )}
                />
              </>
            ) : (
              <>
                <div className={cn("absolute inset-0 bg-gradient-to-b", item.tone)} />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,.05),transparent_28%,rgba(0,0,0,.45))]" />
              </>
            )}

            <div className="relative flex h-full flex-col justify-between p-4">
              <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-white/70">
                <span>{isActive ? "精选项目" : `0${index + 1}`}</span>
                <span>{isActive ? "Gallery" : ""}</span>
              </div>

              <AnimatePresence mode="wait">
                {isActive ? (
                  <motion.div
                    key={`active-${item.id}`}
                    initial={{ opacity: 0, y: 22 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 12 }}
                    transition={{ duration: 0.32 }}
                  >
                    <div className="mb-2 h-[2px] w-10 bg-[#ff7a00]" />
                    <h3 className="text-[28px] font-semibold tracking-tight text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 max-w-[260px] text-[12px] leading-6 text-white/65">
                      {item.desc}
                    </p>

                    <Link
                      href={`/work/${item.slug}`}
                      onClick={(e) => e.stopPropagation()}
                      className="mt-5 inline-flex rounded-full border border-[#ff8a19]/50 px-4 py-2 text-[11px] uppercase tracking-[0.18em] text-[#ff9b3a] transition hover:bg-[#ff7a00] hover:text-black"
                    >
                      View Project
                    </Link>
                  </motion.div>
                ) : (
                  <motion.div
                    key={`collapsed-${item.id}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-end justify-center pb-2 text-[11px] uppercase tracking-[0.2em] text-white/45"
                  >
                    0{index + 1}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.button>
        );
      })}
    </div>
  );
}

export default function Page() {
  const [activeSection, setActiveSection] = useState("home");
  const [showAllWorks, setShowAllWorks] = useState(false);

  const visibleGalleryItems = showAllWorks ? galleryItems : galleryItems.slice(0, 8);
  const columns = useMemo(() => masonryColumns(visibleGalleryItems, 4), [visibleGalleryItems]);

  useEffect(() => {
    const ids = ["home", "works", "highlights", "resume", "contact"];
    const observers: IntersectionObserver[] = [];

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        { threshold: 0.35 }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(255,122,0,.05),transparent_28%),linear-gradient(180deg,#090909_0%,#020202_100%)]" />

      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/6 bg-black/35 backdrop-blur-md">
        <div className="mx-auto flex h-14 w-full max-w-[1200px] items-center justify-between px-4 md:px-8">
          <div className="text-[11px] font-semibold uppercase tracking-[0.42em] text-[#ff8a19]">
            TOCHIN
          </div>

          <nav className="hidden items-center gap-7 text-[11px] uppercase tracking-[0.18em] md:flex">
            <a
              href="#home"
              className={cn(
                "transition hover:text-white",
                activeSection === "home" ? "text-[#ff7a00]" : "text-white/70"
              )}
            >
              首页
            </a>
            <a
              href="#works"
              className={cn(
                "transition hover:text-white",
                activeSection === "works" ? "text-[#ff7a00]" : "text-white/70"
              )}
            >
              作品集
            </a>
            <a
              href="#highlights"
              className={cn(
                "transition hover:text-white",
                activeSection === "highlights" ? "text-[#ff7a00]" : "text-white/70"
              )}
            >
              亮点展示
            </a>
            <a
              href="#resume"
              className={cn(
                "transition hover:text-white",
                activeSection === "resume" ? "text-[#ff7a00]" : "text-white/70"
              )}
            >
              履历
            </a>
            <a
              href="#contact"
              className={cn(
                "transition hover:text-white",
                activeSection === "contact" ? "text-[#ff7a00]" : "text-white/70"
              )}
            >
              联系
            </a>
          </nav>

          <div className="text-[11px] uppercase tracking-[0.18em] text-white/55">
            zh / en
          </div>
        </div>
      </header>

      <main>
        <section
          id="home"
          className="relative flex min-h-[980px] items-center overflow-hidden border-b border-white/6 pt-14"
        >
          <HeroFigure />

          <div className="relative mx-auto flex w-full max-w-[1200px] flex-col px-4 py-16 md:px-8 lg:py-24">
            <div className="mb-10 flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-white/40">
              <span>Independent 3D Visual Portfolio</span>
              <span className="hidden md:inline">2020 — 2026</span>
            </div>

            <div className="grid items-end gap-10 lg:grid-cols-[320px_1fr]">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="pb-6"
              >
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.1 }}
                  className="text-[68px] font-semibold uppercase leading-[0.88] tracking-[-0.06em] text-white md:text-[90px]"
                >
                  TO
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                  className="text-[68px] font-semibold uppercase leading-[0.88] tracking-[-0.06em] text-[#ff7a00] md:text-[90px]"
                >
                  CHUAN
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.35 }}
                >
                  <div className="mt-6 h-[1px] w-14 bg-[#ff7a00]" />
                  <p className="mt-4 max-w-[220px] text-[11px] uppercase tracking-[0.24em] text-white/48">
                    3D artist / visual explorer / toy & character aesthetic
                  </p>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.22 }}
                className="flex min-h-[520px] items-end justify-end"
              >
                <div className="max-w-[360px] space-y-4 rounded-[14px] border border-white/8 bg-white/[0.02] p-5 backdrop-blur-sm">
                  <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-white/55">
                    <span>Selected Visual Style</span>
                    <span>01</span>
                  </div>

                  <p className="text-[13px] leading-7 text-white/72">
                    参考图高保真方向：首页强化暗色沉浸氛围、橙色品牌点缀、瀑布流作品墙与横向精选展示，
                    更接近设计师作品站的视觉表达方式。
                  </p>

                  <div className="flex gap-3">
                    <motion.a
                      href="#works"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.98 }}
                      className="inline-flex items-center gap-2 rounded-full bg-[#ff7a00] px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-black"
                    >
                      Explore Works <ArrowRight className="h-4 w-4" />
                    </motion.a>

                    <motion.a
                      href="#contact"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.98 }}
                      className="inline-flex items-center gap-2 rounded-full border border-white/12 px-5 py-3 text-[11px] uppercase tracking-[0.16em] text-white/80 transition hover:border-white/20 hover:text-white"
                    >
                      Contact
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="mt-14 flex flex-wrap items-center justify-between gap-3 border-t border-white/8 pt-4 text-[10px] uppercase tracking-[0.22em] text-white/40"
            >
              <span>Stylized Character</span>
              <span>Digital Sculpture</span>
              <span>Brand Poster</span>
              <span>Visual Development</span>
              <span>Motion Key Visual</span>
            </motion.div>
          </div>
        </section>

        <motion.section
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.7 }}
          id="works"
          className="mx-auto w-full max-w-[1200px] px-4 py-10 md:px-8 md:py-14"
        >
          <div className="mb-6 flex items-center justify-between gap-4">
            <div>
              <div className="mb-3 h-[2px] w-8 bg-[#ff7a00]" />
              <h2 className="text-[26px] font-medium tracking-tight">作品集</h2>
            </div>

            <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] p-1 text-[11px] uppercase tracking-[0.16em] text-white/55">
              <button className="rounded-full bg-[#ff7a00] px-4 py-2 text-black">
                全部
              </button>
              <button className="rounded-full px-4 py-2">角色</button>
              <button className="rounded-full px-4 py-2">场景</button>
            </div>
          </div>

          <div className="relative">
            <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
              {columns.map((column, columnIndex) => (
                <div key={columnIndex}>
                  {column.map((item, itemIndex) => (
                    <GalleryCard
                      key={item.id}
                      item={item}
                      index={columnIndex * 10 + itemIndex}
                    />
                  ))}
                </div>
              ))}
            </div>

            {!showAllWorks && (
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(0,0,0,.72)_45%,rgba(0,0,0,1)_100%)]" />
            )}
          </div>

          <div className="relative z-10 mt-8 flex flex-col items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setShowAllWorks((prev) => !prev)}
              className="rounded-[2px] border border-white/18 bg-black px-10 py-4 text-[12px] font-medium tracking-[0.18em] text-white transition hover:border-white/30"
            >
              {showAllWorks ? "收起作品" : "查看更多"}
            </motion.button>

            <div className="text-[11px] uppercase tracking-[0.16em] text-white/45">
              SHIQI-GROUP
            </div>
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.7 }}
          id="highlights"
          className="mx-auto w-full max-w-[1200px] px-4 py-14 md:px-8"
        >
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <div className="mb-3 h-[2px] w-8 bg-[#ff7a00]" />
              <h2 className="text-[26px] font-medium tracking-tight">作品亮点展示</h2>
            </div>
            <span className="text-[10px] uppercase tracking-[0.2em] text-white/38">
              Selected Cases
            </span>
          </div>

          <HighlightStrip />
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.7 }}
          id="resume"
          className="mx-auto w-full max-w-[1200px] px-4 py-16 md:px-8"
        >
          <div className="mb-10">
            <div className="mb-3 h-[2px] w-8 bg-[#ff7a00]" />
            <h2 className="text-[26px] font-medium tracking-tight">工作履历</h2>
          </div>

          <div className="space-y-10">
            {experiences.map((item) => (
              <motion.div
                key={item.year}
                whileHover={{ y: -2 }}
                className="grid gap-4 border-t border-white/8 pt-6 md:grid-cols-[180px_1fr_90px]"
              >
                <div className="text-[11px] uppercase tracking-[0.2em] text-white/35">
                  {item.year}
                </div>

                <div>
                  <h3 className="text-[18px] font-medium text-white">{item.title}</h3>
                  <p className="mt-2 text-[12px] uppercase tracking-[0.18em] text-white/38">
                    {item.company}
                  </p>
                  <p className="mt-4 max-w-[760px] text-[14px] leading-7 text-white/64">
                    {item.desc}
                  </p>
                </div>

                <div className="text-right text-[10px] uppercase tracking-[0.2em] text-white/26">
                  More
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.7 }}
          id="contact"
          className="border-t border-white/6 bg-[#070707]"
        >
          <div className="mx-auto grid w-full max-w-[1200px] gap-10 px-4 py-16 md:px-8 lg:grid-cols-[1fr_1.3fr]">
            <div>
              <div className="mb-3 h-[2px] w-8 bg-[#ff7a00]" />
              <h2 className="text-[40px] font-medium tracking-tight">
                联系我 / 合作洽谈
              </h2>
              <p className="mt-4 max-w-[430px] text-[14px] leading-7 text-white/58">
                如果你希望制作具有潮玩感、未来感与叙事感兼具的角色视觉、品牌主画面与作品集官网，
                欢迎通过以下方式取得联系。
              </p>

              <div className="mt-8 space-y-4 text-[13px] text-white/72">
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-[#ff7a00]" />
                  hello@tochuan.com
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-[#ff7a00]" />
                  @tochuan.studio
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-[#ff7a00]" />
                  Behance / Portfolio Available
                </div>
              </div>
            </div>

            <form className="grid gap-4 rounded-[10px] border border-white/8 bg-white/[0.02] p-5">
              <div className="grid gap-4 md:grid-cols-2">
                <input
                  placeholder="姓名"
                  className="h-12 rounded-[6px] border border-white/10 bg-black/40 px-4 text-sm text-white outline-none placeholder:text-white/30 focus:border-[#ff7a00]/60"
                />
                <input
                  placeholder="邮箱"
                  className="h-12 rounded-[6px] border border-white/10 bg-black/40 px-4 text-sm text-white outline-none placeholder:text-white/30 focus:border-[#ff7a00]/60"
                />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <input
                  placeholder="预算范围"
                  className="h-12 rounded-[6px] border border-white/10 bg-black/40 px-4 text-sm text-white outline-none placeholder:text-white/30 focus:border-[#ff7a00]/60"
                />
                <input
                  placeholder="项目类型"
                  className="h-12 rounded-[6px] border border-white/10 bg-black/40 px-4 text-sm text-white outline-none placeholder:text-white/30 focus:border-[#ff7a00]/60"
                />
              </div>

              <textarea
                placeholder="请描述你的需求、时间节点、风格方向与参考案例"
                className="min-h-[150px] rounded-[6px] border border-white/10 bg-black/40 px-4 py-3 text-sm text-white outline-none placeholder:text-white/30 focus:border-[#ff7a00]/60"
              />

              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="mt-2 h-12 rounded-[6px] bg-[#ff7a00] text-[12px] font-semibold uppercase tracking-[0.24em] text-black transition hover:brightness-110"
              >
                发送
              </motion.button>
            </form>
          </div>
        </motion.section>
      </main>

      <footer className="border-t border-white/6 bg-black">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-6 px-4 py-8 text-[11px] uppercase tracking-[0.2em] text-white/38 md:flex-row md:items-center md:justify-between md:px-8">
          <div>
            <div className="mb-2 font-semibold tracking-[0.42em] text-[#ff8a19]">
              TOCHIN
            </div>
            <div className="normal-case tracking-normal text-white/28">
              Portfolio high-fidelity homepage
            </div>
          </div>

          <div className="flex items-center gap-5">
            <a href="#home" className="hover:text-white">
              首页
            </a>
            <a href="#works" className="hover:text-white">
              作品集
            </a>
            <a href="#resume" className="hover:text-white">
              履历
            </a>
            <a href="#contact" className="hover:text-white">
              联系
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}