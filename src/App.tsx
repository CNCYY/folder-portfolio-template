﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿import React, { useState, useMemo, useEffect, useRef } from 'react';
import { ScatteredFolderHero } from './components/ScatteredFolderHero';
import { ChapterPages } from './components/ChapterPages';
import { StickyBottomFolderTabs, FolderTab } from './components/StickyBottomFolderTabs';
import { SearchModal } from './components/SearchModal';
import { StickerBoard } from './components/StickerBoard';
import { SwingBadge } from './components/SwingBadge';
import { LoadingScreen } from './components/LoadingScreen';
import { ClickDoodles } from './components/ClickDoodles';
import { ParallaxFlow } from './components/ui/ParallaxFlow';
import { Tooltip } from './components/ui/tooltip-card';
import { PROJECTS } from './data/portfolioData';
import { PROJECT_TO_CHAPTER } from './content/chapters';
import { SITE } from './config/site';
import { NAVIGATION, resolveChapters } from './config/navigation';
import { FEATURES } from './config/features';
import { UI_TEXT } from './content/ui-text';
import badgeShell from './assets/badge-shell.webp';

const CONTACT_EMAIL = SITE.email;

/**
 * 页脚「Contact me」卡套：
 * 外层透明塑料壳用图片（src/assets/badge-shell.webp），内层紫色卡片是独立的 SVG，
 * 坐标系 1106 × 623、圆角 13，改文案、配色、头像框只动卡片部分即可。
 */
const ContactCardBadge: React.FC = () => (
  <>
    {/* 透明卡套外壳 */}
    <img src={badgeShell} alt="" aria-hidden="true" draggable={false} className="w-full h-auto block" />

    {/* 紫色卡片：1106 × 623，圆角 13 */}
    <svg
      viewBox="0 0 1106 623"
      role="img"
      aria-label={UI_TEXT.footer.emailAlt}
      className="absolute block"
      style={{ left: '4.5%', top: '13.1%', width: '91%', aspectRatio: '1106 / 623' }}
    >
      <defs>
        <linearGradient id="badge-paper" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor={SITE.badge.paperFrom} />
          <stop offset="100%" stopColor={SITE.badge.paperTo} />
        </linearGradient>
      </defs>

      {/* 卡片本体 */}
      <rect x="0" y="0" width="1106" height="623" rx="13" fill="url(#badge-paper)" stroke={SITE.badge.border} strokeWidth="2" />

      {/* 标题 */}
      <text
        x="700"
        y="180"
        textAnchor="middle"
        fontFamily="'Playfair Display', Georgia, serif"
        fontSize="124"
        fontWeight="700"
        fill={SITE.badge.ink}
        letterSpacing="1"
      >
        Contact me
      </text>

      {/* 头像占位：3:4 */}
      <rect x="76" y="150" width="225" height="300" fill="#FFFFFF" stroke="#DED6EC" />
      <rect x="84" y="158" width="209" height="284" fill="none" stroke="#C9C2D6" strokeWidth="2" strokeDasharray="10 8" />
      <text
        x="189"
        y="292"
        textAnchor="middle"
        fontFamily="'Plus Jakarta Sans', sans-serif"
        fontSize="24"
        fill="#A9A2B8"
        letterSpacing="2"
      >
        你的照片
      </text>
      <text
        x="189"
        y="324"
        textAnchor="middle"
        fontFamily="'Plus Jakarta Sans', sans-serif"
        fontSize="17"
        fill="#BFB9CC"
        letterSpacing="1"
      >
        3:4
      </text>

      {/* 底部条纹 */}
      <rect x="76" y="536" width="954" height="18" fill={SITE.badge.ink} />
      <rect x="76" y="570" width="954" height="9" fill={SITE.badge.ink} />

      {/* 装饰：星星与圆点 */}
      <path
        d="M112 62 L120 84 L143 86 L125 101 L131 124 L112 111 L93 124 L99 101 L81 86 L104 84 Z"
        fill="#FFF8E1"
        stroke="#E8DFC2"
        strokeWidth="2"
      />
      <path
        d="M332 292 L337 304 L350 305 L340 313 L343 326 L332 319 L321 326 L324 313 L314 305 L327 304 Z"
        fill="none"
        stroke="#8C87A0"
        strokeWidth="2"
      />
      <path
        d="M978 452 L987 475 L1011 477 L993 493 L999 517 L978 503 L957 517 L963 493 L945 477 L969 475 Z"
        fill="#DDEEF6"
        stroke="#C6DCE8"
        strokeWidth="2"
      />
      <circle cx="352" cy="470" r="14" fill="none" stroke="#8C87A0" strokeWidth="2" />
      <circle cx="100" cy="590" r="8" fill="none" stroke="#B9B4C6" strokeWidth="2" />
    </svg>
  </>
);

