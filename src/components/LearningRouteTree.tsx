'use client';

import React, { useMemo, useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  List,
  Lock,
  Network,
  Play,
  Target,
} from 'lucide-react';
import {
  LEARNING_ROADMAPS,
  DIFFICULTY_COLORS,
  findCurriculumModuleById,
  CourseModule,
} from '@/lib/curriculum';
import LanguageIcon from '@/components/LanguageIcon';
import { getCategoryName, getSkillName } from '@/lib/curriculumTranslations';

interface TreeCourseNode {
  id: string; // Matches exact CourseModule.id in src/lib/curriculum.ts (1:1, all 39 modules)
  col: 1 | 2 | 3 | 4;
  x: number;
  y: number;
  w: number;
  h: number;
  iconLang: string;
  label_ko: string;
  label_en: string;
}

interface TreeGoalNode {
  id: string;
  roadmapId: string;
  x: number;
  y: number;
  w: number;
  h: number;
  label_ko: string;
  label_en: string;
  color: string;
}

interface TreeEdge {
  id: string;
  from: string;
  to: string;
  dashed?: boolean;
}

const CANVAS_W = 976;
const CANVAS_H = 716;

// All 39 real curriculum modules mapped 1:1 (zero omitted courses)
const COURSE_NODES: TreeCourseNode[] = [
  // Col 1: Core Starting Hub (Python Basics — currently unlocked flagship)
  {
    id: 'py-basic',
    col: 1,
    x: 12,
    y: 304,
    w: 148,
    h: 112,
    iconLang: 'python',
    label_ko: 'Python 베이직',
    label_en: 'Python Basics',
  },

  // Col 2: Track Entry & Foundations (12 rows, 1 per language track)
  { id: 'py-advanced', col: 2, x: 198, y: 48, w: 146, h: 38, iconLang: 'python', label_ko: 'Python 어드밴스', label_en: 'Python Adv' },
  { id: 'web-html', col: 2, x: 198, y: 102, w: 146, h: 38, iconLang: 'web', label_ko: 'HTML5 기초', label_en: 'HTML5 Basics' },
  { id: 'js-basic', col: 2, x: 198, y: 156, w: 146, h: 38, iconLang: 'javascript', label_ko: 'JS 베이직', label_en: 'JS Basics' },
  { id: 'sql-basic', col: 2, x: 198, y: 210, w: 146, h: 38, iconLang: 'sql', label_ko: 'SQL 베이직', label_en: 'SQL Basics' },
  { id: 'linux-basic', col: 2, x: 198, y: 264, w: 146, h: 38, iconLang: 'linux', label_ko: '리눅스 베이직', label_en: 'Linux Basics' },
  { id: 'java-basic', col: 2, x: 198, y: 318, w: 146, h: 38, iconLang: 'java', label_ko: 'Java 베이직', label_en: 'Java Basics' },
  { id: 'go-basic', col: 2, x: 198, y: 372, w: 146, h: 38, iconLang: 'go', label_ko: 'Go 베이직', label_en: 'Go Basics' },
  { id: 'c-basic', col: 2, x: 198, y: 426, w: 146, h: 38, iconLang: 'c', label_ko: 'C 베이직', label_en: 'C Basics' },
  { id: 'cpp-basic', col: 2, x: 198, y: 480, w: 146, h: 38, iconLang: 'cpp', label_ko: 'C++ 베이직', label_en: 'C++ Basics' },
  { id: 'rust-basic', col: 2, x: 198, y: 534, w: 146, h: 38, iconLang: 'rust', label_ko: 'Rust 베이직', label_en: 'Rust Basics' },
  { id: 'cs-basic', col: 2, x: 198, y: 588, w: 146, h: 38, iconLang: 'csharp', label_ko: 'C# 베이직', label_en: 'C# Basics' },
  { id: 'swift-basic', col: 2, x: 198, y: 642, w: 146, h: 38, iconLang: 'swift', label_ko: 'Swift 베이직', label_en: 'Swift Basics' },

  // Col 3: Intermediate Expansion (12 rows aligned with Col 2)
  { id: 'py-bigdata', col: 3, x: 384, y: 48, w: 152, h: 38, iconLang: 'python', label_ko: 'Python 빅데이터', label_en: 'Big Data' },
  { id: 'web-css', col: 3, x: 384, y: 102, w: 152, h: 38, iconLang: 'web', label_ko: 'CSS 레이아웃', label_en: 'CSS Layout' },
  { id: 'js-advanced', col: 3, x: 384, y: 156, w: 152, h: 38, iconLang: 'javascript', label_ko: 'JS 비동기·심화', label_en: 'JS Async/Adv' },
  { id: 'sql-advanced', col: 3, x: 384, y: 210, w: 152, h: 38, iconLang: 'sql', label_ko: 'SQL 심화·조인', label_en: 'SQL Joins' },
  { id: 'linux-shell', col: 3, x: 384, y: 264, w: 152, h: 38, iconLang: 'linux', label_ko: '리눅스 쉘·파이프', label_en: 'Shell & Pipe' },
  { id: 'java-advanced', col: 3, x: 384, y: 318, w: 152, h: 38, iconLang: 'java', label_ko: 'Java 심화·컬렉션', label_en: 'Java Adv' },
  { id: 'go-backend', col: 3, x: 384, y: 372, w: 152, h: 38, iconLang: 'go', label_ko: 'Go 백엔드 API', label_en: 'Go Backend' },
  { id: 'c-advanced', col: 3, x: 384, y: 426, w: 152, h: 38, iconLang: 'c', label_ko: 'C 포인터·메모리', label_en: 'C Pointers' },
  { id: 'cpp-stl', col: 3, x: 384, y: 480, w: 152, h: 38, iconLang: 'cpp', label_ko: 'C++ STL', label_en: 'C++ STL' },
  { id: 'rust-advanced', col: 3, x: 384, y: 534, w: 152, h: 38, iconLang: 'rust', label_ko: 'Rust 소유권·심화', label_en: 'Rust Adv' },
  { id: 'cs-unity', col: 3, x: 384, y: 588, w: 152, h: 38, iconLang: 'csharp', label_ko: 'Unity 게임 개발', label_en: 'Unity Game' },
  { id: 'swift-swiftui', col: 3, x: 384, y: 642, w: 152, h: 38, iconLang: 'swift', label_ko: 'SwiftUI 화면', label_en: 'SwiftUI' },

  // Col 4: Specialization & Mastery (14 modules, evenly spaced at 46px intervals — zero overlap)
  { id: 'py-ai', col: 4, x: 576, y: 48, w: 152, h: 38, iconLang: 'python', label_ko: 'Python 인공지능', label_en: 'Python AI/ML' },
  { id: 'web-responsive', col: 4, x: 576, y: 102, w: 152, h: 38, iconLang: 'web', label_ko: '반응형 웹 UI', label_en: 'Responsive UI' },
  { id: 'js-ts', col: 4, x: 576, y: 148, w: 152, h: 38, iconLang: 'javascript', label_ko: 'TypeScript', label_en: 'TypeScript' },
  { id: 'js-react', col: 4, x: 576, y: 194, w: 152, h: 38, iconLang: 'javascript', label_ko: 'React UI', label_en: 'React UI' },
  { id: 'js-node', col: 4, x: 576, y: 240, w: 152, h: 38, iconLang: 'javascript', label_ko: 'Node.js 서버', label_en: 'Node.js API' },
  { id: 'linux-admin', col: 4, x: 576, y: 286, w: 152, h: 38, iconLang: 'linux', label_ko: '리눅스 시스템', label_en: 'Linux Admin' },
  { id: 'java-spring', col: 4, x: 576, y: 332, w: 152, h: 38, iconLang: 'java', label_ko: 'Java Spring', label_en: 'Java Spring' },
  { id: 'go-concurrency', col: 4, x: 576, y: 378, w: 152, h: 38, iconLang: 'go', label_ko: 'Go 동시성', label_en: 'Go Concurrency' },
  { id: 'cs-dotnet', col: 4, x: 576, y: 424, w: 152, h: 38, iconLang: 'csharp', label_ko: 'ASP.NET Core', label_en: 'ASP.NET Core' },
  { id: 'c-datastruct', col: 4, x: 576, y: 470, w: 152, h: 38, iconLang: 'c', label_ko: 'C 자료구조', label_en: 'C Data Struct' },
  { id: 'cpp-modern', col: 4, x: 576, y: 516, w: 152, h: 38, iconLang: 'cpp', label_ko: 'Modern C++', label_en: 'Modern C++' },
  { id: 'rust-systems', col: 4, x: 576, y: 562, w: 152, h: 38, iconLang: 'rust', label_ko: 'Rust 시스템', label_en: 'Rust Systems' },
  { id: 'c-arduino', col: 4, x: 576, y: 608, w: 152, h: 38, iconLang: 'c', label_ko: 'C 아두이노', label_en: 'C Arduino' },
  { id: 'swift-ios', col: 4, x: 576, y: 654, w: 152, h: 38, iconLang: 'swift', label_ko: 'iOS 앱 설계', label_en: 'iOS MVVM' },
];

