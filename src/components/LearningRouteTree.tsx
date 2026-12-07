'use client';

import React, { useMemo, useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Compass,
  Lock,
  Minus,
  Play,
  Plus,
  RotateCcw,
  Target,
  X,
} from 'lucide-react';
import {
  CURRICULUM_TRACKS,
  LEARNING_ROADMAPS,
  DIFFICULTY_COLORS,
  findCurriculumModuleById,
  CourseModule,
} from '@/lib/curriculum';
import LanguageIcon from '@/components/LanguageIcon';
import { getCategoryName, getSkillName } from '@/lib/curriculumTranslations';

interface ConstellationNode {
  id: string; // 1:1 with CourseModule.id (all 39 real curriculum modules)
  x: number;
  y: number;
  r: number; // Hub size hierarchy: 34 = mega hub, 21-22 = track hub, 17-18 = specialization
  iconLang: string;
  label_ko: string;
  label_en: string;
}

interface GoalNode {
  id: string;
  roadmapId: string;
  x: number;
  y: number;
  label_ko: string;
  label_en: string;
  color: string;
}

interface ConstellationEdge {
  id: string;
  from: string;
  to: string;
  dashed?: boolean;
}

const VIEW_W = 1160;
const VIEW_H = 720;

// Organic 360-degree constellation coordinates for all 39 modules (zero overlaps)
const CONSTELLATION_NODES: ConstellationNode[] = [
  // Center Mega Hub (Python Basics — currently open flagship)
  { id: 'py-basic', x: 580, y: 355, r: 34, iconLang: 'python', label_ko: 'Python 베이직', label_en: 'Python Basics' },

  // Sector 1 (Top): Python -> Big Data -> AI
  { id: 'py-advanced', x: 576, y: 230, r: 18, iconLang: 'python', label_ko: 'Python 어드밴스', label_en: 'Python Adv' },
  { id: 'py-bigdata', x: 642, y: 146, r: 17, iconLang: 'python', label_ko: '빅데이터', label_en: 'Big Data' },
  { id: 'py-ai', x: 556, y: 98, r: 17, iconLang: 'python', label_ko: '인공지능 AI', label_en: 'AI & ML' },

  // Sector 2 (Upper-Right): HTML/CSS -> JS -> TS / React
  { id: 'web-html', x: 708, y: 284, r: 22, iconLang: 'web', label_ko: 'HTML5', label_en: 'HTML5' },
  { id: 'web-css', x: 790, y: 204, r: 17, iconLang: 'web', label_ko: 'CSS 레이아웃', label_en: 'CSS Layout' },
  { id: 'web-responsive', x: 892, y: 164, r: 17, iconLang: 'web', label_ko: '반응형 UI', label_en: 'Responsive' },
  { id: 'js-basic', x: 800, y: 324, r: 22, iconLang: 'javascript', label_ko: 'JS 베이직', label_en: 'JS Basics' },
  { id: 'js-advanced', x: 906, y: 304, r: 18, iconLang: 'javascript', label_ko: 'JS 비동기', label_en: 'JS Async' },
  { id: 'js-ts', x: 994, y: 238, r: 17, iconLang: 'javascript', label_ko: 'TypeScript', label_en: 'TypeScript' },
  { id: 'js-react', x: 1020, y: 322, r: 17, iconLang: 'javascript', label_ko: 'React UI', label_en: 'React UI' },

  // Sector 3 (Lower-Right): SQL · Linux · Node · Java · Go · .NET
  { id: 'sql-basic', x: 692, y: 422, r: 22, iconLang: 'sql', label_ko: 'SQL 베이직', label_en: 'SQL Basics' },
  { id: 'sql-advanced', x: 798, y: 414, r: 17, iconLang: 'sql', label_ko: 'SQL 심화', label_en: 'SQL Joins' },
  { id: 'js-node', x: 910, y: 404, r: 18, iconLang: 'javascript', label_ko: 'Node.js', label_en: 'Node.js' },
  { id: 'linux-basic', x: 722, y: 500, r: 21, iconLang: 'linux', label_ko: '리눅스 CLI', label_en: 'Linux CLI' },
  { id: 'linux-shell', x: 826, y: 494, r: 17, iconLang: 'linux', label_ko: '쉘·파이프', label_en: 'Shell Pipe' },
  { id: 'linux-admin', x: 934, y: 488, r: 17, iconLang: 'linux', label_ko: '리눅스 시스템', label_en: 'Linux Admin' },
  { id: 'java-basic', x: 634, y: 556, r: 21, iconLang: 'java', label_ko: 'Java 베이직', label_en: 'Java Basics' },
  { id: 'java-advanced', x: 738, y: 582, r: 17, iconLang: 'java', label_ko: 'Java 심화', label_en: 'Java Adv' },
  { id: 'java-spring', x: 856, y: 572, r: 17, iconLang: 'java', label_ko: 'Spring', label_en: 'Spring' },
  { id: 'go-basic', x: 682, y: 652, r: 20, iconLang: 'go', label_ko: 'Go 베이직', label_en: 'Go Basics' },
  { id: 'go-backend', x: 798, y: 658, r: 17, iconLang: 'go', label_ko: 'Go 백엔드', label_en: 'Go Backend' },
  { id: 'go-concurrency', x: 918, y: 634, r: 17, iconLang: 'go', label_ko: 'Go 동시성', label_en: 'Go Conc.' },
  { id: 'cs-dotnet', x: 544, y: 584, r: 17, iconLang: 'csharp', label_ko: 'ASP.NET', label_en: 'ASP.NET' },

  // Sector 4 (Lower-Left): C# · Unity · Swift · SwiftUI · iOS · Arduino
  { id: 'cs-basic', x: 464, y: 464, r: 21, iconLang: 'csharp', label_ko: 'C# 베이직', label_en: 'C# Basics' },
  { id: 'cs-unity', x: 372, y: 524, r: 17, iconLang: 'csharp', label_ko: 'Unity 게임', label_en: 'Unity' },
  { id: 'swift-basic', x: 452, y: 566, r: 21, iconLang: 'swift', label_ko: 'Swift 베이직', label_en: 'Swift Basics' },
  { id: 'swift-swiftui', x: 364, y: 620, r: 17, iconLang: 'swift', label_ko: 'SwiftUI', label_en: 'SwiftUI' },
  { id: 'swift-ios', x: 256, y: 652, r: 17, iconLang: 'swift', label_ko: 'iOS 앱 설계', label_en: 'iOS App' },
  { id: 'c-arduino', x: 288, y: 460, r: 17, iconLang: 'c', label_ko: 'C 아두이노', label_en: 'Arduino' },

  // Sector 5 (Upper-Left): C · C++ · Rust
  { id: 'c-basic', x: 434, y: 344, r: 22, iconLang: 'c', label_ko: 'C 베이직', label_en: 'C Basics' },
  { id: 'c-advanced', x: 334, y: 366, r: 17, iconLang: 'c', label_ko: 'C 포인터', label_en: 'C Pointers' },
  { id: 'c-datastruct', x: 234, y: 376, r: 17, iconLang: 'c', label_ko: '자료구조', label_en: 'Data Struct' },
  { id: 'cpp-basic', x: 416, y: 256, r: 21, iconLang: 'cpp', label_ko: 'C++ 베이직', label_en: 'C++ Basics' },
  { id: 'cpp-stl', x: 314, y: 266, r: 17, iconLang: 'cpp', label_ko: 'C++ STL', label_en: 'C++ STL' },
  { id: 'cpp-modern', x: 216, y: 286, r: 17, iconLang: 'cpp', label_ko: 'Modern C++', label_en: 'Modern C++' },
  { id: 'rust-basic', x: 464, y: 174, r: 21, iconLang: 'rust', label_ko: 'Rust 베이직', label_en: 'Rust Basics' },
  { id: 'rust-advanced', x: 362, y: 168, r: 17, iconLang: 'rust', label_ko: 'Rust 소유권', label_en: 'Rust Adv' },
  { id: 'rust-systems', x: 258, y: 176, r: 17, iconLang: 'rust', label_ko: 'Rust 시스템', label_en: 'Rust Sys' },
];

