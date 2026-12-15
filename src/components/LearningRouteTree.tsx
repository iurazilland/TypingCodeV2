'use client';

import React, { useMemo, useState, useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import {
  Box,
  ChevronDown,
  Cpu,
  Crown,
  GitBranch,
  GitPullRequest,
  Globe,
  Layers,
  List,
  Lock,
  Minus,
  Package,
  Plus,
  RotateCcw,
  Volume2,
  VolumeX,
  Wind,
  X,
  Zap,
} from 'lucide-react';
import {
  DIFFICULTY_COLORS,
  findCurriculumModuleById,
  CourseModule,
} from '@/lib/curriculum';
import LanguageIcon from '@/components/LanguageIcon';

interface WorldNode {
  id: string; // 1:1 with CourseModule.id (all 49 buildable modules)
  x: number;
  y: number;
  r: number;
  lang: string;
  customIcon?: 'npm' | 'http' | 'tailwind' | 'nextjs' | 'fastapi' | 'git' | 'github' | 'docker' | 'algo';
  label_ko: string;
  label_en: string;
  short_ko: string;
  short_en: string;
}

type CurriculumGroupKey = 'start' | 'web' | 'backend' | 'tech';

interface RecommendedLine {
  id: string;
  group: CurriculumGroupKey;
  roadmapId: string;
  icon: string;
  color: string;
  label_ko: string;
  label_en: string;
  nodeIds: string[];
  pairs?: [string, string][]; // Optional explicit edge pairs; defaults to consecutive chain along nodeIds
}

interface WorldEdge {
  id: string;
  from: string;
  to: string;
}

const WORLD_W = 2680;
const WORLD_H = 1760;
const START_ZOOM = 2.0;
const FULL_ZOOM = 0.5;

const CURRICULUM_GROUPS: { key: CurriculumGroupKey; label_ko: string; label_en: string }[] = [
  { key: 'start', label_ko: '입문 · AI · 데이터', label_en: 'Start & AI / Data' },
  { key: 'web', label_ko: '웹 프론트엔드', label_en: 'Web Frontend' },
  { key: 'backend', label_ko: '백엔드 서버 (언어별)', label_en: 'Backend Server' },
  { key: 'tech', label_ko: '인프라 · 시스템 · 게임 · 모바일', label_en: 'Infra / Systems / Game / Mobile' },
];

const LANGUAGE_FILTER_OPTIONS: { id: string; label_ko: string; label_en: string; color: string }[] = [
  { id: 'python', label_ko: 'Python', label_en: 'Python', color: '#3b82f6' },
  { id: 'web', label_ko: 'HTML · CSS', label_en: 'HTML & CSS', color: '#f97316' },
  { id: 'javascript', label_ko: 'JavaScript', label_en: 'JavaScript', color: '#eab308' },
  { id: 'c', label_ko: 'C', label_en: 'C', color: '#818cf8' },
  { id: 'java', label_ko: 'Java', label_en: 'Java', color: '#ef4444' },
  { id: 'sql', label_ko: 'SQL', label_en: 'SQL', color: '#10b981' },
  { id: 'linux', label_ko: 'Linux · Git', label_en: 'Linux & Git', color: '#0ea5e9' },
  { id: 'cpp', label_ko: 'C++', label_en: 'C++', color: '#6366f1' },
  { id: 'csharp', label_ko: 'C# · Unity', label_en: 'C# & Unity', color: '#a855f7' },
  { id: 'go', label_ko: 'Go', label_en: 'Go', color: '#06b6d4' },
  { id: 'rust', label_ko: 'Rust', label_en: 'Rust', color: '#f59e0b' },
  { id: 'swift', label_ko: 'Swift', label_en: 'Swift', color: '#ec4899' },
];

// Detailed Recommended Curriculum Routes (14 routes grouped by domain)
const RECOMMENDED_LINES: RecommendedLine[] = [
  {
    id: 'starter',
    group: 'start',
    roadmapId: 'starter',
    icon: '🌱',
    color: '#10b981',
    label_ko: '코딩 첫걸음',
    label_en: 'First Steps',
    nodeIds: ['py-basic', 'sql-basic', 'web-html', 'js-basic', 'c-basic', 'linux-basic'],
    pairs: [
      ['py-basic', 'sql-basic'],
      ['py-basic', 'web-html'],
      ['py-basic', 'js-basic'],
      ['py-basic', 'c-basic'],
      ['py-basic', 'linux-basic'],
    ],
  },
  {
    id: 'data',
    group: 'start',
    roadmapId: 'ai-data',
    icon: '📊',
    color: '#34d399',
    label_ko: '데이터 분석',
    label_en: 'Data Analytics',
    nodeIds: ['py-basic', 'sql-basic', 'sql-advanced', 'py-bigdata'],
    pairs: [
      ['py-basic', 'sql-basic'],
      ['sql-basic', 'sql-advanced'],
      ['py-basic', 'py-bigdata'],
      ['sql-basic', 'py-bigdata'],
    ],
  },
  {
    id: 'ai-data',
    group: 'start',
    roadmapId: 'ai-data',
    icon: '🤖',
    color: '#60a5fa',
    label_ko: 'AI · 딥러닝',
    label_en: 'AI & Deep Learning',
    nodeIds: ['py-basic', 'py-bigdata', 'py-ai', 'py-deeplearning'],
    pairs: [
      ['py-basic', 'py-bigdata'],
      ['py-bigdata', 'py-ai'],
      ['py-ai', 'py-deeplearning'],
    ],
  },
  {
    id: 'web-ui',
    group: 'web',
    roadmapId: 'frontend',
    icon: '🎨',
    color: '#fb923c',
    label_ko: '웹 퍼블리싱 · UI',
    label_en: 'Web UI & Styling',
    nodeIds: ['web-html', 'web-css', 'web-tailwind', 'web-responsive'],
    pairs: [
      ['web-html', 'web-css'],
      ['web-css', 'web-tailwind'],
      ['web-tailwind', 'web-responsive'],
    ],
  },
  {
    id: 'frontend',
    group: 'web',
    roadmapId: 'frontend',
    icon: '⚛️',
    color: '#f97316',
    label_ko: '프론트엔드 · 풀스택',
    label_en: 'Frontend & Fullstack',
    nodeIds: ['web-html', 'web-css', 'js-basic', 'web-interactive', 'js-npm', 'js-advanced', 'js-ts', 'js-react', 'js-nextjs'],
    pairs: [
      ['web-html', 'web-css'],
      ['web-css', 'js-basic'],
      ['js-basic', 'web-interactive'],
      ['js-basic', 'js-npm'],
      ['js-npm', 'js-advanced'],
      ['js-advanced', 'js-ts'],
      ['js-ts', 'js-react'],
      ['js-react', 'js-nextjs'],
    ],
  },
  {
    id: 'be-python',
    group: 'backend',
    roadmapId: 'backend',
    icon: '🐍',
    color: '#38bdf8',
    label_ko: 'Python 백엔드',
    label_en: 'Python Backend',
    nodeIds: ['py-basic', 'py-advanced', 'sql-basic', 'sql-advanced', 'web-http', 'py-fastapi'],
    pairs: [
      ['py-basic', 'py-advanced'],
      ['py-advanced', 'py-fastapi'],
      ['sql-basic', 'sql-advanced'],
      ['sql-advanced', 'py-fastapi'],
      ['web-http', 'py-fastapi'],
    ],
  },
  {
    id: 'be-java',
    group: 'backend',
    roadmapId: 'backend',
    icon: '☕',
    color: '#f87171',
    label_ko: 'Java · Spring 백엔드',
    label_en: 'Java & Spring',
    nodeIds: ['java-basic', 'java-advanced', 'sql-basic', 'sql-advanced', 'java-spring'],
    pairs: [
      ['java-basic', 'java-advanced'],
      ['java-advanced', 'java-spring'],
      ['sql-basic', 'sql-advanced'],
      ['sql-advanced', 'java-spring'],
    ],
  },
  {
    id: 'be-node',
    group: 'backend',
    roadmapId: 'backend',
    icon: '🟢',
    color: '#4ade80',
    label_ko: 'Node.js 백엔드',
    label_en: 'Node.js Backend',
    nodeIds: ['js-basic', 'js-npm', 'js-advanced', 'web-http', 'js-node', 'js-nextjs'],
    pairs: [
      ['js-basic', 'js-npm'],
      ['js-npm', 'js-advanced'],
      ['web-http', 'js-node'],
      ['js-node', 'js-nextjs'],
    ],
  },
  {
    id: 'be-go',
    group: 'backend',
    roadmapId: 'backend',
    icon: '🐹',
    color: '#22d3ee',
    label_ko: 'Go 백엔드',
    label_en: 'Go Backend',
    nodeIds: ['go-basic', 'go-backend', 'go-concurrency', 'sql-basic', 'sql-advanced'],
    pairs: [
      ['go-basic', 'go-backend'],
      ['go-backend', 'go-concurrency'],
      ['sql-basic', 'sql-advanced'],
      ['sql-advanced', 'go-backend'],
    ],
  },
  {
    id: 'devops',
    group: 'tech',
    roadmapId: 'backend',
    icon: '🐳',
    color: '#0ea5e9',
    label_ko: 'DevOps · 인프라',
    label_en: 'DevOps & Infra',
    nodeIds: ['linux-basic', 'linux-shell', 'linux-admin', 'linux-git', 'linux-github', 'linux-docker'],
    pairs: [
      ['linux-basic', 'linux-shell'],
      ['linux-shell', 'linux-admin'],
      ['linux-admin', 'linux-docker'],
      ['linux-basic', 'linux-git'],
      ['linux-git', 'linux-github'],
      ['linux-github', 'linux-docker'],
    ],
  },
  {
    id: 'cs-algo',
    group: 'tech',
    roadmapId: 'cs-algo',
    icon: '🎓',
    color: '#818cf8',
    label_ko: '알고리즘 · 시스템',
    label_en: 'CS & Systems',
    nodeIds: ['c-basic', 'c-datastruct', 'py-algo', 'cpp-basic', 'cpp-stl', 'cpp-modern', 'rust-basic', 'rust-advanced', 'rust-systems'],
    pairs: [
      ['c-basic', 'c-datastruct'],
      ['c-datastruct', 'py-algo'],
      ['c-basic', 'cpp-basic'],
      ['cpp-basic', 'cpp-stl'],
      ['cpp-stl', 'cpp-modern'],
      ['c-basic', 'rust-basic'],
      ['rust-basic', 'rust-advanced'],
      ['rust-advanced', 'rust-systems'],
    ],
  },
  {
    id: 'game',
    group: 'tech',
    roadmapId: 'game-mobile',
    icon: '🎮',
    color: '#c084fc',
    label_ko: '게임 개발',
    label_en: 'Game Dev',
    nodeIds: ['c-basic', 'cs-basic', 'cs-unity', 'cs-dotnet', 'cpp-basic', 'cpp-stl', 'cpp-modern'],
    pairs: [
      ['c-basic', 'cs-basic'],
      ['cs-basic', 'cs-unity'],
      ['cs-basic', 'cs-dotnet'],
      ['c-basic', 'cpp-basic'],
      ['cpp-basic', 'cpp-stl'],
      ['cpp-stl', 'cpp-modern'],
    ],
  },
  {
    id: 'ios',
    group: 'tech',
    roadmapId: 'game-mobile',
    icon: '📱',
    color: '#ec4899',
    label_ko: 'iOS 앱 개발',
    label_en: 'iOS App Dev',
    nodeIds: ['c-basic', 'swift-basic', 'swift-swiftui', 'swift-ios'],
    pairs: [
      ['c-basic', 'swift-basic'],
      ['swift-basic', 'swift-swiftui'],
      ['swift-swiftui', 'swift-ios'],
    ],
  },
  {
    id: 'iot',
    group: 'tech',
    roadmapId: 'game-mobile',
    icon: '🔌',
    color: '#f59e0b',
    label_ko: '아두이노 IoT',
    label_en: 'Arduino IoT',
    nodeIds: ['c-basic', 'c-arduino'],
    pairs: [
      ['c-basic', 'c-arduino'],
    ],
  },
];

// All 49 buildable curriculum courses mapped 1:1 with src/lib/curriculum.ts
// Mathematically verified planar constellation: 0 edge-edge crossings, 0 Bezier collisions, 130px+ min clearance
const WORLD_NODES: WorldNode[] = [
  // Center Starter Hub
  {
    id: 'py-basic', x: 1340, y: 880, r: 38, lang: 'python',
    label_ko: 'Python 베이직', label_en: 'Python Basics',
    short_ko: '입출력·제어문·자료구조·함수·클래스 기초 완주',
    short_en: 'Core Python syntax, control flow, collections & OOP',
  },

  // --- 1. Top (12:00): AI & Data ---
  {
    id: 'py-bigdata', x: 1340, y: 625, r: 21, lang: 'python',
    label_ko: 'Python 빅데이터', label_en: 'Big Data',
    short_ko: 'NumPy 행렬 연산과 Pandas 데이터 분석·정제',
    short_en: 'NumPy arrays and Pandas DataFrame analytics',
  },
  {
    id: 'py-ai', x: 1340, y: 415, r: 21, lang: 'python',
    label_ko: 'AI · 머신러닝', label_en: 'AI & ML',
    short_ko: '텐서·선형 회귀·경사하강법과 신경망 기초',
    short_en: 'Tensors, regression, gradient descent & neural nets',
  },
  {
    id: 'py-deeplearning', x: 1340, y: 215, r: 21, lang: 'python',
    label_ko: '딥러닝 심화', label_en: 'Deep Learning',
    short_ko: '역전파·옵티마이저·CNN·Attention 심화 신경망 구현',
    short_en: 'Backprop, optimizers, CNN & Attention deep nets',
  },

  // --- 2. Upper-Right (1:00–3:30): Backend & Server (SQL -> SQL Adv -> Py Adv -> HTTP -> FastAPI + Java + Go + Node) ---
  {
    id: 'sql-basic', x: 1585, y: 600, r: 23, lang: 'sql',
    label_ko: 'SQL 베이직', label_en: 'SQL Basics',
    short_ko: 'SELECT·WHERE·정렬로 데이터베이스 핵심 조회',
    short_en: 'Query, filter, and sort relational data',
  },
  {
    id: 'sql-advanced', x: 1845, y: 520, r: 19, lang: 'sql',
    label_ko: 'SQL 심화·조인', label_en: 'SQL Joins',
    short_ko: '다중 테이블 JOIN과 서브쿼리·집계 분석',
    short_en: 'Multi-table JOINs, subqueries, and aggregations',
  },
  {
    id: 'java-basic', x: 1775, y: 295, r: 21, lang: 'java',
    label_ko: 'Java 베이직', label_en: 'Java Basics',
    short_ko: '강력한 정적 타입과 클래스 기반 객체지향 기초',
    short_en: 'Strongly typed classes and Java OOP foundations',
  },
  {
    id: 'java-advanced', x: 2025, y: 255, r: 19, lang: 'java',
    label_ko: 'Java 심화', label_en: 'Java Adv',
    short_ko: '제네릭·컬렉션 프레임워크와 스트림 데이터 처리',
    short_en: 'Generics, Collections, and Stream processing',
  },
  {
    id: 'java-spring', x: 2185, y: 415, r: 19, lang: 'java',
    label_ko: 'Java Spring', label_en: 'Java Spring',
    short_ko: 'DI와 REST 컨트롤러 기반 실무 백엔드 서버',
    short_en: 'Enterprise REST backends with Spring Boot',
  },
  {
    id: 'go-basic', x: 2375, y: 335, r: 20, lang: 'go',
    label_ko: 'Go 베이직', label_en: 'Go Basics',
    short_ko: '간결하고 빠른 클라우드 시대 백엔드 언어 기초',
    short_en: 'Fast, clean cloud-native Go fundamentals',
  },
  {
    id: 'go-backend', x: 2395, y: 560, r: 19, lang: 'go',
    label_ko: 'Go 백엔드 API', label_en: 'Go Backend',
    short_ko: '표준 net/http로 초경량 고성능 웹 API 구현',
    short_en: 'Lightweight web APIs with standard net/http',
  },
  {
    id: 'go-concurrency', x: 2545, y: 740, r: 18, lang: 'go',
    label_ko: 'Go 동시성', label_en: 'Go Concurrency',
    short_ko: '고루틴과 채널로 대용량 병렬 처리 제어',
    short_en: 'Concurrent pipelines with Goroutines & Channels',
  },
  {
    id: 'py-advanced', x: 1650, y: 755, r: 20, lang: 'python',
    label_ko: 'Python 어드밴스', label_en: 'Python Adv',
    short_ko: '데코레이터·제너레이터·심화 OOP 아키텍처',
    short_en: 'Decorators, generators, and modular OOP design',
  },
  {
    id: 'web-http', x: 1930, y: 845, r: 21, lang: 'web', customIcon: 'http',
    label_ko: 'HTTP · REST API', label_en: 'HTTP & REST',
    short_ko: 'GET/POST·상태코드·JSON 프론트-백엔드 통신 원리',
    short_en: 'HTTP methods, status codes, headers, and JSON',
  },
  {
    id: 'py-fastapi', x: 2135, y: 675, r: 19, lang: 'python', customIcon: 'fastapi',
    label_ko: 'FastAPI 서버', label_en: 'FastAPI',
    short_ko: '파이썬 데코레이터 기반 초고속 REST API 서버',
    short_en: 'High-speed Python REST APIs with Pydantic',
  },
  {
    id: 'js-node', x: 2265, y: 895, r: 19, lang: 'javascript',
    label_ko: 'Node.js 서버', label_en: 'Node.js API',
    short_ko: '자바스크립트로 REST API 백엔드 서버 구축',
    short_en: 'Build REST API servers with JavaScript',
  },

  // --- 3. Lower-Right (4:00–5:30): Web Frontend (HTML -> CSS -> JS -> [2 symmetric branches] -> React -> Next.js) ---
  {
    id: 'web-html', x: 1505, y: 1145, r: 23, lang: 'web',
    label_ko: 'HTML5 기초', label_en: 'HTML5',
    short_ko: '시맨틱 태그로 웹 페이지의 뼈대 구성',
    short_en: 'Structure web pages with semantic HTML5 tags',
  },
  {
    id: 'web-css', x: 1630, y: 1295, r: 20, lang: 'web',
    label_ko: 'CSS 레이아웃', label_en: 'CSS Layout',
    short_ko: 'Flexbox·Grid로 모던 웹 화면 배치와 스타일링',
    short_en: 'Modern layouts with Flexbox and CSS Grid',
  },
  {
    id: 'web-interactive', x: 1860, y: 1375, r: 20, lang: 'web',
    label_ko: '웹 인터랙션', label_en: 'Web Interaction',
    short_ko: 'HTML·CSS·JS를 결합해 클릭·입력에 반응하는 동적 UI 완성',
    short_en: 'Combine HTML, CSS & JS into live interactive UI',
  },
  {
    id: 'web-tailwind', x: 2020, y: 1525, r: 18, lang: 'web', customIcon: 'tailwind',
    label_ko: 'Tailwind CSS', label_en: 'Tailwind CSS',
    short_ko: '유틸리티 클래스로 빠르게 모던 웹 UI 조립',
    short_en: 'Rapid utility-first styling with Tailwind CSS',
  },
  {
    id: 'web-responsive', x: 2235, y: 1515, r: 18, lang: 'web',
    label_ko: '반응형 웹 UI', label_en: 'Responsive UI',
    short_ko: '모바일·데스크톱 화면에 반응하는 유동 UI',
    short_en: 'Fluid multi-device UI with media queries',
  },
  {
    id: 'js-basic', x: 1780, y: 1155, r: 23, lang: 'javascript',
    label_ko: 'JS 베이직', label_en: 'JS Basics',
    short_ko: '웹 화면을 움직이는 자바스크립트와 DOM 이벤트',
    short_en: 'Interactive browser logic and DOM events',
  },
  {
    id: 'js-npm', x: 1965, y: 1055, r: 19, lang: 'javascript', customIcon: 'npm',
    label_ko: 'NPM · 패키지', label_en: 'NPM & Packages',
    short_ko: 'package.json·npm install·스크립트 생태계 관리',
    short_en: 'Manage JS dependencies & scripts with NPM',
  },
  {
    id: 'js-advanced', x: 2145, y: 1040, r: 19, lang: 'javascript',
    label_ko: 'JS 비동기·심화', label_en: 'JS Async',
    short_ko: 'Promise·async/await와 Fetch 비동기 통신',
    short_en: 'Promises, async/await, and Fetch APIs',
  },
  {
    id: 'js-ts', x: 2310, y: 1170, r: 19, lang: 'javascript',
    label_ko: 'TypeScript', label_en: 'TypeScript',
    short_ko: '정적 타입과 인터페이스로 견고한 JS 개발',
    short_en: 'Static types and interfaces for scalable JS',
  },
  {
    id: 'js-react', x: 2380, y: 1355, r: 20, lang: 'javascript',
    label_ko: 'React UI', label_en: 'React UI',
    short_ko: '컴포넌트와 Hooks 기반 모던 프론트엔드 앱',
    short_en: 'Component architecture and React state Hooks',
  },
  {
    id: 'js-nextjs', x: 2525, y: 1145, r: 19, lang: 'javascript', customIcon: 'nextjs',
    label_ko: 'Next.js 풀스택', label_en: 'Next.js',
    short_ko: 'App Router·서버 컴포넌트·API 라우트 풀스택 웹',
    short_en: 'Full-stack React with App Router & API routes',
  },

  // --- 4. Bottom (6:30): Game Dev (C -> C# -> Unity / ASP.NET + C++ engine bridge) ---
  {
    id: 'cs-basic', x: 1190, y: 1295, r: 22, lang: 'csharp',
    label_ko: 'C# 베이직', label_en: 'C# Basics',
    short_ko: '프로퍼티·LINQ·객체지향으로 게임과 .NET 입문',
    short_en: 'Clean OOP, properties, and LINQ foundations',
  },
  {
    id: 'cs-unity', x: 1110, y: 1535, r: 20, lang: 'csharp',
    label_ko: 'Unity 게임', label_en: 'Unity Game',
    short_ko: '게임 루프·물리 충돌·캐릭터 제어 스크립팅',
    short_en: 'Unity game loops, physics, and scripting',
  },
  {
    id: 'cs-dotnet', x: 1405, y: 1535, r: 18, lang: 'csharp',
    label_ko: 'ASP.NET Core', label_en: 'ASP.NET Core',
    short_ko: 'C# 기반 고성능 웹·멀티플레이어 게임 서버',
    short_en: 'High-performance C# web & multiplayer game APIs',
  },

  // --- 5. Lower-Left (7:30–9:00): CS · Algorithms · C · C++ · Rust ---
  {
    id: 'c-basic', x: 1005, y: 955, r: 24, lang: 'c',
    label_ko: 'C언어 베이직', label_en: 'C Basics',
    short_ko: 'C 기초 문법부터 포인터·메모리·구조체까지 통합 정복',
    short_en: 'Complete C basics including pointers, structs & memory',
  },
  {
    id: 'c-datastruct', x: 965, y: 1200, r: 19, lang: 'c',
    label_ko: 'C 자료구조', label_en: 'C Data Struct',
    short_ko: '연결 리스트·스택·큐·트리를 포인터로 직접 구현',
    short_en: 'Build linked lists, stacks, queues & trees in C',
  },
  {
    id: 'py-algo', x: 810, y: 1345, r: 22, lang: 'python', customIcon: 'algo',
    label_ko: '알고리즘 핵심', label_en: 'Core Algorithms',
    short_ko: '정렬·이분탐색·DFS/BFS·DP 코딩테스트 핵심 전략',
    short_en: 'Sorting, binary search, DFS/BFS graphs, and DP',
  },
  {
    id: 'cpp-basic', x: 745, y: 1105, r: 21, lang: 'cpp',
    label_ko: 'C++ 베이직', label_en: 'C++ Basics',
    short_ko: 'C 문법 위에 객체지향 클래스와 참조자 확장',
    short_en: 'C++ OOP classes, references, and fast I/O',
  },
  {
    id: 'cpp-stl', x: 485, y: 1295, r: 19, lang: 'cpp',
    label_ko: 'C++ STL', label_en: 'C++ STL',
    short_ko: 'vector·map·우선순위 큐로 코딩테스트 최적화',
    short_en: 'STL containers and algorithms for coding tests',
  },
  {
    id: 'cpp-modern', x: 710, y: 1520, r: 19, lang: 'cpp',
    label_ko: 'Modern C++', label_en: 'Modern C++',
    short_ko: '스마트 포인터·람다·고성능 게임/시스템 설계',
    short_en: 'Smart pointers, lambdas, and modern engines',
  },
  {
    id: 'rust-basic', x: 735, y: 930, r: 20, lang: 'rust',
    label_ko: 'Rust 베이직', label_en: 'Rust Basics',
    short_ko: '안전한 시스템 언어 Rust의 불변성과 패턴 매칭',
    short_en: 'Safe systems syntax, immutability & pattern match',
  },
  {
    id: 'rust-advanced', x: 515, y: 955, r: 18, lang: 'rust',
    label_ko: 'Rust 소유권', label_en: 'Rust Ownership',
    short_ko: '소유권·빌림·라이프타임으로 메모리 안전 보장',
    short_en: 'Compile-time memory safety via Ownership & Borrow',
  },
  {
    id: 'rust-systems', x: 315, y: 1020, r: 18, lang: 'rust',
    label_ko: 'Rust 시스템', label_en: 'Rust Systems',
    short_ko: '트레이트와 무결점 동시성 저수준 시스템 구현',
    short_en: 'Traits and fearless zero-cost concurrency',
  },

  // --- 6. Upper-Left (9:30–10:15): Mobile & Embedded (Arduino + Swift -> SwiftUI -> iOS) ---
  {
    id: 'c-arduino', x: 725, y: 765, r: 19, lang: 'c',
    label_ko: 'C 아두이노', label_en: 'C Arduino',
    short_ko: '센서 입력·핀 입출력·PWM 모터 하드웨어 제어',
    short_en: 'Control sensors, pins, and motors with C',
  },
  {
    id: 'swift-basic', x: 845, y: 630, r: 21, lang: 'swift',
    label_ko: 'Swift 베이직', label_en: 'Swift Basics',
    short_ko: '옵셔널 안전성과 모던 프로토콜 기반 애플 언어',
    short_en: 'Safe optionals and modern Swift foundations',
  },
  {
    id: 'swift-swiftui', x: 620, y: 550, r: 18, lang: 'swift',
    label_ko: 'SwiftUI 화면', label_en: 'SwiftUI',
    short_ko: '선언형 스택 레이아웃과 @State 반응형 iOS UI',
    short_en: 'Declarative stacks and @State reactive UI',
  },
  {
    id: 'swift-ios', x: 420, y: 640, r: 19, lang: 'swift',
    label_ko: 'iOS 앱 설계', label_en: 'iOS MVVM',
    short_ko: 'MVVM 구조와 async/await 비동기 모바일 앱',
    short_en: 'Production MVVM architecture and async/await',
  },

  // --- 7. Top-Left (10:45–11:30): DevOps & Infra (Linux CLI -> [Shell -> Admin] & [Git -> GitHub] -> Docker) ---
  {
    id: 'linux-basic', x: 1100, y: 620, r: 21, lang: 'linux',
    label_ko: '리눅스 CLI', label_en: 'Linux CLI',
    short_ko: '터미널 디렉토리 탐색과 필수 파일 제어 명령어',
    short_en: 'Essential terminal navigation and file commands',
  },
  {
    id: 'linux-shell', x: 870, y: 480, r: 18, lang: 'linux',
    label_ko: '쉘·파이프라인', label_en: 'Shell & Pipe',
    short_ko: 'grep 필터링과 파이프(|)·리다이렉션 데이터 가공',
    short_en: 'Text filtering with grep, pipes, and redirection',
  },
  {
    id: 'linux-admin', x: 680, y: 310, r: 18, lang: 'linux',
    label_ko: '리눅스 시스템', label_en: 'Linux Admin',
    short_ko: '권한(chmod)·프로세스·서버 네트워크 운영 제어',
    short_en: 'Permissions, processes, and server operations',
  },
  {
    id: 'linux-git', x: 1070, y: 390, r: 21, lang: 'linux', customIcon: 'git',
    label_ko: 'Git 기초', label_en: 'Git Basics',
    short_ko: 'init·add·commit·log로 코드 버전 이력 관리',
    short_en: 'Version control basics: init, add, commit & log',
  },
  {
    id: 'linux-github', x: 980, y: 200, r: 19, lang: 'linux', customIcon: 'github',
    label_ko: 'GitHub 협업', label_en: 'GitHub Flow',
    short_ko: '브랜치·병합·push/pull과 팀 Pull Request 협업',
    short_en: 'Branches, merges, remote sync, and PR workflows',
  },
  {
    id: 'linux-docker', x: 780, y: 140, r: 19, lang: 'linux', customIcon: 'docker',
    label_ko: 'Docker 컨테이너', label_en: 'Docker',
    short_ko: 'Dockerfile과 컨테이너 실행으로 어디서나 동일 배포',
    short_en: 'Package and run apps portably with Dockerfile',
  },
];

// Clean, zero-crossing directed career paths across all 49 nodes (55 edges)
const WORLD_EDGES: WorldEdge[] = [
  // Center hub (Python core -> gateway tracks)
  { id: 'py->bigdata', from: 'py-basic', to: 'py-bigdata' },
  { id: 'py->sql', from: 'py-basic', to: 'sql-basic' },
  { id: 'py->py-adv', from: 'py-basic', to: 'py-advanced' },
  { id: 'py->html', from: 'py-basic', to: 'web-html' },
  { id: 'py->js', from: 'py-basic', to: 'js-basic' },
  { id: 'py->c', from: 'py-basic', to: 'c-basic' },
  { id: 'py->linux', from: 'py-basic', to: 'linux-basic' },

  // 1. Top — AI & Data
  { id: 'sql->bigdata', from: 'sql-basic', to: 'py-bigdata' },
  { id: 'bigdata->ai', from: 'py-bigdata', to: 'py-ai' },
  { id: 'ai->dl', from: 'py-ai', to: 'py-deeplearning' },

  // 2. Upper-Right — Backend & Server (SQL + HTTP + FastAPI / Java Spring / Go / Node -> Next.js)
  { id: 'sql->sql-adv', from: 'sql-basic', to: 'sql-advanced' },
  { id: 'sql-adv->fastapi', from: 'sql-advanced', to: 'py-fastapi' },
  { id: 'sql-adv->spring', from: 'sql-advanced', to: 'java-spring' },
  { id: 'sql-adv->go-be', from: 'sql-advanced', to: 'go-backend' },
  { id: 'py-adv->fastapi', from: 'py-advanced', to: 'py-fastapi' },
  { id: 'http->fastapi', from: 'web-http', to: 'py-fastapi' },
  { id: 'http->node', from: 'web-http', to: 'js-node' },
  { id: 'java->java-adv', from: 'java-basic', to: 'java-advanced' },
  { id: 'java-adv->spring', from: 'java-advanced', to: 'java-spring' },
  { id: 'go->go-be', from: 'go-basic', to: 'go-backend' },
  { id: 'go-be->go-conc', from: 'go-backend', to: 'go-concurrency' },

  // 3. Lower-Right — Web Frontend (HTML -> CSS -> JS -> [2 symmetric branches] -> React -> Next.js)
  { id: 'html->css', from: 'web-html', to: 'web-css' },
  { id: 'css->js', from: 'web-css', to: 'js-basic' },
  // Branch 1 (Lower — Web Interaction, Tailwind & Responsive UI)
  { id: 'js->web-inter', from: 'js-basic', to: 'web-interactive' },
  { id: 'web-inter->tailwind', from: 'web-interactive', to: 'web-tailwind' },
  { id: 'tailwind->resp', from: 'web-tailwind', to: 'web-responsive' },
  { id: 'resp->react', from: 'web-responsive', to: 'js-react' },
  // Branch 2 (Upper — NPM, Async JS, TypeScript & Node)
  { id: 'js->npm', from: 'js-basic', to: 'js-npm' },
  { id: 'npm->js-adv', from: 'js-npm', to: 'js-advanced' },
  { id: 'js-adv->ts', from: 'js-advanced', to: 'js-ts' },
  { id: 'js-adv->node', from: 'js-advanced', to: 'js-node' },
  { id: 'ts->react', from: 'js-ts', to: 'js-react' },
  // Convergence into Next.js Full-Stack (Frontend + Backend)
  { id: 'react->nextjs', from: 'js-react', to: 'js-nextjs' },
  { id: 'node->nextjs', from: 'js-node', to: 'js-nextjs' },

  // 4. Bottom — Game Dev (C -> C# -> Unity / ASP.NET)
  { id: 'c->cs', from: 'c-basic', to: 'cs-basic' },
  { id: 'cs->unity', from: 'cs-basic', to: 'cs-unity' },
  { id: 'cs->dotnet', from: 'cs-basic', to: 'cs-dotnet' },

  // 5. Lower-Left — CS · Algorithms · C · C++ · Rust
  { id: 'c->ds', from: 'c-basic', to: 'c-datastruct' },
  { id: 'ds->algo', from: 'c-datastruct', to: 'py-algo' },
  { id: 'c->cpp', from: 'c-basic', to: 'cpp-basic' },
  { id: 'cpp->stl', from: 'cpp-basic', to: 'cpp-stl' },
  { id: 'stl->cpp-mod', from: 'cpp-stl', to: 'cpp-modern' },
  { id: 'c->rust', from: 'c-basic', to: 'rust-basic' },
  { id: 'rust->rust-adv', from: 'rust-basic', to: 'rust-advanced' },
  { id: 'rust-adv->sys', from: 'rust-advanced', to: 'rust-systems' },

  // 6. Upper-Left — Mobile & Embedded
  { id: 'c->arduino', from: 'c-basic', to: 'c-arduino' },
  { id: 'c->swift', from: 'c-basic', to: 'swift-basic' },
  { id: 'swift->swiftui', from: 'swift-basic', to: 'swift-swiftui' },
  { id: 'swiftui->ios', from: 'swift-swiftui', to: 'swift-ios' },

  // 7. Top-Left — DevOps & Infra (Linux CLI -> [Shell -> Admin] & [Git -> GitHub] -> Docker)
  { id: 'linux->shell', from: 'linux-basic', to: 'linux-shell' },
  { id: 'shell->admin', from: 'linux-shell', to: 'linux-admin' },
  { id: 'admin->docker', from: 'linux-admin', to: 'linux-docker' },
  { id: 'linux->git', from: 'linux-basic', to: 'linux-git' },
  { id: 'git->github', from: 'linux-git', to: 'linux-github' },
  { id: 'github->docker', from: 'linux-github', to: 'linux-docker' },
];

function renderNodeIcon(node: WorldNode, size: number) {
  if (!node.customIcon) {
    return <LanguageIcon language={node.lang} size={size} />;
  }
  switch (node.customIcon) {
    case 'npm':
      return <Package size={size} color="#cb3837" strokeWidth={2.2} />;
    case 'http':
      return <Globe size={size} color="#0284c7" strokeWidth={2.2} />;
    case 'tailwind':
      return <Wind size={size} color="#06b6d4" strokeWidth={2.2} />;
    case 'nextjs':
      return <Layers size={size} color="#0f172a" strokeWidth={2.2} />;
    case 'fastapi':
      return <Zap size={size} color="#059669" strokeWidth={2.2} />;
    case 'git':
      return <GitBranch size={size} color="#f05032" strokeWidth={2.2} />;
    case 'github':
      return <GitPullRequest size={size} color="#1e293b" strokeWidth={2.2} />;
    case 'docker':
      return <Box size={size} color="#0ea5e9" strokeWidth={2.2} />;
    case 'algo':
      return <Cpu size={size} color="#6366f1" strokeWidth={2.2} />;
  }
}

// Per-language territory colors — every node projects a continuous Soft-Voronoi color field,
// filling 100% of the map with zero empty gaps while smoothly blending borders between languages.
// 11 distinct, non-overlapping cosmic nebula territory hues around the 360° star-atlas
const ZONE_PALETTE: Record<string, string> = {
  python: '#1d4ed8',     // Deep Sapphire (Center & Top)
  sql: '#0d9488',        // Seafoam Teal (Upper-Right Bridge)
  java: '#d97706',       // Warm Amber (Upper-Right)
  go: '#06b6d4',         // Ice Cyan (Far Upper-Right)
  javascript: '#eab308', // Antique Gold (Mid-Right)
  web: '#fb7185',        // Coral Peach (Lower-Right)
  http: '#64748b',       // Silver Slate (API Bridge)
  csharp: '#a21caf',     // Royal Plum (Bottom-Center)
  c: '#4f46e5',          // Deep Indigo (fuses with C++)
  cpp: '#4338ca',        // Astral Indigo (Bottom-Left)
  rust: '#b91c1c',       // Brick Crimson (Far-Left)
  swift: '#ec4899',      // Nebula Rose-Pink (Mid-Left)
  linux: '#15803d',      // Deep Forest Pine (Top-Left)
};

// Deterministic starfield scattered across the celestial atlas (zero runtime randomness / SSR-safe)
const CELESTIAL_STARS = Array.from({ length: 145 }, (_, i) => {
  const s1 = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
  const s2 = Math.sin(i * 93.989 + 41.17) * 28461.9137;
  const s3 = Math.sin(i * 45.164 + 19.73) * 19384.231;
  const f1 = s1 - Math.floor(s1);
  const f2 = s2 - Math.floor(s2);
  const f3 = s3 - Math.floor(s3);
  return {
    x: Math.round(-360 + f1 * (WORLD_W + 720)),
    y: Math.round(-260 + f2 * (WORLD_H + 520)),
    r: f3 > 0.88 ? 2.1 : f3 > 0.55 ? 1.4 : 0.9,
    opacity: Number((0.28 + f3 * 0.62).toFixed(2)),
    sparkle: i % 11 === 0,
    twinkle: i % 5 === 0,
    delay: `${((i % 9) * 0.55).toFixed(2)}s`,
  };
});

function getStarDiffColor(difficulty: string | undefined): string {
  if (difficulty === '중급') return '#38bdf8';
  if (difficulty === '심화') return '#d8b4fe';
  if (difficulty === '입문') return '#34d399';
  return '#94a3b8';
}

function getNodeZoneKey(node: WorldNode): string {
  if (node.id === 'web-http') return 'http';
  if (node.id === 'py-algo') return 'cpp';
  return ZONE_PALETTE[node.lang] ? node.lang : 'python';
}

// Gapless Soft-Voronoi territory field that hugs actual node positions and fades smoothly outside
const TERRITORY_PAD_X = 240;
const TERRITORY_PAD_Y = 200;
const TERRITORY_SPAN_W = WORLD_W + TERRITORY_PAD_X * 2; // 3160
const TERRITORY_SPAN_H = WORLD_H + TERRITORY_PAD_Y * 2; // 2160
const TERRITORY_COLS = 264;
const TERRITORY_ROWS = 180;

function paintTerritoryField(canvas: HTMLCanvasElement): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const zoneKeys = Object.keys(ZONE_PALETTE);
  const zoneCount = zoneKeys.length;
  const zoneIndexByKey: Record<string, number> = {};
  const zoneR = new Float32Array(zoneCount);
  const zoneG = new Float32Array(zoneCount);
  const zoneB = new Float32Array(zoneCount);
  zoneKeys.forEach((key, idx) => {
    zoneIndexByKey[key] = idx;
    const v = parseInt(ZONE_PALETTE[key].slice(1), 16);
    zoneR[idx] = (v >> 16) & 255;
    zoneG[idx] = (v >> 8) & 255;
    zoneB[idx] = v & 255;
  });

  const nodeCount = WORLD_NODES.length;
  const nodeX = new Float32Array(nodeCount);
  const nodeY = new Float32Array(nodeCount);
  const nodeZone = new Uint8Array(nodeCount);
  const nodeDist = new Float32Array(nodeCount);
  for (let i = 0; i < nodeCount; i++) {
    nodeX[i] = WORLD_NODES[i].x;
    nodeY[i] = WORLD_NODES[i].y;
    nodeZone[i] = zoneIndexByKey[getNodeZoneKey(WORLD_NODES[i])] ?? 0;
  }

  const img = ctx.createImageData(TERRITORY_COLS, TERRITORY_ROWS);
  const data = img.data;
  const minD = new Float32Array(zoneCount);
  const feather = 72; // softer ~145px cosmic nebula blend between neighboring language zones
  const envelopeTau = 94; // smooth-min distance tightly follows real node clusters
  const fadeStart = 110; // seamless coverage everywhere inside the node layout
  const fadeSpan = 190; // ultra-gentle 190px smoothstep fade-out past outer nodes
  const stepX = TERRITORY_SPAN_W / TERRITORY_COLS;
  const stepY = TERRITORY_SPAN_H / TERRITORY_ROWS;

  let p = 0;
  for (let row = 0; row < TERRITORY_ROWS; row++) {
    const wy = -TERRITORY_PAD_Y + (row + 0.5) * stepY;
    for (let col = 0; col < TERRITORY_COLS; col++) {
      const wx = -TERRITORY_PAD_X + (col + 0.5) * stepX;

      minD.fill(1e9);
      let bestD = 1e9;
      for (let i = 0; i < nodeCount; i++) {
        const dx = wx - nodeX[i];
        const dy = wy - nodeY[i];
        const d = Math.sqrt(dx * dx + dy * dy);
        nodeDist[i] = d;
        if (d < bestD) bestD = d;
        const z = nodeZone[i];
        if (d < minD[z]) minD[z] = d;
      }

      // Smooth-min envelope distance follows the exact silhouette of the 47 nodes
      let lseSum = 0;
      for (let i = 0; i < nodeCount; i++) {
        const del = nodeDist[i] - bestD;
        if (del < 660) lseSum += Math.exp(-del / envelopeTau);
      }
      const dSmooth = bestD - envelopeTau * Math.log(lseSum);

      let t = (dSmooth - fadeStart) / fadeSpan;
      if (t >= 1) {
        p += 4;
        continue;
      }
      if (t < 0) t = 0;
      const outerFade = 1 - t * t * (3 - 2 * t);

      let sumW = 0;
      let r = 0;
      let g = 0;
      let b = 0;
      for (let z = 0; z < zoneCount; z++) {
        const delta = minD[z] - bestD;
        if (delta > 360) continue;
        const w = Math.exp(-delta / feather);
        sumW += w;
        r += w * zoneR[z];
        g += w * zoneG[z];
        b += w * zoneB[z];
      }

      const invW = 1 / sumW;
      // Whisper-soft cosmic nebula mist over the deep starfield so stars, white lines & nodes shine first
      const alpha = (0.085 + 0.045 * Math.exp(-bestD / 260)) * outerFade;
      data[p++] = Math.round(r * invW);
      data[p++] = Math.round(g * invW);
      data[p++] = Math.round(b * invW);
      data[p++] = Math.round(alpha * 255);
    }
  }

  ctx.putImageData(img, 0, 0);
}

