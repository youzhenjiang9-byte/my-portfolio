import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { works } from "../../data/works";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return works.map((work) => ({
    slug: work.slug,
  }));
}

export default async function WorkDetailPage({ params }: Props) {
  const { slug } = await params;

  const work = works.find((item) => item.slug === slug);

  if (!work) {
    notFound();
  }

  const relatedWorks = works.filter((item) => item.slug !== work.slug).slice(0, 2);

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(255,122,0,.05),transparent_28%),linear-gradient(180deg,#090909_0%,#020202_100%)]" />

      <header className="sticky top-0 z-40 border-b border-white/8 bg-black/50 backdrop-blur-md">
        <div className="mx-auto flex h-14 w-full max-w-[1200px] items-center justify-between px-4 md:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-white/60 transition hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            返回首页
          </Link>

          <div className="text-[11px] font-semibold uppercase tracking-[0.42em] text-[#ff8a19]">
            TOCHIN
          </div>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden border-b border-white/8">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(255,255,255,.12),transparent_18%),radial-gradient(circle_at_65%_28%,rgba(255,122,0,.16),transparent_16%),linear-gradient(180deg,rgba(255,255,255,.02),rgba(0,0,0,.45))]" />

          <div className="mx-auto grid w-full max-w-[1200px] gap-10 px-4 py-10 md:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:py-16">
            <div className="relative overflow-hidden rounded-[18px] border border-white/10 bg-[#111112]">
              <img
                src={work.cover}
                alt={work.title}
                className="h-full min-h-[420px] w-full object-cover"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,.06),transparent_25%,rgba(0,0,0,.35))]" />
            </div>

            <div className="flex flex-col justify-between">
              <div>
                <p className="text-[11px] uppercase tracking-[0.25em] text-[#ff8a19]">
                  {work.category}
                </p>

                <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">
                  {work.title}
                </h1>

                <p className="mt-4 text-sm uppercase tracking-[0.22em] text-white/40">
                  {work.year}
                </p>

                <div className="mt-6 h-[2px] w-12 bg-[#ff7a00]" />

                <p className="mt-6 max-w-[520px] text-[15px] leading-8 text-white/70">
                  {work.description}
                </p>
              </div>

              <div className="mt-10 grid gap-4 rounded-[14px] border border-white/8 bg-white/[0.02] p-5">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="mb-2 text-[11px] uppercase tracking-[0.2em] text-white/35">
                      项目类型
                    </p>
                    <p className="text-white/80">{work.category}</p>
                  </div>

                  <div>
                    <p className="mb-2 text-[11px] uppercase tracking-[0.2em] text-white/35">
                      年份
                    </p>
                    <p className="text-white/80">{work.year}</p>
                  </div>

                  <div>
                    <p className="mb-2 text-[11px] uppercase tracking-[0.2em] text-white/35">
                      软件工具
                    </p>
                    <p className="text-white/80">Blender / C4D / PS</p>
                  </div>

                  <div>
                    <p className="mb-2 text-[11px] uppercase tracking-[0.2em] text-white/35">
                      交付内容
                    </p>
                    <p className="text-white/80">KV / 角色 / 渲染图</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-[1200px] px-4 py-14 md:px-8">
          <div className="mb-8">
            <div className="mb-3 h-[2px] w-8 bg-[#ff7a00]" />
            <h2 className="text-[28px] font-medium tracking-tight">项目简介</h2>
          </div>

          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-[14px] border border-white/8 bg-white/[0.02] p-6">
              <p className="text-[11px] uppercase tracking-[0.2em] text-white/35">
                Overview
              </p>
              <p className="mt-4 text-[15px] leading-8 text-white/70">{work.content}</p>
            </div>

            <div className="grid gap-4">
              <div className="rounded-[14px] border border-white/8 bg-[#111112] p-6">
                <p className="text-[11px] uppercase tracking-[0.2em] text-white/35">
                  关键词
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  {["Stylized", "Character", "Lighting", "Rendering", "Brand Visual"].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 px-4 py-2 text-[12px] uppercase tracking-[0.14em] text-white/70"
                      >
                        {tag}
                      </span>
                    )
                  )}
                </div>
              </div>

              <div className="rounded-[14px] border border-white/8 bg-[#111112] p-6">
                <p className="text-[11px] uppercase tracking-[0.2em] text-white/35">
                  项目目标
                </p>
                <p className="mt-4 text-[15px] leading-8 text-white/70">
                  通过统一的角色语言、精确的材质表现和富有氛围感的光影设计，
                  构建一个兼具品牌识别度与视觉情绪冲击力的作品展示页面。
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-[1200px] px-4 py-8 md:px-8">
          <div className="mb-8">
            <div className="mb-3 h-[2px] w-8 bg-[#ff7a00]" />
            <h2 className="text-[28px] font-medium tracking-tight">制作流程</h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            <div className="rounded-[14px] border border-white/8 bg-white/[0.02] p-6">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#ff8a19]">
                01 Concept
              </p>
              <h3 className="mt-3 text-xl font-medium">概念设定</h3>
              <p className="mt-4 text-[14px] leading-7 text-white/65">
                从情绪板、造型语义、角色比例到基础配色，确定整体风格方向与叙事氛围。
              </p>
            </div>

            <div className="rounded-[14px] border border-white/8 bg-white/[0.02] p-6">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#ff8a19]">
                02 Modeling
              </p>
              <h3 className="mt-3 text-xl font-medium">建模与材质</h3>
              <p className="mt-4 text-[14px] leading-7 text-white/65">
                完成主体结构、细节部件、皮肤与配件材质测试，并统一表面质感语言。
              </p>
            </div>

            <div className="rounded-[14px] border border-white/8 bg-white/[0.02] p-6">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#ff8a19]">
                03 Lighting
              </p>
              <h3 className="mt-3 text-xl font-medium">灯光与最终渲染</h3>
              <p className="mt-4 text-[14px] leading-7 text-white/65">
                通过局部高光、环境色和对比明暗，强化视觉焦点并形成最终展示氛围。
              </p>
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-[1200px] px-4 py-14 md:px-8">
          <div className="mb-8">
            <div className="mb-3 h-[2px] w-8 bg-[#ff7a00]" />
            <h2 className="text-[28px] font-medium tracking-tight">项目展示</h2>
          </div>

          <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="overflow-hidden rounded-[18px] border border-white/8 bg-[#111112]">
              <img
                src={work.cover}
                alt={work.title}
                className="h-full min-h-[520px] w-full object-cover"
              />
            </div>

            <div className="grid gap-5">
              <div className="overflow-hidden rounded-[18px] border border-white/8 bg-[#111112]">
                <img
                  src={work.cover}
                  alt={work.title}
                  className="h-[250px] w-full object-cover opacity-90"
                />
              </div>

              <div className="overflow-hidden rounded-[18px] border border-white/8 bg-[#111112]">
                <img
                  src={work.cover}
                  alt={work.title}
                  className="h-[250px] w-full object-cover opacity-75"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-white/8">
          <div className="mx-auto w-full max-w-[1200px] px-4 py-14 md:px-8">
            <div className="mb-8">
              <div className="mb-3 h-[2px] w-8 bg-[#ff7a00]" />
              <h2 className="text-[28px] font-medium tracking-tight">更多项目</h2>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {relatedWorks.map((item) => (
                <Link
                  key={item.slug}
                  href={`/work/${item.slug}`}
                  className="group overflow-hidden rounded-[18px] border border-white/8 bg-[#111112] transition hover:border-white/16"
                >
                  <div className="overflow-hidden">
                    <img
                      src={item.cover}
                      alt={item.title}
                      className="h-[320px] w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                    />
                  </div>

                  <div className="p-5">
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#ff8a19]">
                      {item.category}
                    </p>
                    <h3 className="mt-3 text-2xl font-medium">{item.title}</h3>
                    <p className="mt-3 text-[14px] leading-7 text-white/65">
                      {item.description}
                    </p>

                    <div className="mt-5 inline-flex items-center gap-2 text-sm text-white/75 transition group-hover:text-white">
                      查看项目
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}