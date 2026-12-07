'use client';

import React, { useMemo, useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  List,
  Lock,
  Minus,
  Play,
  Plus,
  RotateCcw,
} from 'lucide-react';
import {
  LEARNING_ROADMAPS,
  DIFFICULTY_COLORS,
  findCurriculumModuleById,
  CourseModule,
} from '@/lib/curriculum';
import LanguageIcon from '@/components/LanguageIcon';
import { getSkillName } from '@/lib/curriculumTranslations';

interface WorldNode {
  id: string; // 1:1 with CourseModule.id (all 39 real modules)
  x: number;
  y: number;
  r: number;
  lang: string;
  routeId: string;
  label_ko: string;
  label_en: string;
}

interface WorldEdge {
  id: string;
  from: string;
  to: string;
}

interface QuestRouteDef {
  id: string;
  roadmapId: string;
  icon: string;
  color: string;
  title_ko: string;
  title_en: string;
  desc_ko: string;
  desc_en: string;
  nodes: string[];
  edges: string[];
}

const WORLD_W = 1320;
const WORLD_H = 840;
const START_ZOOM = 1.38;
const FULL_ZOOM = 0.76;

const QUEST_ROUTES: Record<string, QuestRouteDef> = {
  starter: {
    id: 'starter',
    roadmapId: 'starter',
    icon: '🌱',
    color: '#10b981',
    title_ko: '코딩 첫걸음 루트',
    title_en: 'First Steps Route',
    desc_ko: '파이썬 기초에서 출발해 HTML5·SQL·C언어 1차 관문을 여는 기본 모험 루트',
    desc_en: 'Start with Python Basics and unlock the gateways to Web, SQL, and C.',
    nodes: ['py-basic', 'web-html', 'js-basic', 'sql-basic'],
    edges: ['py->html', 'html->js', 'py->sql'],
  },
  ai: {
    id: 'ai',
    roadmapId: 'ai-data',
    icon: '🤖',
    color: '#3b82f6',
    title_ko: '파이썬 · AI 마스터',
    title_en: 'Python & AI Master',
    desc_ko: '파이썬 문법 심화부터 빅데이터(NumPy/Pandas), 인공지능 모델링까지 완주',
    desc_en: 'Progress from Python Advanced to Big Data analytics and AI modeling.',
    nodes: ['py-basic', 'py-advanced', 'py-bigdata', 'py-ai'],
    edges: ['py->py-adv', 'py-adv->bigdata', 'bigdata->ai'],
  },
  frontend: {
    id: 'frontend',
    roadmapId: 'frontend',
    icon: '🌐',
    color: '#f97316',
    title_ko: '웹 프론트엔드 루트',
    title_en: 'Web Frontend Route',
    desc_ko: 'HTML5·CSS 레이아웃에서 JavaScript, TypeScript, React UI로 확장',
    desc_en: 'Build from HTML5/CSS layouts into JavaScript, TypeScript, and React.',
    nodes: ['py-basic', 'web-html', 'web-css', 'web-responsive', 'js-basic', 'js-advanced', 'js-ts', 'js-react'],
    edges: ['py->html', 'html->css', 'css->resp', 'html->js', 'js->js-adv', 'js-adv->ts', 'js-adv->react'],
  },
  backend: {
    id: 'backend',
    roadmapId: 'backend',
    icon: '🖥️',
    color: '#0891b2',
    title_ko: '백엔드 · 서버 루트',
    title_en: 'Backend & Server Route',
    desc_ko: 'SQL 데이터베이스와 리눅스 서버를 거쳐 Node·Spring·Go·ASP.NET API 구축',
    desc_en: 'Combine SQL and Linux with Node.js, Spring, Go, or ASP.NET API servers.',
    nodes: [
      'py-basic', 'sql-basic', 'sql-advanced',
      'linux-basic', 'linux-shell', 'linux-admin',
      'js-node', 'java-basic', 'java-advanced', 'java-spring',
      'go-basic', 'go-backend', 'go-concurrency', 'cs-dotnet',
    ],
    edges: [
      'py->sql', 'sql->sql-adv', 'sql->linux', 'linux->shell', 'shell->admin',
      'sql-adv->node', 'sql-adv->java', 'java->java-adv', 'java-adv->spring',
      'linux->go', 'go->go-be', 'go-be->go-conc', 'sql-adv->dotnet',
    ],
  },
  cs: {
    id: 'cs',
    roadmapId: 'cs-algo',
    icon: '🎓',
    color: '#6366f1',
    title_ko: '전공 · 코딩테스트 루트',
    title_en: 'CS & Coding Tests',
    desc_ko: 'C 포인터·자료구조부터 C++ STL, Modern C++, Rust 시스템까지 정복',
    desc_en: 'Master C pointers, data structures, C++ STL, and Rust systems.',
    nodes: [
      'py-basic', 'c-basic', 'c-advanced', 'c-datastruct',
      'cpp-basic', 'cpp-stl', 'cpp-modern',
      'rust-basic', 'rust-advanced', 'rust-systems',
    ],
    edges: [
      'py->c', 'c->c-adv', 'c-adv->ds', 'c->cpp', 'cpp->stl', 'stl->cpp-mod',
      'c-adv->rust', 'rust->rust-adv', 'rust-adv->rust-sys',
    ],
  },
  game: {
    id: 'game',
    roadmapId: 'game-mobile',
    icon: '🎮',
    color: '#9333ea',
    title_ko: '게임 · 모바일 · 임베디드',
    title_en: 'Games, Mobile & Embedded',
    desc_ko: 'C# 유니티 게임, SwiftUI iOS 앱, C 아두이노 하드웨어 제어로 확장',
    desc_en: 'Branch into Unity games, SwiftUI iOS apps, and Arduino hardware.',
    nodes: ['py-basic', 'c-basic', 'c-arduino', 'cs-basic', 'cs-unity', 'swift-basic', 'swift-swiftui', 'swift-ios'],
    edges: ['py->c', 'c->arduino', 'c->cs', 'cs->unity', 'cs->swift', 'swift->swiftui', 'swiftui->ios'],
  },
};