// 5 Outer Perimeter Goal Badges sitting cleanly around the constellation rim
const GOAL_NODES: GoalNode[] = [
  { id: 'goal-ai', roadmapId: 'ai-data', x: 642, y: 42, label_ko: 'AI · 데이터', label_en: 'AI & Data', color: '#3b82f6' },
  { id: 'goal-fe', roadmapId: 'frontend', x: 1054, y: 166, label_ko: '웹 프론트엔드', label_en: 'Web Frontend', color: '#f97316' },
  { id: 'goal-be', roadmapId: 'backend', x: 1054, y: 516, label_ko: '백엔드 · 서버', label_en: 'Backend Server', color: '#0891b2' },
  { id: 'goal-cs', roadmapId: 'cs-algo', x: 112, y: 248, label_ko: '전공 · 코딩테스트', label_en: 'CS & Coding Tests', color: '#6366f1' },
  { id: 'goal-gm', roadmapId: 'game-mobile', x: 122, y: 586, label_ko: '게임 · 모바일 앱', label_en: 'Games & Mobile', color: '#9333ea' },
];

const CONSTELLATION_EDGES: ConstellationEdge[] = [
  // Radial spokes from Python Basics hub
  { id: 'py->py-adv', from: 'py-basic', to: 'py-advanced' },
  { id: 'py->html', from: 'py-basic', to: 'web-html' },
  { id: 'py->sql', from: 'py-basic', to: 'sql-basic' },
  { id: 'py->linux', from: 'py-basic', to: 'linux-basic', dashed: true },
  { id: 'py->java', from: 'py-basic', to: 'java-basic', dashed: true },
  { id: 'py->c', from: 'py-basic', to: 'c-basic' },
  { id: 'py->cpp', from: 'py-basic', to: 'cpp-basic', dashed: true },
  { id: 'py->rust', from: 'py-basic', to: 'rust-basic', dashed: true },
  { id: 'py->cs', from: 'py-basic', to: 'cs-basic', dashed: true },
  { id: 'py->swift', from: 'py-basic', to: 'swift-basic', dashed: true },

  // Python -> AI chain
  { id: 'py-adv->bigdata', from: 'py-advanced', to: 'py-bigdata' },
  { id: 'bigdata->ai', from: 'py-bigdata', to: 'py-ai' },
  { id: 'ai->goal-ai', from: 'py-ai', to: 'goal-ai' },

  // Web & JS chains + Backend bridge
  { id: 'html->css', from: 'web-html', to: 'web-css' },
  { id: 'css->resp', from: 'web-css', to: 'web-responsive' },
  { id: 'html->js', from: 'web-html', to: 'js-basic' },
  { id: 'js->js-adv', from: 'js-basic', to: 'js-advanced' },
  { id: 'js-adv->ts', from: 'js-advanced', to: 'js-ts' },
  { id: 'js-adv->react', from: 'js-advanced', to: 'js-react' },
  { id: 'js-adv->node', from: 'js-advanced', to: 'js-node' },
  { id: 'resp->goal-fe', from: 'web-responsive', to: 'goal-fe' },
  { id: 'ts->goal-fe', from: 'js-ts', to: 'goal-fe' },
  { id: 'react->goal-fe', from: 'js-react', to: 'goal-fe' },

  // Backend chains & cross-convergences
  { id: 'sql->sql-adv', from: 'sql-basic', to: 'sql-advanced' },
  { id: 'sql-adv->node', from: 'sql-advanced', to: 'js-node', dashed: true },
  { id: 'sql-adv->goal-be', from: 'sql-advanced', to: 'goal-be', dashed: true },
  { id: 'node->goal-be', from: 'js-node', to: 'goal-be' },
  { id: 'linux->shell', from: 'linux-basic', to: 'linux-shell' },
  { id: 'shell->admin', from: 'linux-shell', to: 'linux-admin' },
  { id: 'admin->goal-be', from: 'linux-admin', to: 'goal-be' },
  { id: 'java->java-adv', from: 'java-basic', to: 'java-advanced' },
  { id: 'java-adv->spring', from: 'java-advanced', to: 'java-spring' },
  { id: 'spring->goal-be', from: 'java-spring', to: 'goal-be' },
  { id: 'java->go', from: 'java-basic', to: 'go-basic', dashed: true },
  { id: 'go->go-be', from: 'go-basic', to: 'go-backend' },
  { id: 'go-be->go-conc', from: 'go-backend', to: 'go-concurrency' },
  { id: 'go-conc->goal-be', from: 'go-concurrency', to: 'goal-be' },
  { id: 'cs->dotnet', from: 'cs-basic', to: 'cs-dotnet', dashed: true },
  { id: 'dotnet->goal-be', from: 'cs-dotnet', to: 'goal-be', dashed: true },

  // CS / Algorithms / Systems chains
  { id: 'c->c-adv', from: 'c-basic', to: 'c-advanced' },
  { id: 'c-adv->ds', from: 'c-advanced', to: 'c-datastruct' },
  { id: 'ds->goal-cs', from: 'c-datastruct', to: 'goal-cs' },
  { id: 'c->cpp', from: 'c-basic', to: 'cpp-basic', dashed: true },
  { id: 'cpp->stl', from: 'cpp-basic', to: 'cpp-stl' },
  { id: 'stl->cpp-mod', from: 'cpp-stl', to: 'cpp-modern' },
  { id: 'cpp-mod->goal-cs', from: 'cpp-modern', to: 'goal-cs' },
  { id: 'rust->rust-adv', from: 'rust-basic', to: 'rust-advanced' },
  { id: 'rust-adv->rust-sys', from: 'rust-advanced', to: 'rust-systems' },
  { id: 'rust-sys->goal-cs', from: 'rust-systems', to: 'goal-cs' },

  // Game / Mobile / Embedded chains + cross-links
  { id: 'cs->unity', from: 'cs-basic', to: 'cs-unity' },
  { id: 'unity->goal-gm', from: 'cs-unity', to: 'goal-gm' },
  { id: 'swift->swiftui', from: 'swift-basic', to: 'swift-swiftui' },
  { id: 'swiftui->ios', from: 'swift-swiftui', to: 'swift-ios' },
  { id: 'ios->goal-gm', from: 'swift-ios', to: 'goal-gm' },
  { id: 'c->arduino', from: 'c-basic', to: 'c-arduino', dashed: true },
  { id: 'arduino->goal-gm', from: 'c-arduino', to: 'goal-gm' },
  { id: 'cpp-mod->goal-gm', from: 'cpp-modern', to: 'goal-gm', dashed: true },
];