// Outer Perimeter Goal Badges (Col 5)
const GOAL_NODES: TreeGoalNode[] = [
  { id: 'goal-ai', roadmapId: 'ai-data', x: 780, y: 43, w: 180, h: 48, label_ko: 'AI · 데이터', label_en: 'AI & Data', color: '#3b82f6' },
  { id: 'goal-fe', roadmapId: 'frontend', x: 780, y: 148, w: 180, h: 48, label_ko: '웹 프론트엔드', label_en: 'Web Frontend', color: '#f97316' },
  { id: 'goal-be', roadmapId: 'backend', x: 780, y: 312, w: 180, h: 48, label_ko: '백엔드 · 서버', label_en: 'Backend & Server', color: '#0891b2' },
  { id: 'goal-cs', roadmapId: 'cs-algo', x: 780, y: 492, w: 180, h: 48, label_ko: '전공 · 코딩테스트', label_en: 'CS & Coding Tests', color: '#6366f1' },
  { id: 'goal-gm', roadmapId: 'game-mobile', x: 780, y: 622, w: 180, h: 48, label_ko: '게임 · 모바일 앱', label_en: 'Games & Mobile', color: '#9333ea' },
];

// Interconnected Multi-Path Edges (branching & converging across tracks)
const TREE_EDGES: TreeEdge[] = [
  // Col 1 -> Col 2 fan-out from Python Basics
  { id: 'py->py-adv', from: 'py-basic', to: 'py-advanced' },
  { id: 'py->html', from: 'py-basic', to: 'web-html' },
  { id: 'py->js', from: 'py-basic', to: 'js-basic', dashed: true },
  { id: 'py->sql', from: 'py-basic', to: 'sql-basic' },
  { id: 'py->linux', from: 'py-basic', to: 'linux-basic', dashed: true },
  { id: 'py->java', from: 'py-basic', to: 'java-basic', dashed: true },
  { id: 'py->go', from: 'py-basic', to: 'go-basic', dashed: true },
  { id: 'py->c', from: 'py-basic', to: 'c-basic' },
  { id: 'py->cpp', from: 'py-basic', to: 'cpp-basic', dashed: true },
  { id: 'py->rust', from: 'py-basic', to: 'rust-basic', dashed: true },
  { id: 'py->cs', from: 'py-basic', to: 'cs-basic', dashed: true },
  { id: 'py->swift', from: 'py-basic', to: 'swift-basic', dashed: true },

  // Col 2 -> Col 3 progressions & cross-links
  { id: 'py-adv->bigdata', from: 'py-advanced', to: 'py-bigdata' },
  { id: 'html->css', from: 'web-html', to: 'web-css' },
  { id: 'html->js', from: 'web-html', to: 'js-basic' }, // Starter & Frontend link
  { id: 'js->js-adv', from: 'js-basic', to: 'js-advanced' },
  { id: 'sql->sql-adv', from: 'sql-basic', to: 'sql-advanced' },
  { id: 'linux->shell', from: 'linux-basic', to: 'linux-shell' },
  { id: 'java->java-adv', from: 'java-basic', to: 'java-advanced' },
  { id: 'go->go-be', from: 'go-basic', to: 'go-backend' },
  { id: 'c->c-adv', from: 'c-basic', to: 'c-advanced' },
  { id: 'c->arduino', from: 'c-basic', to: 'c-arduino', dashed: true }, // Embedded cross-path
  { id: 'cpp->stl', from: 'cpp-basic', to: 'cpp-stl' },
  { id: 'rust->rust-adv', from: 'rust-basic', to: 'rust-advanced' },
  { id: 'cs->unity', from: 'cs-basic', to: 'cs-unity' },
  { id: 'cs->dotnet', from: 'cs-basic', to: 'cs-dotnet', dashed: true }, // .NET backend cross-path
  { id: 'swift->swiftui', from: 'swift-basic', to: 'swift-swiftui' },

  // Col 3 -> Col 4 specializations & convergences
  { id: 'bigdata->ai', from: 'py-bigdata', to: 'py-ai' },
  { id: 'css->resp', from: 'web-css', to: 'web-responsive' },
  { id: 'js-adv->ts', from: 'js-advanced', to: 'js-ts' },
  { id: 'js-adv->react', from: 'js-advanced', to: 'js-react' },
  { id: 'js-adv->node', from: 'js-advanced', to: 'js-node' }, // JS -> Backend convergence
  { id: 'sql-adv->node', from: 'sql-advanced', to: 'js-node', dashed: true },
  { id: 'shell->admin', from: 'linux-shell', to: 'linux-admin' },
  { id: 'java-adv->spring', from: 'java-advanced', to: 'java-spring' },
  { id: 'go-be->go-conc', from: 'go-backend', to: 'go-concurrency' },
  { id: 'c-adv->ds', from: 'c-advanced', to: 'c-datastruct' },
  { id: 'stl->cpp-mod', from: 'cpp-stl', to: 'cpp-modern' },
  { id: 'rust-adv->rust-sys', from: 'rust-advanced', to: 'rust-systems' },
  { id: 'swiftui->ios', from: 'swift-swiftui', to: 'swift-ios' },

  // Col 3/4 -> Outer Goal Badges
  { id: 'ai->goal-ai', from: 'py-ai', to: 'goal-ai' },
  { id: 'resp->goal-fe', from: 'web-responsive', to: 'goal-fe' },
  { id: 'ts->goal-fe', from: 'js-ts', to: 'goal-fe' },
  { id: 'react->goal-fe', from: 'js-react', to: 'goal-fe' },
  { id: 'sql-adv->goal-be', from: 'sql-advanced', to: 'goal-be', dashed: true },
  { id: 'node->goal-be', from: 'js-node', to: 'goal-be' },
  { id: 'admin->goal-be', from: 'linux-admin', to: 'goal-be' },
  { id: 'spring->goal-be', from: 'java-spring', to: 'goal-be' },
  { id: 'go-conc->goal-be', from: 'go-concurrency', to: 'goal-be' },
  { id: 'dotnet->goal-be', from: 'cs-dotnet', to: 'goal-be' },
  { id: 'ds->goal-cs', from: 'c-datastruct', to: 'goal-cs' },
  { id: 'cpp-mod->goal-cs', from: 'cpp-modern', to: 'goal-cs' },
  { id: 'java-adv->goal-cs', from: 'java-advanced', to: 'goal-cs', dashed: true },
  { id: 'rust-sys->goal-cs', from: 'rust-systems', to: 'goal-cs' },
  { id: 'unity->goal-gm', from: 'cs-unity', to: 'goal-gm' },
  { id: 'cpp-mod->goal-gm', from: 'cpp-modern', to: 'goal-gm', dashed: true },
  { id: 'arduino->goal-gm', from: 'c-arduino', to: 'goal-gm' },
  { id: 'ios->goal-gm', from: 'swift-ios', to: 'goal-gm' },
];

