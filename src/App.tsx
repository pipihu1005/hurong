import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import { 
  ExternalLink, 
  Mail, 
  MapPin, 
  Briefcase, 
  User, 
  ChevronRight, 
  ChevronLeft,
  Layout,
  Database,
  Layers,
  Monitor,
  Cpu,
  Palette,
  Presentation,
  Smartphone,
  Video,
  ArrowDown,
  Users,
  MousePointer2,
  Linkedin,
  Globe,
  MessageSquare,
  X
} from 'lucide-react';

// --- Types ---
interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  emoji: string;
  tags: string[];
  meta: { label: string; value: string }[];
  colorClass: string;
  isFullWidth?: boolean;
  videoUrl?: string;
  heroImage?: string;
  images?: string[];
  hideHero?: boolean;
  imageLayout?: 'grid' | 'vertical';
  heroLayout?: 'aspect' | 'auto';
}

// --- Data ---
const DATA_VIZ_PROJECTS: Project[] = [
  {
    id: 'dv-1',
    title: '数字孪生水文站',
    subtitle: 'XX省水文站智慧平台',
    category: '数字孪生 · 水利行业 · 实时监测',
    description: '基于高精度三维地图与实时水文数据，构建水文站数字孪生底座。整合测站概览、雨情信息、生态流量及运维统计，实现流域水情的全方位感知与智能化预警。',
    emoji: '🌊',
    tags: ['数字孪生', '三维可视化', '实时数据', '水利监测'],
    colorClass: 'from-blue-600/30 to-cyan-600/30',
    isFullWidth: true,
    heroImage: 'image/1.png',
    images: [
      'image/xiazuan.gif',
      'image/默认.gif',
      'image/xunishuichi.gif',
      'image/feiji.gif'
    ],
    meta: [
      { label: '行业', value: '水利 / 智慧政务' },
      { label: '工具', value: 'Figma · C4D · WebGL' },
      { label: '类型', value: '数字孪生大屏' },
      { label: '特色', value: '实时渲染 / 动态预警' }
    ]
  },
  {
    id: 'dv-2',
    title: '数字孪生灌区',
    subtitle: '灌区实时监控系统',
    category: '数字孪生 · 实景三维',
    description: '基于真实地形的灌区三维孪生系统，将上游水位、出入库流量、最大调蓄等关键水情数据实时叠加于高精度三维模型之上。支持 1×—5× 多倍速时间回放与汛情触发预警。',
    emoji: '🏞️',
    tags: ['3D 孪生', '实时数据', '预警系统', '时间轴'],
    colorClass: 'from-blue-500/20 to-cyan-500/20',
    isFullWidth: true,
    heroImage: 'image/guanqu/yangji.png',
    images: [
      'image/guanqu/fangshui.gif',
      'image/guanqu/zhuye.gif',
      'image/guanqu/2.png',
      'image/guanqu/6.png'
    ],
    meta: [
      { label: '行业', value: '水利 / 防汛' },
      { label: '工具', value: 'Figma · C4D' },
      { label: '类型', value: '三维数字孪生' },
      { label: '交互', value: '漫游 / 时间轴' }
    ]
  },
  {
    id: 'dv-3',
    title: '智慧城市',
    subtitle: '城市运行体征监测',
    category: '智慧城市 · 综合治理',
    description: '全方位城市运行监控平台，整合交通、安防、环境、能源等多维数据。通过实时动态可视化，实现城市运行状态的精准感知与智能预警。',
    emoji: '🏙️',
    tags: ['数字孪生', '实时动态', '智能预警', '多维数据'],
    colorClass: 'from-pink-500/20 to-purple-500/20',
    isFullWidth: true,
    hideHero: true,
    images: [
      'image/datav/1.gif',
      'image/datav/22.gif',
      'image/datav/8.png',
      'image/datav/9.png'
    ],
    meta: [
      { label: '行业', value: '智慧城市' },
      { label: '工具', value: 'Figma · AE' },
      { label: '类型', value: '运行监测大屏' },
      { label: '分辨率', value: '3840 × 1080' }
    ]
  },
  {
    id: 'dv-4',
    title: '智慧矿井',
    subtitle: '矿井安全生产监控',
    category: '智慧矿山 · 工业物联网',
    description: '集成矿井人员定位、环境监测、设备状态及视频监控于一体的综合管理平台。通过数字孪生技术还原矿井拓扑结构，实现生产全过程的可视化管理与安全预警。',
    emoji: '⚒️',
    tags: ['智慧矿山', '工业互联网', '数字孪生', '安全监控'],
    colorClass: 'from-amber-600/20 to-orange-600/20',
    isFullWidth: true,
    heroImage: 'image/meikuang/zhutu.gif',
    heroLayout: 'auto',
    images: [
      'image/meikuang/kuang.gif',
      'image/meikuang/dongxian.gif'
    ],
    meta: [
      { label: '行业', value: '工业 / 矿山' },
      { label: '工具', value: 'Figma · Three.js' },
      { label: '类型', value: '工业监控大屏' },
      { label: '特色', value: '人员定位 / 环境感知' }
    ]
  },
  {
    id: 'dv-5',
    title: '智慧水务',
    subtitle: '工业主决策管理平台',
    category: '智慧水务 · 工业决策 · 大幅横屏',
    description: '专为工业主决策设计的大幅横屏可视化平台，提供两套配色方案以适应不同办公环境。整合水务全流程数据，实现从源头到龙头的全生命周期管理与智能化决策支持。',
    emoji: '💧',
    tags: ['大幅横屏', '工业决策', '双色主题', '全生命周期'],
    colorClass: 'from-blue-400/20 to-indigo-400/20',
    isFullWidth: true,
    hideHero: true,
    imageLayout: 'vertical',
    images: [
      'image/shuiwu/image 383.png',
      'image/shuiwu/image 385.png'
    ],
    meta: [
      { label: '行业', value: '智慧水务 / 工业' },
      { label: '工具', value: 'Figma · AE' },
      { label: '类型', value: '大幅横屏决策大屏' },
      { label: '特色', value: '双色主题 / 工业决策' }
    ]
  }
];