type PreviewSelection =
  | { type: 'all' }
  | { type: 'roadmap'; id: string }
  | { type: 'language'; id: string };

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
      'py-basic', 'sql-basic', 'sql-advanced',
      'linux-basic', 'linux-shell', 'linux-admin',
      'web-html', 'js-basic', 'js-advanced', 'js-node',
      'java-basic', 'java-advanced', 'java-spring',
      'go-basic', 'go-backend', 'go-concurrency',
      'cs-basic', 'cs-dotnet',
    ],
    edges: [
      'py->sql', 'sql->sql-adv', 'sql-adv->goal-be', 'sql-adv->node',
      'py->linux', 'linux->shell', 'shell->admin', 'admin->goal-be',
      'py->html', 'html->js', 'js->js-adv', 'js-adv->node', 'node->goal-be',
      'py->java', 'java->java-adv', 'java-adv->spring', 'spring->goal-be',
      'java->go', 'go->go-be', 'go-be->go-conc', 'go-conc->goal-be',
      'py->cs', 'cs->dotnet', 'dotnet->goal-be',
    ],
    goalIds: ['goal-be'],
    defaultNodeId: 'sql-basic',
  },
  'cs-algo': {
    nodes: [
      'py-basic', 'c-basic', 'c-advanced', 'c-datastruct',
      'cpp-basic', 'cpp-stl', 'cpp-modern',
      'java-basic', 'java-advanced',
      'rust-basic', 'rust-advanced', 'rust-systems',
    ],
    edges: [
      'py->c', 'c->c-adv', 'c-adv->ds', 'ds->goal-cs',
      'c->cpp', 'py->cpp', 'cpp->stl', 'stl->cpp-mod', 'cpp-mod->goal-cs',
      'py->java', 'java->java-adv',
      'py->rust', 'rust->rust-adv', 'rust-adv->rust-sys', 'rust-sys->goal-cs',
    ],
    goalIds: ['goal-cs'],
    defaultNodeId: 'c-basic',
  },
  'game-mobile': {
    nodes: [
      'cs-basic', 'cs-unity',
      'cpp-basic', 'cpp-stl', 'cpp-modern',
      'swift-basic', 'swift-swiftui', 'swift-ios',
      'c-basic', 'c-arduino',
    ],
    edges: [
      'cs->unity', 'unity->goal-gm',
      'cpp->stl', 'stl->cpp-mod', 'cpp-mod->goal-gm',
      'swift->swiftui', 'swiftui->ios', 'ios->goal-gm',
      'c->arduino', 'arduino->goal-gm',
    ],
    goalIds: ['goal-gm'],
    defaultNodeId: 'cs-basic',
  },
};

export interface LearningRouteTreeModalProps {
  isOpen: boolean;
  isEn: boolean;
  activeCurriculumType: 'roadmap' | 'language';
  activeCurriculumId: string;
  progressByModule: Record<string, number>;
  nextLevelByModule: Record<string, number>;
  onApplyCurriculum: (type: 'roadmap' | 'language', id: string) => void;
  onClose: () => void;
}