// Exact 1:1 module + edge highlight mapping per LEARNING_ROADMAPS bundle
const ROADMAP_HIGHLIGHTS: Record<
  string,
  { nodes: string[]; edges: string[]; goalIds: string[]; defaultNodeId: string }
> = {
  starter: {
    nodes: ['py-basic', 'web-html', 'js-basic', 'sql-basic'],
    edges: ['py->html', 'html->js', 'py->sql'],
    goalIds: [],
    defaultNodeId: 'py-basic',
  },
  'ai-data': {
    nodes: ['py-basic', 'py-advanced', 'py-bigdata', 'py-ai'],
    edges: ['py->py-adv', 'py-adv->bigdata', 'bigdata->ai', 'ai->goal-ai'],
    goalIds: ['goal-ai'],
    defaultNodeId: 'py-basic',
  },
  frontend: {
    nodes: ['web-html', 'web-css', 'web-responsive', 'js-basic', 'js-advanced', 'js-ts', 'js-react'],
    edges: ['html->css', 'css->resp', 'html->js', 'js->js-adv', 'js-adv->ts', 'js-adv->react', 'resp->goal-fe', 'ts->goal-fe', 'react->goal-fe'],
    goalIds: ['goal-fe'],
    defaultNodeId: 'web-html',
  },
  backend: {
    nodes: [
      'py-basic',
      'sql-basic',
      'sql-advanced',
      'linux-basic',
      'linux-shell',
      'linux-admin',
      'js-basic',
      'js-advanced',
      'js-node',
      'java-basic',
      'java-advanced',
      'java-spring',
      'go-basic',
      'go-backend',
      'go-concurrency',
      'cs-basic',
      'cs-dotnet',
    ],
    edges: [
      'py->sql',
      'sql->sql-adv',
      'sql-adv->goal-be',
      'sql-adv->node',
      'py->linux',
      'linux->shell',
      'shell->admin',
      'admin->goal-be',
      'py->js',
      'js->js-adv',
      'js-adv->node',
      'node->goal-be',
      'py->java',
      'java->java-adv',
      'java-adv->spring',
      'spring->goal-be',
      'py->go',
      'go->go-be',
      'go-be->go-conc',
      'go-conc->goal-be',
      'py->cs',
      'cs->dotnet',
      'dotnet->goal-be',
    ],
    goalIds: ['goal-be'],
    defaultNodeId: 'sql-basic',
  },
  'cs-algo': {
    nodes: [
      'py-basic',
      'c-basic',
      'c-advanced',
      'c-datastruct',
      'cpp-basic',
      'cpp-stl',
      'cpp-modern',
      'java-basic',
      'java-advanced',
      'rust-basic',
      'rust-advanced',
      'rust-systems',
    ],
    edges: [
      'py->c',
      'c->c-adv',
      'c-adv->ds',
      'ds->goal-cs',
      'py->cpp',
      'cpp->stl',
      'stl->cpp-mod',
      'cpp-mod->goal-cs',
      'py->java',
      'java->java-adv',
      'java-adv->goal-cs',
      'py->rust',
      'rust->rust-adv',
      'rust-adv->rust-sys',
      'rust-sys->goal-cs',
    ],
    goalIds: ['goal-cs'],
    defaultNodeId: 'c-basic',
  },
  'game-mobile': {
    nodes: [
      'cs-basic',
      'cs-unity',
      'cpp-basic',
      'cpp-stl',
      'cpp-modern',
      'swift-basic',
      'swift-swiftui',
      'swift-ios',
      'c-basic',
      'c-arduino',
    ],
    edges: [
      'cs->unity',
      'unity->goal-gm',
      'cpp->stl',
      'stl->cpp-mod',
      'cpp-mod->goal-gm',
      'swift->swiftui',
      'swiftui->ios',
      'ios->goal-gm',
      'c->arduino',
      'arduino->goal-gm',
    ],
    goalIds: ['goal-gm'],
    defaultNodeId: 'cs-basic',
  },
};