const B_SIDE_PROJECTS = [
  {
    icon: '🌊',
    tag: '全链路 UX 改版 · 水利行业',
    title: '智慧水文站平台 UX 重构',
    desc: '负责从用户调研、痛点分析到原型设计的全链路 UX 优化。重构复杂业务流程与信息架构，大幅提升任务处理效率与系统易用性。',
    chips: ['UX 重构', '用户调研', '交互逻辑'],
    featured: true,
    heroImage: 'image/luodi/vs.png',
    details: {
      background: {
        title: "为什么需要改版？",
        images: ["image/luodi/11.png", "image/luodi/22.png"],
        points: [
          { id: "01", text: "完成用户角色权限限省、市、勘测队、水文站四级架构升级后，系统遗留大量体验问题，现有也没框架无法承载信功能的扩展诉求，直接导致用户体验持续下滑。" },
          { id: "02", text: "老系统依赖大量弹框承载数据，导致 GIS 地图核心视图被频繁遮挡，空间信息展示不直观；打断了用户对水文态势的连续感知。" },
          { id: "03", text: "老系统孪生场景蒙版遮罩颜色发灰，长期沿用的浅蓝色 + 深绿色主题不仅缺乏品牌调性、未能突出水文专业属性，还因对比度不足导致文字显示不清、用户体验不佳。" }
        ]
      },
      research: [
        { role: "水文局领导", keyword: "品牌感知", quote: "看不清字，设计没有突出水文概念", satisfaction: 40 },
        { role: "站网处室", keyword: "操作效率", quote: "操作繁琐，报送任务需要跨多个页面", satisfaction: 60 },
        { role: "水情处室", keyword: "交互逻辑", quote: "总是不知道下一步要干嘛，层级太深", satisfaction: 50 },
        { role: "信息处室", keyword: "信息密度", quote: "页面不够紧凑，核心数据被弹窗遮挡", satisfaction: 60 }
      ],
      strategy: [
        { title: "视觉全面升级", subtitle: "品牌化与清晰度", items: ["统一水文专业色系", "2.5D 地图底图重构", "提升文字对比度"] },
        { title: "提升产品易用性", subtitle: "流程简化与屏效", items: ["报送流程 2 步缩为 1 步", "信息密度优化 30%", "核心功能嵌入地图"] },
        { title: "优化交互逻辑", subtitle: "递进式与沉浸式", items: ["取消冗余弹窗", "递进式任务结构", "场景化功能入口"] }
      ],
      iaFlow: {
        oldFlow: "报送任务：进入页面 -> 点击站点 -> 弹出窗口 -> 填写数据 -> 确认提交（2 步操作，频繁遮挡地图）",
        newFlow: "报送任务：地图站点直观展示 -> 侧边栏快速录入 -> 实时反馈（1 步直达，无遮挡感知）",
        iaChanges: [
          { from: "老菜单混乱，功能入口分散", to: "顶部统一入口，核心功能嵌入地图场景" },
          { from: "待办任务杂乱无章", to: "「站点概览 → 日期详情 → 任务操作」递进式结构" }
        ]
      },
      prototypes: [
        { 
          title: "全局首页", 
          note: "取消弹窗，将数据直接嵌入地图，释放核心展示区域", 
          beforeImg: "image/gaiban/shouye.png", 
          afterImg: "image/gaiban/shouye1.png" 
        },
        { 
          title: "报送质量", 
          note: "优化信息密度，减少滚动操作，任务识别效率提升", 
          beforeImg: "image/gaiban/baosong1.png", 
          afterImg: "image/gaiban/baosong.png" 
        },
        { 
          title: "待办任务", 
          note: "采用递进式交互，理清任务优先级", 
          beforeImg: "image/gaiban/daiban1.png", 
          afterImg: "image/gaiban/daiban.png" 
        }
      ],
      results: {
        quantitative: [
          { label: "操作步骤减少", value: "50%" },
          { label: "信息承载量提升", value: "35%" },
          { label: "用户满意度", value: "80/100" }
        ],
        qualitative: "解决了用户看不清、操作繁、流程乱的核心痛点，符合水文专业品牌调性，获得局领导高度认可。"
      }
    }
  }
];

const EXTENSIONS = [
  { icon: <Palette className="w-6 h-6 text-purple-400" />, title: '品牌视觉系统', desc: '构建完整的视觉识别体系，涵盖 Logo、色彩、字体与应用规范，确保品牌在各触点的一致性表达。' },
  { icon: <Presentation className="w-6 h-6 text-blue-400" />, title: '展览与展示设计', desc: '为政府单位与科技企业打造展厅视觉方案，将数字化成果以空间形式直观呈现，增强参观体验。' },
  { icon: <Smartphone className="w-6 h-6 text-pink-400" />, title: '移动端 UI 设计', desc: '基于 iOS / Android 规范完成配套移动应用界面设计，实现 PC 与移动端设计语言的统一延续。' },
  { icon: <Database className="w-6 h-6 text-emerald-400" />, title: '汇报与演示设计', desc: '将复杂的业务方案与数据报告转化为高质量演示文稿，提升内容说服力与视觉专业感。' },
  { icon: <Layout className="w-6 h-6 text-orange-400" />, title: '官网与落地页', desc: '设计企业官网与活动专题页，平衡美观性与转化目标，打造流畅的用户浏览旅程。' },
  { icon: <Video className="w-6 h-6 text-cyan-400" />, title: '动效与演示视频', desc: '使用 AE 制作界面演示动效与产品宣传片，通过动态视觉语言增强产品展示的沉浸感。' }
];