export default function LearningRouteTree({
  isOpen,
  isEn,
  activeCurriculumType,
  activeCurriculumId,
  progressByModule,
  nextLevelByModule,
  onApplyCurriculum,
  onClose,
}: LearningRouteTreeModalProps) {
  // Pure exploration state — NEVER mutates user's active curriculum until they click Apply!
  const [preview, setPreview] = useState<PreviewSelection>({ type: 'all' });
  const [selectedNodeId, setSelectedNodeId] = useState<string>('py-basic');
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);

  // Lightweight native pan & zoom state (zero external libraries)
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const dragStartRef = useRef<{ px: number; py: number; panX: number; panY: number; moved: boolean } | null>(null);

  // Sync initial preview state when modal opens
  useEffect(() => {
    if (!isOpen) return;
    if (activeCurriculumType === 'roadmap') {
      setPreview({ type: 'roadmap', id: activeCurriculumId });
      setSelectedNodeId(ROADMAP_HIGHLIGHTS[activeCurriculumId]?.defaultNodeId || 'py-basic');
    } else {
      setPreview({ type: 'language', id: activeCurriculumId });
      const tr = CURRICULUM_TRACKS.find((t) => t.id === activeCurriculumId);
      setSelectedNodeId(tr?.modules[0]?.id || 'py-basic');
    }
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setHoveredNodeId(null);
  }, [isOpen, activeCurriculumType, activeCurriculumId]);

  // Esc key to close modal + lock body scroll while open
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  const pointMap = useMemo(() => {
    const map = new Map<string, { x: number; y: number; r: number }>();
    for (const n of CONSTELLATION_NODES) map.set(n.id, { x: n.x, y: n.y, r: n.r });
    for (const g of GOAL_NODES) map.set(g.id, { x: g.x, y: g.y, r: 28 });
    return map;
  }, []);

  // Compute highlighted nodes/edges based on Preview selection + live Obsidian-style hover focus
  const { highlightedNodes, highlightedEdges, highlightedGoals, accentColor } = useMemo(() => {
    // 1. Live hover focus (shows immediate prerequisites + next steps like Obsidian Graph!)
    if (hoveredNodeId) {
      const nSet = new Set<string>([hoveredNodeId]);
      const eSet = new Set<string>();
      const gSet = new Set<string>();
      for (const e of CONSTELLATION_EDGES) {
        if (e.from === hoveredNodeId || e.to === hoveredNodeId) {
          eSet.add(e.id);
          nSet.add(e.from);
          nSet.add(e.to);
          if (e.to.startsWith('goal-')) gSet.add(e.to);
        }
      }
      const mod = findCurriculumModuleById(hoveredNodeId)?.module;
      const col = mod ? DIFFICULTY_COLORS[mod.difficulty] : '#0ea5e9';
      return { highlightedNodes: nSet, highlightedEdges: eSet, highlightedGoals: gSet, accentColor: col };
    }

    // 2. Preview: All (everything crisp & visible at once)
    if (preview.type === 'all') {
      return {
        highlightedNodes: new Set(CONSTELLATION_NODES.map((n) => n.id)),
        highlightedEdges: new Set(CONSTELLATION_EDGES.map((e) => e.id)),
        highlightedGoals: new Set(GOAL_NODES.map((g) => g.id)),
        accentColor: '#0ea5e9',
      };
    }

    // 3. Preview: Roadmap bundle
    if (preview.type === 'roadmap') {
      const rm = LEARNING_ROADMAPS.find((r) => r.id === preview.id);
      const hl = ROADMAP_HIGHLIGHTS[preview.id] || ROADMAP_HIGHLIGHTS.starter;
      return {
        highlightedNodes: new Set(hl.nodes),
        highlightedEdges: new Set(hl.edges),
        highlightedGoals: new Set(hl.goalIds),
        accentColor: rm?.color || '#0ea5e9',
      };
    }

    // 4. Preview: Single language track
    const tr = CURRICULUM_TRACKS.find((t) => t.id === preview.id);
    const modSet = new Set((tr?.modules || []).map((m) => m.id));
    const eSet = new Set<string>();
    const gSet = new Set<string>();
    for (const e of CONSTELLATION_EDGES) {
      if (modSet.has(e.from) && (modSet.has(e.to) || e.to.startsWith('goal-'))) {
        eSet.add(e.id);
        if (e.to.startsWith('goal-')) gSet.add(e.to);
      }
    }
    return {
      highlightedNodes: modSet,
      highlightedEdges: eSet,
      highlightedGoals: gSet,
      accentColor: tr?.color || '#0ea5e9',
    };
  }, [preview, hoveredNodeId]);

  if (!isOpen) return null;

  // Compute clean line/slight-curve edge clipped accurately to source/target circle borders
  const getEdgeSvgPath = (edge: ConstellationEdge): string => {
    const a = pointMap.get(edge.from);
    const b = pointMap.get(edge.to);
    if (!a || !b) return '';
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const dist = Math.hypot(dx, dy);
    if (dist < 1) return '';
    const ux = dx / dist;
    const uy = dy / dist;
    const startX = a.x + ux * (a.r + 3);
    const startY = a.y + uy * (a.r + 3);
    const endX = b.x - ux * (b.r + 6);
    const endY = b.y - uy * (b.r + 6);
    // Gentle organic curvature perpendicular to segment (feels alive, never tangled)
    const mx = (startX + endX) / 2 - uy * Math.min(18, dist * 0.06);
    const my = (startY + endY) / 2 + ux * Math.min(18, dist * 0.06);
    return `M ${startX.toFixed(1)} ${startY.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${endX.toFixed(1)} ${endY.toFixed(1)}`;
  };

  const activeModuleEntry =
    findCurriculumModuleById(selectedNodeId) || findCurriculumModuleById('py-basic');

  const activeCurriculumLabel =
    activeCurriculumType === 'roadmap'
      ? (() => {
          const rm = LEARNING_ROADMAPS.find((r) => r.id === activeCurriculumId);
          return rm ? `${rm.icon} ${isEn ? rm.title_en : rm.title_ko}` : '';
        })()
      : (() => {
          const tr = CURRICULUM_TRACKS.find((t) => t.id === activeCurriculumId);
          return tr ? tr.name.split(' ')[0] : '';
        })();

  const isPreviewDifferentFromActive =
    preview.type !== 'all' &&
    (preview.type !== activeCurriculumType || preview.id !== activeCurriculumId);

  const previewTitleLabel =
    preview.type === 'roadmap'
      ? (() => {
          const rm = LEARNING_ROADMAPS.find((r) => r.id === preview.id);
          return rm ? `${rm.icon} ${isEn ? rm.title_en : rm.title_ko}` : '';
        })()
      : preview.type === 'language'
      ? (() => {
          const tr = CURRICULUM_TRACKS.find((t) => t.id === preview.id);
          return tr ? tr.name.split(' ')[0] : '';
        })()
      : '';

  const pyBasicModule = findCurriculumModuleById('py-basic')?.module;
  const pyBasicCompleted = pyBasicModule ? progressByModule['py-basic'] || 0 : 0;
  const pyBasicTotal = pyBasicModule?.totalLevels || 113;
  const pyBasicPct = Math.min(100, Math.round((pyBasicCompleted / Math.max(1, pyBasicTotal)) * 100));
  const pyBasicNextLvl = nextLevelByModule['py-basic'] || 1;

  const getDifficultyLabel = (diff: CourseModule['difficulty']) => {
    if (diff === '입문') return isEn ? 'Beginner' : '입문';
    if (diff === '중급') return isEn ? 'Intermediate' : '중급';
    if (diff === '심화') return isEn ? 'Advanced' : '심화';
    return diff;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    dragStartRef.current = {
      px: e.clientX,
      py: e.clientY,
      panX: pan.x,
      panY: pan.y,
      moved: false,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = dragStartRef.current;
    if (!st) return;
    const dx = e.clientX - st.px;
    const dy = e.clientY - st.py;
    if (Math.hypot(dx, dy) > 4) st.moved = true;
    setPan({ x: st.panX + dx, y: st.panY + dy });
  };

  const handlePointerUp = () => {
    dragStartRef.current = null;
    setIsDragging(false);
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.1 : -0.1;
    setZoom((z) => Math.max(0.65, Math.min(1.85, Number((z + delta).toFixed(2)))));
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isEn ? 'Learning Roadmap Constellation' : '전체 학습 로드맵 지도'}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1200,
        background: 'rgba(15, 23, 42, 0.52)',
        backdropFilter: 'blur(6px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
      }}
    >
      <style>{`
        @keyframes constellationPulse {
          0% { transform: scale(1); opacity: 0.65; }
          70% { transform: scale(1.36); opacity: 0; }
          100% { transform: scale(1.36); opacity: 0; }
        }
      `}</style>

      <div
        style={{
          width: 'min(1340px, 100%)',
          height: 'min(90vh, 880px)',
          background: '#f8fafc',
          borderRadius: '24px',
          border: '1.5px solid #cbd5e1',
          boxShadow: '0 24px 64px -12px rgba(15, 23, 42, 0.35)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        {/* =================================================================
            1. MODAL TOP BAR — CURRENT ACTIVE CURRICULUM + LEGEND + CLOSE
            ================================================================= */}
        <div
          style={{
            padding: '14px 20px',
            background: '#ffffff',
            borderBottom: '1px solid #e2e8f0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '14px',
            flexWrap: 'wrap',
            flexShrink: 0,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Compass size={20} color="#0284c7" />
              <h2
                style={{
                  margin: 0,
                  fontSize: '1.04rem',
                  fontWeight: 900,
                  color: '#0f172a',
                  letterSpacing: '-0.02em',
                }}
              >
                {isEn ? 'Learning Knowledge Map' : '전체 학습 로드맵 지도'}
              </h2>
            </div>

            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '4px 11px',
                borderRadius: '999px',
                background: '#ecfdf5',
                border: '1px solid #6ee7b7',
                color: '#047857',
                fontSize: '0.75rem',
                fontWeight: 800,
              }}
            >
              <span
                style={{
                  width: '7px',
                  height: '7px',
                  borderRadius: '999px',
                  background: '#10b981',
                }}
              />
              <span>
                {isEn ? 'Active:' : '현재 진행 중:'} {activeCurriculumLabel}
              </span>
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
            {/* Difficulty Ring Legend */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                padding: '5px 12px',
                borderRadius: '999px',
                background: '#f8fafc',
                border: '1px solid #e2e8f0',
                fontSize: '0.73rem',
                fontWeight: 700,
                color: '#475569',
              }}
            >
              {[
                { label: isEn ? 'Beginner' : '입문', color: DIFFICULTY_COLORS['입문'] },
                { label: isEn ? 'Intermediate' : '중급', color: DIFFICULTY_COLORS['중급'] },
                { label: isEn ? 'Advanced' : '심화', color: DIFFICULTY_COLORS['심화'] },
              ].map((item) => (
                <span key={item.label} style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                  <span
                    style={{
                      width: '10px',
                      height: '10px',
                      borderRadius: '999px',
                      border: `2.5px solid ${item.color}`,
                      background: '#ffffff',
                    }}
                  />
                  <span>{item.label}</span>
                </span>
              ))}
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label={isEn ? 'Close map' : '지도 닫기'}
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '10px',
                background: '#f1f5f9',
                border: '1px solid #cbd5e1',
                color: '#334155',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* =================================================================
            2. EXPLORATION FILTER STRIP (PREVIEW ONLY — NEVER MUTATES ACTIVE)
            ================================================================= */}
        <div
          style={{
            padding: '10px 20px',
            background: '#ffffff',
            borderBottom: '1px solid #e2e8f0',
            display: 'flex',
            alignItems: 'center',
            gap: '7px',
            overflowX: 'auto',
            scrollbarWidth: 'none',
            flexShrink: 0,
          }}
        >
          <button
            type="button"
            onClick={() => setPreview({ type: 'all' })}
            style={{
              padding: '6px 12px',
              borderRadius: '999px',
              background: preview.type === 'all' ? '#0f172a' : '#f1f5f9',
              color: preview.type === 'all' ? '#ffffff' : '#334155',
              border: 'none',
              fontSize: '0.76rem',
              fontWeight: 800,
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              flexShrink: 0,
            }}
          >
            {isEn ? `All ${CONSTELLATION_NODES.length}` : `전체 ${CONSTELLATION_NODES.length}개`}
          </button>

          <div style={{ width: '1px', height: '18px', background: '#e2e8f0', flexShrink: 0 }} />

          {LEARNING_ROADMAPS.map((rm) => {
            const isPrev = preview.type === 'roadmap' && preview.id === rm.id;
            const isCurrentActive = activeCurriculumType === 'roadmap' && activeCurriculumId === rm.id;
            return (
              <button
                key={rm.id}
                type="button"
                onClick={() => {
                  setPreview({ type: 'roadmap', id: rm.id });
                  setSelectedNodeId(ROADMAP_HIGHLIGHTS[rm.id]?.defaultNodeId || 'py-basic');
                }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  padding: '6px 12px',
                  borderRadius: '999px',
                  background: isPrev ? `${rm.color}18` : '#ffffff',
                  border: isPrev ? `1.6px solid ${rm.color}` : '1.2px solid #cbd5e1',
                  color: isPrev ? '#0f172a' : '#475569',
                  fontSize: '0.76rem',
                  fontWeight: isPrev ? 800 : 700,
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  flexShrink: 0,
                }}
              >
                <span>{rm.icon}</span>
                <span>{isEn ? rm.title_en : rm.title_ko}</span>
                {isCurrentActive && (
                  <span
                    title={isEn ? 'Currently Active' : '현재 진행 중'}
                    style={{
                      width: '6px',
                      height: '6px',
                      borderRadius: '999px',
                      background: '#10b981',
                    }}
                  />
                )}
              </button>
            );
          })}

          <div style={{ width: '1px', height: '18px', background: '#e2e8f0', flexShrink: 0 }} />

          {/* Language track quick preview chips */}
          {CURRICULUM_TRACKS.map((tr) => {
            const isPrev = preview.type === 'language' && preview.id === tr.id;
            const isCurrentActive = activeCurriculumType === 'language' && activeCurriculumId === tr.id;
            return (
              <button
                key={tr.id}
                type="button"
                onClick={() => {
                  setPreview({ type: 'language', id: tr.id });
                  if (tr.modules[0]) setSelectedNodeId(tr.modules[0].id);
                }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  padding: '5px 10px',
                  borderRadius: '999px',
                  background: isPrev ? `${tr.color}18` : '#f8fafc',
                  border: isPrev ? `1.5px solid ${tr.color}` : '1px solid #e2e8f0',
                  color: isPrev ? '#0f172a' : '#64748b',
                  fontSize: '0.73rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  flexShrink: 0,
                }}
              >
                <LanguageIcon language={tr.id} size={14} />
                <span>{tr.name.split(' ')[0]}</span>
                {isCurrentActive && (
                  <span style={{ width: '6px', height: '6px', borderRadius: '999px', background: '#10b981' }} />
                )}
              </button>
            );
          })}
        </div>

        {/* =================================================================
            3. MAIN INTERACTIVE KNOWLEDGE CONSTELLATION CANVAS (PAN & ZOOM)
            ================================================================= */}
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          onWheel={handleWheel}
          style={{
            position: 'relative',
            flex: 1,
            minHeight: 0,
            background: '#ffffff',
            backgroundImage: 'radial-gradient(#e2e8f0 1px, transparent 1px)',
            backgroundSize: '22px 22px',
            overflow: 'hidden',
            cursor: isDragging ? 'grabbing' : 'grab',
            userSelect: 'none',
          }}
        >
          {/* Transformed Constellation World */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
              transformOrigin: 'center center',
              transition: isDragging ? 'none' : 'transform 0.16s ease-out',
            }}
          >
            <div
              style={{
                position: 'relative',
                width: `${VIEW_W}px`,
                height: `${VIEW_H}px`,
                flexShrink: 0,
              }}
            >
              {/* Faint Concentric Depth Rings (OpenTutorials / Constellation Orientation) */}
              <svg
                width={VIEW_W}
                height={VIEW_H}
                viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
                style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'visible' }}
              >
                <defs>
                  <marker
                    id="const-arrow-active"
                    viewBox="0 0 10 10"
                    refX="8"
                    refY="5"
                    markerWidth="5.5"
                    markerHeight="5.5"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill={accentColor} />
                  </marker>
                  <marker
                    id="const-arrow-muted"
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

                {/* Subtle airy constellation rings */}
                {[145, 275, 420].map((rad) => (
                  <circle
                    key={rad}
                    cx={580}
                    cy={355}
                    r={rad}
                    fill="none"
                    stroke="#e2e8f0"
                    strokeWidth={1}
                    strokeDasharray="4 6"
                    opacity={0.55}
                  />
                ))}

                {/* Muted edges */}
                {CONSTELLATION_EDGES.filter((e) => !highlightedEdges.has(e.id)).map((edge) => (
                  <path
                    key={edge.id}
                    d={getEdgeSvgPath(edge)}
                    fill="none"
                    stroke="#cbd5e1"
                    strokeWidth={1.15}
                    strokeDasharray={edge.dashed ? '4 4' : undefined}
                    opacity={hoveredNodeId || preview.type !== 'all' ? 0.28 : 0.65}
                    markerEnd="url(#const-arrow-muted)"
                  />
                ))}

                {/* Highlighted active edges */}
                {CONSTELLATION_EDGES.filter((e) => highlightedEdges.has(e.id)).map((edge) => (
                  <path
                    key={edge.id}
                    d={getEdgeSvgPath(edge)}
                    fill="none"
                    stroke={preview.type === 'all' && !hoveredNodeId ? '#94a3b8' : accentColor}
                    strokeWidth={preview.type === 'all' && !hoveredNodeId ? 1.25 : 2.15}
                    strokeDasharray={edge.dashed ? '5 4' : undefined}
                    opacity={preview.type === 'all' && !hoveredNodeId ? 0.72 : 0.92}
                    markerEnd={
                      preview.type === 'all' && !hoveredNodeId
                        ? 'url(#const-arrow-muted)'
                        : 'url(#const-arrow-active)'
                    }
                  />
                ))}
              </svg>

              {/* All 39 Circular Icon Nodes (Sized by Hub Weight, Bordered by Difficulty) */}
              {CONSTELLATION_NODES.map((node) => {
                const resolved = findCurriculumModuleById(node.id);
                const mod = resolved?.module;
                const diffColor = mod ? DIFFICULTY_COLORS[mod.difficulty] : '#94a3b8';
                const locked = mod ? Boolean(mod.isLocked) : true;
                const isHighlighted = highlightedNodes.has(node.id);
                const isSelected = selectedNodeId === node.id;
                const isHovered = hoveredNodeId === node.id;
                const isYouAreHere = node.id === 'py-basic';
                const diameter = node.r * 2;
                const iconSize = node.r >= 30 ? 32 : node.r >= 21 ? 22 : 17;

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
                      zIndex: isHovered ? 20 : isSelected ? 15 : isYouAreHere ? 10 : isHighlighted ? 6 : 2,
                      opacity: isHighlighted || isSelected || isYouAreHere ? 1 : 0.24,
                      transition: 'opacity 0.18s ease',
                    }}
                  >
                    {/* Pulse ring on user's current active course */}
                    {isYouAreHere && (
                      <div
                        style={{
                          position: 'absolute',
                          top: 0,
                          width: `${diameter}px`,
                          height: `${diameter}px`,
                          borderRadius: '999px',
                          border: '2.5px solid #10b981',
                          animation: 'constellationPulse 2.4s ease-out infinite',
                          pointerEvents: 'none',
                        }}
                      />
                    )}

                    <button
                      type="button"
                      onMouseEnter={() => setHoveredNodeId(node.id)}
                      onMouseLeave={() => setHoveredNodeId((prev) => (prev === node.id ? null : prev))}
                      onClick={() => {
                        if (dragStartRef.current?.moved) return;
                        setSelectedNodeId(node.id);
                      }}
                      style={{
                        position: 'relative',
                        width: `${diameter}px`,
                        height: `${diameter}px`,
                        borderRadius: '999px',
                        background: '#ffffff',
                        border: isSelected
                          ? `3px solid ${diffColor}`
                          : `${node.r >= 21 ? 2.5 : 2}px solid ${diffColor}`,
                        boxShadow: isSelected
                          ? `0 0 0 5px ${diffColor}28, 0 8px 20px -4px ${diffColor}50`
                          : isHovered
                          ? `0 0 0 4px ${diffColor}20, 0 6px 14px -3px rgba(15, 23, 42, 0.16)`
                          : isYouAreHere
                          ? '0 6px 20px -4px rgba(16, 185, 129, 0.35)'
                          : '0 2px 6px rgba(15, 23, 42, 0.08)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        transform: isHovered || isSelected ? 'scale(1.12)' : 'scale(1)',
                        transition: 'transform 0.15s ease, box-shadow 0.15s ease',
                        padding: 0,
                      }}
                    >
                      <LanguageIcon language={node.iconLang} size={iconSize} />

                      {/* Micro lock badge on locked courses */}
                      {locked && (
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
                            boxShadow: '0 1px 2px rgba(15, 23, 42, 0.15)',
                          }}
                        >
                          <Lock size={8} color="#64748b" />
                        </span>
                      )}

                      {/* Progress pill badge on center active course */}
                      {isYouAreHere && (
                        <span
                          style={{
                            position: 'absolute',
                            top: '-11px',
                            padding: '1px 7px',
                            borderRadius: '999px',
                            background: '#059669',
                            color: '#ffffff',
                            fontSize: '0.62rem',
                            fontWeight: 900,
                            whiteSpace: 'nowrap',
                            boxShadow: '0 2px 6px rgba(5, 150, 105, 0.35)',
                          }}
                        >
                          {pyBasicPct > 0 ? `${pyBasicPct}%` : isEn ? 'HERE' : '내 위치'}
                        </span>
                      )}
                    </button>

                    {/* Light airy label underneath (OpenTutorials style) */}
                    <span
                      style={{
                        marginTop: '4px',
                        padding: isHovered || isSelected ? '1px 6px' : '0px 3px',
                        borderRadius: '5px',
                        background:
                          isHovered || isSelected
                            ? 'rgba(15, 23, 42, 0.88)'
                            : 'rgba(255, 255, 255, 0.86)',
                        color: isHovered || isSelected ? '#ffffff' : '#334155',
                        fontSize: node.r >= 30 ? '0.76rem' : node.r >= 21 ? '0.69rem' : '0.65rem',
                        fontWeight: isHovered || isSelected || node.r >= 21 ? 800 : 600,
                        whiteSpace: 'nowrap',
                        pointerEvents: 'none',
                        lineHeight: 1.25,
                      }}
                    >
                      {isEn ? node.label_en : node.label_ko}
                    </span>

                    {/* Rich Hover Tooltip */}
                    {isHovered && mod && (
                      <div
                        style={{
                          position: 'absolute',
                          bottom: 'calc(100% + 10px)',
                          left: '50%',
                          transform: 'translateX(-50%)',
                          padding: '7px 11px',
                          borderRadius: '10px',
                          background: '#0f172a',
                          color: '#ffffff',
                          fontSize: '0.72rem',
                          fontWeight: 700,
                          whiteSpace: 'nowrap',
                          boxShadow: '0 8px 20px rgba(15, 23, 42, 0.28)',
                          pointerEvents: 'none',
                          zIndex: 30,
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                        }}
                      >
                        <span
                          style={{
                            width: '7px',
                            height: '7px',
                            borderRadius: '999px',
                            background: diffColor,
                          }}
                        />
                        <span>{isEn ? mod.title_en : mod.title_ko}</span>
                        <span style={{ color: '#94a3b8' }}>· {mod.totalLevels}Lv</span>
                      </div>
                    )}
                  </div>
                );
              })}

              {/* 5 Outer Perimeter Goal Badges */}
              {GOAL_NODES.map((goal) => {
                const isGoalOn = highlightedGoals.has(goal.id);
                const isGoalPreviewed = preview.type === 'roadmap' && preview.id === goal.roadmapId;
                return (
                  <button
                    key={goal.id}
                    type="button"
                    onClick={() => {
                      setPreview({ type: 'roadmap', id: goal.roadmapId });
                      setSelectedNodeId(ROADMAP_HIGHLIGHTS[goal.roadmapId]?.defaultNodeId || 'py-basic');
                    }}
                    style={{
                      position: 'absolute',
                      left: `${goal.x}px`,
                      top: `${goal.y}px`,
                      transform: 'translate(-50%, -50%)',
                      padding: '8px 14px',
                      borderRadius: '999px',
                      background: isGoalPreviewed ? goal.color : `${goal.color}14`,
                      border: `2px solid ${goal.color}`,
                      color: isGoalPreviewed ? '#ffffff' : goal.color,
                      boxShadow: isGoalPreviewed
                        ? `0 0 0 5px ${goal.color}25, 0 8px 20px -4px ${goal.color}55`
                        : '0 3px 10px rgba(15, 23, 42, 0.06)',
                      opacity: isGoalOn || preview.type === 'all' ? 1 : 0.34,
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontSize: '0.78rem',
                      fontWeight: 900,
                      whiteSpace: 'nowrap',
                      transition: 'all 0.16s ease',
                      zIndex: isGoalPreviewed ? 12 : 5,
                    }}
                  >
                    <Target size={14} />
                    <span>{isEn ? goal.label_en : goal.label_ko}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Floating Bottom-Left Zoom Controls + Drag Hint */}
          <div
            style={{
              position: 'absolute',
              left: '14px',
              bottom: '14px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              padding: '4px',
              borderRadius: '12px',
              background: 'rgba(255, 255, 255, 0.94)',
              border: '1px solid #cbd5e1',
              boxShadow: '0 4px 12px rgba(15, 23, 42, 0.08)',
              zIndex: 25,
            }}
          >
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.65, Number((z - 0.15).toFixed(2))))}
              aria-label="Zoom out"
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
            <span
              style={{
                fontSize: '0.72rem',
                fontWeight: 800,
                color: '#475569',
                minWidth: '40px',
                textAlign: 'center',
              }}
            >
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.85, Number((z + 0.15).toFixed(2))))}
              aria-label="Zoom in"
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
            <button
              type="button"
              onClick={() => {
                setZoom(1);
                setPan({ x: 0, y: 0 });
              }}
              aria-label="Reset view"
              title={isEn ? 'Reset view' : '화면 초기화'}
              style={{
                width: '28px',
                height: '28px',
                borderRadius: '8px',
                border: 'none',
                borderLeft: '1px solid #e2e8f0',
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

          <div
            style={{
              position: 'absolute',
              right: '14px',
              bottom: '14px',
              padding: '5px 10px',
              borderRadius: '999px',
              background: 'rgba(255, 255, 255, 0.9)',
              border: '1px solid #e2e8f0',
              fontSize: '0.7rem',
              fontWeight: 600,
              color: '#64748b',
              pointerEvents: 'none',
            }}
          >
            {isEn
              ? 'Drag to pan · Scroll to zoom · Hover node to trace links'
              : '드래그 이동 · 휠 확대/축소 · 아이콘에 마우스를 올리면 연결 경로 표시'}
          </div>
        </div>

        {/* =================================================================
            4. MODAL BOTTOM ACTION BAR — PREVIEW DETAIL + EXPLICIT APPLY CTA
            ================================================================= */}
        {activeModuleEntry && (() => {
          const { track, module } = activeModuleEntry;
          const locked = Boolean(module.isLocked);
          const diffColor = DIFFICULTY_COLORS[module.difficulty] || '#10b981';
          const completed = locked ? 0 : progressByModule[module.id] || 0;
          const nextLvl = nextLevelByModule[module.id] || 1;

          return (
            <div
              style={{
                padding: '14px 20px',
                background: '#ffffff',
                borderTop: '1px solid #e2e8f0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '16px',
                flexWrap: 'wrap',
                flexShrink: 0,
              }}
            >
              {/* Left: Selected Course Summary */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: '1 1 360px', minWidth: 0 }}>
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '999px',
                    background: '#ffffff',
                    border: `2.5px solid ${diffColor}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <LanguageIcon language={track.id} size={24} />
                </div>

                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap', marginBottom: '2px' }}>
                    <span
                      style={{
                        padding: '1px 7px',
                        borderRadius: '5px',
                        background: `${diffColor}18`,
                        color: diffColor,
                        fontSize: '0.68rem',
                        fontWeight: 800,
                      }}
                    >
                      {getDifficultyLabel(module.difficulty)}
                    </span>
                    <span style={{ fontSize: '0.71rem', color: '#64748b', fontWeight: 700 }}>
                      {getCategoryName(module.category, isEn)} · {module.totalLevels}
                      {isEn ? 'Lv' : '레벨'}
                    </span>
                    {locked && (
                      <span
                        style={{
                          padding: '1px 7px',
                          borderRadius: '5px',
                          background: '#fffbeb',
                          color: '#b45309',
                          border: '1px solid #fde68a',
                          fontSize: '0.68rem',
                          fontWeight: 800,
                        }}
                      >
                        {isEn ? 'Coming Soon' : '오픈 준비 중'}
                      </span>
                    )}
                  </div>
                  <div
                    style={{
                      fontSize: '0.93rem',
                      fontWeight: 900,
                      color: '#0f172a',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {isEn ? module.title_en : module.title_ko}
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      gap: '5px',
                      flexWrap: 'wrap',
                      marginTop: '4px',
                    }}
                  >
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
                          fontSize: '0.69rem',
                          color: '#475569',
                          fontWeight: 600,
                        }}
                      >
                        <CheckCircle2 size={10} color={locked ? '#94a3b8' : diffColor} />
                        <span>{getSkillName(sk, isEn)}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right: Explicit Separation of "Apply New Curriculum" vs "Start Course" */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', flexShrink: 0 }}>
                {isPreviewDifferentFromActive && (preview.type === 'roadmap' || preview.type === 'language') && (
                  <button
                    type="button"
                    onClick={() => {
                      onApplyCurriculum(preview.type, preview.id);
                      onClose();
                    }}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '10px 16px',
                      borderRadius: '12px',
                      background: accentColor,
                      border: 'none',
                      color: '#ffffff',
                      fontSize: '0.82rem',
                      fontWeight: 800,
                      cursor: 'pointer',
                      boxShadow: `0 4px 14px -2px ${accentColor}55`,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    <Check size={15} strokeWidth={2.8} />
                    <span>
                      {isEn
                        ? `Switch to ${previewTitleLabel}`
                        : `${previewTitleLabel} 커리큘럼으로 변경`}
                    </span>
                  </button>
                )}

                {!locked ? (
                  <Link
                    href={module.practiceUrl}
                    onClick={onClose}
                    style={{
                      textDecoration: 'none',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '10px 16px',
                      borderRadius: '12px',
                      background: isPreviewDifferentFromActive
                        ? '#f0f9ff'
                        : 'linear-gradient(135deg, #059669 0%, #0ea5e9 100%)',
                      border: isPreviewDifferentFromActive ? '1.5px solid #38bdf8' : 'none',
                      color: isPreviewDifferentFromActive ? '#0369a1' : '#ffffff',
                      fontSize: '0.82rem',
                      fontWeight: 800,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    <Play size={13} fill="currentColor" />
                    <span>
                      {completed > 0
                        ? isEn
                          ? `Continue Lv.${nextLvl}`
                          : `Lv.${nextLvl} 바로 학습`
                        : isEn
                        ? 'Start Now'
                        : '바로 학습 시작'}
                    </span>
                    <ArrowRight size={13} />
                  </Link>
                ) : (
                  <Link
                    href={pyBasicModule?.practiceUrl || '/practice/python_basic'}
                    onClick={onClose}
                    style={{
                      textDecoration: 'none',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '10px 14px',
                      borderRadius: '12px',
                      background: '#f8fafc',
                      border: '1.5px solid #cbd5e1',
                      color: '#334155',
                      fontSize: '0.79rem',
                      fontWeight: 800,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    <span>
                      {isEn
                        ? `Start Python Basics (Lv.${pyBasicNextLvl})`
                        : `Python 베이직(Lv.${pyBasicNextLvl})부터 시작`}
                    </span>
                    <ArrowRight size={13} />
                  </Link>
                )}
              </div>
            </div>
          );
        })()}
      </div>
    </div>
  );
}