const TERRITORY_LABELS: { x: number; y: number; ko: string; en: string; color: string }[] = [
  { x: 1340, y: 115, ko: 'PYTHON · AI', en: 'PYTHON · AI', color: '#93c5fd' },
  { x: 1730, y: 455, ko: 'SQL', en: 'SQL', color: '#5eead4' },
  { x: 1995, y: 180, ko: 'JAVA', en: 'JAVA', color: '#fcd34d' },
  { x: 2445, y: 290, ko: 'GO', en: 'GO', color: '#67e8f9' },
  { x: 2375, y: 985, ko: 'JAVASCRIPT', en: 'JAVASCRIPT', color: '#fde047' },
  { x: 1715, y: 1620, ko: 'HTML · CSS', en: 'HTML · CSS', color: '#fda4af' },
  { x: 1245, y: 1620, ko: 'C# · UNITY', en: 'C# · UNITY', color: '#f0abfc' },
  { x: 560, y: 1455, ko: 'C · C++', en: 'C · C++', color: '#a5b4fc' },
  { x: 355, y: 895, ko: 'RUST', en: 'RUST', color: '#fca5a5' },
  { x: 475, y: 460, ko: 'SWIFT', en: 'SWIFT', color: '#f9a8d4' },
  { x: 645, y: 125, ko: 'LINUX · DEVOPS', en: 'LINUX · DEVOPS', color: '#86efac' },
];

