// app/work/[slug]/page.tsx
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { works } from "../../data/works";

type WorkItem = {
  slug: string;
  title: string;
  description?: string;
  cover?: string;
  category?: string;
};

type PageProps = {
  params: Promise<{ slug: string }>;
};

function fallbackGallery(cover?: string) {
  return [
    cover || "",
    cover || "",
    cover || "",
    cover || "",
  ];
}

export async function generateStaticParams() {
  return works.map((work) => ({
    slug: work.slug,
  }));
}

export default async function WorkDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const allWorks = works as WorkItem[];
  const work = allWorks.find((item) => item.slug === slug);

  if (!work) {
    notFound();
  }

  const currentIndex = allWorks.findIndex((item) => item.slug === slug);
  const prevWork = allWorks[(currentIndex - 1 + allWorks.length) % allWorks.length];
  const nextWork = allWorks[(currentIndex + 1) % allWorks.length];

  const gallery = fallbackGallery(work.cover);

  return (
    <main className="min-h-screen bg-black text-white">
      <section className="relative overflow-hidden border-b border-white/8">
        <div className="work-detail-hero noise-overlay absolute inset-0" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,.25),rgba(0,0,0,.82))]" />

        <div className="relative mx-auto flex min-h-[88vh] w-full max-w-[1280px] flex-col justify-between px-4 pb-12 pt-24 md:px-8">
          <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-white/55">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-white/65 transition hover:text-[#ff7a00]"
            >
              <ArrowLeft className="h-4 w-4" />
              Back Home
            </Link>

            <span>{work.category || "Selected Project"}</span>
          </div>

          <div className="grid items-end gap-10 lg:grid-cols-[1.1fr_420px]">
            <div className="max-w-[820px]">
              <div className="mb-5 h-[2px] w-14 bg-[#ff7a00]" />
              <h1 className="text-[54px] font-semibold uppercase leading-[0.9] tracking-[-0.06em] text-white md:text-[96px]">
                {work.title}
              </h1>
              <p className="mt-6 max-w-[720px] text-[15px] leading-8 text-white/68 md:text-[16px]">
                {work.description ||
                  "该项目聚焦风格化角色、材质气质、叙事氛围与品牌呈现方式，通过 3D 视觉语言构建具有识别度与展示张力的完整作品表达。"}
              </p>
            </div>

            <div className="rounded-[18px] border border-white/10 bg-white/[0.03] p-5 backdrop-blur-md">
              <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-white/45">
                <span>Project Info</span>
                <span>01</span>
              </div>

              <div className="mt-5 space-y-4 text-sm">
                <div className="flex items-center justify-between border-b border-white/8 pb-3">
                  <span className="text-white/45">Type</span>
                  <span className="text-white/82">
                    {work.category || "3D Visual Design"}
                  </span>
                </div>
                <div className="flex items-center justify-between border-b border-white/8 pb-3">
                  <span className="text-white/45">Year</span>
                  <span className="text-white/82">2026</span>
                </div>
                <div className="flex items-center justify-between border-b border-white/8 pb-3">
                  <span className="text-white/45">Role</span>
                  <span className="text-white/82">Concept / 3D / LookDev</span>
                </div>
                <div className="flex items-center justify-between pb-1">
                  <span className="text-white/45">Status</span>
                  <span className="text-[#ff9d42]">Selected</span>
                </div>
              </div>

              <Link
                href="#gallery"
                className="mt-6 inline-flex rounded-full border border-[#ff8a19]/50 px-5 py-3 text-[11px] uppercase tracking-[0.18em] text-[#ff9b3a] transition hover:bg-[#ff7a00] hover:text-black"
              >
                View Details
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section
        id="gallery"
        className="mx-auto w-full max-w-[1280px] px-4 py-12 md:px-8 md:py-16"
      >
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <div className="mb-3 h-[2px] w-8 bg-[#ff7a00]" />
            <h2 className="text-[28px] font-medium tracking-tight">项目展示</h2>
          </div>
          <span className="text-[10px] uppercase tracking-[0.2em] text-white/36">
            Gallery
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {gallery.map((image, index) => (
            <div
              key={`${work.slug}-${index}`}
              className={`group overflow-hidden rounded-[14px] border border-white/8 bg-[#0d0d0f] ${
                index === 0 ? "md:col-span-2" : ""
              }`}
            >
              {image ? (
                <img
                  src={image}
                  alt={`${work.title} ${index + 1}`}
                  className={`w-full object-cover transition duration-700 group-hover:scale-[1.03] ${
                    index === 0 ? "h-[520px]" : "h-[360px]"
                  }`}
                />
              ) : (
                <div
                  className={`w-full bg-[radial-gradient(circle_at_70%_20%,rgba(255,255,255,.12),transparent_18%),radial-gradient(circle_at_64%_48%,rgba(59,130,246,.16),transparent_10%),radial-gradient(circle_at_58%_44%,rgba(255,0,106,.14),transparent_12%),linear-gradient(180deg,#3b302c_0%,#1b1716_38%,#080808_100%)] ${
                    index === 0 ? "h-[520px]" : "h-[360px]"
                  }`}
                />
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-[1280px] gap-10 border-t border-white/8 px-4 py-14 md:px-8 lg:grid-cols-[1fr_420px]">
        <div>
          <div className="mb-3 h-[2px] w-8 bg-[#ff7a00]" />
          <h2 className="text-[28px] font-medium tracking-tight">设计说明</h2>
          <p className="mt-6 max-w-[760px] text-[15px] leading-8 text-white/66">
            该项目延续暗色沉浸式展示逻辑，通过高对比主视觉、局部高光、材质层次和大面积留白，
            强化作品的叙事张力与商业展示感。详情页结构重点突出标题、分类、项目说明和大图展示，
            让浏览体验更接近成熟作品集平台。
          </p>
        </div>

        <div className="rounded-[16px] border border-white/8 bg-white/[0.02] p-5">
          <div className="text-[10px] uppercase tracking-[0.22em] text-white/45">
            Navigation
          </div>

          <div className="mt-5 space-y-3">
            <Link
              href={`/work/${prevWork.slug}`}
              className="flex items-center justify-between rounded-[12px] border border-white/8 px-4 py-4 text-sm text-white/80 transition hover:border-white/15 hover:bg-white/[0.03]"
            >
              <span>{prevWork.title}</span>
              <ArrowLeft className="h-4 w-4" />
            </Link>

            <Link
              href={`/work/${nextWork.slug}`}
              className="flex items-center justify-between rounded-[12px] border border-white/8 px-4 py-4 text-sm text-white/80 transition hover:border-white/15 hover:bg-white/[0.03]"
            >
              <span>{nextWork.title}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <Link
            href="/"
            className="mt-5 inline-flex text-[11px] uppercase tracking-[0.18em] text-[#ff9b3a] transition hover:text-[#ffb56b]"
          >
            Back to all works
          </Link>
        </div>
      </section>
    </main>
  );
}