interface LearningRouteTreeProps {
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
}: LearningRouteTreeProps) {
  const activeRoadmapId = selectedRoadmapId || 'starter';
  const activeRoadmap = useMemo(
    () => LEARNING_ROADMAPS.find((r) => r.id === activeRoadmapId) || LEARNING_ROADMAPS[0],
    [activeRoadmapId]
  );

  const activeHighlight = ROADMAP_HIGHLIGHTS[activeRoadmapId] || ROADMAP_HIGHLIGHTS.starter;
  const activeAccent = activeRoadmap.color || '#0ea5e9';

  const [selectedNodeId, setSelectedNodeId] = useState<string>(activeHighlight.defaultNodeId);

  useEffect(() => {
    const hl = ROADMAP_HIGHLIGHTS[activeRoadmapId] || ROADMAP_HIGHLIGHTS.starter;
    setSelectedNodeId(hl.defaultNodeId);
  }, [activeRoadmapId]);

  const activeModuleEntry = useMemo(
    () => findCurriculumModuleById(selectedNodeId) || findCurriculumModuleById('py-basic'),
    [selectedNodeId]
  );

  const boxMap = useMemo(() => {
    const map = new Map<string, { x: number; y: number; w: number; h: number }>();
    for (const n of COURSE_NODES) map.set(n.id, { x: n.x, y: n.y, w: n.w, h: n.h });
    for (const g of GOAL_NODES) map.set(g.id, { x: g.x, y: g.y, w: g.w, h: g.h });
    return map;
  }, []);

  const getEdgePath = (edge: TreeEdge): string => {
    const a = boxMap.get(edge.from);
    const b = boxMap.get(edge.to);
    if (!a || !b) return '';

    // Same-column vertical edge (e.g., web-html -> js-basic)
    if (Math.abs(a.x - b.x) < 10) {
      const startX = a.x + a.w / 2;
      const startY = a.y + a.h;
      const endX = b.x + b.w / 2;
      const endY = b.y;
      return `M ${startX} ${startY} L ${endX} ${endY}`;
    }

    const startX = a.x + a.w;
    const startY = a.y + a.h / 2;
    const endX = b.x;
    const endY = b.y + b.h / 2;
    const dx = Math.max(26, (endX - startX) * 0.48);
    return `M ${startX} ${startY} C ${startX + dx} ${startY}, ${endX - dx} ${endY}, ${endX} ${endY}`;
  };

  const getDifficultyLabel = (diff: CourseModule['difficulty']) => {
    if (diff === '입문') return isEn ? 'Beginner' : '입문';
    if (diff === '중급') return isEn ? 'Intermediate' : '중급';
    if (diff === '심화') return isEn ? 'Advanced' : '심화';
    return diff;
  };

  const pyBasicModule = findCurriculumModuleById('py-basic')?.module;
  const pyBasicCompleted = pyBasicModule ? progressByModule['py-basic'] || 0 : 0;
  const pyBasicTotal = pyBasicModule?.totalLevels || 113;
  const pyBasicPct = Math.min(100, Math.round((pyBasicCompleted / Math.max(1, pyBasicTotal)) * 100));
  const pyBasicNextLvl = nextLevelByModule['py-basic'] || 1;

  const activeSetNodes = new Set(activeHighlight.nodes);
  const activeSetEdges = new Set(activeHighlight.edges);
  const activeSetGoals = new Set(activeHighlight.goalIds);

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
        gap: '18px',
        alignItems: 'start',
      }}
      className="route-tree-layout"
    >
      <style>{`
        @media (min-width: 1120px) {
          .route-tree-layout {
            grid-template-columns: 244px minmax(0, 1fr) !important;
          }
        }
      `}</style>

      {/* =====================================================================
          LEFT SIDEBAR — CURRICULUM BUNDLE LIST + VIEW SWITCH
          ===================================================================== */}
      <aside
        style={{
          background: '#ffffff',
          borderRadius: '22px',
          border: '1.5px solid #cbd5e1',
          padding: '18px 14px 16px',
          boxShadow: '0 6px 20px -4px rgba(15, 23, 42, 0.05)',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          position: 'sticky',
          top: '84px',
        }}
      >
        <div style={{ padding: '0 4px' }}>
          <h2
            style={{
              margin: '0 0 3px 0',
              fontSize: '0.98rem',
              fontWeight: 900,
              color: '#0f172a',
              letterSpacing: '-0.02em',
            }}
          >
            {isEn ? 'Recommended Paths' : '추천 커리큘럼'}
          </h2>
          <p style={{ margin: 0, fontSize: '0.75rem', color: '#64748b', fontWeight: 500 }}>
            {isEn
              ? `All ${COURSE_NODES.length} courses · pick a goal`
              : `전체 ${COURSE_NODES.length}개 과정 · 목표별 경로 점등`}
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {LEARNING_ROADMAPS.map((rm) => {
            const isSelected = activeRoadmapId === rm.id;
            const hlCount = ROADMAP_HIGHLIGHTS[rm.id]?.nodes.length || 0;
            return (
              <button
                key={rm.id}
                type="button"
                onClick={() => onSelectRoadmap(rm.id)}
                style={{
                  textAlign: 'left',
                  padding: '10px 12px',
                  borderRadius: '14px',
                  background: isSelected ? `${rm.color}14` : '#ffffff',
                  border: isSelected ? `1.8px solid ${rm.color}` : '1.5px solid #e2e8f0',
                  boxShadow: isSelected ? `0 4px 14px -4px ${rm.color}38` : 'none',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  transition: 'all 0.16s ease',
                }}
              >
                <span
                  style={{
                    fontSize: '1.15rem',
                    width: '30px',
                    height: '30px',
                    borderRadius: '9px',
                    background: isSelected ? '#ffffff' : '#f8fafc',
                    border: `1px solid ${isSelected ? `${rm.color}40` : '#e2e8f0'}`,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  {rm.icon}
                </span>
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '6px',
                    }}
                  >
                    <span
                      style={{
                        fontSize: '0.84rem',
                        fontWeight: 800,
                        color: isSelected ? '#0f172a' : '#1e293b',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {isEn ? rm.title_en : rm.title_ko}
                    </span>
                    <span
                      style={{
                        fontSize: '0.68rem',
                        fontWeight: 800,
                        color: isSelected ? rm.color : '#94a3b8',
                        flexShrink: 0,
                      }}
                    >
                      {hlCount}
                    </span>
                  </div>
                  <div
                    style={{
                      fontSize: '0.7rem',
                      color: '#64748b',
                      fontWeight: 600,
                      marginTop: '2px',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {isEn ? rm.target_en : rm.target_ko}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Bottom Segmented View Switch: Tree View / List View */}
        <div style={{ marginTop: '4px', paddingTop: '12px', borderTop: '1px solid #e2e8f0' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '4px',
              padding: '4px',
              borderRadius: '12px',
              background: '#f1f5f9',
              border: '1px solid #e2e8f0',
            }}
          >
            <button
              type="button"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '5px',
                padding: '7px 8px',
                borderRadius: '9px',
                border: 'none',
                background: '#0ea5e9',
                color: '#ffffff',
                fontSize: '0.78rem',
                fontWeight: 800,
                cursor: 'default',
                boxShadow: '0 2px 6px rgba(14, 165, 233, 0.28)',
              }}
            >
              <Network size={13} />
              <span>{isEn ? 'Tree View' : '트리 뷰'}</span>
            </button>
            <button
              type="button"
              onClick={onSwitchToList}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '5px',
                padding: '7px 8px',
                borderRadius: '9px',
                border: 'none',
                background: 'transparent',
                color: '#475569',
                fontSize: '0.78rem',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              <List size={13} />
              <span>{isEn ? 'List View' : '목록 뷰'}</span>
            </button>
          </div>
        </div>
      </aside>

      {/* =====================================================================
          RIGHT MAIN COLUMN — FULL 39-COURSE FAN-OUT TREE + DOCKED ACTION BAR
          ===================================================================== */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', minWidth: 0 }}>
        {/* 1. Full 39-Course Interactive 5-Column Fan-Out Tree Canvas */}
        <div
          style={{
            background: '#ffffff',
            backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)',
            backgroundSize: '18px 18px',
            borderRadius: '22px',
            border: '1.5px solid #cbd5e1',
            boxShadow: '0 6px 20px -4px rgba(15, 23, 42, 0.05)',
            padding: '14px 14px 12px',
            overflowX: 'auto',
          }}
        >
          <div
            style={{
              position: 'relative',
              width: `${CANVAS_W}px`,
              height: `${CANVAS_H}px`,
              margin: '0 auto',
            }}
          >
            {/* Top Column Headers */}
            {[
              { x: 12, w: 148, ko: 'STEP 1 · 출발', en: 'STEP 1 · START' },
              { x: 198, w: 146, ko: 'STEP 2 · 입문 기초', en: 'STEP 2 · BASICS' },
              { x: 384, w: 152, ko: 'STEP 3 · 중급 확장', en: 'STEP 3 · INTERMEDIATE' },
              { x: 576, w: 152, ko: 'STEP 4 · 심화 완성', en: 'STEP 4 · ADVANCED' },
              { x: 780, w: 180, ko: 'GOAL · 최종 목표', en: 'GOAL · TARGET' },
            ].map((col) => (
              <div
                key={col.ko}
                style={{
                  position: 'absolute',
                  left: `${col.x}px`,
                  top: '6px',
                  width: `${col.w}px`,
                  textAlign: 'center',
                  padding: '4px 6px',
                  borderRadius: '9px',
                  background: 'rgba(241, 245, 249, 0.94)',
                  border: '1px solid #e2e8f0',
                  fontSize: '0.7rem',
                  fontWeight: 800,
                  color: '#475569',
                  letterSpacing: '0.01em',
                }}
              >
                {isEn ? col.en : col.ko}
              </div>
            ))}

            {/* Native SVG Cubic Bezier Edge Layer */}
            <svg
              width={CANVAS_W}
              height={CANVAS_H}
              viewBox={`0 0 ${CANVAS_W} ${CANVAS_H}`}
              style={{
                position: 'absolute',
                inset: 0,
                pointerEvents: 'none',
                overflow: 'visible',
              }}
            >
              <defs>
                <marker
                  id="arrow-active"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="5"
                  markerHeight="5"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill={activeAccent} />
                </marker>
                <marker
                  id="arrow-muted"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="4.5"
                  markerHeight="4.5"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 2 L 8 5 L 0 8 z" fill="#cbd5e1" />
                </marker>
              </defs>

              {TREE_EDGES.filter((e) => !activeSetEdges.has(e.id)).map((edge) => (
                <path
                  key={edge.id}
                  d={getEdgePath(edge)}
                  fill="none"
                  stroke="#cbd5e1"
                  strokeWidth={1.35}
                  strokeDasharray={edge.dashed ? '4 4' : undefined}
                  opacity={0.45}
                  markerEnd="url(#arrow-muted)"
                />
              ))}

              {TREE_EDGES.filter((e) => activeSetEdges.has(e.id)).map((edge) => (
                <g key={edge.id}>
                  <path
                    d={getEdgePath(edge)}
                    fill="none"
                    stroke={activeAccent}
                    strokeWidth={6}
                    opacity={0.14}
                    strokeLinecap="round"
                  />
                  <path
                    d={getEdgePath(edge)}
                    fill="none"
                    stroke={activeAccent}
                    strokeWidth={2.35}
                    strokeDasharray={edge.dashed ? '5 4' : undefined}
                    strokeLinecap="round"
                    markerEnd="url(#arrow-active)"
                  />
                </g>
              ))}
            </svg>

            {/* All 39 Individual Course Nodes (1:1 with curriculum.ts) */}
            {COURSE_NODES.map((node) => {
              const isHighlighted = activeSetNodes.has(node.id);
              const isFocused = selectedNodeId === node.id;
              const isCenterHub = node.id === 'py-basic';
              const resolved = findCurriculumModuleById(node.id);
              const mod = resolved?.module;
              const locked = mod ? Boolean(mod.isLocked) : true;
              const totalLv = mod?.totalLevels || 0;

              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setSelectedNodeId(node.id)}
                  style={{
                    position: 'absolute',
                    left: `${node.x}px`,
                    top: `${node.y}px`,
                    width: `${node.w}px`,
                    height: `${node.h}px`,
                    borderRadius: isCenterHub ? '18px' : '11px',
                    background: isFocused || isHighlighted ? '#ffffff' : '#f8fafc',
                    border: isFocused
                      ? `2.2px solid ${activeAccent}`
                      : isHighlighted
                      ? `1.8px solid ${activeAccent}`
                      : '1.2px solid #cbd5e1',
                    boxShadow: isFocused
                      ? `0 0 0 3.5px ${activeAccent}22, 0 6px 16px -4px ${activeAccent}35`
                      : isHighlighted
                      ? `0 4px 12px -4px ${activeAccent}28`
                      : '0 1px 4px rgba(15, 23, 42, 0.04)',
                    opacity: isHighlighted || isFocused ? 1 : 0.36,
                    cursor: 'pointer',
                    padding: isCenterHub ? '11px 12px' : '0 9px',
                    display: 'flex',
                    flexDirection: isCenterHub ? 'column' : 'row',
                    alignItems: 'center',
                    justifyContent: isCenterHub ? 'center' : 'flex-start',
                    gap: isCenterHub ? '6px' : '7px',
                    textAlign: isCenterHub ? 'center' : 'left',
                    transition: 'all 0.16s ease',
                    zIndex: isFocused ? 6 : isHighlighted ? 4 : 2,
                  }}
                >
                  {isCenterHub ? (
                    <>
                      <span
                        style={{
                          padding: '2px 8px',
                          borderRadius: '999px',
                          background: pyBasicPct > 0 ? '#10b981' : '#0ea5e9',
                          color: '#ffffff',
                          fontSize: '0.65rem',
                          fontWeight: 800,
                        }}
                      >
                        {pyBasicPct > 0
                          ? isEn
                            ? 'In Progress'
                            : '학습중'
                          : isEn
                          ? 'Start Here'
                          : '입문 출발'}
                      </span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <LanguageIcon language="python" size={22} />
                        <span
                          style={{
                            fontSize: '0.86rem',
                            fontWeight: 900,
                            color: '#0f172a',
                            letterSpacing: '-0.02em',
                          }}
                        >
                          {isEn ? node.label_en : node.label_ko}
                        </span>
                      </div>
                      <div style={{ width: '100%' }}>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            fontSize: '0.66rem',
                            fontWeight: 800,
                            color: '#475569',
                            marginBottom: '4px',
                          }}
                        >
                          <span>{pyBasicTotal}Lv</span>
                          <span style={{ color: '#059669' }}>{pyBasicPct}%</span>
                        </div>
                        <div
                          style={{
                            width: '100%',
                            height: '6px',
                            borderRadius: '999px',
                            background: '#e2e8f0',
                            overflow: 'hidden',
                          }}
                        >
                          <div
                            style={{
                              width: `${Math.max(pyBasicPct, pyBasicPct > 0 ? 6 : 0)}%`,
                              height: '100%',
                              borderRadius: '999px',
                              background: 'linear-gradient(90deg, #10b981 0%, #0ea5e9 100%)',
                            }}
                          />
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <LanguageIcon language={node.iconLang} size={17} />
                      <span
                        style={{
                          fontSize: '0.74rem',
                          fontWeight: 800,
                          color: '#0f172a',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          flex: 1,
                        }}
                      >
                        {isEn ? node.label_en : node.label_ko}
                      </span>
                      <span
                        style={{
                          fontSize: '0.64rem',
                          fontWeight: 700,
                          color: '#64748b',
                          flexShrink: 0,
                        }}
                      >
                        {totalLv}
                      </span>
                      {locked && <Lock size={11} color="#94a3b8" style={{ flexShrink: 0 }} />}
                    </>
                  )}
                </button>
              );
            })}

            {/* Outer Perimeter Goal Badges (Col 5) */}
            {GOAL_NODES.map((goal) => {
              const isGoalActive = activeSetGoals.has(goal.id);
              const isStarterOverview = activeRoadmapId === 'starter';
              return (
                <button
                  key={goal.id}
                  type="button"
                  onClick={() => onSelectRoadmap(goal.roadmapId)}
                  style={{
                    position: 'absolute',
                    left: `${goal.x}px`,
                    top: `${goal.y}px`,
                    width: `${goal.w}px`,
                    height: `${goal.h}px`,
                    borderRadius: '999px',
                    background: isGoalActive
                      ? goal.color
                      : isStarterOverview
                      ? `${goal.color}16`
                      : '#f8fafc',
                    border: isGoalActive
                      ? `2px solid ${goal.color}`
                      : `1.5px solid ${isStarterOverview ? `${goal.color}55` : '#cbd5e1'}`,
                    color: isGoalActive
                      ? '#ffffff'
                      : isStarterOverview
                      ? goal.color
                      : '#64748b',
                    boxShadow: isGoalActive
                      ? `0 0 0 4px ${goal.color}25, 0 8px 18px -4px ${goal.color}55`
                      : 'none',
                    opacity: isGoalActive || isStarterOverview ? 1 : 0.42,
                    cursor: 'pointer',
                    padding: '0 14px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '7px',
                    fontSize: '0.8rem',
                    fontWeight: 800,
                    whiteSpace: 'nowrap',
                    transition: 'all 0.18s ease',
                    zIndex: isGoalActive ? 5 : 2,
                  }}
                >
                  <Target size={14} />
                  <span>{isEn ? goal.label_en : goal.label_ko}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Bottom Docked Selected-Course Action Bar (1:1 Exact Selected Course) */}
        {activeModuleEntry && (() => {
          const { track, module } = activeModuleEntry;
          const locked = Boolean(module.isLocked);
          const diffColor = DIFFICULTY_COLORS[module.difficulty] || '#10b981';
          const completed = locked ? 0 : progressByModule[module.id] || 0;
          const pct = locked
            ? 0
            : Math.min(100, Math.round((completed / Math.max(1, module.totalLevels)) * 100));
          const nextLvl = nextLevelByModule[module.id] || 1;

          return (
            <div
              style={{
                background: '#ffffff',
                borderRadius: '20px',
                border: locked ? '1.5px solid #cbd5e1' : `2px solid ${activeAccent}`,
                boxShadow: locked
                  ? '0 4px 14px -4px rgba(15, 23, 42, 0.05)'
                  : `0 8px 22px -6px ${activeAccent}30`,
                padding: '18px 22px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '20px',
                  flexWrap: 'wrap',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '14px',
                    flex: '1 1 360px',
                    minWidth: 0,
                  }}
                >
                  <div
                    style={{
                      width: '50px',
                      height: '50px',
                      borderRadius: '14px',
                      background: locked ? '#f1f5f9' : '#f0f9ff',
                      border: `1.5px solid ${locked ? '#cbd5e1' : `${activeAccent}45`}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <LanguageIcon language={track.id} size={28} />
                  </div>

                  <div style={{ minWidth: 0, flex: 1 }}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        flexWrap: 'wrap',
                        marginBottom: '5px',
                      }}
                    >
                      <span
                        style={{
                          padding: '2px 8px',
                          borderRadius: '6px',
                          background: `${diffColor}18`,
                          color: diffColor,
                          border: `1px solid ${diffColor}40`,
                          fontSize: '0.71rem',
                          fontWeight: 800,
                        }}
                      >
                        {getDifficultyLabel(module.difficulty)}
                      </span>
                      <span
                        style={{
                          padding: '2px 8px',
                          borderRadius: '6px',
                          background: '#f1f5f9',
                          color: '#475569',
                          fontSize: '0.71rem',
                          fontWeight: 700,
                        }}
                      >
                        {getCategoryName(module.category, isEn)} · {module.totalLevels}
                        {isEn ? ' Levels' : '레벨'}
                      </span>
                      {locked && (
                        <span
                          style={{
                            padding: '2px 8px',
                            borderRadius: '6px',
                            background: '#fffbeb',
                            color: '#b45309',
                            border: '1px solid #fde68a',
                            fontSize: '0.71rem',
                            fontWeight: 800,
                          }}
                        >
                          {isEn ? 'Coming Soon' : '오픈 준비 중'}
                        </span>
                      )}
                    </div>

                    <h3
                      style={{
                        margin: '0 0 4px 0',
                        fontSize: '1.02rem',
                        fontWeight: 900,
                        color: '#0f172a',
                        letterSpacing: '-0.015em',
                      }}
                    >
                      {isEn ? module.title_en : module.title_ko}
                    </h3>

                    <p
                      style={{
                        margin: '0 0 8px 0',
                        fontSize: '0.82rem',
                        color: '#475569',
                        lineHeight: 1.45,
                      }}
                    >
                      {isEn ? module.description_en : module.description_ko}
                    </p>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                      {module.skills.map((sk, idx) => (
                        <span
                          key={idx}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '4px',
                            padding: '3px 9px',
                            borderRadius: '7px',
                            background: '#f8fafc',
                            border: '1px solid #e2e8f0',
                            fontSize: '0.72rem',
                            color: '#334155',
                            fontWeight: 600,
                          }}
                        >
                          <CheckCircle2 size={11} color={locked ? '#94a3b8' : diffColor} />
                          <span>{getSkillName(sk, isEn)}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-end',
                    gap: '8px',
                    minWidth: '220px',
                    flexShrink: 0,
                    marginLeft: 'auto',
                  }}
                >
                  {!locked ? (
                    <>
                      <div style={{ width: '100%' }}>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            fontSize: '0.75rem',
                            fontWeight: 800,
                            color: '#334155',
                            marginBottom: '5px',
                          }}
                        >
                          <span>
                            {completed} / {module.totalLevels}{' '}
                            {isEn ? 'cleared' : '레벨 완료'}
                          </span>
                          <span style={{ color: '#059669' }}>{pct}%</span>
                        </div>
                        <div
                          style={{
                            width: '100%',
                            height: '7px',
                            borderRadius: '999px',
                            background: '#e2e8f0',
                            overflow: 'hidden',
                          }}
                        >
                          <div
                            style={{
                              width: `${pct}%`,
                              height: '100%',
                              borderRadius: '999px',
                              background: 'linear-gradient(90deg, #10b981 0%, #0ea5e9 100%)',
                            }}
                          />
                        </div>
                      </div>
                      <Link
                        href={module.practiceUrl}
                        style={{
                          width: '100%',
                          textDecoration: 'none',
                          padding: '11px 18px',
                          borderRadius: '12px',
                          background: 'linear-gradient(135deg, #059669 0%, #0ea5e9 100%)',
                          color: '#ffffff',
                          fontSize: '0.86rem',
                          fontWeight: 800,
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '7px',
                          boxShadow: '0 4px 12px rgba(14, 165, 233, 0.28)',
                        }}
                      >
                        <Play size={14} fill="#ffffff" />
                        <span>
                          {completed >= module.totalLevels
                            ? isEn
                              ? 'Review Completed Course'
                              : '과정 복습하기'
                            : completed > 0
                            ? isEn
                              ? `Continue Lv.${nextLvl}`
                              : `Lv.${nextLvl} 이어하기`
                            : isEn
                            ? 'Start Learning'
                            : '학습 시작하기'}
                        </span>
                        <ArrowRight size={14} />
                      </Link>
                    </>
                  ) : (
                    <>
                      <div
                        style={{
                          width: '100%',
                          padding: '9px 14px',
                          borderRadius: '11px',
                          background: '#f1f5f9',
                          border: '1px solid #cbd5e1',
                          color: '#64748b',
                          fontSize: '0.8rem',
                          fontWeight: 800,
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '6px',
                        }}
                      >
                        <Lock size={13} />
                        <span>{isEn ? 'Coming Soon' : '오픈 준비 중'}</span>
                      </div>
                      <Link
                        href={pyBasicModule?.practiceUrl || '/practice/python_basic'}
                        style={{
                          width: '100%',
                          textDecoration: 'none',
                          padding: '9px 14px',
                          borderRadius: '11px',
                          background: '#f0f9ff',
                          border: '1.5px solid #38bdf8',
                          color: '#0369a1',
                          fontSize: '0.78rem',
                          fontWeight: 800,
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '6px',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        <span>
                          {isEn
                            ? `Start Python Basics (Lv.${pyBasicNextLvl})`
                            : `선행 과목(Python 베이직) 먼저 시작`}
                        </span>
                        <ArrowRight size={13} />
                      </Link>
                    </>
                  )}
                </div>
              </div>
            </div>
          );
        })()}
      </div>
    </div>
  );
}