const ROUTE_ORDER = ['starter', 'ai', 'frontend', 'backend', 'cs', 'game'] as const;

// All 39 real curriculum modules arranged as a branching Quest World Map from Python Basics
const WORLD_NODES: WorldNode[] = [
  // Center Start Hub
  { id: 'py-basic', x: 660, y: 420, r: 34, lang: 'python', routeId: 'starter', label_ko: 'Python 베이직', label_en: 'Python Basics' },

  // 4 Primary Gateways immediately around Python Basics
  { id: 'py-advanced', x: 660, y: 274, r: 22, lang: 'python', routeId: 'ai', label_ko: 'Python 어드밴스', label_en: 'Python Adv' },
  { id: 'web-html', x: 816, y: 378, r: 24, lang: 'web', routeId: 'frontend', label_ko: 'HTML5 기초', label_en: 'HTML5 Basics' },
  { id: 'sql-basic', x: 780, y: 526, r: 24, lang: 'sql', routeId: 'backend', label_ko: 'SQL 데이터베이스', label_en: 'SQL Basics' },
  { id: 'c-basic', x: 500, y: 430, r: 24, lang: 'c', routeId: 'cs', label_ko: 'C언어 베이직', label_en: 'C Basics' },

  // Top — AI · Data
  { id: 'py-bigdata', x: 590, y: 162, r: 19, lang: 'python', routeId: 'ai', label_ko: 'Python 빅데이터', label_en: 'Big Data' },
  { id: 'py-ai', x: 724, y: 122, r: 20, lang: 'python', routeId: 'ai', label_ko: 'Python 인공지능', label_en: 'AI & ML' },

  // Upper-Right — Web Frontend
  { id: 'web-css', x: 924, y: 274, r: 19, lang: 'web', routeId: 'frontend', label_ko: 'CSS 레이아웃', label_en: 'CSS Layout' },
  { id: 'web-responsive', x: 1054, y: 196, r: 18, lang: 'web', routeId: 'frontend', label_ko: '반응형 웹 UI', label_en: 'Responsive UI' },
  { id: 'js-basic', x: 944, y: 392, r: 22, lang: 'javascript', routeId: 'frontend', label_ko: 'JS 베이직', label_en: 'JS Basics' },
  { id: 'js-advanced', x: 1072, y: 368, r: 19, lang: 'javascript', routeId: 'frontend', label_ko: 'JS 비동기·심화', label_en: 'JS Async' },
  { id: 'js-ts', x: 1188, y: 278, r: 18, lang: 'javascript', routeId: 'frontend', label_ko: 'TypeScript', label_en: 'TypeScript' },
  { id: 'js-react', x: 1204, y: 386, r: 20, lang: 'javascript', routeId: 'frontend', label_ko: 'React UI', label_en: 'React UI' },

  // Lower-Right — Backend · Server
  { id: 'sql-advanced', x: 916, y: 518, r: 19, lang: 'sql', routeId: 'backend', label_ko: 'SQL 심화·조인', label_en: 'SQL Joins' },
  { id: 'js-node', x: 1084, y: 492, r: 19, lang: 'javascript', routeId: 'backend', label_ko: 'Node.js 서버', label_en: 'Node.js API' },
  { id: 'linux-basic', x: 760, y: 644, r: 21, lang: 'linux', routeId: 'backend', label_ko: '리눅스 CLI', label_en: 'Linux CLI' },
  { id: 'linux-shell', x: 890, y: 632, r: 18, lang: 'linux', routeId: 'backend', label_ko: '쉘·파이프라인', label_en: 'Shell & Pipe' },
  { id: 'linux-admin', x: 1026, y: 616, r: 18, lang: 'linux', routeId: 'backend', label_ko: '리눅스 시스템', label_en: 'Linux Admin' },
  { id: 'java-basic', x: 992, y: 716, r: 20, lang: 'java', routeId: 'backend', label_ko: 'Java 베이직', label_en: 'Java Basics' },
  { id: 'java-advanced', x: 1114, y: 696, r: 18, lang: 'java', routeId: 'backend', label_ko: 'Java 심화', label_en: 'Java Adv' },
  { id: 'java-spring', x: 1218, y: 626, r: 19, lang: 'java', routeId: 'backend', label_ko: 'Java Spring', label_en: 'Java Spring' },
  { id: 'go-basic', x: 660, y: 738, r: 19, lang: 'go', routeId: 'backend', label_ko: 'Go 베이직', label_en: 'Go Basics' },
  { id: 'go-backend', x: 786, y: 758, r: 18, lang: 'go', routeId: 'backend', label_ko: 'Go 백엔드 API', label_en: 'Go Backend' },
  { id: 'go-concurrency', x: 912, y: 774, r: 18, lang: 'go', routeId: 'backend', label_ko: 'Go 동시성', label_en: 'Go Concurrency' },
  { id: 'cs-dotnet', x: 1170, y: 544, r: 18, lang: 'csharp', routeId: 'backend', label_ko: 'ASP.NET Core', label_en: 'ASP.NET Core' },

  // Upper-Left — CS · Coding Tests
  { id: 'c-advanced', x: 376, y: 368, r: 19, lang: 'c', routeId: 'cs', label_ko: 'C 포인터·메모리', label_en: 'C Pointers' },
  { id: 'c-datastruct', x: 244, y: 382, r: 19, lang: 'c', routeId: 'cs', label_ko: 'C 자료구조', label_en: 'C Data Struct' },
  { id: 'cpp-basic', x: 408, y: 266, r: 20, lang: 'cpp', routeId: 'cs', label_ko: 'C++ 베이직', label_en: 'C++ Basics' },
  { id: 'cpp-stl', x: 282, y: 278, r: 19, lang: 'cpp', routeId: 'cs', label_ko: 'C++ STL', label_en: 'C++ STL' },
  { id: 'cpp-modern', x: 154, y: 306, r: 18, lang: 'cpp', routeId: 'cs', label_ko: 'Modern C++', label_en: 'Modern C++' },
  { id: 'rust-basic', x: 376, y: 162, r: 19, lang: 'rust', routeId: 'cs', label_ko: 'Rust 베이직', label_en: 'Rust Basics' },
  { id: 'rust-advanced', x: 256, y: 168, r: 18, lang: 'rust', routeId: 'cs', label_ko: 'Rust 소유권', label_en: 'Rust Ownership' },
  { id: 'rust-systems', x: 142, y: 196, r: 18, lang: 'rust', routeId: 'cs', label_ko: 'Rust 시스템', label_en: 'Rust Systems' },

  // Lower-Left — Game · Mobile · Embedded
  { id: 'c-arduino', x: 344, y: 492, r: 19, lang: 'c', routeId: 'game', label_ko: 'C 아두이노', label_en: 'C Arduino' },
  { id: 'cs-basic', x: 484, y: 560, r: 21, lang: 'csharp', routeId: 'game', label_ko: 'C# 베이직', label_en: 'C# Basics' },
  { id: 'cs-unity', x: 372, y: 618, r: 20, lang: 'csharp', routeId: 'game', label_ko: 'Unity 게임', label_en: 'Unity Game' },
  { id: 'swift-basic', x: 472, y: 678, r: 20, lang: 'swift', routeId: 'game', label_ko: 'Swift 베이직', label_en: 'Swift Basics' },
  { id: 'swift-swiftui', x: 338, y: 724, r: 18, lang: 'swift', routeId: 'game', label_ko: 'SwiftUI 화면', label_en: 'SwiftUI' },
  { id: 'swift-ios', x: 206, y: 716, r: 19, lang: 'swift', routeId: 'game', label_ko: 'iOS 앱 설계', label_en: 'iOS MVVM' },
];