// --- Components ---
const Lightbox = ({ 
  isOpen, 
  images, 
  currentIndex, 
  onClose, 
  onPrev, 
  onNext 
}: { 
  isOpen: boolean, 
  images: string[], 
  currentIndex: number, 
  onClose: () => void,
  onPrev: () => void,
  onNext: () => void
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose, onPrev, onNext]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[10000] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-12"
        onClick={onClose}
      >
        <button 
          onClick={onClose}
          className="absolute top-8 right-8 p-3 glass rounded-full text-white hover:bg-white/10 transition-all z-10"
        >
          <X className="w-6 h-6" />
        </button>

        {images.length > 1 && (
          <>
            <button 
              onClick={(e) => { e.stopPropagation(); onPrev(); }}
              className="absolute left-8 top-1/2 -translate-y-1/2 p-4 glass rounded-full text-white hover:bg-white/10 transition-all z-10 hidden md:block"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>
            <button 
              onClick={(e) => { e.stopPropagation(); onNext(); }}
              className="absolute right-8 top-1/2 -translate-y-1/2 p-4 glass rounded-full text-white hover:bg-white/10 transition-all z-10 hidden md:block"
            >
              <ChevronRight className="w-8 h-8" />
            </button>
          </>
        )}

        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="relative max-w-7xl max-h-full flex items-center justify-center"
          onClick={(e) => e.stopPropagation()}
        >
          <img 
            src={images[currentIndex]} 
            className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl"
            referrerPolicy="no-referrer"
          />
          
          {images.length > 1 && (
            <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-4">
              <div className="flex gap-2">
                {images.map((_, i) => (
                  <div 
                    key={i} 
                    className={`w-1.5 h-1.5 rounded-full transition-all ${i === currentIndex ? 'bg-purple-500 w-4' : 'bg-white/20'}`}
                  />
                ))}
              </div>
              <span className="font-mono text-[10px] text-gray-500 uppercase tracking-widest">
                {currentIndex + 1} / {images.length}
              </span>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

const GlassCard = ({ children, className = "", ...props }: { children: React.ReactNode, className?: string, [key: string]: any }) => (
  <motion.div 
    whileHover={{ y: -4, backgroundColor: "rgba(22, 18, 48, 0.78)" }}
    className={`glass rounded-3xl p-6 relative overflow-hidden transition-all duration-300 ${className}`}
    {...props}
  >
    <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-purple-500/30 to-transparent pointer-events-none" />
    {children}
  </motion.div>
);

const UXCaseStudy = ({ project, onOpenLightbox }: { project: any, onOpenLightbox: (images: string[], index: number) => void }) => {
  return (
    <div className="flex flex-col gap-24 mb-24">
      {/* Header */}
      <div className="flex flex-col md:flex-row gap-8 items-start">
        <div className="flex-1">
          <div className="font-mono text-[10px] text-purple-400 tracking-[0.3em] uppercase mb-4">{project.tag}</div>
          <h3 className="font-display text-4xl font-bold text-gradient mb-4">{project.title}</h3>
          <p className="text-gray-400 text-lg leading-relaxed font-light max-w-2xl">{project.desc}</p>
          <div className="flex gap-3 mt-6">
            {project.chips.map((c: string) => (
              <span key={c} className="px-4 py-1 glass rounded-full text-[11px] text-gray-400 border-white/5">{c}</span>
            ))}
          </div>
        </div>
        <div 
          className="w-full md:w-1/3 aspect-video glass rounded-3xl flex items-center justify-center overflow-hidden cursor-pointer group"
          onClick={() => onOpenLightbox([project.heroImage || ""], 0)}
        >
          {project.heroImage ? (
            <img src={project.heroImage} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
          ) : (
            <span className="text-6xl group-hover:scale-110 transition-transform duration-500">{project.icon}</span>
          )}
        </div>
      </div>

      {/* 01 Background & Research */}
      <div className="space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-2">
              <div className="font-mono text-xs text-purple-500/60 tracking-widest">01 / PROJECT BACKGROUND</div>
              <h4 className="text-3xl font-bold text-gray-100">{project.details.background.title}</h4>
            </div>
            <div className="space-y-6">
              {project.details.background.points.map((p: any) => (
                <div key={p.id} className="flex gap-4 group">
                  <div className="font-display text-2xl font-black text-purple-500/20 group-hover:text-purple-500/50 transition-colors">{p.id}</div>
                  <p className="text-gray-400 text-sm leading-relaxed pt-1">{p.text}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <div 
                className="aspect-video glass rounded-2xl border-white/5 overflow-hidden cursor-pointer group"
                onClick={() => onOpenLightbox(project.details.background.images || ["image/shuiwu/image 383.png", "image/shuiwu/image 385.png"], 0)}
              >
                <img src={project.details.background.images?.[0] || "image/shuiwu/image 383.png"} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500" referrerPolicy="no-referrer" />
              </div>
              <div className="text-[10px] font-mono text-gray-500 uppercase tracking-widest text-center">优化前</div>
            </div>
            <div className="space-y-2 mt-8">
              <div 
                className="aspect-video glass rounded-2xl border-white/5 overflow-hidden cursor-pointer group"
                onClick={() => onOpenLightbox(project.details.background.images || ["image/shuiwu/image 383.png", "image/shuiwu/image 385.png"], 1)}
              >
                <img src={project.details.background.images?.[1] || "image/shuiwu/image 385.png"} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500" referrerPolicy="no-referrer" />
              </div>
              <div className="text-[10px] font-mono text-purple-400 uppercase tracking-widest text-center">优化后</div>
            </div>
          </div>
        </div>

        <div className="glass rounded-[3rem] p-12 border-white/5 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-transparent to-blue-500/5" />
          <div className="relative z-10">
            <div className="text-center mb-16">
              <div className="font-mono text-xs text-purple-500/60 tracking-widest mb-2">02 / USER RESEARCH</div>
              <h4 className="text-3xl font-bold text-gray-100">用户访谈与痛点归类</h4>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {project.details.research.map((r: any, i: number) => (
                <div key={i} className="flex flex-col gap-4 p-6 glass rounded-2xl border-white/5 hover:bg-white/[0.02] transition-colors">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-gray-200">{r.role}</span>
                    <span className="text-[10px] text-gray-500 uppercase tracking-widest">{r.keyword}</span>
                  </div>
                  <div className="h-px bg-white/5" />
                  <p className="text-gray-400 text-xs italic leading-relaxed">“{r.quote}”</p>
                  <div className="mt-auto pt-4">
                    <div className="flex justify-between text-[10px] text-gray-500 mb-1">
                      <span>满意度</span>
                      <span>{r.satisfaction}%</span>
                    </div>
                    <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${r.satisfaction}%` }}
                        className="h-full bg-gradient-to-r from-purple-500 to-blue-500"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 02 IA & Flow Optimization */}
      <div className="space-y-12">
        <div className="text-center">
          <div className="font-mono text-xs text-purple-500/60 tracking-widest mb-2">03 / IA & FLOW OPTIMIZATION</div>
          <h4 className="text-3xl font-bold text-gray-100">信息架构与流程重构</h4>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="glass p-8 rounded-3xl border-white/5 space-y-6">
            <h5 className="text-lg font-bold text-purple-400">流程优化：老流程 vs 新流程</h5>
            <div className="space-y-4">
              <div className="p-4 bg-red-500/5 rounded-xl border border-red-500/10">
                <div className="text-[10px] text-red-400 uppercase mb-1">OLD FLOW</div>
                <p className="text-xs text-gray-400">{project.details.iaFlow.oldFlow}</p>
              </div>
              <div className="flex justify-center">
                <ArrowDown className="w-4 h-4 text-purple-500/40" />
              </div>
              <div className="p-4 bg-emerald-500/5 rounded-xl border border-emerald-500/10">
                <div className="text-[10px] text-emerald-400 uppercase mb-1">NEW FLOW</div>
                <p className="text-xs text-gray-100">{project.details.iaFlow.newFlow}</p>
              </div>
            </div>
          </div>

          <div className="glass p-8 rounded-3xl border-white/5 space-y-6">
            <h5 className="text-lg font-bold text-purple-400">架构重构：层级梳理</h5>
            <div className="space-y-4">
              {project.details.iaFlow.iaChanges.map((change: any, i: number) => (
                <div key={i} className="flex items-start gap-4 p-4 bg-white/[0.02] rounded-xl border border-white/5">
                  <div className="w-6 h-6 rounded-full bg-purple-500/10 flex items-center justify-center text-[10px] text-purple-400 shrink-0">{i+1}</div>
                  <div className="space-y-1">
                    <div className="text-[10px] text-gray-500 line-through">{change.from}</div>
                    <div className="text-xs text-gray-200 font-medium">→ {change.to}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 03 Strategy & Prototypes */}
      <div className="space-y-16">
        <div className="space-y-12">
          <div className="text-center">
            <div className="font-mono text-xs text-purple-500/60 tracking-widest mb-2">04 / DESIGN STRATEGY</div>
            <h4 className="text-3xl font-bold text-gray-100">推导出 3 大改版目标</h4>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {project.details.strategy.map((s: any, i: number) => (
              <div key={i} className="group p-8 glass rounded-[2rem] border-white/5 hover:border-purple-500/30 transition-all duration-500">
                <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <span className="font-display text-lg font-bold text-purple-400">{i + 1}</span>
                </div>
                <h5 className="text-xl font-bold text-gray-100 mb-1">{s.title}</h5>
                <div className="text-sm text-purple-400/60 mb-6">{s.subtitle}</div>
                <ul className="space-y-3">
                  {s.items.map((item: string, j: number) => (
                    <li key={j} className="flex items-center gap-2 text-xs text-gray-400">
                      <div className="w-1 h-1 rounded-full bg-purple-500/40" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-12">
          <div className="text-center">
            <div className="font-mono text-xs text-purple-500/60 tracking-widest mb-2">05 / PROTOTYPES & DECISIONS</div>
            <h4 className="text-3xl font-bold text-gray-100">原型设计与交互决策</h4>
          </div>

          <div className="grid grid-cols-1 gap-12">
            {project.details.prototypes.map((proto: any, i: number) => (
              <div key={i} className="flex flex-col gap-8">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <span className="text-purple-400 font-mono text-[10px] tracking-widest uppercase">Prototype {i+1} / 交互决策案例</span>
                    <h5 className="text-2xl font-bold text-gray-100">{proto.title}</h5>
                  </div>
                  <div className="p-6 glass rounded-2xl border-l-4 border-purple-500/50 bg-purple-500/5 max-w-3xl">
                    <p className="text-sm text-gray-300 leading-relaxed">
                      <span className="text-purple-400 font-bold mr-2">核心决策：</span>
                      {proto.note}
                    </p>
                  </div>
                </div>
                
                <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <div className="text-[10px] font-mono text-gray-500 uppercase tracking-widest text-center">Before / 改版前</div>
                    <div 
                      className="aspect-video glass rounded-2xl overflow-hidden border-white/5 group cursor-pointer"
                      onClick={() => onOpenLightbox([proto.beforeImg, proto.afterImg], 0)}
                    >
                      <img src={proto.beforeImg} className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500" referrerPolicy="no-referrer" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-[10px] font-mono text-purple-400 uppercase tracking-widest text-center">After / 改版后</div>
                    <div 
                      className="aspect-video glass rounded-2xl overflow-hidden border-purple-500/20 group ring-1 ring-purple-500/20 cursor-pointer"
                      onClick={() => onOpenLightbox([proto.beforeImg, proto.afterImg], 1)}
                    >
                      <img src={proto.afterImg} className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500" referrerPolicy="no-referrer" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 04 Results */}
      <div className="glass rounded-[3rem] p-16 border-white/5 relative overflow-hidden text-center">
        <div className="absolute inset-0 bg-gradient-to-t from-purple-500/10 via-transparent to-transparent" />
        <div className="relative z-10 space-y-12">
          <div className="space-y-2">
            <div className="font-mono text-xs text-purple-500/60 tracking-widest">06 / PROJECT RESULTS</div>
            <h4 className="text-4xl font-bold text-gray-100">设计成果与价值</h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {project.details.results.quantitative.map((res: any, i: number) => (
              <div key={i} className="space-y-2">
                <div className="text-5xl font-display font-black text-gradient">{res.value}</div>
                <div className="text-xs text-gray-500 uppercase tracking-widest">{res.label}</div>
              </div>
            ))}
          </div>

          <div className="max-w-2xl mx-auto p-8 glass rounded-2xl border-white/5 bg-white/[0.02]">
            <p className="text-gray-400 leading-relaxed italic">
              “{project.details.results.qualitative}”
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const SkillsSection = () => {
  const skills = [
    {
      title: "用户研究",
      desc: "如何设计访谈提纲、如何归类痛点、如何输出角色需求",
      example: "在智慧水文站项目中，我负责设计并执行了针对 4 类核心角色的深度访谈，整理出 12 项关键痛点并输出需求矩阵。",
      icon: <Users className="w-6 h-6" />
    },
    {
      title: "信息架构",
      desc: "如何梳理菜单层级、如何优化信息密度、如何做页面布局",
      example: "我将跨系统入口整合至右上角，把核心功能嵌入地图场景，理清了菜单逻辑，使首屏信息承载量提升 35%。",
      icon: <Layout className="w-6 h-6" />
    },
    {
      title: "交互设计",
      desc: "如何简化操作流程、如何设计递进式交互、如何提升任务效率",
      example: "通过「站点概览 → 日期详情 → 任务操作」递进式结构，将报送任务从 2 步简化为 1 步，操作效率提升 50%。",
      icon: <MousePointer2 className="w-6 h-6" />
    }
  ];

  return (
    <section className="py-24 border-t border-white/5">
      <div className="mb-16">
        <div className="font-mono text-[10px] text-gray-500 tracking-[0.2em] uppercase mb-4">CAPABILITIES</div>
        <h2 className="font-display text-4xl font-bold text-gradient">能力拆解</h2>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {skills.map((skill, i) => (
          <div key={i} className="p-8 glass rounded-3xl border-white/5 space-y-6 hover:bg-white/[0.02] transition-colors">
            <div className="w-12 h-12 rounded-2xl bg-purple-500/10 flex items-center justify-center text-purple-400">
              {skill.icon}
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-gray-100">{skill.title}</h3>
              <p className="text-xs text-purple-400/60">{skill.desc}</p>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed font-light">
              {skill.example}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

const ContactSection = ({ onOpenWechat }: { onOpenWechat: () => void }) => {
  return (
    <footer className="py-24 border-t border-white/5">
      <div className="max-w-4xl mx-auto text-center space-y-12">
        <div className="space-y-4">
          <h2 className="font-display text-5xl font-bold text-gradient">保持联系</h2>
          <p className="text-gray-400 text-lg font-light">欢迎交流 B 端系统体验设计与用户研究相关话题</p>
        </div>
        
        <div className="flex flex-wrap justify-center gap-6">
          <a href="mailto:pipihu1005@gmail.com" className="flex items-center gap-3 px-8 py-4 glass rounded-2xl border-white/5 hover:border-purple-500/30 transition-all group">
            <Mail className="w-5 h-5 text-purple-400 group-hover:scale-110 transition-transform" />
            <span className="text-gray-300">pipihu1005@gmail.com</span>
          </a>
          <button 
            onClick={onOpenWechat}
            className="flex items-center gap-3 px-8 py-4 glass rounded-2xl border-white/5 hover:border-purple-500/30 transition-all group"
          >
            <MessageSquare className="w-5 h-5 text-emerald-400 group-hover:scale-110 transition-transform" />
            <div className="flex flex-col items-start">
              <span className="text-gray-300">WeChat / 微信</span>
              <span className="text-[10px] text-gray-500">ID: 18629199567</span>
            </div>
          </button>
        </div>

        <div className="pt-12 text-[10px] text-gray-600 uppercase tracking-[0.3em]">
          © 2026 PIPIHU DESIGN · BUILT WITH PASSION
        </div>
      </div>
    </footer>
  );
};

const SectionTitle = ({ eyebrow, title, subtitle }: { eyebrow: string, title: string, subtitle: string }) => (
  <div className="mb-12">
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="flex items-center gap-3 font-mono text-[10px] text-gray-500 tracking-[0.2em] uppercase mb-4"
    >
      <div className="w-5 h-[1px] bg-gradient-to-r from-purple-500 to-blue-500 opacity-60" />
      {eyebrow}
    </motion.div>
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-4 text-gradient"
    >
      {title}
    </motion.h2>
    <motion.p 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.1 }}
      className="text-gray-400 leading-relaxed max-w-lg font-light"
    >
      {subtitle}
    </motion.p>
  </div>
);

export default function App() {
  const [activeDv, setActiveDv] = useState(0);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const [activeSection, setActiveSection] = useState('about');
  const sections = ['about', 'dataviz', 'bdesign', 'extension'];

  const [lightbox, setLightbox] = useState<{
    isOpen: boolean;
    images: string[];
    currentIndex: number;
  }>({
    isOpen: false,
    images: [],
    currentIndex: 0
  });

  const openLightbox = (images: string[], index: number) => {
    setLightbox({
      isOpen: true,
      images,
      currentIndex: index
    });
  };

  const closeLightbox = () => {
    setLightbox(prev => ({ ...prev, isOpen: false }));
  };

  const nextImage = () => {
    setLightbox(prev => ({
      ...prev,
      currentIndex: (prev.currentIndex + 1) % prev.images.length
    }));
  };

  const prevImage = () => {
    setLightbox(prev => ({
      ...prev,
      currentIndex: (prev.currentIndex - 1 + prev.images.length) % prev.images.length
    }));
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }

      // Track active Data Viz project
      DATA_VIZ_PROJECTS.forEach((p, i) => {
        const el = document.getElementById(p.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          // If the project is roughly in the middle of the viewport
          if (rect.top < 400 && rect.bottom > 200) {
            setActiveDv(i);
          }
        }
      });
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 100;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="relative min-h-screen selection:bg-purple-500/30 selection:text-purple-200">
      {/* Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-purple-500 to-blue-500 z-[9999] origin-left shadow-[0_0_16px_rgba(167,139,250,0.8)]"
        style={{ scaleX }}
      />

      {/* Background Ambient */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div 
          className="absolute top-[-280px] left-[-200px] w-[800px] h-[800px] rounded-full blur-[60px] animate-drift" 
          style={{ background: 'radial-gradient(circle, rgba(90, 50, 240, 0.32), transparent 70%)' }}
        />
        <div 
          className="absolute bottom-[-200px] right-[-120px] w-[650px] h-[650px] rounded-full blur-[60px] animate-drift [animation-duration:17s] [animation-delay:-7s]" 
          style={{ background: 'radial-gradient(circle, rgba(40, 80, 220, 0.26), transparent 70%)' }}
        />
        <div 
          className="absolute top-[35%] left-[38%] w-[500px] h-[500px] rounded-full blur-[80px] animate-drift [animation-duration:28s] [animation-delay:-12s]" 
          style={{ background: 'radial-gradient(circle, rgba(150, 50, 220, 0.18), transparent 70%)' }}
        />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.045] mix-blend-soft-light" />
      </div>

      {/* Navigation */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-[1000] flex items-center gap-1 p-1 pl-5 glass rounded-full shadow-2xl">
        <div className="font-display font-bold text-sm text-gradient mr-4">胡蓉</div>
        <div className="flex items-center gap-1">
          {[
            { id: 'about', label: '关于我' },
            { id: 'dataviz', label: '数据可视化' },
            { id: 'bdesign', label: '从痛点洞察到效率落地' },
            { id: 'extension', label: '延展设计' }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className={`px-4 py-2 text-xs rounded-full transition-all duration-300 ${
                activeSection === item.id 
                  ? 'bg-purple-500/20 text-white border border-purple-500/30 shadow-[0_0_16px_rgba(167,139,250,0.3)]' 
                  : 'text-gray-400 hover:text-gray-200 hover:bg-white/5'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </nav>

      {/* Scroll Dots */}
      <div className="fixed right-8 top-1/2 -translate-y-1/2 z-[100] flex flex-col gap-3 hidden md:flex">
        {sections.map((id) => (
          <button
            key={id}
            onClick={() => scrollTo(id)}
            className={`w-1 h-1 rounded-full transition-all duration-500 ${
              activeSection === id 
                ? 'bg-purple-500 scale-[2.5] shadow-[0_0_10px_rgba(167,139,250,0.8)]' 
                : 'bg-purple-500/20'
            }`}
          />
        ))}
      </div>

      <main className="relative z-10 max-w-6xl mx-auto px-6 md:px-12">
        
        {/* About Section */}
        <section id="about" className="min-h-screen flex flex-col justify-center pt-24 gap-16">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_350px] gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 glass rounded-full mb-8">
                <div className="w-1.5 h-1.5 rounded-full bg-purple-500 shadow-[0_0_10px_#a78bfa] animate-breathe" />
                <span className="font-mono text-[10px] text-gray-400 tracking-wider uppercase">UX 全流程设计师</span>
              </div>
              <h1 className="font-display text-7xl md:text-8xl font-extrabold tracking-tighter leading-[0.9] hero-gradient mb-8">
                Hu Rong
                <span className="block text-[0.35em] font-normal tracking-[0.2em] text-gray-500 mt-4 uppercase">胡 · 蓉</span>
              </h1>
              <p className="text-gray-400 text-base leading-relaxed max-w-md font-light mb-10">
                体验优化 UX设计侧重用户的整体感受，关注功能流程、任务效率、交互逻辑、信息架构及痛点解决。负责用户调研、制作交互原型、高保真原型图、可用性测试和数据分析优化及跟进代码落地保证设计还原度。
              </p>
              <div className="flex flex-wrap gap-4 mb-12">
                <button onClick={() => scrollTo('dataviz')} className="px-6 py-3 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-full text-sm font-medium shadow-lg shadow-purple-500/20 hover:shadow-purple-500/40 transition-all hover:-translate-y-0.5">
                  查看作品
                </button>
                <a href="mailto:pipihu1005@gmail.com" className="px-6 py-3 glass rounded-full text-sm font-medium hover:bg-white/10 transition-all hover:-translate-y-0.5">
                  联系我
                </a>
              </div>
              <div className="flex flex-wrap gap-2">
                {['用户调研', '交互原型', '高保真原型', '可用性测试', '数据分析', '设计还原', 'Figma', 'Sketch', 'Axure'].map(tag => (
                  <span key={tag} className="px-3 py-1 glass rounded-full text-[11px] text-gray-400 hover:text-gray-200 transition-colors cursor-default">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <GlassCard className="p-8">
                <div className="space-y-4">
                  {[
                    { k: '姓名', v: '胡蓉' },
                    { k: '职位', v: 'UX 设计师' },
                    { k: '邮箱', v: 'pipihu1005@gmail.com' },
                    { k: '联系方式', v: '18629199567（同微信）' },
                    { k: '所在地', v: '陕西 · 西安' },
                    { k: '工具', v: 'Figma / Sketch / Axure' },
                    { k: '核心能力', v: '用户调研 / 交互原型 / 高保真设计' }
                  ].map(item => (
                    <div key={item.k} className="flex items-baseline justify-between py-3 border-b border-white/5 last:border-0">
                      <span className="font-mono text-[9px] text-gray-500 tracking-widest uppercase">{item.k}</span>
                      <span className="text-xs text-gray-300">{item.v}</span>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { n: '50+', l: '项目案例' },
              { n: '5+', l: '年行业经验' },
              { n: '30+', l: '服务客户' },
              { n: '8+', l: '行业领域' }
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <GlassCard className="text-center py-8">
                  <div className="font-display text-3xl font-bold text-gradient mb-1">{stat.n}</div>
                  <div className="text-[10px] text-gray-500 tracking-widest uppercase">{stat.l}</div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Data Viz Section */}
        <section id="dataviz" className="py-24">
          <SectionTitle 
            eyebrow="02 · Data Visualization"
            title="数据可视化"
            subtitle="聚焦政务、水利与农业行业的大屏设计，将海量数据转化为清晰可读的视觉叙事。"
          />

          {/* Project Switcher Nav */}
          <div className="sticky top-24 z-[200] glass rounded-full p-1.5 flex items-center justify-between gap-4 mb-12 shadow-2xl">
            <div className="flex items-center gap-1 overflow-x-auto no-scrollbar px-2">
              {DATA_VIZ_PROJECTS.map((p, i) => (
                <button
                  key={p.id}
                  onClick={() => scrollTo(p.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all whitespace-nowrap ${
                    activeDv === i ? 'bg-purple-500/15 text-white' : 'text-gray-500 hover:text-gray-300'
                  }`}
                >
                  <span className="font-mono text-[9px] opacity-50">0{i + 1}</span>
                  <span className="text-xs font-medium">{p.subtitle.split(' ')[0]}</span>
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2 pr-2 border-l border-white/10 pl-4">
              <button 
                disabled={activeDv === 0}
                onClick={() => scrollTo(DATA_VIZ_PROJECTS[activeDv - 1].id)}
                className="p-1.5 rounded-full glass hover:bg-white/10 disabled:opacity-20 transition-all"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="font-mono text-[10px] text-gray-500 min-w-[40px] text-center">0{activeDv + 1} / 0{DATA_VIZ_PROJECTS.length}</span>
              <button 
                disabled={activeDv === DATA_VIZ_PROJECTS.length - 1}
                onClick={() => scrollTo(DATA_VIZ_PROJECTS[activeDv + 1].id)}
                className="p-1.5 rounded-full glass hover:bg-white/10 disabled:opacity-20 transition-all"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Project Content List */}
          <div className="space-y-32">
            {DATA_VIZ_PROJECTS.map((project, idx) => (
              <motion.div
                key={project.id}
                id={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className={`grid grid-cols-1 gap-12 items-start ${
                  project.isFullWidth ? 'lg:grid-cols-1' : 'lg:grid-cols-[2fr_1fr]'
                }`}
              >
                <div className="space-y-4">
                  {!project.hideHero ? (
                    <div className={`${
                      project.heroLayout === 'auto' ? 'h-auto' : 'aspect-[16/9]'
                    } glass rounded-3xl flex flex-col items-center justify-center relative overflow-hidden group`}>
                      {project.videoUrl ? (
                        <video 
                          src={project.videoUrl}
                          autoPlay 
                          muted 
                          loop 
                          playsInline
                          className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700"
                        />
                      ) : project.heroImage ? (
                        <img 
                          src={project.heroImage}
                          alt={project.title}
                          className={`${project.heroLayout === 'auto' ? 'w-full h-auto relative z-0' : 'absolute inset-0 w-full h-full object-cover'} opacity-80 group-hover:opacity-100 transition-opacity duration-700`}
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <div className={`absolute inset-0 bg-gradient-to-br ${project.colorClass}`} />
                      )}
                      
                      <div className={`${project.heroLayout === 'auto' ? 'absolute inset-0' : 'relative'} z-10 flex flex-col items-center justify-center gap-4 pointer-events-none`}>
                        {!project.videoUrl && !project.heroImage && (
                          <span className={`${project.isFullWidth ? 'text-8xl' : 'text-6xl'} filter drop-shadow-2xl group-hover:scale-110 transition-transform duration-500`}>
                            {project.emoji}
                          </span>
                        )}
                        <div className="text-center bg-black/20 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/10">
                          <div className={`font-display font-bold text-white ${project.isFullWidth ? 'text-3xl' : 'text-lg'}`}>{project.title}</div>
                          <div className={`${project.isFullWidth ? 'text-xs' : 'text-[10px]'} text-gray-300 tracking-widest uppercase`}>{project.subtitle}</div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="pb-4 border-b border-white/5">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-2xl">{project.emoji}</span>
                        <h3 className="font-display font-bold text-white text-3xl tracking-tight">{project.title}</h3>
                      </div>
                      <p className="text-xs text-gray-400 tracking-widest uppercase font-medium">{project.subtitle}</p>
                    </div>
                  )}
                  
                  {project.images && project.images.length > 0 && (
                    <div className={`grid gap-3 ${
                      project.imageLayout === 'vertical' ? 'grid-cols-1' :
                      project.images.length === 2 || project.images.length === 4 ? 'grid-cols-2' :
                      project.isFullWidth ? 'grid-cols-2 lg:grid-cols-4' : 'grid-cols-3'
                    }`}>
                      {project.images.map((img, i) => (
                        <div 
                          key={i} 
                          className={`${project.imageLayout === 'vertical' ? '' : 'aspect-[16/9]'} glass rounded-2xl overflow-hidden group cursor-pointer`}
                          onClick={() => openLightbox(project.images!, i)}
                        >
                          <img 
                            src={img} 
                            alt={`${project.title} screenshot ${i}`} 
                            className={`w-full ${project.imageLayout === 'vertical' ? 'h-auto' : 'h-full object-cover'} group-hover:scale-105 transition-transform duration-500`}
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className={`flex flex-col gap-8 ${project.isFullWidth ? 'max-w-3xl mx-auto text-center items-center' : ''}`}>
                  <div className={project.isFullWidth ? 'flex flex-col items-center' : ''}>
                    <div className="font-mono text-[9px] text-purple-400 tracking-[0.2em] uppercase mb-4">{project.category}</div>
                    <h3 className="font-display text-3xl font-bold text-gradient mb-2">{project.title}</h3>
                    <div className="text-sm text-gray-500 mb-6">{project.subtitle}</div>
                    <p className={`text-gray-400 text-sm leading-relaxed font-light ${
                      project.isFullWidth ? 'text-center' : 'pl-4 border-l border-purple-500/30'
                    }`}>
                      {project.description}
                    </p>
                  </div>

                  <div className={`grid grid-cols-2 lg:grid-cols-4 gap-[1px] glass rounded-2xl overflow-hidden border-white/5 w-full`}>
                    {project.meta.map((m, i) => (
                      <div key={i} className="p-4 bg-white/[0.02] hover:bg-white/[0.05] transition-colors">
                        <div className="font-mono text-[8px] text-gray-500 tracking-widest uppercase mb-1">{m.label}</div>
                        <div className="text-xs text-gray-300">{m.value}</div>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2 justify-center">
                    {project.tags.map(tag => (
                      <span key={tag} className="px-3 py-1 glass rounded-full text-[10px] text-gray-400 hover:text-purple-300 transition-colors">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* B-Side Section */}
        <section id="bdesign" className="py-24">
          <SectionTitle 
            eyebrow="03 · B-Side Design"
            title="从痛点洞察到效率落地"
            subtitle="关注功能流程、任务效率与信息架构，通过深度用户调研解决业务痛点，构建高效的 B 端操作体验。"
          />
          
          <div className="space-y-24">
            {/* Featured Case Study */}
            {B_SIDE_PROJECTS.filter(p => p.featured).map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <UXCaseStudy project={p} onOpenLightbox={openLightbox} />
              </motion.div>
            ))}

            {/* Other B-Side Projects */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {B_SIDE_PROJECTS.filter(p => !p.featured).map((p, i) => (
                <GlassCard key={i} className="flex flex-col h-full group">
                  <div className="aspect-[16/10] glass rounded-2xl mb-6 flex flex-col items-center justify-center gap-3 relative overflow-hidden">
                    <span className="text-4xl group-hover:scale-110 transition-transform duration-500">{p.icon}</span>
                    <span className="font-display text-[10px] font-bold text-gray-500 tracking-widest uppercase">{p.title.slice(0, 4)}</span>
                    <div className="absolute inset-0 bg-gradient-to-t from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                  <div className="flex-1 flex flex-col gap-3">
                    <div className="font-mono text-[9px] text-gray-500 tracking-widest uppercase">{p.tag}</div>
                    <h3 className="font-display text-lg font-bold text-gray-200 group-hover:text-purple-300 transition-colors">{p.title}</h3>
                    <p className="text-gray-400 text-xs leading-relaxed font-light flex-1">{p.desc}</p>
                    <div className="pt-4 mt-auto border-t border-white/5 flex items-center justify-between">
                      <div className="flex gap-2">
                        {p.chips.map(c => (
                          <span key={c} className="px-2 py-0.5 glass rounded-full text-[9px] text-gray-500">{c}</span>
                        ))}
                      </div>
                      <div className="w-7 h-7 rounded-full glass flex items-center justify-center text-gray-500 group-hover:text-purple-400 group-hover:rotate-45 transition-all">
                        <ChevronRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>
        </section>

        {/* Extension Section */}
        <section id="extension" className="py-24">
          <SectionTitle 
            eyebrow="04 · Extension Design"
            title="延展设计"
            subtitle="从数字屏幕延展到品牌物料、展览空间与视觉系统，在不同介质间构建统一的品牌体验。"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {EXTENSIONS.map((e, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <GlassCard className="h-full group">
                  <div className="mb-4 p-3 w-fit glass rounded-xl group-hover:scale-110 transition-transform duration-500">
                    {e.icon}
                  </div>
                  <h3 className="font-display text-base font-bold text-gray-200 mb-2">{e.title}</h3>
                  <p className="text-gray-400 text-xs leading-relaxed font-light">{e.desc}</p>
                  <div className="absolute top-1/2 left-0 w-0.5 h-1/3 bg-gradient-to-b from-purple-500 to-blue-500 opacity-30 group-hover:opacity-100 transition-opacity duration-500" />
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </section>

        <SkillsSection />
        <ContactSection onOpenWechat={() => openLightbox(['/image/wechat.jpg'], 0)} />

      </main>

      <Lightbox 
        isOpen={lightbox.isOpen}
        images={lightbox.images}
        currentIndex={lightbox.currentIndex}
        onClose={closeLightbox}
        onPrev={prevImage}
        onNext={nextImage}
      />
    </div>
  );
}
