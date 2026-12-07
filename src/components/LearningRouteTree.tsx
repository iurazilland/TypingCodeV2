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
  LanguageTrack,
} from '@/lib/curriculum';
import LanguageIcon from '@/components/LanguageIcon';
import { getCategoryName, getSkillName } from '@/lib/curriculumTranslations';

interface TreeCourseNode {
  id: string;
  col: 1 | 2 | 3;
  x: number;
  y: number;
  w: number;
  h: number;
  iconLang: string;
  label_ko: string;
  label_en: string;
  sublabel_ko?: string;
  sublabel_en?: string;
  moduleIds: string[];
  recommendedPrereqNodeId?: string;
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

const CANVAS_W = 940;
const CANVAS_H = 468;

const COURSE_NODES: TreeCourseNode[] = [
  // Col 1: Core Starting Hub
  {
    id: 'py-basic',
    col: 1,
    x: 18,
    y: 184,
    w: 168,
    h: 112,
    iconLang: 'python',
    label_ko: 'Python 베이직',
    label_en: 'Python Basics',
    moduleIds: ['py-basic'],
  },
  // Col 2: Foundation Extensions (5 rows)
  {
    id: 'py-adv',
    col: 2,
    x: 246,
    y: 62,
    w: 184,
    h: 58,
    iconLang: 'python',
    label_ko: 'Python 심화',
    label_en: 'Python Advanced',
    moduleIds: ['py-advanced'],
    recommendedPrereqNodeId: 'py-basic',
  },
  {
    id: 'web-core',
    col: 2,
    x: 246,
    y: 138,
    w: 184,
    h: 58,
    iconLang: 'web',
    label_ko: 'HTML · CSS',
    label_en: 'HTML & CSS',
    moduleIds: ['web-html', 'web-css', 'web-responsive'],
    recommendedPrereqNodeId: 'py-basic',
  },
  {
    id: 'sql-core',
    col: 2,
    x: 246,
    y: 214,
    w: 184,
    h: 58,
    iconLang: 'sql',
    label_ko: 'SQL 기초 · 심화',
    label_en: 'SQL Databases',
    moduleIds: ['sql-basic', 'sql-advanced'],
    recommendedPrereqNodeId: 'py-basic',
  },
  {
    id: 'c-core',
    col: 2,
    x: 246,
    y: 290,
    w: 184,
    h: 58,
    iconLang: 'c',
    label_ko: 'C 기초 · 포인터',
    label_en: 'C & Pointers',
    moduleIds: ['c-basic', 'c-advanced'],
    recommendedPrereqNodeId: 'py-basic',
  },
  {
    id: 'game-core',
    col: 2,
    x: 246,
    y: 366,
    w: 184,
    h: 58,
    iconLang: 'csharp',
    label_ko: 'C# · Swift 기초',
    label_en: 'C# & Swift Basics',
    moduleIds: ['cs-basic', 'swift-basic'],
    recommendedPrereqNodeId: 'py-basic',
  },
  // Col 3: Specialization & Cross-Convergence (5 rows)
  {
    id: 'ai-core',
    col: 3,
    x: 492,
    y: 62,
    w: 204,
    h: 58,
    iconLang: 'python',
    label_ko: '빅데이터 · AI',
    label_en: 'Big Data & AI',
    sublabel_ko: 'NumPy · Pandas · ML',
    sublabel_en: 'NumPy · Pandas · ML',
    moduleIds: ['py-bigdata', 'py-ai'],
    recommendedPrereqNodeId: 'py-adv',
  },
  {
    id: 'js-core',
    col: 3,
    x: 492,
    y: 138,
    w: 204,
    h: 58,
    iconLang: 'javascript',
    label_ko: 'JavaScript · TS · React',
    label_en: 'JS · TypeScript · React',
    sublabel_ko: 'DOM · 비동기 · 컴포넌트',
    sublabel_en: 'DOM · Async · UI',
    moduleIds: ['js-basic', 'js-advanced', 'js-ts', 'js-react'],
    recommendedPrereqNodeId: 'web-core',
  },
  {
    id: 'server-core',
    col: 3,
    x: 492,
    y: 214,
    w: 204,
    h: 58,
    iconLang: 'linux',
    label_ko: 'Linux · API 서버',
    label_en: 'Linux & API Server',
    sublabel_ko: 'Linux · Node · Spring · Go',
    sublabel_en: 'Linux · Node · Spring · Go',
    moduleIds: [
      'linux-basic',
      'linux-shell',
      'linux-admin',
      'js-node',
      'java-basic',
      'java-spring',
      'go-basic',
      'go-backend',
      'go-concurrency',
      'cs-dotnet',
    ],
    recommendedPrereqNodeId: 'sql-core',
  },
  {
    id: 'cs-core',
    col: 3,
    x: 492,
    y: 290,
    w: 204,
    h: 58,
    iconLang: 'cpp',
    label_ko: '자료구조 · C++ · Rust',
    label_en: 'Data Struct · C++ · Rust',
    sublabel_ko: 'STL · Java · 시스템',
    sublabel_en: 'STL · Java · Systems',
    moduleIds: [
      'c-datastruct',
      'cpp-basic',
      'cpp-stl',
      'cpp-modern',
      'java-advanced',
      'rust-basic',
      'rust-advanced',
      'rust-systems',
    ],
    recommendedPrereqNodeId: 'c-core',
  },
  {
    id: 'app-core',
    col: 3,
    x: 492,
    y: 366,
    w: 204,
    h: 58,
    iconLang: 'swift',
    label_ko: 'Unity · SwiftUI · 임베디드',
    label_en: 'Unity · SwiftUI · Embedded',
    sublabel_ko: '게임 · iOS · 아두이노',
    sublabel_en: 'Games · iOS · Arduino',
    moduleIds: ['cs-unity', 'swift-swiftui', 'swift-ios', 'c-arduino'],
    recommendedPrereqNodeId: 'game-core',
  },
];

const GOAL_NODES: TreeGoalNode[] = [
  {
    id: 'goal-ai',
    roadmapId: 'ai-data',
    x: 756,
    y: 67,
    w: 166,
    h: 48,
    label_ko: 'AI · 데이터',
    label_en: 'AI & Data',
    color: '#3b82f6',
  },
  {
    id: 'goal-fe',
    roadmapId: 'frontend',
    x: 756,
    y: 143,
    w: 166,
    h: 48,
    label_ko: '웹 프론트엔드',
    label_en: 'Web Frontend',
    color: '#f97316',
  },
  {
    id: 'goal-be',
    roadmapId: 'backend',
    x: 756,
    y: 219,
    w: 166,
    h: 48,
    label_ko: '백엔드 · 서버',
    label_en: 'Backend & Server',
    color: '#0891b2',
  },
  {
    id: 'goal-cs',
    roadmapId: 'cs-algo',
    x: 756,
    y: 295,
    w: 166,
    h: 48,
    label_ko: '전공 · 코딩테스트',
    label_en: 'CS & Algorithms',
    color: '#6366f1',
  },
  {
    id: 'goal-gm',
    roadmapId: 'game-mobile',
    x: 756,
    y: 371,
    w: 166,
    h: 48,
    label_ko: '게임 · 모바일 앱',
    label_en: 'Games & Mobile',
    color: '#9333ea',
  },
];

const TREE_EDGES: TreeEdge[] = [
  // Col 1 -> Col 2 fan-out from Python Basics
  { id: 'py->py-adv', from: 'py-basic', to: 'py-adv' },
  { id: 'py->web', from: 'py-basic', to: 'web-core' },
  { id: 'py->sql', from: 'py-basic', to: 'sql-core' },
  { id: 'py->c', from: 'py-basic', to: 'c-core' },
  { id: 'py->game', from: 'py-basic', to: 'game-core', dashed: true },

  // Col 2 -> Col 3 main + cross-converging paths
  { id: 'py-adv->ai', from: 'py-adv', to: 'ai-core' },
  { id: 'web->js', from: 'web-core', to: 'js-core' },
  { id: 'js->server', from: 'js-core', to: 'server-core' }, // JS/Node alternative backend path
  { id: 'sql->server', from: 'sql-core', to: 'server-core' },
  { id: 'c->cs', from: 'c-core', to: 'cs-core' },
  { id: 'c->app', from: 'c-core', to: 'app-core' }, // Embedded Arduino convergence
  { id: 'game->app', from: 'game-core', to: 'app-core' },

  // Col 3 -> Outer Goal Badges
  { id: 'ai->goal-ai', from: 'ai-core', to: 'goal-ai' },
  { id: 'js->goal-fe', from: 'js-core', to: 'goal-fe' },
  { id: 'server->goal-be', from: 'server-core', to: 'goal-be' },
  { id: 'cs->goal-cs', from: 'cs-core', to: 'goal-cs' },
  { id: 'cs->goal-gm', from: 'cs-core', to: 'goal-gm', dashed: true }, // C++ engine path
  { id: 'app->goal-gm', from: 'app-core', to: 'goal-gm' },
];

// Multi-path route highlighting per roadmap bundle
const ROADMAP_HIGHLIGHTS: Record<
  string,
  { nodes: string[]; edges: string[]; goalIds: string[]; defaultNodeId: string }
> = {
  starter: {
    nodes: ['py-basic', 'web-core', 'js-core', 'sql-core'],
    edges: ['py->web', 'web->js', 'py->sql'],
    goalIds: [],
    defaultNodeId: 'py-basic',
  },
  'ai-data': {
    nodes: ['py-basic', 'py-adv', 'ai-core'],
    edges: ['py->py-adv', 'py-adv->ai', 'ai->goal-ai'],
    goalIds: ['goal-ai'],
    defaultNodeId: 'py-basic',
  },
  frontend: {
    nodes: ['py-basic', 'web-core', 'js-core'],
    edges: ['py->web', 'web->js', 'js->goal-fe'],
    goalIds: ['goal-fe'],
    defaultNodeId: 'web-core',
  },
  backend: {
    nodes: ['py-basic', 'web-core', 'js-core', 'sql-core', 'server-core'],
    edges: ['py->sql', 'sql->server', 'py->web', 'web->js', 'js->server', 'server->goal-be'],
    goalIds: ['goal-be'],
    defaultNodeId: 'sql-core',
  },
  'cs-algo': {
    nodes: ['py-basic', 'c-core', 'cs-core'],
    edges: ['py->c', 'c->cs', 'cs->goal-cs'],
    goalIds: ['goal-cs'],
    defaultNodeId: 'c-core',
  },
  'game-mobile': {
    nodes: ['py-basic', 'c-core', 'game-core', 'cs-core', 'app-core'],
    edges: ['py->game', 'game->app', 'py->c', 'c->app', 'c->cs', 'cs->goal-gm', 'app->goal-gm'],
    goalIds: ['goal-gm'],
    defaultNodeId: 'game-core',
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
  const [selectedSubModuleId, setSelectedSubModuleId] = useState<string>('');

  // Keep selected node aligned when user switches roadmap bundle
  useEffect(() => {
    const hl = ROADMAP_HIGHLIGHTS[activeRoadmapId] || ROADMAP_HIGHLIGHTS.starter;
    setSelectedNodeId(hl.defaultNodeId);
  }, [activeRoadmapId]);

  const selectedNode = useMemo(
    () => COURSE_NODES.find((n) => n.id === selectedNodeId) || COURSE_NODES[0],
    [selectedNodeId]
  );

  const resolvedModules = useMemo(() => {
    return selectedNode.moduleIds
      .map((id) => findCurriculumModuleById(id))
      .filter((item): item is { track: LanguageTrack; module: CourseModule } => item !== null);
  }, [selectedNode]);

  useEffect(() => {
    if (resolvedModules.length > 0) {
      setSelectedSubModuleId(resolvedModules[0].module.id);
    }
  }, [resolvedModules]);

  const activeModuleEntry = useMemo(() => {
    return (
      resolvedModules.find((m) => m.module.id === selectedSubModuleId) ||
      resolvedModules[0] ||
      null
    );
  }, [resolvedModules, selectedSubModuleId]);

  // Build quick coordinate lookup for all course + goal boxes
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

    // Same-column vertical convergence (e.g. js-core -> server-core in Col 3)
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
    const dx = Math.max(36, (endX - startX) * 0.52);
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
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 248px), 1fr))',
        gap: '18px',
        alignItems: 'start',
      }}
      className="route-tree-layout"
    >
      <style>{`
        @media (min-width: 1080px) {
          .route-tree-layout {
            grid-template-columns: 248px minmax(0, 1fr) !important;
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
            {isEn ? 'Pick a goal to illuminate its route' : '목표를 고르면 경로가 점등돼요'}
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {LEARNING_ROADMAPS.map((rm) => {
            const isSelected = activeRoadmapId === rm.id;
            return (
              <button
                key={rm.id}
                type="button"
                onClick={() => onSelectRoadmap(rm.id)}
                style={{
                  textAlign: 'left',
                  padding: '11px 12px',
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
                    fontSize: '1.2rem',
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
                      fontSize: '0.86rem',
                      fontWeight: 800,
                      color: isSelected ? '#0f172a' : '#1e293b',
                      lineHeight: 1.25,
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {isEn ? rm.title_en : rm.title_ko}
                  </div>
                  <div
                    style={{
                      fontSize: '0.71rem',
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
                {isSelected && (
                  <span
                    style={{
                      width: '8px',
                      height: '8px',
                      borderRadius: '999px',
                      background: rm.color,
                      flexShrink: 0,
                    }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Bottom Segmented View Switch: Tree View / List View */}
        <div
          style={{
            marginTop: '4px',
            paddingTop: '12px',
            borderTop: '1px solid #e2e8f0',
          }}
        >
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
          RIGHT MAIN COLUMN — FAN-OUT TREE CANVAS + BOTTOM DOCKED ACTION BAR
          ===================================================================== */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', minWidth: 0 }}>
        {/* 1. Interactive 4-Column Fan-Out Tree Canvas */}
        <div
          style={{
            background: '#ffffff',
            backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)',
            backgroundSize: '18px 18px',
            borderRadius: '22px',
            border: '1.5px solid #cbd5e1',
            boxShadow: '0 6px 20px -4px rgba(15, 23, 42, 0.05)',
            padding: '14px 16px 12px',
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
            {/* Subtle Top Column Headers */}
            {[
              { x: 18, w: 168, ko: 'STEP 1 · 출발', en: 'STEP 1 · START' },
              { x: 246, w: 184, ko: 'STEP 2 · 기초 확장', en: 'STEP 2 · EXPAND' },
              { x: 492, w: 204, ko: 'STEP 3 · 심화 연결', en: 'STEP 3 · SPECIALIZE' },
              { x: 756, w: 166, ko: 'GOAL · 최종 목표', en: 'GOAL · TARGET' },
            ].map((col) => (
              <div
                key={col.ko}
                style={{
                  position: 'absolute',
                  left: `${col.x}px`,
                  top: '8px',
                  width: `${col.w}px`,
                  textAlign: 'center',
                  padding: '5px 8px',
                  borderRadius: '10px',
                  background: 'rgba(241, 245, 249, 0.92)',
                  border: '1px solid #e2e8f0',
                  fontSize: '0.73rem',
                  fontWeight: 800,
                  color: '#475569',
                  letterSpacing: '0.02em',
                }}
              >
                {isEn ? col.en : col.ko}
              </div>
            ))}

            {/* Native SVG Cubic Bezier Connector Layer */}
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
                  markerWidth="5.5"
                  markerHeight="5.5"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill={activeAccent} />
                </marker>
                <marker
                  id="arrow-muted"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="5"
                  markerHeight="5"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 2 L 8 5 L 0 8 z" fill="#cbd5e1" />
                </marker>
              </defs>

              {/* Render muted edges first so active edges always sit cleanly on top */}
              {TREE_EDGES.filter((e) => !activeSetEdges.has(e.id)).map((edge) => (
                <path
                  key={edge.id}
                  d={getEdgePath(edge)}
                  fill="none"
                  stroke="#cbd5e1"
                  strokeWidth={1.75}
                  strokeDasharray={edge.dashed ? '5 4' : undefined}
                  opacity={0.62}
                  markerEnd="url(#arrow-muted)"
                />
              ))}

              {TREE_EDGES.filter((e) => activeSetEdges.has(e.id)).map((edge) => (
                <g key={edge.id}>
                  {/* Soft ambient glow */}
                  <path
                    d={getEdgePath(edge)}
                    fill="none"
                    stroke={activeAccent}
                    strokeWidth={7}
                    opacity={0.16}
                    strokeLinecap="round"
                  />
                  {/* Crisp foreground curve */}
                  <path
                    d={getEdgePath(edge)}
                    fill="none"
                    stroke={activeAccent}
                    strokeWidth={2.75}
                    strokeDasharray={edge.dashed ? '6 4' : undefined}
                    strokeLinecap="round"
                    markerEnd="url(#arrow-active)"
                    style={{ transition: 'stroke 0.2s ease' }}
                  />
                </g>
              ))}
            </svg>

            {/* Inner Individual Course Node Cards */}
            {COURSE_NODES.map((node) => {
              const isHighlighted = activeSetNodes.has(node.id);
              const isFocused = selectedNodeId === node.id;
              const isCenterHub = node.id === 'py-basic';
              const nodeMods = node.moduleIds
                .map((id) => findCurriculumModuleById(id)?.module)
                .filter((m): m is CourseModule => Boolean(m));
              const hasOpen = nodeMods.some((m) => !m.isLocked);
              const totalLv = nodeMods.reduce((sum, m) => sum + m.totalLevels, 0);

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
                    borderRadius: isCenterHub ? '18px' : '14px',
                    background: isFocused
                      ? '#ffffff'
                      : isHighlighted
                      ? '#ffffff'
                      : '#f8fafc',
                    border: isFocused
                      ? `2.5px solid ${activeAccent}`
                      : isHighlighted
                      ? `2px solid ${activeAccent}`
                      : '1.5px solid #cbd5e1',
                    boxShadow: isFocused
                      ? `0 0 0 4px ${activeAccent}22, 0 8px 20px -4px ${activeAccent}35`
                      : isHighlighted
                      ? `0 6px 16px -4px ${activeAccent}2a`
                      : '0 2px 6px rgba(15, 23, 42, 0.04)',
                    opacity: isHighlighted || isFocused ? 1 : 0.42,
                    cursor: 'pointer',
                    padding: isCenterHub ? '12px 14px' : '8px 12px',
                    display: 'flex',
                    flexDirection: isCenterHub ? 'column' : 'row',
                    alignItems: 'center',
                    justifyContent: isCenterHub ? 'center' : 'flex-start',
                    gap: isCenterHub ? '6px' : '10px',
                    textAlign: isCenterHub ? 'center' : 'left',
                    transition: 'all 0.18s ease',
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
                          fontSize: '0.67rem',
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
                      <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                        <LanguageIcon language="python" size={24} />
                        <span
                          style={{
                            fontSize: '0.92rem',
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
                            fontSize: '0.68rem',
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
                      <div
                        style={{
                          width: '32px',
                          height: '32px',
                          borderRadius: '10px',
                          background: isHighlighted ? `${activeAccent}12` : '#f1f5f9',
                          border: `1px solid ${isHighlighted ? `${activeAccent}35` : '#e2e8f0'}`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        <LanguageIcon language={node.iconLang} size={20} />
                      </div>
                      <div style={{ minWidth: 0, flex: 1 }}>
                        <div
                          style={{
                            fontSize: '0.82rem',
                            fontWeight: 800,
                            color: '#0f172a',
                            lineHeight: 1.2,
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                          }}
                        >
                          {isEn ? node.label_en : node.label_ko}
                        </div>
                        <div
                          style={{
                            fontSize: '0.68rem',
                            color: '#64748b',
                            fontWeight: 600,
                            marginTop: '2px',
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                          }}
                        >
                          {node.sublabel_ko
                            ? isEn
                              ? node.sublabel_en
                              : node.sublabel_ko
                            : `${totalLv}Lv`}
                        </div>
                      </div>
                      {!hasOpen && <Lock size={13} color="#94a3b8" style={{ flexShrink: 0 }} />}
                    </>
                  )}
                </button>
              );
            })}

            {/* Outer Perimeter Goal Badges (Col 4) */}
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
                    opacity: isGoalActive || isStarterOverview ? 1 : 0.45,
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

        {/* 2. Bottom Docked Selected-Course Action Bar (Zero Floating Overlap) */}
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
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
              }}
            >
              {/* Sub-module pills when a grouped node holds multiple real modules */}
              {resolvedModules.length > 1 && (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    flexWrap: 'wrap',
                    paddingBottom: '10px',
                    borderBottom: '1px solid #f1f5f9',
                  }}
                >
                  <span
                    style={{
                      fontSize: '0.72rem',
                      fontWeight: 800,
                      color: '#64748b',
                      marginRight: '4px',
                    }}
                  >
                    {isEn ? 'Courses in this step:' : '세부 과정 선택:'}
                  </span>
                  {resolvedModules.map((entry) => {
                    const isSubActive = entry.module.id === module.id;
                    return (
                      <button
                        key={entry.module.id}
                        type="button"
                        onClick={() => setSelectedSubModuleId(entry.module.id)}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '5px',
                          padding: '4px 10px',
                          borderRadius: '999px',
                          background: isSubActive ? `${activeAccent}18` : '#f8fafc',
                          border: isSubActive
                            ? `1.5px solid ${activeAccent}`
                            : '1px solid #e2e8f0',
                          color: isSubActive ? '#0f172a' : '#475569',
                          fontSize: '0.74rem',
                          fontWeight: isSubActive ? 800 : 600,
                          cursor: 'pointer',
                        }}
                      >
                        <LanguageIcon language={entry.track.id} size={14} />
                        <span>{getCategoryName(entry.module.category, isEn)}</span>
                        <span style={{ opacity: 0.65 }}>{entry.module.totalLevels}Lv</span>
                      </button>
                    );
                  })}
                </div>
              )}

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '20px',
                  flexWrap: 'wrap',
                }}
              >
                {/* Left: Course Icon + Metadata + Description + Skills */}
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
                        {module.totalLevels}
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
                      {module.skills.slice(0, 3).map((sk, idx) => (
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

                {/* Right: Progress + CTA (Unlocked) OR Coming Soon + Prereq CTA (Locked) */}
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