export interface QuestWorldMapProps {
  isEn: boolean;
  selectedRoadmapId: string | null;
  currentModuleId?: string;
  progressByModule: Record<string, number>;
  nextLevelByModule: Record<string, number>;
  onSelectRoadmap: (roadmapId: string) => void;
  onSwitchToList: () => void;
}

export default function LearningRouteTree({
  isEn,
  currentModuleId,
  progressByModule,
  nextLevelByModule,
  onSelectRoadmap,
  onSwitchToList,
}: QuestWorldMapProps) {
  const router = useRouter();

  const [view, setView] = useState<{ zoom: number; pan: { x: number; y: number } }>({
    zoom: START_ZOOM,
    pan: { x: 0, y: 0 },
  });
  const { zoom, pan } = view;
  const viewRef = useRef(view);
  const worldRef = useRef<HTMLDivElement>(null);
  const zoomLabelRef = useRef<HTMLSpanElement>(null);
  const rafTransformRef = useRef<number | null>(null);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const dragRef = useRef<{ sx: number; sy: number; px: number; py: number; moved: boolean } | null>(null);
  const wheelTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const hoveredIdRef = useRef<string | null>(hoveredId);
  hoveredIdRef.current = hoveredId;
  const [hoverAnchor, setHoverAnchor] = useState<{ cx: number; top: number; bottom: number } | null>(null);
  const [activeLineId, setActiveLineId] = useState<string | null>('starter');
  const [selectedDiff, setSelectedDiff] = useState<'all' | '입문' | '중급' | '심화'>('all');
  const [selectedLang, setSelectedLang] = useState<string | null>(null);
  const [openPopover, setOpenPopover] = useState<'curriculum' | 'lang' | null>(null);
  const topBarRef = useRef<HTMLDivElement>(null);
  const [showOnboardingHint, setShowOnboardingHint] = useState<boolean>(true);
  const showOnboardingHintRef = useRef<boolean>(showOnboardingHint);
  showOnboardingHintRef.current = showOnboardingHint;

  const applyWorldTransform = useCallback(
    (v: { zoom: number; pan: { x: number; y: number } }, immediate: boolean) => {
      if (worldRef.current) {
        worldRef.current.style.transition = immediate
          ? 'none'
          : 'transform 0.22s cubic-bezier(0.22, 1, 0.36, 1)';
        worldRef.current.style.transform = `translate3d(${v.pan.x}px, ${v.pan.y}px, 0) scale(${v.zoom})`;
      }
      if (zoomLabelRef.current) {
        zoomLabelRef.current.textContent = `${Math.round(v.zoom * 100)}%`;
      }
    },
    []
  );

  const commitView = useCallback(
    (next: { zoom: number; pan: { x: number; y: number } }, immediate = false) => {
      viewRef.current = next;
      applyWorldTransform(next, immediate);
      setView(next);
    },
    [applyWorldTransform]
  );
  const [lockedNotice, setLockedNotice] = useState<string | null>(null);
  const [sfxEnabled, setSfxEnabled] = useState<boolean>(true);
  const noticeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const territoryCanvasRef = useRef<HTMLCanvasElement>(null);
  const hasUserInteractedRef = useRef<boolean>(false);
  const audioCtxRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    if (territoryCanvasRef.current) {
      paintTerritoryField(territoryCanvasRef.current);
    }
  }, []);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('quest_map_sfx');
      if (saved === '0') setSfxEnabled(false);
    } catch {
      // ignore storage errors
    }
  }, []);

  // Zero-dependency native Web Audio micro-SFX (hover tick, tab swish, start chime, locked thud)
  const playTone = (kind: 'hover' | 'tab' | 'start' | 'locked') => {
    if (!sfxEnabled || typeof window === 'undefined') return;
    try {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtxRef.current) audioCtxRef.current = new Ctx();
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        void ctx.resume();
      }
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      if (kind === 'hover') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(660, now);
        osc.frequency.exponentialRampToValueAtTime(860, now + 0.04);
        gain.gain.setValueAtTime(0.024, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
        osc.start(now);
        osc.stop(now + 0.055);
      } else if (kind === 'tab') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(740, now + 0.065);
        gain.gain.setValueAtTime(0.032, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);
        osc.start(now);
        osc.stop(now + 0.085);
      } else if (kind === 'start') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(783.99, now + 0.065);
        gain.gain.setValueAtTime(0.042, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.17);
        osc.start(now);
        osc.stop(now + 0.18);
      } else {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(210, now);
        osc.frequency.exponentialRampToValueAtTime(155, now + 0.08);
        gain.gain.setValueAtTime(0.03, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
        osc.start(now);
        osc.stop(now + 0.095);
      }
    } catch {
      // Ignore autoplay restrictions before first user gesture
    }
  };

  const toggleSfx = () => {
    setSfxEnabled((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('quest_map_sfx', next ? '1' : '0');
      } catch {
        // ignore
      }
      return next;
    });
  };

  useEffect(() => {
    return () => {
      if (noticeTimerRef.current) clearTimeout(noticeTimerRef.current);
      if (wheelTimerRef.current) clearTimeout(wheelTimerRef.current);
      if (rafTransformRef.current !== null) cancelAnimationFrame(rafTransformRef.current);
    };
  }, []);

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      hasUserInteractedRef.current = true;
      if (hoveredIdRef.current !== null) setHoveredId(null);
      if (showOnboardingHintRef.current) setShowOnboardingHint(false);

      // Zoom anchored to the exact mouse cursor coordinate relative to viewport center
      const rect = el.getBoundingClientRect();
      const anchorX = e.clientX - (rect.left + rect.width / 2);
      const anchorY = e.clientY - (rect.top + rect.height / 2);
      const factor = e.deltaY < 0 ? 1.12 : 1 / 1.12;

      const prev = viewRef.current;
      const nextZoom = Math.max(0.36, Math.min(2.4, Number((prev.zoom * factor).toFixed(4))));
      const ratio = nextZoom / prev.zoom;
      viewRef.current = {
        zoom: nextZoom,
        pan: {
          x: anchorX - ratio * (anchorX - prev.pan.x),
          y: anchorY - ratio * (anchorY - prev.pan.y),
        },
      };

      if (rafTransformRef.current === null) {
        rafTransformRef.current = requestAnimationFrame(() => {
          rafTransformRef.current = null;
          applyWorldTransform(viewRef.current, true);
        });
      }

      if (wheelTimerRef.current) clearTimeout(wheelTimerRef.current);
      wheelTimerRef.current = setTimeout(() => {
        wheelTimerRef.current = null;
        commitView({ ...viewRef.current }, false);
      }, 140);
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [applyWorldTransform, commitView]);

  const zoomAroundViewportCenter = (factor: number) => {
    hasUserInteractedRef.current = true;
    if (hoveredIdRef.current !== null) setHoveredId(null);
    const prev = viewRef.current;
    const nextZoom = Math.max(0.36, Math.min(2.4, Number((prev.zoom * factor).toFixed(4))));
    const ratio = nextZoom / prev.zoom;
    commitView(
      {
        zoom: nextZoom,
        pan: {
          x: prev.pan.x * ratio,
          y: prev.pan.y * ratio,
        },
      },
      false
    );
  };

  const courseMap = useMemo(() => new Map(WORLD_NODES.map((n) => [n.id, n])), []);

  const pointMap = useMemo(() => {
    const m = new Map<string, { x: number; y: number; r: number }>();
    for (const n of WORLD_NODES) m.set(n.id, { x: n.x, y: n.y, r: n.r });
    return m;
  }, []);

  const getPanForNode = (nodeId: string, targetZoom: number): { x: number; y: number } => {
    const n = courseMap.get(nodeId);
    if (!n) return { x: 0, y: 0 };
    return {
      x: (WORLD_W / 2 - n.x) * targetZoom,
      y: (WORLD_H / 2 - n.y) * targetZoom,
    };
  };

  // Resolve the user's currently active study node for initial 200% zoom focus
  const focusStudyNodeId = useMemo(() => {
    if (currentModuleId && courseMap.has(currentModuleId)) {
      const entry = findCurriculumModuleById(currentModuleId);
      const done = progressByModule[currentModuleId] || 0;
      if (entry && !entry.module.isLocked && (done > 0 || currentModuleId !== 'py-basic')) {
        return currentModuleId;
      }
    }
    for (const n of WORLD_NODES) {
      const entry = findCurriculumModuleById(n.id);
      if (!entry || entry.module.isLocked) continue;
      const done = progressByModule[n.id] || 0;
      const pct = Math.min(100, Math.round((done / Math.max(1, entry.module.totalLevels)) * 100));
      if (pct > 0 && pct < 100) return n.id;
    }
    return 'py-basic';
  }, [currentModuleId, courseMap, progressByModule]);

  // On initial visit (before user pans/zooms/clicks tabs), zoom in onto the active study node
  useEffect(() => {
    if (hasUserInteractedRef.current) return;
    commitView(
      {
        zoom: START_ZOOM,
        pan: getPanForNode(focusStudyNodeId, START_ZOOM),
      },
      false
    );
  }, [focusStudyNodeId, commitView]);

  const activeLine = useMemo(
    () => (activeLineId ? RECOMMENDED_LINES.find((l) => l.id === activeLineId) || null : null),
    [activeLineId]
  );

  // Close top filter popover on Escape or outside click
  useEffect(() => {
    if (!openPopover) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenPopover(null);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (topBarRef.current && !topBarRef.current.contains(e.target as Node)) {
        setOpenPopover(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, [openPopover]);

  const getModuleCompletionPct = (nodeId: string): number => {
    const entry = findCurriculumModuleById(nodeId);
    if (!entry || entry.module.isLocked) return 0;
    const done = progressByModule[nodeId] || 0;
    return Math.min(100, Math.round((done / Math.max(1, entry.module.totalLevels)) * 100));
  };

  const isDifficultyMode = selectedDiff !== 'all';

  // Difficulty node counts for segment badges
  const diffCounts = useMemo(() => {
    const counts = { 입문: 0, 중급: 0, 심화: 0 };
    for (const n of WORLD_NODES) {
      const diff = findCurriculumModuleById(n.id)?.module.difficulty;
      if (diff === '입문' || diff === '중급' || diff === '심화') counts[diff]++;
    }
    return counts;
  }, []);

  // Mutually exclusive 3-mode trace:
  // 1) Curriculum mode -> curriculum nodes + connected edges
  // 2) Language mode   -> language nodes + connected edges
  // 3) Difficulty mode -> difficulty nodes only (edges hidden)
  const recommendedTrace = useMemo(() => {
    if (selectedDiff !== 'all') {
      const ids = WORLD_NODES.filter(
        (n) => findCurriculumModuleById(n.id)?.module.difficulty === selectedDiff
      ).map((n) => n.id);
      return { nodes: new Set<string>(ids), edgeIds: new Set<string>() };
    }

    if (selectedLang) {
      const ids = WORLD_NODES.filter((n) => n.lang === selectedLang).map((n) => n.id);
      const nodes = new Set<string>(ids);
      const edgeIds = new Set<string>();
      for (const e of WORLD_EDGES) {
        if (nodes.has(e.from) && nodes.has(e.to)) {
          edgeIds.add(e.id);
        }
      }
      return { nodes, edgeIds };
    }

    if (activeLine) {
      const nodes = new Set<string>(activeLine.nodeIds);
      const edgeIds = new Set<string>();
      const pairSet = new Set<string>();
      if (activeLine.pairs) {
        for (const [a, b] of activeLine.pairs) {
          pairSet.add(`${a}::${b}`);
          pairSet.add(`${b}::${a}`);
        }
      } else {
        for (let i = 0; i < activeLine.nodeIds.length - 1; i++) {
          const a = activeLine.nodeIds[i];
          const b = activeLine.nodeIds[i + 1];
          pairSet.add(`${a}::${b}`);
          pairSet.add(`${b}::${a}`);
        }
      }
      for (const e of WORLD_EDGES) {
        if (pairSet.has(`${e.from}::${e.to}`)) {
          edgeIds.add(e.id);
        }
      }
      return { nodes, edgeIds };
    }

    // All / default neutral mode
    return {
      nodes: new Set<string>(WORLD_NODES.map((n) => n.id)),
      edgeIds: new Set<string>(),
    };
  }, [activeLine, selectedDiff, selectedLang]);

  // Option A Route-Linked Hover: highlight matched top curriculum tabs, primary ancestor->hovered->descendant chain,
  // and auxiliary sibling paths inside the same matched curricula.
  const hoverTrace = useMemo(() => {
    const empty = {
      primaryNodes: new Set<string>(),
      secondaryNodes: new Set<string>(),
      primaryEdgeIds: new Set<string>(),
      secondaryEdgeIds: new Set<string>(),
      matchedLineIds: new Set<string>(),
      isHovering: false,
    };
    if (!hoveredId || !courseMap.has(hoveredId)) return empty;

    const careerLines = RECOMMENDED_LINES.filter((l) => l.id !== 'starter');
    const matchedLines =
      hoveredId === 'py-basic'
        ? RECOMMENDED_LINES.filter((l) => l.id === 'starter')
        : careerLines.filter((l) => l.nodeIds.includes(hoveredId));
    const matchedLineIds = new Set(matchedLines.map((l) => l.id));

    const edgeLookup = new Map<string, string>();
    for (const e of WORLD_EDGES) {
      edgeLookup.set(`${e.from}::${e.to}`, e.id);
      edgeLookup.set(`${e.to}::${e.from}`, e.id);
    }

    const outMap = new Map<string, string[]>();
    const inMap = new Map<string, string[]>();
    const allMatchedNodes = new Set<string>([hoveredId]);
    const allMatchedEdges = new Set<string>();

    for (const line of matchedLines) {
      for (const nid of line.nodeIds) allMatchedNodes.add(nid);
      for (const [u, v] of line.pairs || []) {
        if (!outMap.has(u)) outMap.set(u, []);
        if (!inMap.has(v)) inMap.set(v, []);
        outMap.get(u)!.push(v);
        inMap.get(v)!.push(u);
        const eid = edgeLookup.get(`${u}::${v}`);
        if (eid) allMatchedEdges.add(eid);
      }
    }

    const primaryNodes = new Set<string>([hoveredId]);
    const primaryEdgeIds = new Set<string>();

    const backQ = [hoveredId];
    const backVisited = new Set<string>([hoveredId]);
    while (backQ.length > 0) {
      const cur = backQ.shift()!;
      for (const prev of inMap.get(cur) || []) {
        const eid = edgeLookup.get(`${prev}::${cur}`);
        if (eid) primaryEdgeIds.add(eid);
        primaryNodes.add(prev);
        if (!backVisited.has(prev)) {
          backVisited.add(prev);
          backQ.push(prev);
        }
      }
    }

    const fwdQ = [hoveredId];
    const fwdVisited = new Set<string>([hoveredId]);
    while (fwdQ.length > 0) {
      const cur = fwdQ.shift()!;
      for (const nxt of outMap.get(cur) || []) {
        const eid = edgeLookup.get(`${cur}::${nxt}`);
        if (eid) primaryEdgeIds.add(eid);
        primaryNodes.add(nxt);
        if (!fwdVisited.has(nxt)) {
          fwdVisited.add(nxt);
          fwdQ.push(nxt);
        }
      }
    }

    const secondaryNodes = new Set<string>();
    allMatchedNodes.forEach((nid) => {
      if (!primaryNodes.has(nid)) secondaryNodes.add(nid);
    });
    const secondaryEdgeIds = new Set<string>();
    allMatchedEdges.forEach((eid) => {
      if (!primaryEdgeIds.has(eid)) secondaryEdgeIds.add(eid);
    });

    return {
      primaryNodes,
      secondaryNodes,
      primaryEdgeIds,
      secondaryEdgeIds,
      matchedLineIds,
      isHovering: true,
    };
  }, [hoveredId, courseMap]);

  const getEdgePath = (edge: WorldEdge): string => {
    const a = pointMap.get(edge.from);
    const b = pointMap.get(edge.to);
    if (!a || !b) return '';
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const dist = Math.hypot(dx, dy) || 1;
    const ux = dx / dist;
    const uy = dy / dist;
    const sx = a.x + ux * (a.r + 3);
    const sy = a.y + uy * (a.r + 3);
    const ex = b.x - ux * (b.r + 3);
    const ey = b.y - uy * (b.r + 3);
    const bend = Math.min(18, dist * 0.06);
    const mx = (sx + ex) / 2 - uy * bend;
    const my = (sy + ey) / 2 + ux * bend;
    return `M ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button, a')) return;
    hasUserInteractedRef.current = true;
    if (wheelTimerRef.current) {
      clearTimeout(wheelTimerRef.current);
      wheelTimerRef.current = null;
    }
    if (hoveredIdRef.current !== null) setHoveredId(null);
    const cur = viewRef.current;
    dragRef.current = { sx: e.clientX, sy: e.clientY, px: cur.pan.x, py: cur.pan.y, moved: false };
    if (worldRef.current) worldRef.current.style.transition = 'none';
    setView({ ...cur });
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d) return;
    const dx = e.clientX - d.sx;
    const dy = e.clientY - d.sy;
    if (Math.hypot(dx, dy) > 4) d.moved = true;
    viewRef.current = { zoom: viewRef.current.zoom, pan: { x: d.px + dx, y: d.py + dy } };
    if (rafTransformRef.current === null) {
      rafTransformRef.current = requestAnimationFrame(() => {
        rafTransformRef.current = null;
        applyWorldTransform(viewRef.current, true);
      });
    }
  };

  const handlePointerUp = () => {
    if (rafTransformRef.current !== null) {
      cancelAnimationFrame(rafTransformRef.current);
      rafTransformRef.current = null;
    }
    if (dragRef.current) {
      commitView({ ...viewRef.current }, true);
    }
    dragRef.current = null;
    setIsDragging(false);
  };

  const handleCourseClick = (node: WorldNode) => {
    if (dragRef.current?.moved) return;
    const entry = findCurriculumModuleById(node.id);
    if (!entry) return;
    if (!entry.module.isLocked) {
      playTone('start');
      router.push(entry.module.practiceUrl);
      return;
    }
    playTone('locked');
    const title = isEn ? node.label_en : node.label_ko;
    setLockedNotice(
      isEn
        ? `${title} is coming soon. Start from Python Basics!`
        : `${title} 과정은 오픈 준비 중입니다. Python 베이직부터 시작해보세요!`
    );
    if (noticeTimerRef.current) clearTimeout(noticeTimerRef.current);
    noticeTimerRef.current = setTimeout(() => setLockedNotice(null), 2600);
  };

  const fitToNodeIds = useCallback(
    (ids: string[]) => {
      const vp = viewportRef.current;
      if (!vp || ids.length === 0) {
        if (viewRef.current.zoom > 0.85) {
          commitView({ zoom: FULL_ZOOM, pan: { x: 0, y: 0 } }, false);
        }
        return;
      }
      const pts = ids.map((id) => courseMap.get(id)).filter((n): n is WorldNode => Boolean(n));
      if (pts.length === 0) return;
      const vw = vp.clientWidth || 1280;
      const vh = vp.clientHeight || 720;
      let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
      for (const p of pts) {
        minX = Math.min(minX, p.x - 90);
        maxX = Math.max(maxX, p.x + 90);
        minY = Math.min(minY, p.y - 90);
        maxY = Math.max(maxY, p.y + 90);
      }
      const spanW = Math.max(360, maxX - minX);
      const spanH = Math.max(260, maxY - minY);
      const fitZoom = Math.max(FULL_ZOOM, Math.min(1.18, Math.min((vw - 140) / spanW, (vh - 170) / spanH)));
      const cx = (minX + maxX) / 2;
      const cy = (minY + maxY) / 2;
      const panX = (WORLD_W / 2 - cx) * fitZoom;
      const panY = (WORLD_H / 2 - cy) * fitZoom;
      commitView({ zoom: fitZoom, pan: { x: panX, y: panY } }, false);
    },
    [commitView, courseMap]
  );

  const handleSelectLine = (line: RecommendedLine | null) => {
    hasUserInteractedRef.current = true;
    playTone('tab');
    setShowOnboardingHint(false);
    setOpenPopover(null);
    setSelectedLang(null);
    setSelectedDiff('all');
    if (!line || activeLineId === line.id) {
      setActiveLineId(null);
      if (viewRef.current.zoom > 0.85) {
        commitView({ zoom: FULL_ZOOM, pan: { x: 0, y: 0 } }, false);
      }
      return;
    }
    setActiveLineId(line.id);
    onSelectRoadmap(line.roadmapId);
    fitToNodeIds(line.nodeIds);
  };

  const handleSelectLang = (langId: string | null) => {
    hasUserInteractedRef.current = true;
    playTone('tab');
    setShowOnboardingHint(false);
    setOpenPopover(null);
    setActiveLineId(null);
    setSelectedDiff('all');
    const nextLang = selectedLang === langId ? null : langId;
    setSelectedLang(nextLang);
    if (nextLang) {
      const langNodes = WORLD_NODES.filter((n) => n.lang === nextLang).map((n) => n.id);
      fitToNodeIds(langNodes);
    } else if (viewRef.current.zoom > 0.85) {
      commitView({ zoom: FULL_ZOOM, pan: { x: 0, y: 0 } }, false);
    }
  };

  const handleSelectDiff = (diff: 'all' | '입문' | '중급' | '심화') => {
    hasUserInteractedRef.current = true;
    playTone('tab');
    setShowOnboardingHint(false);
    setOpenPopover(null);
    if (diff === 'all') {
      setActiveLineId(null);
      setSelectedLang(null);
      setSelectedDiff('all');
      commitView({ zoom: FULL_ZOOM, pan: { x: 0, y: 0 } }, false);
      return;
    }
    setActiveLineId(null);
    setSelectedLang(null);
    setSelectedDiff(diff);
    commitView({ zoom: FULL_ZOOM, pan: { x: 0, y: 0 } }, false);
  };

  const handleResetFilters = () => {
    hasUserInteractedRef.current = true;
    playTone('tab');
    setActiveLineId(null);
    setSelectedDiff('all');
    setSelectedLang(null);
    setOpenPopover(null);
    commitView({ zoom: FULL_ZOOM, pan: { x: 0, y: 0 } }, false);
  };

  const getDifficultyLabel = (diff: CourseModule['difficulty']) => {
    if (diff === '입문') return isEn ? 'Beginner' : '입문';
    if (diff === '중급') return isEn ? 'Intermediate' : '중급';
    if (diff === '심화') return isEn ? 'Advanced' : '심화';
    return diff;
  };

  const hoveredCourse = hoveredId ? courseMap.get(hoveredId) : null;
  const hoveredCourseEntry = hoveredId ? findCurriculumModuleById(hoveredId) : null;

  const activeStudyLevel = nextLevelByModule[focusStudyNodeId] || 1;

  const hoverCardPos = useMemo(() => {
    if (typeof window === 'undefined' || !hoverAnchor) {
      return { left: 0, top: 0, transform: 'translate(-50%, -100%)' };
    }
    const cardW = 304;
    const minLeft = cardW / 2 + 12;
    const maxLeft = Math.max(minLeft, window.innerWidth - cardW / 2 - 12);
    const left = Math.max(minLeft, Math.min(maxLeft, hoverAnchor.cx));

    // Place centered directly above the hovered node; flip below only if clipped by top bar
    if (hoverAnchor.top < 205) {
      return {
        left,
        top: hoverAnchor.bottom + 30,
        transform: 'translateX(-50%)',
      };
    }
    return {
      left,
      top: hoverAnchor.top - 14,
      transform: 'translate(-50%, -100%)',
    };
  }, [hoverAnchor]);

  return (
    <div
      ref={viewportRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={() => {
        handlePointerUp();
        setHoveredId(null);
      }}
      style={{
        position: 'relative',
        width: '100%',
        height: 'calc(100vh - 68px)',
        minHeight: '620px',
        backgroundColor: '#080e1d',
        backgroundImage:
          'radial-gradient(circle at 50% 48%, rgba(30, 58, 138, 0.24) 0%, transparent 62%), linear-gradient(165deg, #070d1b 0%, #0d162a 52%, #091122 100%)',
        backgroundSize: '100% 100%, 100% 100%',
        overflow: 'hidden',
        cursor: isDragging ? 'grabbing' : 'grab',
        userSelect: 'none',
      }}
    >
      <style>{`
        @keyframes questOrbitSpin {
          from { transform: translate(-50%, -50%) rotate(0deg); }
          to { transform: translate(-50%, -50%) rotate(360deg); }
        }
        @keyframes questDashFlow {
          from { stroke-dashoffset: 26; }
          to { stroke-dashoffset: 0; }
        }
        @keyframes questFloatBob {
          0%, 100% { transform: translate(-50%, 0px); }
          50% { transform: translate(-50%, -5px); }
        }
        @keyframes questPulseRing {
          0% { transform: translate(-50%, -50%) scale(0.92); opacity: 0.7; }
          75% { transform: translate(-50%, -50%) scale(1.42); opacity: 0; }
          100% { transform: translate(-50%, -50%) scale(1.42); opacity: 0; }
        }
        @keyframes auroraTwinkle {
          0%, 100% { opacity: 0.42; }
          50% { opacity: 0.92; }
        }
        .quest-star-twinkle {
          animation: auroraTwinkle 4.6s ease-in-out infinite;
        }
        .quest-orbit-ring-wrap {
          animation: questOrbitSpin 9s linear infinite;
        }
        .quest-dash-flow {
          animation: questDashFlow 1.6s linear infinite;
        }
        .quest-player-pin {
          animation: questFloatBob 2.4s ease-in-out infinite;
        }
        .quest-pulse-ring {
          animation: questPulseRing 2.6s cubic-bezier(0.22, 1, 0.36, 1) infinite;
        }
        .quest-node-btn {
          transition: transform 0.24s cubic-bezier(0.34, 1.56, 0.64, 1), filter 0.22s ease, border-color 0.2s ease, box-shadow 0.2s ease;
        }
        .quest-node-btn:hover {
          transform: scale(1.11);
        }
        .quest-node-btn:active {
          transform: scale(0.93);
        }
      `}</style>

      {/* =====================================================================
          1. FULL-BLEED INTERACTIVE CONSTELLATION WORLD CANVAS (NO CLUTTER!)
          ===================================================================== */}
      <div
        ref={worldRef}
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
          transformOrigin: 'center center',
          willChange: 'transform',
          transition: isDragging ? 'none' : 'transform 0.22s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <div style={{ position: 'relative', width: `${WORLD_W}px`, height: `${WORLD_H}px`, flexShrink: 0 }}>
          {/* 1. Gapless Soft-Voronoi Per-Node Territory Field (100% coverage, smooth gradient borders) */}
          <canvas
            ref={territoryCanvasRef}
            width={TERRITORY_COLS}
            height={TERRITORY_ROWS}
            style={{
              position: 'absolute',
              left: `${-TERRITORY_PAD_X}px`,
              top: `${-TERRITORY_PAD_Y}px`,
              width: `${TERRITORY_SPAN_W}px`,
              height: `${TERRITORY_SPAN_H}px`,
              pointerEvents: 'none',
            }}
          />

          {/* Cartographic Map Frame, Labels & Animated Quest Lines */}
          <svg
            width={WORLD_W}
            height={WORLD_H}
            viewBox={`0 0 ${WORLD_W} ${WORLD_H}`}
            style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'visible' }}
          >
            {/* 2. Celestial starfield + delicate astrolabe orbital rings (no square border, no compass) */}
            <g pointerEvents="none">
              <g fill="none" stroke="#bae6fd">
                <circle cx={WORLD_W / 2} cy={WORLD_H / 2} r={330} strokeWidth={1.0} strokeDasharray="4 10" opacity={0.18} />
                <circle cx={WORLD_W / 2} cy={WORLD_H / 2} r={650} strokeWidth={1.0} strokeDasharray="5 12" opacity={0.14} />
                <circle cx={WORLD_W / 2} cy={WORLD_H / 2} r={980} strokeWidth={1.0} strokeDasharray="6 14" opacity={0.11} />
                {[0, 45, 90, 135].map((deg) => {
                  const rad = (deg * Math.PI) / 180;
                  const dx = Math.cos(rad) * 1080;
                  const dy = Math.sin(rad) * 1080;
                  return (
                    <line
                      key={deg}
                      x1={WORLD_W / 2 - dx}
                      y1={WORLD_H / 2 - dy}
                      x2={WORLD_W / 2 + dx}
                      y2={WORLD_H / 2 + dy}
                      strokeWidth={0.85}
                      strokeDasharray="3 12"
                      opacity={0.075}
                    />
                  );
                })}
              </g>

              {CELESTIAL_STARS.map((st, idx) =>
                st.sparkle ? (
                  <path
                    key={idx}
                    d={`M ${st.x} ${st.y - 6.5} L ${st.x + 1.5} ${st.y - 1.5} L ${st.x + 6.5} ${st.y} L ${st.x + 1.5} ${st.y + 1.5} L ${st.x} ${st.y + 6.5} L ${st.x - 1.5} ${st.y + 1.5} L ${st.x - 6.5} ${st.y} L ${st.x - 1.5} ${st.y - 1.5} Z`}
                    fill="#e0f2fe"
                    opacity={st.opacity}
                    className={st.twinkle ? 'quest-star-twinkle' : undefined}
                    style={st.twinkle ? { animationDelay: st.delay } : undefined}
                  />
                ) : (
                  <circle
                    key={idx}
                    cx={st.x}
                    cy={st.y}
                    r={st.r}
                    fill="#e2e8f0"
                    opacity={st.opacity}
                    className={st.twinkle ? 'quest-star-twinkle' : undefined}
                    style={st.twinkle ? { animationDelay: st.delay } : undefined}
                  />
                ),
              )}
            </g>

            {/* 3. Crisp celestial star-atlas territory typography labels */}
            <g style={{ userSelect: 'none' }}>
              {TERRITORY_LABELS.map((lb) => (
                <text
                  key={lb.en}
                  x={lb.x}
                  y={lb.y}
                  textAnchor="middle"
                  fill={lb.color}
                  stroke="rgba(7, 13, 27, 0.78)"
                  strokeWidth={4.5}
                  strokeLinejoin="round"
                  paintOrder="stroke"
                  opacity={0.76}
                  fontSize={22}
                  fontWeight={900}
                  letterSpacing="0.22em"
                >
                  {isEn ? lb.en : lb.ko}
                </text>
              ))}
            </g>

            {WORLD_EDGES.map((edge) => {
              const pa = courseMap.has(edge.from) ? getModuleCompletionPct(edge.from) : 0;
              const pb = courseMap.has(edge.to) ? getModuleCompletionPct(edge.to) : 0;
              const isCompletedRoad = pa === 100 && pb === 100;
              const isProgressTrail = (pa === 100 && pb > 0) || (pb === 100 && pa > 0);
              const isPrimaryHoverEdge = hoverTrace.isHovering && hoverTrace.primaryEdgeIds.has(edge.id);
              const isSecondaryHoverEdge = hoverTrace.isHovering && hoverTrace.secondaryEdgeIds.has(edge.id);
              const isRecEdge = recommendedTrace.edgeIds.has(edge.id);
              const d = getEdgePath(edge);

              // Pure starlight-white constellation lines so difficulty colors live cleanly on nodes with zero color clash
              let stroke = 'rgba(248, 250, 252, 0.28)';
              let strokeWidth = 1.15;
              let opacity = hoverTrace.isHovering ? 0.07 : 0.36;
              let strokeDasharray: string | undefined = undefined;
              let isAnimatedDash = false;

              if (isDifficultyMode && !hoverTrace.isHovering) {
                opacity = 0;
                isAnimatedDash = false;
              } else if (isCompletedRoad) {
                stroke = '#ffffff';
                strokeWidth = 3.6;
                opacity = hoverTrace.isHovering && !isPrimaryHoverEdge && !isSecondaryHoverEdge ? 0.45 : 1;
              } else if (isProgressTrail) {
                stroke = '#f8fafc';
                strokeWidth = 2.9;
                opacity = hoverTrace.isHovering && !isPrimaryHoverEdge && !isSecondaryHoverEdge ? 0.45 : 0.94;
              } else if (isPrimaryHoverEdge) {
                stroke = '#ffffff';
                strokeWidth = 2.8;
                opacity = 0.96;
                strokeDasharray = '6 7';
                isAnimatedDash = true;
              } else if (isSecondaryHoverEdge) {
                stroke = '#cbd5e1';
                strokeWidth = 1.8;
                opacity = 0.44;
                strokeDasharray = '4 6';
                isAnimatedDash = false;
              } else if (isRecEdge) {
                stroke = '#f8fafc';
                strokeWidth = hoverTrace.isHovering ? 1.5 : 2.6;
                opacity = hoverTrace.isHovering ? 0.14 : 0.86;
                strokeDasharray = '6 7';
                isAnimatedDash = !hoverTrace.isHovering;
              }

              return (
                <path
                  key={edge.id}
                  d={d}
                  fill="none"
                  stroke={stroke}
                  strokeWidth={strokeWidth}
                  strokeDasharray={strokeDasharray}
                  strokeLinecap="round"
                  opacity={opacity}
                  className={isAnimatedDash ? 'quest-dash-flow' : undefined}
                  style={{
                    transition: 'stroke 0.2s ease, stroke-width 0.2s ease, opacity 0.2s ease',
                  }}
                />
              );
            })}
          </svg>

          {/* All 49 Course Nodes */}
          {WORLD_NODES.map((node) => {
            const entry = findCurriculumModuleById(node.id);
            const mod = entry?.module;
            const locked = mod ? Boolean(mod.isLocked) : true;
            const diffColor = getStarDiffColor(mod?.difficulty);
            const pct = getModuleCompletionPct(node.id);
            const isDone = pct === 100;
            const isActive = pct > 0 || !locked;
            const isHov = hoveredId === node.id;
            const isPrimaryHoverNode = hoverTrace.isHovering && hoverTrace.primaryNodes.has(node.id);
            const isSecondaryHoverNode = hoverTrace.isHovering && hoverTrace.secondaryNodes.has(node.id);
            const isOnRecLine = recommendedTrace.nodes.has(node.id);
            const isLit = hoverTrace.isHovering ? isPrimaryHoverNode : isOnRecLine;

            const diameter = node.r * 2;
            const orbitSize = diameter + 20;
            const orbitR = node.r + 7;
            const innerR = node.r - 5.5;
            const innerCirc = 2 * Math.PI * innerR;
            const dashOffset = innerCirc * (1 - pct / 100);
            const iconSize = node.r >= 30 ? 28 : node.r >= 22 ? 20 : 16;

            let filterStyle = hoverTrace.isHovering ? 'grayscale(0.92)' : 'grayscale(0.85) contrast(1.04)';
            let nodeOpacity = hoverTrace.isHovering ? 0.34 : 0.78;
            let borderColor = 'rgba(226, 232, 240, 0.72)';
            let bgColor = '#e2e8f0';

            if (isHov) {
              filterStyle = 'none';
              nodeOpacity = 1;
              borderColor = diffColor;
              bgColor = '#ffffff';
            } else if (isDifficultyMode && !hoverTrace.isHovering) {
              if (isOnRecLine) {
                filterStyle = 'none';
                nodeOpacity = 1;
                borderColor = diffColor;
                bgColor = '#ffffff';
              } else {
                filterStyle = 'grayscale(1)';
                nodeOpacity = 0.28;
                borderColor = 'rgba(148, 163, 184, 0.35)';
                bgColor = '#cbd5e1';
              }
            } else if (hoverTrace.isHovering && isPrimaryHoverNode) {
              filterStyle = locked ? 'grayscale(0.08) saturate(1.08)' : 'none';
              nodeOpacity = 0.98;
              borderColor = isDone ? '#34d399' : diffColor;
              bgColor = isDone ? '#ecfdf5' : '#ffffff';
            } else if (hoverTrace.isHovering && isSecondaryHoverNode) {
              filterStyle = locked ? 'grayscale(0.45) saturate(0.75)' : 'grayscale(0.25) saturate(0.85)';
              nodeOpacity = 0.72;
              borderColor = `${diffColor}bb`;
              bgColor = '#f8fafc';
            } else if (!hoverTrace.isHovering && isDone) {
              filterStyle = 'none';
              nodeOpacity = 1;
              borderColor = '#34d399';
              bgColor = '#ecfdf5';
            } else if (!hoverTrace.isHovering && isActive) {
              filterStyle = 'none';
              nodeOpacity = 1;
              borderColor = diffColor;
              bgColor = '#ffffff';
            } else if (isLit) {
              filterStyle = 'grayscale(0.18) saturate(0.95)';
              nodeOpacity = 0.94;
              borderColor = diffColor;
              bgColor = '#ffffff';
            } else if (!hoverTrace.isHovering && isOnRecLine) {
              filterStyle = 'grayscale(0.55) saturate(0.65)';
              nodeOpacity = 0.82;
              borderColor = `${diffColor}99`;
              bgColor = '#f1f5f9';
            }

            return (
              <div
                key={node.id}
                style={{
                  position: 'absolute',
                  left: `${node.x - node.r}px`,
                  top: `${node.y - node.r}px`,
                  width: `${diameter}px`,
                  height: `${diameter}px`,
                  zIndex: isHov ? 20 : isDone || isActive ? 10 : isLit ? 6 : 3,
                }}
              >
                {/* Expanding RPG Pulse Halo + Floating "HERE" Player Pin on Active Study Node */}
                {node.id === focusStudyNodeId && (
                  <>
                    <div
                      className="quest-pulse-ring"
                      style={{
                        position: 'absolute',
                        left: '50%',
                        top: '50%',
                        width: `${diameter + 14}px`,
                        height: `${diameter + 14}px`,
                        borderRadius: '999px',
                        border: `2.2px solid ${isDone ? '#10b981' : '#0ea5e9'}`,
                        pointerEvents: 'none',
                        zIndex: 0,
                      }}
                    />
                    {!isHov && (
                      <div
                        className="quest-player-pin"
                        style={{
                          position: 'absolute',
                          bottom: 'calc(100% + 10px)',
                          left: '50%',
                          zIndex: 14,
                          pointerEvents: 'none',
                          display: 'inline-flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                        }}
                      >
                        <div
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '4px',
                            padding: '3px 9px',
                            borderRadius: '999px',
                            background: 'linear-gradient(135deg, #0ea5e9, #2563eb)',
                            color: '#ffffff',
                            fontSize: '0.66rem',
                            fontWeight: 900,
                            letterSpacing: '0.02em',
                            whiteSpace: 'nowrap',
                            boxShadow: '0 6px 14px -3px rgba(37, 99, 235, 0.45)',
                            border: '1.5px solid rgba(255, 255, 255, 0.9)',
                          }}
                        >
                          <span>🚀</span>
                          <span>
                            {isEn ? `HERE · Lv.${activeStudyLevel}` : `현재 위치 · Lv.${activeStudyLevel}`}
                          </span>
                        </div>
                        <div
                          style={{
                            width: 0,
                            height: 0,
                            borderLeft: '5px solid transparent',
                            borderRight: '5px solid transparent',
                            borderTop: '5px solid #2563eb',
                            marginTop: '-1px',
                          }}
                        />
                      </div>
                    )}
                  </>
                )}

                {/* Strictly Hover-Only Rotating Orbit Ring */}
                {isHov && (
                  <svg
                    width={orbitSize}
                    height={orbitSize}
                    viewBox={`0 0 ${orbitSize} ${orbitSize}`}
                    className="quest-orbit-ring-wrap"
                    style={{
                      position: 'absolute',
                      left: '50%',
                      top: '50%',
                      pointerEvents: 'none',
                      zIndex: 1,
                    }}
                  >
                    <circle
                      cx={orbitSize / 2}
                      cy={orbitSize / 2}
                      r={orbitR}
                      fill="none"
                      stroke={diffColor}
                      strokeWidth={2.3}
                      strokeDasharray="10 6 4 6"
                      strokeLinecap="round"
                      opacity={0.88}
                    />
                  </svg>
                )}

                <button
                  type="button"
                  className="quest-node-btn"
                  onMouseEnter={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    if (hoveredId !== node.id) playTone('hover');
                    setHoveredId(node.id);
                    setHoverAnchor({
                      cx: rect.left + rect.width / 2,
                      top: rect.top,
                      bottom: rect.bottom,
                    });
                  }}
                  onMouseLeave={() => setHoveredId((prev) => (prev === node.id ? null : prev))}
                  onClick={() => handleCourseClick(node)}
                  style={{
                    position: 'relative',
                    width: '100%',
                    height: '100%',
                    opacity: nodeOpacity,
                    borderRadius: '999px',
                    background: bgColor,
                    border: `${isDone ? 3.2 : isActive ? 3 : isHov ? 2.8 : isLit ? 2.4 : 1.8}px solid ${borderColor}`,
                    boxSizing: 'border-box',
                    boxShadow: isDone
                      ? '0 0 0 4px rgba(52, 211, 153, 0.28), 0 0 22px rgba(16, 185, 129, 0.7)'
                      : isActive
                        ? `0 0 0 3px rgba(255, 255, 255, 0.22), 0 0 22px ${diffColor}aa`
                        : isHov
                          ? `0 0 0 3px rgba(255, 255, 255, 0.28), 0 0 24px ${diffColor}bb`
                          : isLit
                            ? `0 0 16px ${diffColor}77, 0 2px 10px rgba(2, 6, 23, 0.5)`
                            : '0 2px 10px rgba(2, 6, 23, 0.55)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    padding: 0,
                    filter: filterStyle,
                    zIndex: 2,
                  }}
                >
                  {/* Inner Round Progress Ring */}
                  <svg
                    viewBox={`0 0 ${diameter} ${diameter}`}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      width: '100%',
                      height: '100%',
                      pointerEvents: 'none',
                    }}
                  >
                    <circle
                      cx={node.r}
                      cy={node.r}
                      r={innerR}
                      fill="none"
                      stroke={isActive || isDone ? '#e2e8f0' : '#e5e7eb'}
                      strokeWidth={2.8}
                    />
                    {pct > 0 && (
                      <circle
                        cx={node.r}
                        cy={node.r}
                        r={innerR}
                        fill="none"
                        stroke={isDone ? '#059669' : '#0ea5e9'}
                        strokeWidth={3.2}
                        strokeLinecap="round"
                        strokeDasharray={innerCirc}
                        strokeDashoffset={dashOffset}
                        transform={`rotate(-90 ${node.r} ${node.r})`}
                      />
                    )}
                  </svg>

                  <div style={{ position: 'relative', zIndex: 2, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {renderNodeIcon(node, iconSize)}
                  </div>

                  {isDone && (
                    <span
                      style={{
                        position: 'absolute',
                        right: '-4px',
                        top: '-4px',
                        width: '20px',
                        height: '20px',
                        borderRadius: '999px',
                        background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                        border: '2px solid #ffffff',
                        color: '#ffffff',
                        boxShadow: '0 3px 10px rgba(245, 158, 11, 0.45)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 4,
                      }}
                    >
                      <Crown size={10} strokeWidth={2.6} />
                    </span>
                  )}

                  {locked && !isDone && (
                    <span
                      style={{
                        position: 'absolute',
                        right: '-2px',
                        bottom: '-2px',
                        width: '14px',
                        height: '14px',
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

                <span
                  style={{
                    position: 'absolute',
                    top: 'calc(100% + 5px)',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    padding: '2px 7px',
                    borderRadius: '6px',
                    background: 'rgba(8, 14, 29, 0.82)',
                    border: '1px solid rgba(148, 163, 184, 0.26)',
                    boxShadow: '0 3px 10px rgba(2, 6, 23, 0.48)',
                    color: isDone ? '#6ee7b7' : isActive || isHov || isLit ? '#ffffff' : '#e2e8f0',
                    fontSize: node.r >= 30 ? '0.78rem' : '0.7rem',
                    fontWeight: isDone || isActive || isHov || isLit ? 800 : 700,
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
          2. STRICTLY HOVER-ONLY COMPACT 3-LINE MAP CARD
          ===================================================================== */}
      {hoveredCourse && hoveredCourseEntry && (() => {
        const { module } = hoveredCourseEntry;
        const locked = Boolean(module.isLocked);
        const diffColor = DIFFICULTY_COLORS[module.difficulty] || '#10b981';
        const pct = getModuleCompletionPct(module.id);

        return (
          <div
            style={{
              position: 'fixed',
              left: `${hoverCardPos.left}px`,
              top: `${hoverCardPos.top}px`,
              transform: hoverCardPos.transform,
              width: '304px',
              borderRadius: '16px',
              background: 'rgba(15, 23, 42, 0.96)',
              border: '1px solid rgba(148, 163, 184, 0.28)',
              boxShadow: '0 16px 36px -8px rgba(2, 6, 23, 0.65)',
              padding: '14px 16px',
              pointerEvents: 'none',
              zIndex: 50,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '6px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0 }}>
                {renderNodeIcon(hoveredCourse, 21)}
                <span style={{ fontSize: '0.98rem', fontWeight: 900, color: '#f8fafc', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {isEn ? hoveredCourse.label_en : hoveredCourse.label_ko}
                </span>
              </div>
              <span style={{ padding: '2px 8px', borderRadius: '6px', background: `${getStarDiffColor(module.difficulty)}22`, color: getStarDiffColor(module.difficulty), fontSize: '0.75rem', fontWeight: 800, flexShrink: 0 }}>
                {getDifficultyLabel(module.difficulty)} · {module.totalLevels}Lv
              </span>
            </div>

            <p style={{ margin: '0 0 11px 0', fontSize: '0.86rem', color: '#cbd5e1', lineHeight: 1.48, fontWeight: 500 }}>
              {isEn ? hoveredCourse.short_en : hoveredCourse.short_ko}
            </p>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ flex: 1, height: '6px', borderRadius: '999px', background: 'rgba(148, 163, 184, 0.22)', overflow: 'hidden' }}>
                <div
                  style={{
                    width: `${pct}%`,
                    height: '100%',
                    borderRadius: '999px',
                    background: pct === 100 ? '#34d399' : '#38bdf8',
                  }}
                />
              </div>
              <span style={{ fontSize: '0.78rem', fontWeight: 800, color: pct === 100 ? '#34d399' : pct > 0 ? '#38bdf8' : '#94a3b8', whiteSpace: 'nowrap' }}>
                {pct === 100 ? '✓ 100%' : pct > 0 ? `${pct}%` : locked ? (isEn ? 'Soon' : '준비 중') : (isEn ? 'Start' : '시작 가능')}
              </span>
            </div>
          </div>
        );
      })()}

      {/* Gentle Toast on Locked Node Click */}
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
            fontSize: '0.78rem',
            fontWeight: 700,
            boxShadow: '0 10px 24px rgba(15, 23, 42, 0.28)',
            zIndex: 40,
            whiteSpace: 'nowrap',
          }}
        >
          🔒 {lockedNotice}
        </div>
      )}

      {/* Top-Center 1-Row Floating Filter Bar (Curriculum Popover | Difficulty Segment | Language Popover) */}
      <div
        ref={topBarRef}
        style={{
          position: 'absolute',
          top: '14px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 30,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px',
          maxWidth: 'calc(100vw - 24px)',
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '5px 8px',
            borderRadius: '999px',
            background: 'rgba(15, 23, 42, 0.94)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(148, 163, 184, 0.28)',
            boxShadow: '0 10px 28px -6px rgba(2, 6, 23, 0.6)',
            flexWrap: 'nowrap',
            maxWidth: '100%',
          }}
        >
          {/* 1. Recommended Curriculum Popover Trigger */}
          {(() => {
            const hoveredMatched =
              hoverTrace.isHovering && hoverTrace.matchedLineIds.size > 0
                ? RECOMMENDED_LINES.find((l) => hoverTrace.matchedLineIds.has(l.id)) || null
                : null;
            const displayLine = hoveredMatched || activeLine;
            const isActiveMode = Boolean(activeLine) && !selectedLang && !isDifficultyMode;
            const isOpen = openPopover === 'curriculum';
            const accent = displayLine ? displayLine.color : '#38bdf8';
            return (
              <button
                type="button"
                onClick={() => setOpenPopover((prev) => (prev === 'curriculum' ? null : 'curriculum'))}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '5px 11px',
                  borderRadius: '999px',
                  border: `1.5px solid ${isActiveMode || hoveredMatched || isOpen ? accent : 'rgba(148, 163, 184, 0.22)'}`,
                  background: isActiveMode || hoveredMatched ? `${accent}30` : isOpen ? 'rgba(56, 189, 248, 0.16)' : 'rgba(30, 41, 59, 0.45)',
                  color: isActiveMode || hoveredMatched ? '#ffffff' : '#94a3b8',
                  fontSize: '0.75rem',
                  fontWeight: isActiveMode || hoveredMatched ? 800 : 700,
                  boxShadow: isActiveMode ? `0 0 12px ${accent}44` : 'none',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  transition: 'all 0.18s ease',
                }}
              >
                {isActiveMode && (
                  <span
                    style={{
                      width: '6px',
                      height: '6px',
                      borderRadius: '999px',
                      background: accent,
                      boxShadow: `0 0 6px ${accent}`,
                      flexShrink: 0,
                    }}
                  />
                )}
                <span style={{ fontSize: '0.84rem' }}>{displayLine ? displayLine.icon : '🧭'}</span>
                <span>
                  {displayLine
                    ? isEn
                      ? displayLine.label_en
                      : displayLine.label_ko
                    : isEn
                      ? 'Curriculum'
                      : '추천 커리큘럼'}
                </span>
                {hoveredMatched && hoverTrace.matchedLineIds.size > 1 && (
                  <span style={{ fontSize: '0.68rem', opacity: 0.85 }}>+{hoverTrace.matchedLineIds.size - 1}</span>
                )}
                <ChevronDown
                  size={13}
                  style={{
                    opacity: 0.85,
                    transform: isOpen ? 'rotate(180deg)' : 'none',
                    transition: 'transform 0.15s ease',
                  }}
                />
              </button>
            );
          })()}

          {/* 2. Language Popover Trigger (Right next to Curriculum — mutually exclusive active indicator) */}
          {(() => {
            const activeLangObj = selectedLang
              ? LANGUAGE_FILTER_OPTIONS.find((l) => l.id === selectedLang) || null
              : null;
            const isActiveMode = Boolean(activeLangObj) && !activeLine && !isDifficultyMode;
            const isOpen = openPopover === 'lang';
            const accent = activeLangObj ? activeLangObj.color : '#38bdf8';
            return (
              <button
                type="button"
                onClick={() => setOpenPopover((prev) => (prev === 'lang' ? null : 'lang'))}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '5px 11px',
                  borderRadius: '999px',
                  border: `1.5px solid ${isActiveMode || isOpen ? accent : 'rgba(148, 163, 184, 0.22)'}`,
                  background: isActiveMode ? `${accent}30` : isOpen ? 'rgba(56, 189, 248, 0.16)' : 'rgba(30, 41, 59, 0.45)',
                  color: isActiveMode ? '#ffffff' : '#94a3b8',
                  fontSize: '0.75rem',
                  fontWeight: isActiveMode ? 800 : 700,
                  boxShadow: isActiveMode ? `0 0 12px ${accent}44` : 'none',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  transition: 'all 0.18s ease',
                }}
              >
                {isActiveMode && (
                  <span
                    style={{
                      width: '6px',
                      height: '6px',
                      borderRadius: '999px',
                      background: accent,
                      boxShadow: `0 0 6px ${accent}`,
                      flexShrink: 0,
                    }}
                  />
                )}
                <span>
                  {activeLangObj
                    ? isEn
                      ? activeLangObj.label_en
                      : activeLangObj.label_ko
                    : isEn
                      ? 'By Language'
                      : '언어별'}
                </span>
                <ChevronDown
                  size={13}
                  style={{
                    opacity: 0.85,
                    transform: isOpen ? 'rotate(180deg)' : 'none',
                    transition: 'transform 0.15s ease',
                  }}
                />
              </button>
            );
          })()}

          <div style={{ width: '1px', height: '18px', background: 'rgba(148, 163, 184, 0.24)', flexShrink: 0 }} />

          {/* 3. Difficulty Segment (전체 · 입문 · 중급 · 심화 — hides edges & grayscales non-matching nodes) */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '2px',
              padding: '2px',
              borderRadius: '999px',
              background: 'rgba(30, 41, 59, 0.8)',
              border: '1px solid rgba(148, 163, 184, 0.16)',
            }}
          >
            {(
              [
                { id: 'all', ko: '전체', en: 'All', color: '#e2e8f0', count: WORLD_NODES.length },
                { id: '입문', ko: '입문', en: 'Beg', color: '#34d399', count: diffCounts['입문'] },
                { id: '중급', ko: '중급', en: 'Int', color: '#38bdf8', count: diffCounts['중급'] },
                { id: '심화', ko: '심화', en: 'Adv', color: '#d8b4fe', count: diffCounts['심화'] },
              ] as const
            ).map((d) => {
              const isAllNeutral = d.id === 'all' && !activeLine && !selectedLang && selectedDiff === 'all';
              const isSel = d.id === 'all' ? isAllNeutral : selectedDiff === d.id;
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => handleSelectDiff(d.id)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    padding: '4px 9px',
                    borderRadius: '999px',
                    border: 'none',
                    background: isSel ? (d.id === 'all' ? 'rgba(248, 250, 252, 0.18)' : `${d.color}30`) : 'transparent',
                    color: isSel ? (d.id === 'all' ? '#ffffff' : d.color) : '#94a3b8',
                    fontSize: '0.73rem',
                    fontWeight: isSel ? 800 : 700,
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                    transition: 'all 0.15s ease',
                  }}
                >
                  <span>{isEn ? d.en : d.ko}</span>
                  {d.id !== 'all' && (
                    <span style={{ fontSize: '0.65rem', fontFamily: 'var(--font-mono)', opacity: isSel ? 0.95 : 0.65 }}>
                      {d.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Match count + Reset */}
          <span
            style={{
              padding: '3px 8px',
              borderRadius: '999px',
              background: recommendedTrace.nodes.size === 0 ? 'rgba(239, 68, 68, 0.2)' : 'rgba(148, 163, 184, 0.14)',
              color: recommendedTrace.nodes.size === 0 ? '#fca5a5' : '#cbd5e1',
              fontSize: '0.7rem',
              fontWeight: 800,
              fontFamily: 'var(--font-mono)',
              whiteSpace: 'nowrap',
            }}
          >
            {recommendedTrace.nodes.size}
            {isEn ? '' : '개'}
          </span>

          {(activeLineId !== null || selectedDiff !== 'all' || selectedLang !== null) && (
            <button
              type="button"
              onClick={handleResetFilters}
              title={isEn ? 'Reset all filters' : '필터 초기화'}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '3px',
                padding: '4px 8px',
                borderRadius: '999px',
                border: '1px solid rgba(148, 163, 184, 0.25)',
                background: 'rgba(30, 41, 59, 0.85)',
                color: '#cbd5e1',
                fontSize: '0.7rem',
                fontWeight: 700,
                cursor: 'pointer',
                whiteSpace: 'nowrap',
              }}
            >
              <X size={11} />
              <span>{isEn ? 'Reset' : '초기화'}</span>
            </button>
          )}
        </div>

        {/* Empty intersection notice */}
        {recommendedTrace.nodes.size === 0 && !openPopover && (
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '5px 12px',
              borderRadius: '999px',
              background: 'rgba(15, 23, 42, 0.94)',
              border: '1px solid rgba(248, 113, 113, 0.45)',
              color: '#fecaca',
              fontSize: '0.73rem',
              fontWeight: 700,
              boxShadow: '0 8px 20px rgba(2, 6, 23, 0.5)',
            }}
          >
            <span>{isEn ? 'No courses match this filter combination.' : '선택한 조합에 해당하는 과정이 없습니다.'}</span>
            <button
              type="button"
              onClick={handleResetFilters}
              style={{
                border: 'none',
                borderRadius: '999px',
                padding: '2px 8px',
                background: 'rgba(248, 113, 113, 0.25)',
                color: '#ffffff',
                fontSize: '0.7rem',
                fontWeight: 800,
                cursor: 'pointer',
              }}
            >
              {isEn ? 'Reset' : '초기화'}
            </button>
          </div>
        )}

        {/* Popover A: Detailed 14 Recommended Curricula grouped by domain */}
        {openPopover === 'curriculum' && (
          <div
            style={{
              width: 'min(640px, calc(100vw - 28px))',
              maxHeight: 'min(430px, calc(100vh - 110px))',
              overflowY: 'auto',
              padding: '14px 16px',
              borderRadius: '16px',
              background: 'rgba(15, 23, 42, 0.96)',
              backdropFilter: 'blur(16px)',
              border: '1px solid rgba(148, 163, 184, 0.28)',
              boxShadow: '0 20px 44px -10px rgba(2, 6, 23, 0.8)',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#e2e8f0' }}>
                {isEn ? 'Select a Recommended Curriculum Route' : '추천 커리큘럼 선택 (분야별 14종)'}
              </span>
              <button
                type="button"
                onClick={() => handleSelectLine(null)}
                style={{
                  padding: '3px 10px',
                  borderRadius: '999px',
                  border: activeLineId === null ? '1.5px solid #38bdf8' : '1px solid rgba(148, 163, 184, 0.25)',
                  background: activeLineId === null ? 'rgba(56, 189, 248, 0.22)' : 'rgba(30, 41, 59, 0.7)',
                  color: activeLineId === null ? '#ffffff' : '#cbd5e1',
                  fontSize: '0.72rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                }}
              >
                {isEn ? '✨ Show All' : '✨ 전체 보기'}
              </button>
            </div>

            {CURRICULUM_GROUPS.map((grp) => {
              const items = RECOMMENDED_LINES.filter((l) => l.group === grp.key);
              return (
                <div key={grp.key} style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <div
                    style={{
                      fontSize: '0.68rem',
                      fontWeight: 800,
                      color: '#94a3b8',
                      letterSpacing: '0.04em',
                      textTransform: 'uppercase',
                    }}
                  >
                    {isEn ? grp.label_en : grp.label_ko}
                  </div>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fill, minmax(175px, 1fr))',
                      gap: '6px',
                    }}
                  >
                    {items.map((line) => {
                      const isSel = activeLineId === line.id;
                      return (
                        <button
                          key={line.id}
                          type="button"
                          onClick={() => handleSelectLine(line)}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '6px',
                            padding: '7px 10px',
                            borderRadius: '10px',
                            border: isSel ? `1.5px solid ${line.color}` : '1px solid rgba(148, 163, 184, 0.18)',
                            background: isSel ? `${line.color}28` : 'rgba(30, 41, 59, 0.65)',
                            color: isSel ? '#ffffff' : '#e2e8f0',
                            fontSize: '0.75rem',
                            fontWeight: isSel ? 800 : 700,
                            cursor: 'pointer',
                            textAlign: 'left',
                            transition: 'all 0.12s ease',
                          }}
                        >
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', minWidth: 0 }}>
                            <span style={{ fontSize: '0.9rem' }}>{line.icon}</span>
                            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                              {isEn ? line.label_en : line.label_ko}
                            </span>
                          </span>
                          <span
                            style={{
                              fontSize: '0.66rem',
                              fontFamily: 'var(--font-mono)',
                              color: isSel ? '#ffffff' : '#94a3b8',
                              flexShrink: 0,
                            }}
                          >
                            {line.nodeIds.length}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Popover B: 12 Language Filter Chips */}
        {openPopover === 'lang' && (
          <div
            style={{
              width: 'min(440px, calc(100vw - 28px))',
              padding: '12px 14px',
              borderRadius: '16px',
              background: 'rgba(15, 23, 42, 0.96)',
              backdropFilter: 'blur(16px)',
              border: '1px solid rgba(148, 163, 184, 0.28)',
              boxShadow: '0 20px 44px -10px rgba(2, 6, 23, 0.8)',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#e2e8f0' }}>
                {isEn ? 'Filter by Language' : '언어별 과정 선택 (12개)'}
              </span>
              <button
                type="button"
                onClick={() => handleSelectLang(null)}
                style={{
                  padding: '3px 9px',
                  borderRadius: '999px',
                  border: selectedLang === null ? '1.5px solid #38bdf8' : '1px solid rgba(148, 163, 184, 0.25)',
                  background: selectedLang === null ? 'rgba(56, 189, 248, 0.22)' : 'rgba(30, 41, 59, 0.7)',
                  color: selectedLang === null ? '#ffffff' : '#cbd5e1',
                  fontSize: '0.71rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                }}
              >
                {isEn ? 'All' : '전체'}
              </button>
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                gap: '6px',
              }}
            >
              {LANGUAGE_FILTER_OPTIONS.map((lang) => {
                const isSel = selectedLang === lang.id;
                const count = WORLD_NODES.filter((n) => n.lang === lang.id).length;
                return (
                  <button
                    key={lang.id}
                    type="button"
                    onClick={() => handleSelectLang(lang.id)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '5px',
                      padding: '7px 9px',
                      borderRadius: '10px',
                      border: isSel ? `1.5px solid ${lang.color}` : '1px solid rgba(148, 163, 184, 0.18)',
                      background: isSel ? `${lang.color}2e` : 'rgba(30, 41, 59, 0.65)',
                      color: isSel ? '#ffffff' : '#e2e8f0',
                      fontSize: '0.74rem',
                      fontWeight: isSel ? 800 : 700,
                      cursor: 'pointer',
                      textAlign: 'left',
                    }}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', minWidth: 0 }}>
                      <span
                        style={{
                          width: '7px',
                          height: '7px',
                          borderRadius: '999px',
                          background: lang.color,
                          flexShrink: 0,
                        }}
                      />
                      <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {isEn ? lang.label_en : lang.label_ko}
                      </span>
                    </span>
                    <span style={{ fontSize: '0.66rem', fontFamily: 'var(--font-mono)', color: isSel ? '#ffffff' : '#94a3b8' }}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* First-Visit Auto-Dismiss 1-Line Hint */}
      {showOnboardingHint && !lockedNotice && (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            bottom: '64px',
            transform: 'translateX(-50%)',
            zIndex: 24,
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            padding: '7px 14px',
            borderRadius: '999px',
            background: 'rgba(15, 23, 42, 0.94)',
            color: '#f8fafc',
            fontSize: '0.74rem',
            fontWeight: 600,
            whiteSpace: 'nowrap',
            maxWidth: 'calc(100vw - 32px)',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            boxShadow: '0 8px 20px rgba(15, 23, 42, 0.18)',
          }}
        >
          <span>
            {isEn
              ? 'Hover any node to highlight its matching career curricula & learning route'
              : '노드에 마우스를 올리면 연결된 추천 커리큘럼 탭과 학습 루트가 함께 강조됩니다'}
          </span>
          <button
            type="button"
            onClick={() => setShowOnboardingHint(false)}
            aria-label="Dismiss hint"
            style={{
              border: 'none',
              background: 'transparent',
              color: '#94a3b8',
              fontSize: '0.8rem',
              fontWeight: 800,
              cursor: 'pointer',
              padding: '0 2px',
              lineHeight: 1,
            }}
          >
            ✕
          </button>
        </div>
      )}

      {/* Whisper-quiet bottom-left status + difficulty line legend pill */}
      <div
        style={{
          position: 'absolute',
          left: '18px',
          bottom: '18px',
          zIndex: 25,
          display: 'inline-flex',
          alignItems: 'center',
          gap: '10px',
          padding: '7px 13px',
          borderRadius: '999px',
          background: 'rgba(15, 23, 42, 0.94)',
          border: '1px solid rgba(148, 163, 184, 0.24)',
          fontSize: '0.69rem',
          fontWeight: 700,
          color: '#cbd5e1',
        }}
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
          <span style={{ width: '8px', height: '8px', borderRadius: '999px', background: '#94a3b8' }} />
          {isEn ? 'Unstarted' : '미시작'}
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
          <span style={{ width: '8px', height: '8px', borderRadius: '999px', background: '#38bdf8' }} />
          {isEn ? 'Active' : '진행중'}
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
          <span style={{ width: '8px', height: '8px', borderRadius: '999px', background: '#34d399' }} />
          {isEn ? 'Done' : '완료'}
        </span>
        <span style={{ width: '1px', height: '11px', background: 'rgba(148, 163, 184, 0.3)' }} />
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
          <span style={{ width: '9px', height: '9px', borderRadius: '999px', border: '2px solid #34d399', boxSizing: 'border-box' }} />
          {isEn ? 'Basic' : '입문'}
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
          <span style={{ width: '9px', height: '9px', borderRadius: '999px', border: '2px solid #38bdf8', boxSizing: 'border-box' }} />
          {isEn ? 'Mid' : '중급'}
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
          <span style={{ width: '9px', height: '9px', borderRadius: '999px', border: '2px solid #d8b4fe', boxSizing: 'border-box' }} />
          {isEn ? 'Adv' : '심화'}
        </span>
      </div>

      {/* =====================================================================
          3. BOTTOM-RIGHT COMPACT ZOOM + FULL MAP + LIST CONTROLS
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
          background: 'rgba(15, 23, 42, 0.95)',
          border: '1px solid rgba(148, 163, 184, 0.26)',
          boxShadow: '0 8px 24px rgba(2, 6, 23, 0.5)',
        }}
      >
        <button
          type="button"
          aria-label="Zoom out"
          onClick={() => zoomAroundViewportCenter(1 / 1.18)}
          style={{
            width: '28px',
            height: '28px',
            borderRadius: '8px',
            border: 'none',
            background: 'transparent',
            color: '#e2e8f0',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          <Minus size={14} />
        </button>
        <span ref={zoomLabelRef} style={{ minWidth: '42px', textAlign: 'center', fontSize: '0.74rem', fontWeight: 800, color: '#cbd5e1', fontFamily: 'var(--font-mono)' }}>
          {Math.round(zoom * 100)}%
        </span>
        <button
          type="button"
          aria-label="Zoom in"
          onClick={() => zoomAroundViewportCenter(1.18)}
          style={{
            width: '28px',
            height: '28px',
            borderRadius: '8px',
            border: 'none',
            background: 'transparent',
            color: '#e2e8f0',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          <Plus size={14} />
        </button>
        <div style={{ width: '1px', height: '16px', background: 'rgba(148, 163, 184, 0.28)', margin: '0 2px' }} />
        <button
          type="button"
          onClick={onSwitchToList}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '4px',
            padding: '6px 10px',
            borderRadius: '9px',
            background: 'rgba(30, 41, 59, 0.9)',
            border: '1px solid rgba(148, 163, 184, 0.3)',
            color: '#f1f5f9',
            fontSize: '0.73rem',
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          <List size={12} />
          <span>{isEn ? 'List' : '목록'}</span>
        </button>
        <button
          type="button"
          aria-label={sfxEnabled ? 'Mute sound effects' : 'Enable sound effects'}
          title={sfxEnabled ? (isEn ? 'Sound On' : '효과음 켜짐') : isEn ? 'Sound Off' : '효과음 꺼짐'}
          onClick={toggleSfx}
          style={{
            width: '28px',
            height: '28px',
            borderRadius: '8px',
            border: 'none',
            background: 'transparent',
            color: sfxEnabled ? '#38bdf8' : '#64748b',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          {sfxEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
        </button>
        <button
          type="button"
          aria-label="Center view"
          title={isEn ? 'Center on active study node' : '학습 위치로 정렬'}
          onClick={() => {
            hasUserInteractedRef.current = true;
            commitView(
              { zoom: viewRef.current.zoom, pan: getPanForNode(focusStudyNodeId, viewRef.current.zoom) },
              false
            );
          }}
          style={{
            width: '28px',
            height: '28px',
            borderRadius: '8px',
            border: 'none',
            background: 'transparent',
            color: '#cbd5e1',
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