const WORLD_EDGES: WorldEdge[] = [
  // Primary 4 gateways from Python Basics
  { id: 'py->py-adv', from: 'py-basic', to: 'py-advanced' },
  { id: 'py->html', from: 'py-basic', to: 'web-html' },
  { id: 'py->sql', from: 'py-basic', to: 'sql-basic' },
  { id: 'py->c', from: 'py-basic', to: 'c-basic' },

  // AI branch
  { id: 'py-adv->bigdata', from: 'py-advanced', to: 'py-bigdata' },
  { id: 'bigdata->ai', from: 'py-bigdata', to: 'py-ai' },

  // Web Frontend + Node convergence
  { id: 'html->css', from: 'web-html', to: 'web-css' },
  { id: 'css->resp', from: 'web-css', to: 'web-responsive' },
  { id: 'html->js', from: 'web-html', to: 'js-basic' },
  { id: 'js->js-adv', from: 'js-basic', to: 'js-advanced' },
  { id: 'js-adv->ts', from: 'js-advanced', to: 'js-ts' },
  { id: 'js-adv->react', from: 'js-advanced', to: 'js-react' },
  { id: 'js-adv->node', from: 'js-advanced', to: 'js-node' },

  // Backend · Server
  { id: 'sql->sql-adv', from: 'sql-basic', to: 'sql-advanced' },
  { id: 'sql-adv->node', from: 'sql-advanced', to: 'js-node' },
  { id: 'sql->linux', from: 'sql-basic', to: 'linux-basic' },
  { id: 'linux->shell', from: 'linux-basic', to: 'linux-shell' },
  { id: 'shell->admin', from: 'linux-shell', to: 'linux-admin' },
  { id: 'sql-adv->java', from: 'sql-advanced', to: 'java-basic' },
  { id: 'java->java-adv', from: 'java-basic', to: 'java-advanced' },
  { id: 'java-adv->spring', from: 'java-advanced', to: 'java-spring' },
  { id: 'linux->go', from: 'linux-basic', to: 'go-basic' },
  { id: 'go->go-be', from: 'go-basic', to: 'go-backend' },
  { id: 'go-be->go-conc', from: 'go-backend', to: 'go-concurrency' },
  { id: 'sql-adv->dotnet', from: 'sql-advanced', to: 'cs-dotnet' },

  // CS · Coding Tests
  { id: 'c->c-adv', from: 'c-basic', to: 'c-advanced' },
  { id: 'c-adv->ds', from: 'c-advanced', to: 'c-datastruct' },
  { id: 'c->cpp', from: 'c-basic', to: 'cpp-basic' },
  { id: 'cpp->stl', from: 'cpp-basic', to: 'cpp-stl' },
  { id: 'stl->cpp-mod', from: 'cpp-stl', to: 'cpp-modern' },
  { id: 'c-adv->rust', from: 'c-advanced', to: 'rust-basic' },
  { id: 'rust->rust-adv', from: 'rust-basic', to: 'rust-advanced' },
  { id: 'rust-adv->rust-sys', from: 'rust-advanced', to: 'rust-systems' },

  // Game · Mobile · Embedded
  { id: 'c->arduino', from: 'c-basic', to: 'c-arduino' },
  { id: 'c->cs', from: 'c-basic', to: 'cs-basic' },
  { id: 'cs->unity', from: 'cs-basic', to: 'cs-unity' },
  { id: 'cs->swift', from: 'cs-basic', to: 'swift-basic' },
  { id: 'swift->swiftui', from: 'swift-basic', to: 'swift-swiftui' },
  { id: 'swiftui->ios', from: 'swift-swiftui', to: 'swift-ios' },
];

// Clean typographic territory markers ONLY (ZERO background ellipses/ovals)
const TERRITORY_LABELS = [
  { routeId: 'ai', ko: 'AI · 데이터', en: 'AI & DATA', color: '#3b82f6', x: 656, y: 74 },
  { routeId: 'frontend', ko: '웹 프론트엔드', en: 'WEB FRONTEND', color: '#f97316', x: 1120, y: 148 },
  { routeId: 'backend', ko: '백엔드 · 서버', en: 'BACKEND SERVER', color: '#0891b2', x: 1126, y: 772 },
  { routeId: 'cs', ko: 'CS · 코딩테스트', en: 'CS & ALGORITHMS', color: '#6366f1', x: 244, y: 112 },
  { routeId: 'game', ko: '게임 · 모바일 · 임베디드', en: 'GAMES & MOBILE', color: '#9333ea', x: 248, y: 782 },
];