export default function App() {
  const [activeTab, setActiveTab] = useState<'all' | 'tools' | 'interaction'>('all');
  const [activeHighlightedId, setActiveHighlightedId] = useState<string | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [activeSectionId, setActiveSectionId] = useState<string>('hero-folder');
  const [emailCopied, setEmailCopied] = useState<boolean>(false);

  // 站点标题与描述以 src/config/site.ts 为准（index.html 里的静态值只是爬虫兜底）
  useEffect(() => {
    document.title = SITE.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', SITE.description);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = CONTACT_EMAIL;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setEmailCopied(true);
    window.setTimeout(() => setEmailCopied(false), 1600);
  };

  const containerRef = useRef<HTMLDivElement>(null);

  // 图片加载占位：img.img-loading 完成加载（或失败）后打上 .img-loaded，
  // 移除背景占位动画（透明背景图不能靠内容盖住背景）
  useEffect(() => {
    const mark = (e: Event) => {
      if (e.target instanceof HTMLImageElement) e.target.classList.add('img-loaded');
    };
    document.querySelectorAll<HTMLImageElement>('img.img-loading').forEach((i) => {
      if (i.complete) i.classList.add('img-loaded');
    });
    document.addEventListener('load', mark, true);
    document.addEventListener('error', mark, true);
    return () => {
      document.removeEventListener('load', mark, true);
      document.removeEventListener('error', mark, true);
    };
  }, []);

  // 大页顺序与显隐由 src/config/navigation.ts 决定
  const chapters = useMemo(() => resolveChapters(), []);

  // Filter chapters based on the sub-tab (All / AI 与提效工具 / 拟物与微交互)
  const filteredChapters = useMemo(() => {
    if (activeTab === 'all') return chapters;
    return chapters.filter((c) => c.group === activeTab);
  }, [activeTab, chapters]);

  // All snap-sections list for scroll & keyboard tracking
  const allSectionIds = useMemo(() => {
    return ['hero-folder', ...filteredChapters.map((c) => `chapter-${c.id}`), 'section-footer'];
  }, [filteredChapters]);

  // Click on any scattered photo tab or navigation item -> smoothly scroll & snap to that plate
  const handleScrollToProject = (projectId: string) => {
    const chapterId = PROJECT_TO_CHAPTER[projectId];
    const targetId = chapterId ? `chapter-${chapterId}` : `project-${projectId}`;

    if (chapterId && !filteredChapters.some((c) => c.id === chapterId)) {
      setActiveTab('all');
    }

    setTimeout(() => {
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setActiveSectionId(targetId);
        setActiveHighlightedId(projectId);
        setTimeout(() => {
          setActiveHighlightedId(null);
        }, 2500);
      }
    }, 60);
  };

  const handleOpenAigcPage = () => {
    // AIGC 页属于 interaction 分组：当前筛选下不存在时先切回全部
    if (!filteredChapters.some((c) => c.id === 'aigc-works')) setActiveTab('all');
    setTimeout(() => {
      const el = document.getElementById('chapter-aigc-works');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setActiveSectionId('chapter-aigc-works');
      }
    }, 60);
  };

  const folderTabs: FolderTab[] = useMemo(
    () => [
      {
        id: 'hero-folder',
        label: NAVIGATION.heroTabLabel,
        isHero: true,
      },
      ...filteredChapters.map((c) => ({
        id: `chapter-${c.id}`,
        label: c.tabLabel,
        isHero: false,
      })),
      {
        id: 'section-footer',
        label: NAVIGATION.footerTabLabel,
        isHero: false,
      },
    ],
    [filteredChapters]
  );

  const handleNavigateToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSectionId(sectionId);
    }
  };

  // IntersectionObserver to dynamically detect which slide is currently centered/snapped
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observers: IntersectionObserver[] = [];

    allSectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && entry.intersectionRatio >= 0.45) {
              setActiveSectionId(id);
            }
          });
        },
        {
          root: container,
          threshold: [0.45, 0.75],
        }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, [allSectionIds]);

  // 测量滚动条宽度写入 CSS 变量：侧标签栏贴其内侧，层级为 内容 → 标签栏 → 滚动条
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const update = () => {
      const w = el.offsetWidth - el.clientWidth;
      document.documentElement.style.setProperty('--scrollbar-w', `${w}px`);
    };

    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  // Keyboard navigation (ArrowDown / ArrowUp / PageDown / PageUp) for swift snapped slide flipping
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isSearchOpen) return;

      const currentIndex = allSectionIds.indexOf(activeSectionId);

      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        if (currentIndex < allSectionIds.length - 1) {
          e.preventDefault();
          handleNavigateToSection(allSectionIds[currentIndex + 1]);
        }
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        if (currentIndex > 0) {
          e.preventDefault();
          handleNavigateToSection(allSectionIds[currentIndex - 1]);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeSectionId, allSectionIds, isSearchOpen]);

  // 页面主体（Hero + 大页 + 页脚）：是否包视差容器由 src/config/features.ts 决定
  const pageBody = (
    <>
      {/* 1. Hero with Left Profile + Right Scattered Pictures Folder Tabs */}
      <main className="w-full">
        <ScatteredFolderHero
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onSelectProjectCard={handleScrollToProject}
          onOpenAigcPage={handleOpenAigcPage}
          activeProjectInView={activeHighlightedId || undefined}
        />

        {/* 2. 四个大页（Full-viewport Snap Slides 2..5） */}
        <ChapterPages chapters={filteredChapters} />
      </main>

      {/* 3. Minimalist Colophon Footer (Final Snap Slide) */}
      <footer
        id="section-footer"
        className="relative overflow-hidden snap-start snap-always min-h-[50vh] sm:min-h-[60vh] flex border-t border-stone-200 pb-16 bg-stone-100/30"
      >
        <div className="max-w-7xl mx-auto px-6 w-full flex flex-col sm:flex-row items-start justify-between gap-8">
          {/* 左侧：CONNECT ME 卡套，从 footer 顶边垂下的物理挂牌（视差慢速层） */}
          <div data-parallax="0.1" className="flex w-full sm:w-auto items-center justify-center sm:justify-start self-start">
            <SwingBadge ropeLength={150}>
              <div className="relative w-[430px] sm:w-[600px] select-none">
                <ContactCardBadge />
                {/* 邮箱地址：点击复制，悬停出现解释卡片 */}
                <Tooltip
                  content={emailCopied ? UI_TEXT.footer.copiedHint : UI_TEXT.footer.copyHint}
                  align="right"
                  side="bottom"
                  tone="#FAF6ED"
                  hug
                  containerClassName="absolute left-[63%] top-[49%] w-[26%] text-center -translate-y-1/2"
                >
                  <button
                    type="button"
                    onClick={copyEmail}
                    aria-label={UI_TEXT.footer.emailAria}
                    className="block w-full font-sans font-semibold tracking-tight text-[11px] sm:text-[14px] cursor-pointer transition-opacity hover:opacity-70"
                    style={{ color: '#514961' }}
                  >
                    {CONTACT_EMAIL}
                  </button>
                </Tooltip>
              </div>
            </SwingBadge>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 text-xs text-stone-500 font-sans self-center">
            <span className="font-bold text-stone-900 text-sm">{SITE.footerBrand}</span>
          </div>
        </div>
      </footer>
    </>
  );

  return (
    <>
      {/* 首屏 Loading 遮罩：涂鸦女孩翻找文件夹，关键资源就绪后淡出 */}
      {FEATURES.loadingScreen && <LoadingScreen />}
      {/* 点击涂鸦：空白处点击原地画个小手绘，画在哪一屏就留在哪一屏 */}
      {FEATURES.clickDoodles && <ClickDoodles pageKey={activeSectionId} />}
      <div
        ref={containerRef}
        id="scroll-snap-viewport"
      className="h-screen w-full overflow-y-auto overflow-x-hidden scroll-smooth snap-y snap-mandatory text-stone-900 selection:bg-[#E5A99B] selection:text-stone-900 font-sans relative"
    >
      {/* 可拿起/粘贴的全局装饰贴纸层（星星/圆点/图片/emoji） */}
      {FEATURES.stickerBoard && <StickerBoard />}

      {/* Folder tab nav growing from the sheet's top edge（与页面同纸张；封面页隐藏，进入正文后吸附顶端跟随） */}
      {FEATURES.folderTabs && (
        <StickyBottomFolderTabs
          tabs={folderTabs}
          activeSectionId={activeSectionId}
          isVisible={activeSectionId !== 'hero-folder' && activeSectionId !== 'section-footer'}
          onNavigateToSection={handleNavigateToSection}
          onOpenSearch={() => setIsSearchOpen(true)}
        />
      )}

      {/* 视差滚动编排：标记 data-parallax 的装饰层以不同速率跟随滚动，制造纵深 */}
      {FEATURES.parallax ? (
        <ParallaxFlow scrollerRef={containerRef}>{pageBody}</ParallaxFlow>
      ) : (
        pageBody
      )}

      {/* Quick Search */}
      {FEATURES.search && (
        <SearchModal
          isOpen={isSearchOpen}
          onClose={() => setIsSearchOpen(false)}
          projects={PROJECTS}
          onSelectProject={(p) => handleScrollToProject(p.id)}
        />
      )}
      </div>
    </>
  );
}
