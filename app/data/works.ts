export type WorkItem = {
  slug: string;
  title: string;
  cover: string;
  category: string;
  year: string;
  description: string;
  content: string;
};

export const works: WorkItem[] = [
  {
    slug: "oddy",
    title: "Oddy",
    cover: "/images/work1.jpg",
    category: "Stylized Character",
    year: "2026",
    description: "潮玩感角色视觉设计，强调皮肤质感、局部高光和情绪表达。",
    content:
      "这是一个偏潮玩与视觉海报方向的角色项目，重点在于角色塑形、灯光层次、材质细节与整体氛围控制。你可以在这里写项目背景、设计目标、使用软件、制作流程和最终成果。",
  },
  {
    slug: "core-device",
    title: "Core Device",
    cover: "/images/work2.jpg",
    category: "3D Product Visual",
    year: "2026",
    description: "科幻装置类视觉表达，突出机械细节与品牌氛围。",
    content:
      "这个项目偏向产品可视化与概念设计，你可以补充建模流程、材质方案、灯光测试以及品牌落地应用。",
  },
  {
    slug: "pink-capsule",
    title: "Pink Capsule",
    cover: "/images/work3.jpg",
    category: "Concept Object",
    year: "2025",
    description: "高饱和视觉实验，关注色彩冲击和造型识别度。",
    content:
      "这里可以放你的创作思路、灵感来源、草图到成稿的过程，以及渲染前后的对比。",
  },
];