function roadmapIdToRouteKey(roadmapId: string | null): string {
  if (roadmapId === 'ai-data') return 'ai';
  if (roadmapId === 'frontend') return 'frontend';
  if (roadmapId === 'backend') return 'backend';
  if (roadmapId === 'cs-algo') return 'cs';
  if (roadmapId === 'game-mobile') return 'game';
  return 'starter';
}

export interface QuestWorldMapProps {
  isEn: boolean;
  selectedRoadmapId: string | null;
  progressByModule: Record<string, number>;
  nextLevelByModule: Record<string, number>;
  onSelectRoadmap: (roadmapId: string) => void;
  onSwitchToList: () => void;
}

export default function LearningRouteTree({
  isEn,
  selectedRoadmapId,
  progressByModule,
  nextLevelByModule,
  onSelectRoadmap,
  onSwitchToList,
}: QuestWorldMapProps) {
  const router = useRouter();

  // Start zoomed-in around Python Basics so beginners feel calm & focused; scroll out for all 39!
  const [zoom, setZoom] = useState<number>(START_ZOOM);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const dragRef = useRef<{ sx: number; sy: number; px: number; py: number; moved: boolean } | null>(null);

  // Strict hover-only state for rotating orbit ring & map explanation card
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);
  const [hoverPos, setHoverPos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [lockedNotice, setLockedNotice] = useState<string | null>(null);
  const noticeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const viewportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    return () => {
      if (noticeTimerRef.current) clearTimeout(noticeTimerRef.current);
    };
  }, []);

  // Attach non-passive wheel listener so scrolling zooms the map cleanly without scrolling page
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      setHoveredNodeId(null);
      const delta = e.deltaY < 0 ? 0.12 : -0.12;
      setZoom((prev) => Math.max(0.56, Math.min(1.85, Number((prev + delta).toFixed(2)))));
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, []);

  const nodeMap = useMemo(() => new Map(WORLD_NODES.map((n) => [n.id, n])), []);

  const getModuleCompletionPct = (nodeId: string): number => {
    const entry = findCurriculumModuleById(nodeId);
    if (!entry || entry.module.isLocked) return 0;
    const done = progressByModule[nodeId] || 0;
    return Math.min(100, Math.round((done / Math.max(1, entry.module.totalLevels)) * 100));
  };

  // Determine which recommended curriculum route is displayed in the left panel & subtly lit on hover
  const pinnedRouteKey = roadmapIdToRouteKey(selectedRoadmapId);
  const activeRoute: QuestRouteDef = useMemo(() => {
    if (hoveredNodeId) {
      const n = nodeMap.get(hoveredNodeId);
      if (n && QUEST_ROUTES[n.routeId]) return QUEST_ROUTES[n.routeId];
    }
    return QUEST_ROUTES[pinnedRouteKey] || QUEST_ROUTES.starter;
  }, [hoveredNodeId, nodeMap, pinnedRouteKey]);

  const activeRouteNodeSet = useMemo(() => new Set(activeRoute.nodes), [activeRoute]);
  const activeRouteEdgeSet = useMemo(() => new Set(activeRoute.edges), [activeRoute]);

  const getEdgePath = (a: WorldNode, b: WorldNode): string => {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const dist = Math.hypot(dx, dy) || 1;
    const ux = dx / dist;
    const uy = dy / dist;
    const sx = a.x + ux * (a.r + 3);
    const sy = a.y + uy * (a.r + 3);
    const ex = b.x - ux * (b.r + 4);
    const ey = b.y - uy * (b.r + 4);
    const bend = Math.min(16, dist * 0.08);
    const mx = (sx + ex) / 2 - uy * bend;
    const my = (sy + ey) / 2 + ux * bend;
    return `M ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button, a, aside')) return;
    setHoveredNodeId(null);
    dragRef.current = { sx: e.clientX, sy: e.clientY, px: pan.x, py: pan.y, moved: false };
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d) return;
    const dx = e.clientX - d.sx;
    const dy = e.clientY - d.sy;
    if (Math.hypot(dx, dy) > 4) d.moved = true;
    setPan({ x: d.px + dx, y: d.py + dy });
  };

  const handlePointerUp = () => {
    dragRef.current = null;
    setIsDragging(false);
  };

  const handleNodeClick = (node: WorldNode) => {
    if (dragRef.current?.moved) return;
    const entry = findCurriculumModuleById(node.id);
    if (!entry) return;
    if (!entry.module.isLocked) {
      router.push(entry.module.practiceUrl);
      return;
    }
    // Locked course: highlight its recommended curriculum and show gentle non-intrusive notice
    const r = QUEST_ROUTES[node.routeId];
    if (r) onSelectRoadmap(r.roadmapId);
    const title = isEn ? entry.module.title_en : entry.module.title_ko;
    setLockedNotice(
      isEn
        ? `${title} is coming soon. Clear Python Basics first!`
        : `${title} 과정은 오픈 준비 중입니다. Python 베이직부터 정복해보세요!`
    );
    if (noticeTimerRef.current) clearTimeout(noticeTimerRef.current);
    noticeTimerRef.current = setTimeout(() => setLockedNotice(null), 2800);
  };

  const getDifficultyLabel = (diff: CourseModule['difficulty']) => {
    if (diff === '입문') return isEn ? 'Beginner' : '입문';
    if (diff === '중급') return isEn ? 'Intermediate' : '중급';
    if (diff === '심화') return isEn ? 'Advanced' : '심화';
    return diff;
  };

  // Compute clamped hover card screen position
  const hoveredEntry = hoveredNodeId ? findCurriculumModuleById(hoveredNodeId) : null;
  const hoveredNode = hoveredNodeId ? nodeMap.get(hoveredNodeId) : null;
  const hoverCardPos = useMemo(() => {
    if (typeof window === 'undefined') return { left: 0, top: 0 };
    const cardW = 300;
    const cardH = 210;
    const pad = 20;
    let left = hoverPos.x + pad;
    let top = hoverPos.y - cardH / 2;
    if (left + cardW > window.innerWidth - 14) left = hoverPos.x - cardW - pad;
    if (left < 14) left = 14;
    if (top < 76) top = 76;
    if (top + cardH > window.innerHeight - 14) top = window.innerHeight - cardH - 14;
    return { left, top };
  }, [hoverPos]);

  const pyMod = findCurriculumModuleById('py-basic')?.module;
  const pyPct = getModuleCompletionPct('py-basic');
  const pyNext = nextLevelByModule['py-basic'] || 1;

  return (
    <div
      ref={viewportRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={() => {
        handlePointerUp();
        setHoveredNodeId(null);
      }}
      style={{
        position: 'relative',
        width: '100%',
        height: 'calc(100vh - 68px)',
        minHeight: '620px',
        backgroundColor: '#f4f9fc',
        backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)',
        backgroundSize: '22px 22px',
        overflow: 'hidden',
        cursor: isDragging ? 'grabbing' : 'grab',
        userSelect: 'none',
      }}
    >
      <style>{`
        @keyframes questOrbitSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .quest-orbit-ring {
          animation: questOrbitSpin 8s linear infinite;
          transform-box: fill-box;
          transform-origin: center;
        }
      `}</style>

      {/* =====================================================================
          1. INTERACTIVE WORLD MAP CANVAS (ZOOMED-IN ON START -> SCROLL OUT ALL 39)
          ===================================================================== */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
          transformOrigin: 'center center',
          transition: isDragging ? 'none' : 'transform 0.22s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <div style={{ position: 'relative', width: `${WORLD_W}px`, height: `${WORLD_H}px`, flexShrink: 0 }}>
          {/* SVG Layer: Territory Labels + Roads + Outer Hover Orbit Ring + Inner Completion Ring */}
          <svg
            width={WORLD_W}
            height={WORLD_H}
            viewBox={`0 0 ${WORLD_W} ${WORLD_H}`}
            style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'visible' }}
          >
            {/* Clean Typographic Territory Markers ONLY (Zero background ellipses/ovals) */}
            {TERRITORY_LABELS.map((tl) => {
              const isLit = hoveredNodeId !== null && activeRoute.id === tl.routeId;
              return (
                <text
                  key={tl.routeId}
                  x={tl.x}
                  y={tl.y}
                  textAnchor="middle"
                  fill={isLit ? tl.color : '#94a3b8'}
                  fontSize="13"
                  fontWeight={900}
                  letterSpacing="0.06em"
                  opacity={isLit ? 0.92 : 0.6}
                  style={{ transition: 'fill 0.2s ease, opacity 0.2s ease' }}
                >
                  {isEn ? tl.en : tl.ko}
                </text>
              );
            })}

            {/* Quest Roads: Completed↔Completed = Bold Deep Emerald | Hovered Route = Subtle Clear Emphasis */}
            {WORLD_EDGES.map((edge) => {
              const a = nodeMap.get(edge.from);
              const b = nodeMap.get(edge.to);
              if (!a || !b) return null;

              const pa = getModuleCompletionPct(edge.from);
              const pb = getModuleCompletionPct(edge.to);
              const isCompletedRoad = pa === 100 && pb === 100;
              const isProgressTrail = pa === 100 && pb > 0;
              const isInHoveredRoute = hoveredNodeId !== null && activeRouteEdgeSet.has(edge.id);
              const d = getEdgePath(a, b);

              let stroke = '#94a3b8';
              let strokeWidth = 1.8;
              let opacity = hoveredNodeId ? 0.24 : 0.42;
              let dash: string | undefined = '4 4';

              if (isCompletedRoad) {
                stroke = '#059669';
                strokeWidth = 4.2;
                opacity = 0.95;
                dash = undefined;
              } else if (isProgressTrail) {
                stroke = '#0284c7';
                strokeWidth = 3.1;
                opacity = 0.85;
                dash = undefined;
              } else if (isInHoveredRoute) {
                // Refined, subtle-but-clear route highlight on hover
                stroke = activeRoute.color;
                strokeWidth = 2.8;
                opacity = 0.72;
                dash = undefined;
              }

              return (
                <path
                  key={edge.id}
                  d={d}
                  fill="none"
                  stroke={stroke}
                  strokeWidth={strokeWidth}
                  strokeLinecap="round"
                  strokeDasharray={dash}
                  opacity={opacity}
                  style={{ transition: 'stroke 0.22s ease, stroke-width 0.22s ease, opacity 0.22s ease' }}
                />
              );
            })}

            {/* Strictly Hover-Only Rotating Orbit Ring (Hidden whenever not hovered!) */}
            {hoveredNode && (
              <circle
                cx={hoveredNode.x}
                cy={hoveredNode.y}
                r={hoveredNode.r + 7}
                fill="none"
                stroke={activeRoute.color}
                strokeWidth={2.5}
                strokeDasharray="10 6 4 6"
                strokeLinecap="round"
                className="quest-orbit-ring"
                opacity={0.92}
              />
            )}
          </svg>

          {/* All 39 Circular Quest Medallion Nodes */}
          {WORLD_NODES.map((node) => {
            const entry = findCurriculumModuleById(node.id);
            const mod = entry?.module;
            const locked = mod ? Boolean(mod.isLocked) : true;
            const diffColor = mod ? DIFFICULTY_COLORS[mod.difficulty] : '#94a3b8';
            const pct = getModuleCompletionPct(node.id);
            const isDone = pct === 100;
            const isStarted = pct > 0 && pct < 100;
            const isHov = hoveredNodeId === node.id;
            const isInHoveredRoute = hoveredNodeId !== null && activeRouteNodeSet.has(node.id);

            const diameter = node.r * 2;
            const innerR = node.r - 5;
            const innerCirc = 2 * Math.PI * innerR;
            const dashOffset = innerCirc * (1 - pct / 100);
            const iconSize = node.r >= 30 ? 28 : node.r >= 22 ? 20 : 16;

            const nodeOpacity =
              isHov || isDone || isStarted
                ? 1
                : hoveredNodeId
                ? isInHoveredRoute
                  ? 0.94
                  : 0.45
                : 0.88;

            return (
              <div
                key={node.id}
                style={{
                  position: 'absolute',
                  left: `${node.x}px`,
                  top: `${node.y}px`,
                  transform: 'translate(-50%, -50%)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  opacity: nodeOpacity,
                  zIndex: isHov ? 20 : isDone || isStarted ? 10 : 4,
                  transition: 'opacity 0.2s ease',
                }}
              >
                <button
                  type="button"
                  onMouseEnter={(e) => {
                    setHoveredNodeId(node.id);
                    setHoverPos({ x: e.clientX, y: e.clientY });
                  }}
                  onMouseMove={(e) => {
                    if (hoveredNodeId === node.id) {
                      setHoverPos({ x: e.clientX, y: e.clientY });
                    }
                  }}
                  onMouseLeave={() => {
                    setHoveredNodeId((prev) => (prev === node.id ? null : prev));
                  }}
                  onClick={() => handleNodeClick(node)}
                  style={{
                    position: 'relative',
                    width: `${diameter}px`,
                    height: `${diameter}px`,
                    borderRadius: '999px',
                    background: isDone ? '#ecfdf5' : '#ffffff',
                    border: `${isDone ? 3 : isHov ? 2.6 : 2}px solid ${isDone ? '#059669' : diffColor}`,
                    boxShadow: isDone
                      ? '0 6px 18px -4px rgba(5, 150, 105, 0.4)'
                      : isHov
                      ? `0 6px 18px -4px ${activeRoute.color}45`
                      : '0 2px 8px rgba(15, 23, 42, 0.08)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    padding: 0,
                    transform: isHov ? 'scale(1.08)' : 'scale(1)',
                    transition: 'transform 0.16s ease, box-shadow 0.16s ease',
                  }}
                >
                  {/* Inner Round Completion Ring */}
                  <svg
                    width={diameter}
                    height={diameter}
                    viewBox={`0 0 ${diameter} ${diameter}`}
                    style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
                  >
                    <circle
                      cx={node.r}
                      cy={node.r}
                      r={innerR}
                      fill="none"
                      stroke="#e2e8f0"
                      strokeWidth={2.8}
                    />
                    {pct > 0 && (
                      <circle
                        cx={node.r}
                        cy={node.r}
                        r={innerR}
                        fill="none"
                        stroke={isDone ? '#059669' : '#0ea5e9'}
                        strokeWidth={3.1}
                        strokeLinecap="round"
                        strokeDasharray={innerCirc}
                        strokeDashoffset={dashOffset}
                        transform={`rotate(-90 ${node.r} ${node.r})`}
                      />
                    )}
                  </svg>

                  {/* Language Icon */}
                  <div style={{ position: 'relative', zIndex: 2, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <LanguageIcon language={node.lang} size={iconSize} />
                  </div>

                  {/* Completed Check Crown */}
                  {isDone && (
                    <span
                      style={{
                        position: 'absolute',
                        right: '-3px',
                        top: '-3px',
                        width: '18px',
                        height: '18px',
                        borderRadius: '999px',
                        background: '#059669',
                        border: '2px solid #ffffff',
                        color: '#ffffff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 4,
                      }}
                    >
                      <Check size={10} strokeWidth={3} />
                    </span>
                  )}

                  {/* Subtle Lock Dot on Locked Nodes */}
                  {locked && !isDone && (
                    <span
                      style={{
                        position: 'absolute',
                        right: '-2px',
                        bottom: '-2px',
                        width: '15px',
                        height: '15px',
                        borderRadius: '999px',
                        background: '#f1f5f9',
                        border: '1.5px solid #ffffff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 4,
                      }}
                    >
                      <Lock size={8} color="#64748b" />
                    </span>
                  )}
                </button>

                {/* Crisp Node Name Underneath */}
                <span
                  style={{
                    marginTop: '4px',
                    padding: '1px 5px',
                    borderRadius: '5px',
                    background: 'rgba(244, 249, 252, 0.88)',
                    color: isDone ? '#065f46' : isHov ? '#0f172a' : '#334155',
                    fontSize: node.r >= 30 ? '0.78rem' : '0.71rem',
                    fontWeight: isDone || isHov || node.r >= 22 ? 800 : 600,
                    whiteSpace: 'nowrap',
                    pointerEvents: 'none',
                  }}
                >
                  {isEn ? node.label_en : node.label_ko}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* =====================================================================
          2. FLOATING LEFT CURRICULUM ROUTE PANEL (LIVE-SYNCED ON NODE HOVER)
          ===================================================================== */}
      <aside
        style={{
          position: 'absolute',
          left: '18px',
          top: '18px',
          width: '272px',
          maxWidth: 'calc(100vw - 36px)',
          maxHeight: 'calc(100% - 36px)',
          overflowY: 'auto',
          borderRadius: '20px',
          background: 'rgba(255, 255, 255, 0.94)',
          backdropFilter: 'blur(10px)',
          border: '1.5px solid #cbd5e1',
          boxShadow: '0 10px 30px -8px rgba(15, 23, 42, 0.12)',
          padding: '16px',
          zIndex: 25,
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
        }}
      >
        {/* Quick 6-Route Icon Strip */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '4px' }}>
          {ROUTE_ORDER.map((rk) => {
            const r = QUEST_ROUTES[rk];
            const isCur = activeRoute.id === rk;
            return (
              <button
                key={rk}
                type="button"
                title={isEn ? r.title_en : r.title_ko}
                onClick={() => onSelectRoadmap(r.roadmapId)}
                style={{
                  height: '32px',
                  borderRadius: '10px',
                  background: isCur ? `${r.color}1c` : '#f8fafc',
                  border: isCur ? `1.6px solid ${r.color}` : '1px solid #e2e8f0',
                  fontSize: '0.95rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {r.icon}
              </button>
            );
          })}
        </div>

        {/* Route Header */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '6px', marginBottom: '4px' }}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                padding: '3px 9px',
                borderRadius: '999px',
                background: `${activeRoute.color}18`,
                color: activeRoute.color,
                border: `1px solid ${activeRoute.color}45`,
                fontSize: '0.73rem',
                fontWeight: 800,
              }}
            >
              <span>{activeRoute.icon}</span>
              <span>{isEn ? activeRoute.title_en : activeRoute.title_ko}</span>
            </span>
            {hoveredNodeId && (
              <span style={{ fontSize: '0.68rem', fontWeight: 700, color: '#64748b' }}>
                {isEn ? 'Hovering' : '탐색 중'}
              </span>
            )}
          </div>
          <p style={{ margin: 0, fontSize: '0.75rem', color: '#475569', lineHeight: 1.45 }}>
            {isEn ? activeRoute.desc_en : activeRoute.desc_ko}
          </p>
        </div>

        {/* Quest Step Progression List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {activeRoute.nodes.slice(0, 6).map((nid, idx) => {
            const n = nodeMap.get(nid);
            const entry = findCurriculumModuleById(nid);
            if (!n || !entry) return null;
            const pct = getModuleCompletionPct(nid);
            const isDone = pct === 100;
            const isHov = hoveredNodeId === nid;
            return (
              <button
                key={nid}
                type="button"
                onMouseEnter={() => setHoveredNodeId(nid)}
                onMouseLeave={() => setHoveredNodeId((p) => (p === nid ? null : p))}
                onClick={() => handleNodeClick(n)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '8px',
                  padding: '7px 10px',
                  borderRadius: '11px',
                  background: isHov ? `${activeRoute.color}16` : isDone ? '#ecfdf5' : '#f8fafc',
                  border: isHov ? `1.5px solid ${activeRoute.color}` : '1px solid #e2e8f0',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'all 0.14s ease',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '7px', minWidth: 0 }}>
                  <span
                    style={{
                      width: '18px',
                      height: '18px',
                      borderRadius: '999px',
                      background: isDone ? '#059669' : isHov ? activeRoute.color : '#cbd5e1',
                      color: '#ffffff',
                      fontSize: '0.66rem',
                      fontWeight: 900,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {isDone ? '✓' : idx + 1}
                  </span>
                  <span
                    style={{
                      fontSize: '0.77rem',
                      fontWeight: 700,
                      color: '#0f172a',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {isEn ? n.label_en : n.label_ko}
                  </span>
                </div>
                <span
                  style={{
                    fontSize: '0.7rem',
                    fontWeight: 800,
                    fontFamily: 'var(--font-mono)',
                    color: isDone ? '#059669' : pct > 0 ? '#0284c7' : '#94a3b8',
                    flexShrink: 0,
                  }}
                >
                  {pct > 0 ? `${pct}%` : `${entry.module.totalLevels}Lv`}
                </span>
              </button>
            );
          })}
          {activeRoute.nodes.length > 6 && (
            <div style={{ fontSize: '0.7rem', color: '#64748b', fontWeight: 600, paddingLeft: '6px' }}>
              +{activeRoute.nodes.length - 6} {isEn ? 'more stages on map' : '개 심화 과정 연결됨'}
            </div>
          )}
        </div>

        {/* Direct CTA into Active Starter Course */}
        <Link
          href={pyMod?.practiceUrl || '/practice/python_basic'}
          style={{
            textDecoration: 'none',
            padding: '10px 14px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #059669 0%, #0ea5e9 100%)',
            color: '#ffffff',
            fontSize: '0.8rem',
            fontWeight: 800,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px',
            boxShadow: '0 4px 12px rgba(14, 165, 233, 0.25)',
          }}
        >
          <Play size={13} fill="#ffffff" />
          <span>
            {pyPct > 0
              ? isEn
                ? `Continue Python (Lv.${pyNext})`
                : `Python 베이직 Lv.${pyNext} 이어하기`
              : isEn
              ? 'Start Python Basics'
              : 'Python 베이직 시작하기'}
          </span>
          <ArrowRight size={13} />
        </Link>

        {/* Difficulty Legend + Switch to List View */}
        <div
          style={{
            paddingTop: '8px',
            borderTop: '1px solid #e2e8f0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',
            flexWrap: 'wrap',
          }}
        >
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '0.68rem', fontWeight: 700, color: '#64748b' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '999px', border: '2px solid #10b981', background: '#fff' }} />
              {isEn ? 'Basic' : '입문'}
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '999px', border: '2px solid #3b82f6', background: '#fff' }} />
              {isEn ? 'Mid' : '중급'}
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '999px', border: '2px solid #a855f7', background: '#fff' }} />
              {isEn ? 'Adv' : '심화'}
            </span>
          </div>

          <button
            type="button"
            onClick={onSwitchToList}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              padding: '4px 8px',
              borderRadius: '8px',
              background: '#f1f5f9',
              border: '1px solid #cbd5e1',
              color: '#334155',
              fontSize: '0.7rem',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            <List size={12} />
            <span>{isEn ? 'List' : '목록'}</span>
          </button>
        </div>
      </aside>

      {/* =====================================================================
          3. STRICTLY HOVER-ONLY MAP EXPLANATION CARD (UNMOUNTED WHEN IDLE!)
          ===================================================================== */}
      {hoveredEntry && hoveredNode && (() => {
        const { track, module } = hoveredEntry;
        const locked = Boolean(module.isLocked);
        const diffColor = DIFFICULTY_COLORS[module.difficulty] || '#10b981';
        const pct = getModuleCompletionPct(module.id);
        const nextLvl = nextLevelByModule[module.id] || 1;

        return (
          <div
            style={{
              position: 'fixed',
              left: `${hoverCardPos.left}px`,
              top: `${hoverCardPos.top}px`,
              width: '300px',
              borderRadius: '18px',
              background: 'rgba(255, 255, 255, 0.97)',
              border: `1.5px solid ${diffColor}55`,
              boxShadow: '0 16px 36px -8px rgba(15, 23, 42, 0.22)',
              padding: '14px 16px',
              pointerEvents: 'none',
              zIndex: 50,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '6px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0 }}>
                <LanguageIcon language={track.id} size={22} />
                <span
                  style={{
                    fontSize: '0.88rem',
                    fontWeight: 900,
                    color: '#0f172a',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {isEn ? hoveredNode.label_en : hoveredNode.label_ko}
                </span>
              </div>
              <span
                style={{
                  padding: '2px 7px',
                  borderRadius: '6px',
                  background: `${diffColor}18`,
                  color: diffColor,
                  fontSize: '0.68rem',
                  fontWeight: 800,
                  flexShrink: 0,
                }}
              >
                {getDifficultyLabel(module.difficulty)}
              </span>
            </div>

            <p style={{ margin: '0 0 10px 0', fontSize: '0.75rem', color: '#475569', lineHeight: 1.48 }}>
              {isEn ? module.description_en : module.description_ko}
            </p>

            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.71rem', fontWeight: 800, marginBottom: '4px' }}>
              <span style={{ color: '#475569' }}>
                {isEn ? `${module.totalLevels} Levels` : `총 ${module.totalLevels}레벨`}
              </span>
              <span style={{ color: pct === 100 ? '#059669' : pct > 0 ? '#0284c7' : '#94a3b8' }}>
                {pct === 100
                  ? isEn
                    ? '✓ Completed'
                    : '✓ 완료됨'
                  : pct > 0
                  ? `${pct}% ${isEn ? 'cleared' : '진행 중'}`
                  : locked
                  ? isEn
                    ? 'Coming Soon'
                    : '오픈 준비 중'
                  : isEn
                  ? `Click to start Lv.${nextLvl}`
                  : `클릭해 Lv.${nextLvl} 시작`}
              </span>
            </div>

            <div style={{ width: '100%', height: '6px', borderRadius: '999px', background: '#e2e8f0', overflow: 'hidden', marginBottom: '10px' }}>
              <div
                style={{
                  width: `${pct}%`,
                  height: '100%',
                  borderRadius: '999px',
                  background: pct === 100 ? '#059669' : 'linear-gradient(90deg, #10b981 0%, #0ea5e9 100%)',
                }}
              />
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
              {module.skills.slice(0, 3).map((sk, idx) => (
                <span
                  key={idx}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '3px',
                    padding: '2px 7px',
                    borderRadius: '6px',
                    background: '#f8fafc',
                    border: '1px solid #e2e8f0',
                    fontSize: '0.68rem',
                    fontWeight: 600,
                    color: '#334155',
                  }}
                >
                  <CheckCircle2 size={10} color={locked ? '#94a3b8' : diffColor} />
                  <span>{getSkillName(sk, isEn)}</span>
                </span>
              ))}
            </div>
          </div>
        );
      })()}

      {/* Gentle Toast when clicking a Coming-Soon node */}
      {lockedNotice && (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            bottom: '22px',
            transform: 'translateX(-50%)',
            padding: '10px 18px',
            borderRadius: '999px',
            background: '#0f172a',
            color: '#ffffff',
            fontSize: '0.8rem',
            fontWeight: 700,
            boxShadow: '0 10px 24px rgba(15, 23, 42, 0.28)',
            zIndex: 40,
            whiteSpace: 'nowrap',
          }}
        >
          🔒 {lockedNotice}
        </div>
      )}

      {/* =====================================================================
          4. BOTTOM-RIGHT ZOOM & FULL-MAP CONTROLS
          ===================================================================== */}
      <div
        style={{
          position: 'absolute',
          right: '18px',
          bottom: '18px',
          zIndex: 25,
          display: 'inline-flex',
          alignItems: 'center',
          gap: '4px',
          padding: '5px 8px',
          borderRadius: '14px',
          background: 'rgba(255, 255, 255, 0.94)',
          border: '1.5px solid #cbd5e1',
          boxShadow: '0 6px 18px rgba(15, 23, 42, 0.08)',
        }}
      >
        <button
          type="button"
          aria-label="Zoom out"
          onClick={() => setZoom((z) => Math.max(0.56, Number((z - 0.16).toFixed(2))))}
          style={{
            width: '28px',
            height: '28px',
            borderRadius: '8px',
            border: 'none',
            background: 'transparent',
            color: '#334155',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          <Minus size={14} />
        </button>
        <span style={{ minWidth: '42px', textAlign: 'center', fontSize: '0.74rem', fontWeight: 800, color: '#475569', fontFamily: 'var(--font-mono)' }}>
          {Math.round(zoom * 100)}%
        </span>
        <button
          type="button"
          aria-label="Zoom in"
          onClick={() => setZoom((z) => Math.min(1.85, Number((z + 0.16).toFixed(2))))}
          style={{
            width: '28px',
            height: '28px',
            borderRadius: '8px',
            border: 'none',
            background: 'transparent',
            color: '#334155',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          <Plus size={14} />
        </button>
        <div style={{ width: '1px', height: '16px', background: '#e2e8f0', margin: '0 2px' }} />
        <button
          type="button"
          onClick={() => {
            setZoom((z) => (z > 1.0 ? FULL_ZOOM : START_ZOOM));
            setPan({ x: 0, y: 0 });
          }}
          style={{
            padding: '6px 11px',
            borderRadius: '9px',
            border: 'none',
            background: '#0ea5e9',
            color: '#ffffff',
            fontSize: '0.75rem',
            fontWeight: 800,
            cursor: 'pointer',
            whiteSpace: 'nowrap',
          }}
        >
          {zoom > 1.0
            ? isEn
              ? 'Full 39 Map'
              : '전체 맵 보기'
            : isEn
            ? 'Focus Start'
            : '출발지 확대'}
        </button>
        <button
          type="button"
          aria-label="Reset pan"
          title={isEn ? 'Center view' : '중앙 정렬'}
          onClick={() => setPan({ x: 0, y: 0 })}
          style={{
            width: '28px',
            height: '28px',
            borderRadius: '8px',
            border: 'none',
            background: 'transparent',
            color: '#475569',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          <RotateCcw size={13} />
        </button>
      </div>
    </div>
  );
}
