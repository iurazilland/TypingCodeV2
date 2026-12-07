'use client';

import React, { useMemo, useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import {
  Box,
  Check,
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
  Wind,
  Zap,
} from 'lucide-react';
import {
  DIFFICULTY_COLORS,
  findCurriculumModuleById,
  CourseModule,
} from '@/lib/curriculum';
import LanguageIcon from '@/components/LanguageIcon';

interface WorldNode {
  id: string; // 1:1 with CourseModule.id (all 47 buildable modules)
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

interface KingGoalNode {
  id: string;
  roadmapId: string;
  x: number;
  y: number;
  r: number;
  icon: string;
  color: string;
  label_ko: string;
  label_en: string;
  short_ko: string;
  short_en: string;
}

interface WorldEdge {
  id: string;
  from: string;
  to: string;
}

const WORLD_W = 2480;
const WORLD_H = 1560;
const START_ZOOM = 2.0;
const FULL_ZOOM = 0.5;

// 6 Outer "King" Destination Nodes along the constellation perimeter
const KING_GOALS: KingGoalNode[] = [
  {
    id: 'goal-ai',
    roadmapId: 'ai-data',
    x: 1240,
    y: 132,
    r: 36,
    icon: '🤖',
    color: '#3b82f6',
    label_ko: 'AI · 데이터',
    label_en: 'AI & Data',
    short_ko: '데이터 분석과 머신러닝·인공지능 모델 구축',
    short_en: 'Data analytics, machine learning, and AI models',
  },
  {
    id: 'goal-frontend',
    roadmapId: 'frontend',
    x: 2251,
    y: 402,
    r: 36,
    icon: '🌐',
    color: '#f97316',
    label_ko: '웹 프론트엔드',
    label_en: 'Web Frontend',
    short_ko: '반응형 UI·TypeScript·React·Next.js 웹 서비스',
    short_en: 'Responsive UIs with TypeScript, React & Next.js',
  },
  {
    id: 'goal-backend',
    roadmapId: 'backend',
    x: 2241,
    y: 1130,
    r: 36,
    icon: '🖥️',
    color: '#0891b2',
    label_ko: '백엔드 · 서버',
    label_en: 'Backend Server',
    short_ko: 'DB·리눅스·Docker와 FastAPI·Node·Spring·Go API',
    short_en: 'DB, Linux, Docker, and scalable backend APIs',
  },
  {
    id: 'goal-cs',
    roadmapId: 'cs-algo',
    x: 245,
    y: 362,
    r: 36,
    icon: '🎓',
    color: '#6366f1',
    label_ko: '알고리즘 · 시스템',
    label_en: 'CS & Systems',
    short_ko: '핵심 알고리즘·자료구조·C++ STL과 시스템 언어',
    short_en: 'Core algorithms, data structures, C++ STL & Rust',
  },
  {
    id: 'goal-game',
    roadmapId: 'game-mobile',
    x: 257,
    y: 985,
    r: 36,
    icon: '🎮',
    color: '#9333ea',
    label_ko: '게임 개발',
    label_en: 'Game Dev',
    short_ko: 'Unity C# 게임 스크립팅과 Modern C++ 엔진',
    short_en: 'Unity C# gameplay and Modern C++ engines',
  },
  {
    id: 'goal-mobile',
    roadmapId: 'game-mobile',
    x: 744,
    y: 1419,
    r: 34,
    icon: '📱',
    color: '#ec4899',
    label_ko: '모바일 · 임베디드',
    label_en: 'Mobile & IoT',
    short_ko: 'SwiftUI 네이티브 iOS 앱과 아두이노 하드웨어',
    short_en: 'Native SwiftUI iOS apps and Arduino hardware',
  },
];

// All 47 buildable curriculum courses mapped 1:1 with src/lib/curriculum.ts
const WORLD_NODES: WorldNode[] = [
  // Center Starter Hub
  {
    id: 'py-basic', x: 1240, y: 780, r: 38, lang: 'python',
    label_ko: 'Python 베이직', label_en: 'Python Basics',
    short_ko: '입출력·제어문·자료구조·함수·클래스 기초 완주',
    short_en: 'Core Python syntax, control flow, collections & OOP',
  },

  // --- Top Cluster: AI & Data (Direct from Python Basics!) ---
  {
    id: 'py-bigdata', x: 1163, y: 489, r: 21, lang: 'python',
    label_ko: 'Python 빅데이터', label_en: 'Big Data',
    short_ko: 'NumPy 행렬 연산과 Pandas 데이터 분석·정제',
    short_en: 'NumPy arrays and Pandas DataFrame analytics',
  },
  {
    id: 'py-ai', x: 1274, y: 321, r: 21, lang: 'python',
    label_ko: 'Python 인공지능', label_en: 'AI & ML',
    short_ko: '텐서·선형 회귀·경사하강법과 신경망 기초',
    short_en: 'Tensors, regression, gradient descent & neural nets',
  },

  // --- Python Advanced & FastAPI (Bridging Python -> Backend & AI serving!) ---
  {
    id: 'py-advanced', x: 1417, y: 641, r: 20, lang: 'python',
    label_ko: 'Python 어드밴스', label_en: 'Python Adv',
    short_ko: '데코레이터·제너레이터·심화 OOP 아키텍처',
    short_en: 'Decorators, generators, and modular OOP design',
  },
  {
    id: 'py-fastapi', x: 1761, y: 786, r: 19, lang: 'python', customIcon: 'fastapi',
    label_ko: 'FastAPI 서버', label_en: 'FastAPI',
    short_ko: '파이썬 데코레이터 기반 초고속 REST API 서버',
    short_en: 'High-speed Python REST APIs with Pydantic',
  },

  // --- Upper-Right Cluster: Web · CSS · Tailwind · JS · NPM · HTTP · TS · React · Next.js ---
  {
    id: 'web-html', x: 1513, y: 498, r: 23, lang: 'web',
    label_ko: 'HTML5 기초', label_en: 'HTML5',
    short_ko: '시맨틱 태그로 웹 페이지의 뼈대 구성',
    short_en: 'Structure web pages with semantic HTML5 tags',
  },
  {
    id: 'web-css', x: 1621, y: 324, r: 19, lang: 'web',
    label_ko: 'CSS 레이아웃', label_en: 'CSS Layout',
    short_ko: 'Flexbox·Grid로 모던 웹 화면 배치와 스타일링',
    short_en: 'Modern layouts with Flexbox and CSS Grid',
  },
  {
    id: 'web-responsive', x: 1832, y: 194, r: 18, lang: 'web',
    label_ko: '반응형 웹 UI', label_en: 'Responsive UI',
    short_ko: '모바일·데스크톱 화면에 반응하는 유동 UI',
    short_en: 'Fluid multi-device UI with media queries',
  },
  {
    id: 'web-tailwind', x: 1857, y: 337, r: 18, lang: 'web', customIcon: 'tailwind',
    label_ko: 'Tailwind CSS', label_en: 'Tailwind CSS',
    short_ko: '유틸리티 클래스로 빠르게 모던 웹 UI 조립',
    short_en: 'Rapid utility-first styling with Tailwind CSS',
  },
  {
    id: 'js-basic', x: 1696, y: 520, r: 23, lang: 'javascript',
    label_ko: 'JS 베이직', label_en: 'JS Basics',
    short_ko: '웹 화면을 움직이는 자바스크립트와 DOM 이벤트',
    short_en: 'Interactive browser logic and DOM events',
  },
  {
    id: 'js-npm', x: 1848, y: 489, r: 19, lang: 'javascript', customIcon: 'npm',
    label_ko: 'NPM · 패키지', label_en: 'NPM & Packages',
    short_ko: 'package.json·npm install·스크립트 생태계 관리',
    short_en: 'Manage JS dependencies & scripts with NPM',
  },
  {
    id: 'web-http', x: 1603, y: 721, r: 21, lang: 'web', customIcon: 'http',
    label_ko: 'HTTP · REST API', label_en: 'HTTP & REST',
    short_ko: 'GET/POST·상태코드·JSON 프론트-백엔드 통신 원리',
    short_en: 'HTTP methods, status codes, headers, and JSON',
  },
  {
    id: 'js-advanced', x: 1869, y: 644, r: 19, lang: 'javascript',
    label_ko: 'JS 비동기·심화', label_en: 'JS Async',
    short_ko: 'Promise·async/await와 Fetch 비동기 통신',
    short_en: 'Promises, async/await, and Fetch APIs',
  },
  {
    id: 'js-ts', x: 2024, y: 430, r: 19, lang: 'javascript',
    label_ko: 'TypeScript', label_en: 'TypeScript',
    short_ko: '정적 타입과 인터페이스로 견고한 JS 개발',
    short_en: 'Static types and interfaces for scalable JS',
  },
  {
    id: 'js-react', x: 2062, y: 582, r: 20, lang: 'javascript',
    label_ko: 'React UI', label_en: 'React UI',
    short_ko: '컴포넌트와 Hooks 기반 모던 프론트엔드 앱',
    short_en: 'Component architecture and React state Hooks',
  },
  {
    id: 'js-nextjs', x: 2213, y: 684, r: 19, lang: 'javascript', customIcon: 'nextjs',
    label_ko: 'Next.js 풀스택', label_en: 'Next.js',
    short_ko: 'App Router·서버 컴포넌트·API 라우트 풀스택 웹',
    short_en: 'Full-stack React with App Router & API routes',
  },

  // --- Lower-Right Cluster: SQL · Linux · Git · GitHub · Docker · Node · Java · Go · .NET ---
  {
    id: 'sql-basic', x: 1445, y: 907, r: 23, lang: 'sql',
    label_ko: 'SQL 베이직', label_en: 'SQL Basics',
    short_ko: 'SELECT·WHERE·정렬로 데이터베이스 핵심 조회',
    short_en: 'Query, filter, and sort relational data',
  },
  {
    id: 'sql-advanced', x: 1649, y: 910, r: 19, lang: 'sql',
    label_ko: 'SQL 심화·조인', label_en: 'SQL Joins',
    short_ko: '다중 테이블 JOIN과 서브쿼리·집계 분석',
    short_en: 'Multi-table JOINs, subqueries, and aggregations',
  },
  {
    id: 'js-node', x: 1984, y: 796, r: 19, lang: 'javascript',
    label_ko: 'Node.js 서버', label_en: 'Node.js API',
    short_ko: '자바스크립트로 REST API 백엔드 서버 구축',
    short_en: 'Build REST API servers with JavaScript',
  },
  {
    id: 'linux-basic', x: 1290, y: 1056, r: 21, lang: 'linux',
    label_ko: '리눅스 CLI', label_en: 'Linux CLI',
    short_ko: '터미널 디렉토리 탐색과 필수 파일 제어 명령어',
    short_en: 'Essential terminal navigation and file commands',
  },
  {
    id: 'linux-git', x: 1135, y: 1000, r: 21, lang: 'linux', customIcon: 'git',
    label_ko: 'Git 기초', label_en: 'Git Basics',
    short_ko: 'init·add·commit·log로 코드 버전 이력 관리',
    short_en: 'Version control basics: init, add, commit & log',
  },
  {
    id: 'linux-github', x: 1153, y: 1183, r: 19, lang: 'linux', customIcon: 'github',
    label_ko: 'GitHub 협업', label_en: 'GitHub Flow',
    short_ko: '브랜치·병합·push/pull과 팀 Pull Request 협업',
    short_en: 'Branches, merges, remote sync, and PR workflows',
  },
  {
    id: 'linux-shell', x: 1479, y: 1084, r: 18, lang: 'linux',
    label_ko: '쉘·파이프라인', label_en: 'Shell & Pipe',
    short_ko: 'grep 필터링과 파이프(|)·리다이렉션 데이터 가공',
    short_en: 'Text filtering with grep, pipes, and redirection',
  },
  {
    id: 'linux-admin', x: 1683, y: 1081, r: 18, lang: 'linux',
    label_ko: '리눅스 시스템', label_en: 'Linux Admin',
    short_ko: '권한(chmod)·프로세스·서버 네트워크 운영 제어',
    short_en: 'Permissions, processes, and server operations',
  },
  {
    id: 'linux-docker', x: 1882, y: 1040, r: 19, lang: 'linux', customIcon: 'docker',
    label_ko: 'Docker 컨테이너', label_en: 'Docker',
    short_ko: 'Dockerfile과 컨테이너 실행으로 어디서나 동일 배포',
    short_en: 'Package and run apps portably with Dockerfile',
  },
  {
    id: 'java-basic', x: 1513, y: 1251, r: 21, lang: 'java',
    label_ko: 'Java 베이직', label_en: 'Java Basics',
    short_ko: '강력한 정적 타입과 클래스 기반 객체지향 기초',
    short_en: 'Strongly typed classes and Java OOP foundations',
  },
  {
    id: 'java-advanced', x: 1748, y: 1251, r: 19, lang: 'java',
    label_ko: 'Java 심화', label_en: 'Java Adv',
    short_ko: '제네릭·컬렉션 프레임워크와 스트림 데이터 처리',
    short_en: 'Generics, Collections, and Stream processing',
  },
  {
    id: 'java-spring', x: 1978, y: 1217, r: 19, lang: 'java',
    label_ko: 'Java Spring', label_en: 'Java Spring',
    short_ko: 'DI와 REST 컨트롤러 기반 실무 백엔드 서버',
    short_en: 'Enterprise REST backends with Spring Boot',
  },
  {
    id: 'go-basic', x: 1370, y: 1388, r: 19, lang: 'go',
    label_ko: 'Go 베이직', label_en: 'Go Basics',
    short_ko: '간결하고 빠른 클라우드 시대 백엔드 언어 기초',
    short_en: 'Fast, clean cloud-native Go fundamentals',
  },
  {
    id: 'go-backend', x: 1618, y: 1409, r: 18, lang: 'go',
    label_ko: 'Go 백엔드 API', label_en: 'Go Backend',
    short_ko: '표준 net/http로 초경량 고성능 웹 API 구현',
    short_en: 'Lightweight web APIs with standard net/http',
  },
  {
    id: 'go-concurrency', x: 1910, y: 1388, r: 18, lang: 'go',
    label_ko: 'Go 동시성', label_en: 'Go Concurrency',
    short_ko: '고루틴과 채널로 대용량 병렬 처리 제어',
    short_en: 'Concurrent pipelines with Goroutines & Channels',
  },
  {
    id: 'cs-dotnet', x: 2062, y: 963, r: 18, lang: 'csharp',
    label_ko: 'ASP.NET Core', label_en: 'ASP.NET Core',
    short_ko: 'C# 기반 고성능 웹 API 및 클라우드 백엔드',
    short_en: 'High-performance C# web APIs with ASP.NET Core',
  },

  // --- Upper-Left Cluster: CS · Algorithms · C (Merged with Pointers!) · C++ · Rust ---
  {
    id: 'py-algo', x: 921, y: 538, r: 22, lang: 'python', customIcon: 'algo',
    label_ko: '알고리즘 핵심', label_en: 'Core Algorithms',
    short_ko: '정렬·이분탐색·DFS/BFS·DP 코딩테스트 핵심 전략',
    short_en: 'Sorting, binary search, DFS/BFS graphs, and DP',
  },
  {
    id: 'c-basic', x: 918, y: 737, r: 24, lang: 'c',
    label_ko: 'C언어 베이직', label_en: 'C Basics',
    short_ko: 'C 기초 문법부터 포인터·메모리·구조체까지 통합 정복',
    short_en: 'Complete C basics including pointers, structs & memory',
  },
  {
    id: 'c-datastruct', x: 595, y: 613, r: 19, lang: 'c',
    label_ko: 'C 자료구조', label_en: 'C Data Struct',
    short_ko: '연결 리스트·스택·큐·트리를 포인터로 직접 구현',
    short_en: 'Build linked lists, stacks, queues & trees in C',
  },
  {
    id: 'cpp-basic', x: 741, y: 467, r: 21, lang: 'cpp',
    label_ko: 'C++ 베이직', label_en: 'C++ Basics',
    short_ko: 'C 문법 위에 객체지향 클래스와 참조자 확장',
    short_en: 'C++ OOP classes, references, and fast I/O',
  },
  {
    id: 'cpp-stl', x: 521, y: 430, r: 19, lang: 'cpp',
    label_ko: 'C++ STL', label_en: 'C++ STL',
    short_ko: 'vector·map·우선순위 큐로 코딩테스트 최적화',
    short_en: 'STL containers and algorithms for coding tests',
  },
  {
    id: 'cpp-modern', x: 363, y: 721, r: 19, lang: 'cpp',
    label_ko: 'Modern C++', label_en: 'Modern C++',
    short_ko: '스마트 포인터·람다·고성능 게임/시스템 설계',
    short_en: 'Smart pointers, lambdas, and modern engines',
  },
  {
    id: 'rust-basic', x: 859, y: 290, r: 20, lang: 'rust',
    label_ko: 'Rust 베이직', label_en: 'Rust Basics',
    short_ko: '안전한 시스템 언어 Rust의 불변성과 패턴 매칭',
    short_en: 'Safe systems syntax, immutability & pattern match',
  },
  {
    id: 'rust-advanced', x: 645, y: 259, r: 18, lang: 'rust',
    label_ko: 'Rust 소유권', label_en: 'Rust Ownership',
    short_ko: '소유권·빌림·라이프타임으로 메모리 안전 보장',
    short_en: 'Compile-time memory safety via Ownership & Borrow',
  },
  {
    id: 'rust-systems', x: 440, y: 234, r: 18, lang: 'rust',
    label_ko: 'Rust 시스템', label_en: 'Rust Systems',
    short_ko: '트레이트와 무결점 동시성 저수준 시스템 구현',
    short_en: 'Traits and fearless zero-cost concurrency',
  },

  // --- Lower-Left Cluster: Game Dev & Mobile / Embedded ---
  {
    id: 'c-arduino', x: 698, y: 820, r: 19, lang: 'c',
    label_ko: 'C 아두이노', label_en: 'C Arduino',
    short_ko: '센서 입력·핀 입출력·PWM 모터 하드웨어 제어',
    short_en: 'Control sensors, pins, and motors with C',
  },
  {
    id: 'cs-basic', x: 884, y: 963, r: 22, lang: 'csharp',
    label_ko: 'C# 베이직', label_en: 'C# Basics',
    short_ko: '프로퍼티·LINQ·객체지향으로 게임과 .NET 입문',
    short_en: 'Clean OOP, properties, and LINQ foundations',
  },
  {
    id: 'cs-unity', x: 558, y: 975, r: 20, lang: 'csharp',
    label_ko: 'Unity 게임', label_en: 'Unity Game',
    short_ko: '게임 루프·물리 충돌·캐릭터 제어 스크립팅',
    short_en: 'Unity game loops, physics, and scripting',
  },
  {
    id: 'swift-basic', x: 986, y: 1161, r: 21, lang: 'swift',
    label_ko: 'Swift 베이직', label_en: 'Swift Basics',
    short_ko: '옵셔널 안전성과 모던 프로토콜 기반 애플 언어',
    short_en: 'Safe optionals and modern Swift foundations',
  },
  {
    id: 'swift-swiftui', x: 942, y: 1341, r: 18, lang: 'swift',
    label_ko: 'SwiftUI 화면', label_en: 'SwiftUI',
    short_ko: '선언형 스택 레이아웃과 @State 반응형 iOS UI',
    short_en: 'Declarative stacks and @State reactive UI',
  },
  {
    id: 'swift-ios', x: 778, y: 1205, r: 19, lang: 'swift',
    label_ko: 'iOS 앱 설계', label_en: 'iOS MVVM',
    short_ko: 'MVVM 구조와 async/await 비동기 모바일 앱',
    short_en: 'Production MVVM architecture and async/await',
  },
];

// Clean, purposeful associative knowledge graph (zero tangled spaghetti crossings!)
const WORLD_EDGES: WorldEdge[] = [
  // 1. Direct 1-hop branches from Python Basics
  { id: 'py->bigdata', from: 'py-basic', to: 'py-bigdata' },
  { id: 'py->py-adv', from: 'py-basic', to: 'py-advanced' },
  { id: 'py->algo', from: 'py-basic', to: 'py-algo' },
  { id: 'py->html', from: 'py-basic', to: 'web-html' },
  { id: 'py->sql', from: 'py-basic', to: 'sql-basic' },
  { id: 'py->c', from: 'py-basic', to: 'c-basic' },
  { id: 'py->git', from: 'py-basic', to: 'linux-git' },
  { id: 'py->linux', from: 'py-basic', to: 'linux-basic' },

  // 2. Top — AI & Data (direct from Python Basics, assisted by SQL & Python Adv)
  { id: 'bigdata->ai', from: 'py-bigdata', to: 'py-ai' },
  { id: 'py-adv->ai', from: 'py-advanced', to: 'py-ai' },
  { id: 'bigdata->goal-ai', from: 'py-bigdata', to: 'goal-ai' },
  { id: 'ai->goal-ai', from: 'py-ai', to: 'goal-ai' },

  // 3. Upper-Right — Web Frontend (2 clean parallel rivers: CSS/Design & JS/App)
  { id: 'html->css', from: 'web-html', to: 'web-css' },
  { id: 'css->tailwind', from: 'web-css', to: 'web-tailwind' },
  { id: 'css->resp', from: 'web-css', to: 'web-responsive' },
  { id: 'tailwind->react', from: 'web-tailwind', to: 'js-react' },
  { id: 'resp->goal-fe', from: 'web-responsive', to: 'goal-frontend' },

  { id: 'html->js', from: 'web-html', to: 'js-basic' },
  { id: 'js->npm', from: 'js-basic', to: 'js-npm' },
  { id: 'npm->js-adv', from: 'js-npm', to: 'js-advanced' },
  { id: 'js-adv->ts', from: 'js-advanced', to: 'js-ts' },
  { id: 'ts->react', from: 'js-ts', to: 'js-react' },
  { id: 'react->nextjs', from: 'js-react', to: 'js-nextjs' },
  { id: 'react->goal-fe', from: 'js-react', to: 'goal-frontend' },
  { id: 'nextjs->goal-fe', from: 'js-nextjs', to: 'goal-frontend' },

  // 4. Mid-Right Bridge — HTTP · FastAPI · Node.js (clean non-crossing bridges!)
  { id: 'py-adv->http', from: 'py-advanced', to: 'web-http' },
  { id: 'js->http', from: 'js-basic', to: 'web-http' },
  { id: 'http->js-adv', from: 'web-http', to: 'js-advanced' },
  { id: 'http->fastapi', from: 'web-http', to: 'py-fastapi' },
  { id: 'py-adv->fastapi', from: 'py-advanced', to: 'py-fastapi' },
  { id: 'js-adv->node', from: 'js-advanced', to: 'js-node' },
  { id: 'node->nextjs', from: 'js-node', to: 'js-nextjs' },
  { id: 'fastapi->goal-be', from: 'py-fastapi', to: 'goal-backend' },
  { id: 'node->goal-be', from: 'js-node', to: 'goal-backend' },
  { id: 'nextjs->goal-be', from: 'js-nextjs', to: 'goal-backend' },

  // 5. Lower-Right — SQL · Linux · Git · Docker · Java · Go · .NET (clean separated rivers!)
  { id: 'sql->sql-adv', from: 'sql-basic', to: 'sql-advanced' },
  { id: 'sql-adv->fastapi', from: 'sql-advanced', to: 'py-fastapi' },
  { id: 'sql-adv->node', from: 'sql-advanced', to: 'js-node' },
  { id: 'sql-adv->spring', from: 'sql-advanced', to: 'java-spring' },

  { id: 'git->github', from: 'linux-git', to: 'linux-github' },
  { id: 'linux->shell', from: 'linux-basic', to: 'linux-shell' },
  { id: 'shell->admin', from: 'linux-shell', to: 'linux-admin' },
  { id: 'admin->docker', from: 'linux-admin', to: 'linux-docker' },
  { id: 'github->docker', from: 'linux-github', to: 'linux-docker' },
  { id: 'docker->goal-be', from: 'linux-docker', to: 'goal-backend' },

  { id: 'linux->java', from: 'linux-basic', to: 'java-basic' },
  { id: 'java->java-adv', from: 'java-basic', to: 'java-advanced' },
  { id: 'java-adv->spring', from: 'java-advanced', to: 'java-spring' },
  { id: 'spring->goal-be', from: 'java-spring', to: 'goal-backend' },

  { id: 'linux->go', from: 'linux-basic', to: 'go-basic' },
  { id: 'go->go-be', from: 'go-basic', to: 'go-backend' },
  { id: 'go-be->go-conc', from: 'go-backend', to: 'go-concurrency' },
  { id: 'go-conc->goal-be', from: 'go-concurrency', to: 'goal-backend' },

  { id: 'cs->dotnet', from: 'cs-basic', to: 'cs-dotnet' },
  { id: 'dotnet->goal-be', from: 'cs-dotnet', to: 'goal-backend' },

  // 6. Upper-Left — CS · Algorithms · C (merged!) · C++ · Rust
  { id: 'c->ds', from: 'c-basic', to: 'c-datastruct' },
  { id: 'c->cpp', from: 'c-basic', to: 'cpp-basic' },
  { id: 'c->rust', from: 'c-basic', to: 'rust-basic' },
  { id: 'c->algo', from: 'c-basic', to: 'py-algo' },
  { id: 'ds->stl', from: 'c-datastruct', to: 'cpp-stl' },
  { id: 'cpp->stl', from: 'cpp-basic', to: 'cpp-stl' },
  { id: 'algo->stl', from: 'py-algo', to: 'cpp-stl' },
  { id: 'stl->cpp-mod', from: 'cpp-stl', to: 'cpp-modern' },
  { id: 'rust->rust-adv', from: 'rust-basic', to: 'rust-advanced' },
  { id: 'rust-adv->rust-sys', from: 'rust-advanced', to: 'rust-systems' },
  { id: 'algo->goal-cs', from: 'py-algo', to: 'goal-cs' },
  { id: 'ds->goal-cs', from: 'c-datastruct', to: 'goal-cs' },
  { id: 'stl->goal-cs', from: 'cpp-stl', to: 'goal-cs' },
  { id: 'cpp-mod->goal-cs', from: 'cpp-modern', to: 'goal-cs' },
  { id: 'rust-sys->goal-cs', from: 'rust-systems', to: 'goal-cs' },

  // 7. Lower-Left — Game · Mobile · Embedded
  { id: 'c->arduino', from: 'c-basic', to: 'c-arduino' },
  { id: 'c->cs', from: 'c-basic', to: 'cs-basic' },
  { id: 'cs->unity', from: 'cs-basic', to: 'cs-unity' },
  { id: 'cs->swift', from: 'cs-basic', to: 'swift-basic' },
  { id: 'unity->goal-game', from: 'cs-unity', to: 'goal-game' },
  { id: 'cpp-mod->goal-game', from: 'cpp-modern', to: 'goal-game' },
  { id: 'swift->swiftui', from: 'swift-basic', to: 'swift-swiftui' },
  { id: 'swiftui->ios', from: 'swift-swiftui', to: 'swift-ios' },
  { id: 'ios->goal-mobile', from: 'swift-ios', to: 'goal-mobile' },
  { id: 'arduino->goal-mobile', from: 'c-arduino', to: 'goal-mobile' },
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
  progressByModule,
  onSelectRoadmap,
  onSwitchToList,
}: QuestWorldMapProps) {
  const router = useRouter();

  const [zoom, setZoom] = useState<number>(START_ZOOM);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const dragRef = useRef<{ sx: number; sy: number; px: number; py: number; moved: boolean } | null>(null);

  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [hoverPos, setHoverPos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [pinnedGoalId, setPinnedGoalId] = useState<string | null>(null);
  const [showOnboardingHint, setShowOnboardingHint] = useState<boolean>(true);
  const [lockedNotice, setLockedNotice] = useState<string | null>(null);
  const noticeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const viewportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    return () => {
      if (noticeTimerRef.current) clearTimeout(noticeTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      setHoveredId(null);
      setShowOnboardingHint(false);
      const factor = e.deltaY < 0 ? 1.12 : 1 / 1.12;
      setZoom((prev) => Math.max(0.36, Math.min(2.4, Number((prev * factor).toFixed(2)))));
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, []);

  const courseMap = useMemo(() => new Map(WORLD_NODES.map((n) => [n.id, n])), []);
  const kingMap = useMemo(() => new Map(KING_GOALS.map((g) => [g.id, g])), []);

  const pointMap = useMemo(() => {
    const m = new Map<string, { x: number; y: number; r: number }>();
    for (const n of WORLD_NODES) m.set(n.id, { x: n.x, y: n.y, r: n.r });
    for (const g of KING_GOALS) m.set(g.id, { x: g.x, y: g.y, r: g.r });
    return m;
  }, []);

  const incoming = useMemo(() => {
    const inc = new Map<string, WorldEdge[]>();
    for (const e of WORLD_EDGES) {
      if (!inc.has(e.to)) inc.set(e.to, []);
      inc.get(e.to)!.push(e);
    }
    return inc;
  }, []);

  const getModuleCompletionPct = (nodeId: string): number => {
    const entry = findCurriculumModuleById(nodeId);
    if (!entry || entry.module.isLocked) return 0;
    const done = progressByModule[nodeId] || 0;
    return Math.min(100, Math.round((done / Math.max(1, entry.module.totalLevels)) * 100));
  };

  const getDestinationEdgeStyle = (toId: string): { color: string; marker: string } => {
    const kg = kingMap.get(toId);
    if (kg) {
      return { color: kg.color, marker: `url(#const-arr-${kg.id})` };
    }
    const entry = findCurriculumModuleById(toId);
    const diff = entry?.module.difficulty;
    if (diff === '중급') return { color: DIFFICULTY_COLORS['중급'], marker: 'url(#const-arr-mid)' };
    if (diff === '심화') return { color: DIFFICULTY_COLORS['심화'], marker: 'url(#const-arr-adv)' };
    return { color: DIFFICULTY_COLORS['입문'], marker: 'url(#const-arr-basic)' };
  };

  // Highlighting rule:
  // - Hovering ANY course node (including Python Basics) -> STRICTLY 1-hop immediate connected lines & neighbor nodes!
  // - Hovering/pinning an outer King Goal node -> backward BFS tracing all paths into that destination goal!
  const focusId = hoveredId || pinnedGoalId;
  const trace = useMemo(() => {
    const litNodes = new Set<string>();
    const litEdges = new Set<string>();
    let accent = '#0ea5e9';

    if (!focusId) {
      return { litNodes, litEdges, accent, isTracing: false };
    }

    if (kingMap.has(focusId)) {
      const kg = kingMap.get(focusId)!;
      accent = kg.color;
      const q = [focusId];
      litNodes.add(focusId);
      while (q.length > 0) {
        const cur = q.shift()!;
        for (const e of incoming.get(cur) || []) {
          litEdges.add(e.id);
          if (!litNodes.has(e.from)) {
            litNodes.add(e.from);
            q.push(e.from);
          }
        }
      }
      return { litNodes, litEdges, accent, isTracing: true };
    }

    // Course node -> STRICT 1-HOP IMMEDIATE NEIGHBORS ONLY!
    litNodes.add(focusId);
    const entry = findCurriculumModuleById(focusId);
    if (entry) accent = DIFFICULTY_COLORS[entry.module.difficulty] || '#0ea5e9';

    for (const e of WORLD_EDGES) {
      if (e.from === focusId || e.to === focusId) {
        litEdges.add(e.id);
        litNodes.add(e.from);
        litNodes.add(e.to);
      }
    }

    return { litNodes, litEdges, accent, isTracing: true };
  }, [focusId, kingMap, incoming]);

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
    const ex = b.x - ux * (b.r + 6);
    const ey = b.y - uy * (b.r + 6);
    const bend = Math.min(18, dist * 0.06);
    const mx = (sx + ex) / 2 - uy * bend;
    const my = (sy + ey) / 2 + ux * bend;
    return `M ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button, a')) return;
    setHoveredId(null);
    if (pinnedGoalId) setPinnedGoalId(null);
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

  const handleCourseClick = (node: WorldNode) => {
    if (dragRef.current?.moved) return;
    const entry = findCurriculumModuleById(node.id);
    if (!entry) return;
    if (!entry.module.isLocked) {
      router.push(entry.module.practiceUrl);
      return;
    }
    const title = isEn ? node.label_en : node.label_ko;
    setLockedNotice(
      isEn
        ? `${title} is coming soon. Start from Python Basics!`
        : `${title} 과정은 오픈 준비 중입니다. Python 베이직부터 시작해보세요!`
    );
    if (noticeTimerRef.current) clearTimeout(noticeTimerRef.current);
    noticeTimerRef.current = setTimeout(() => setLockedNotice(null), 2600);
  };

  const handleKingClick = (goal: KingGoalNode) => {
    if (dragRef.current?.moved) return;
    setShowOnboardingHint(false);
    const nextPinned = pinnedGoalId === goal.id ? null : goal.id;
    setPinnedGoalId(nextPinned);
    if (nextPinned) {
      onSelectRoadmap(goal.roadmapId);
      if (zoom > 0.85) {
        setZoom(FULL_ZOOM);
        setPan({ x: 0, y: 0 });
      }
    }
  };

  const getDifficultyLabel = (diff: CourseModule['difficulty']) => {
    if (diff === '입문') return isEn ? 'Beginner' : '입문';
    if (diff === '중급') return isEn ? 'Intermediate' : '중급';
    if (diff === '심화') return isEn ? 'Advanced' : '심화';
    return diff;
  };

  const hoveredCourse = hoveredId ? courseMap.get(hoveredId) : null;
  const hoveredCourseEntry = hoveredId ? findCurriculumModuleById(hoveredId) : null;
  const hoveredKing = hoveredId ? kingMap.get(hoveredId) : null;

  const hoverCardPos = useMemo(() => {
    if (typeof window === 'undefined') return { left: 0, top: 0 };
    const cardW = 248;
    const cardH = 108;
    const pad = 24;
    let left = hoverPos.x + pad;
    let top = hoverPos.y - cardH / 2;
    if (left + cardW > window.innerWidth - 14) left = hoverPos.x - cardW - pad;
    if (left < 14) left = 14;
    if (top < 74) top = 74;
    if (top + cardH > window.innerHeight - 14) top = window.innerHeight - cardH - 14;
    return { left, top };
  }, [hoverPos]);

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
        backgroundColor: '#f6fafd',
        backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)',
        backgroundSize: '28px 28px',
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
        .quest-orbit-ring-wrap {
          animation: questOrbitSpin 9s linear infinite;
        }
      `}</style>

      {/* =====================================================================
          1. FULL-BLEED INTERACTIVE CONSTELLATION WORLD CANVAS (NO CLUTTER!)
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
          {/* SVG Directional Edges */}
          <svg
            width={WORLD_W}
            height={WORLD_H}
            viewBox={`0 0 ${WORLD_W} ${WORLD_H}`}
            style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'visible' }}
          >
            <defs>
              <marker
                id="const-arr-muted"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="4.5"
                markerHeight="4.5"
                orient="auto-start-reverse"
              >
                <path d="M 0 2 L 8 5 L 0 8 z" fill="#cbd5e1" />
              </marker>
              <marker
                id="const-arr-done"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="5.2"
                markerHeight="5.2"
                orient="auto-start-reverse"
              >
                <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#059669" />
              </marker>
              <marker
                id="const-arr-progress"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="5"
                markerHeight="5"
                orient="auto-start-reverse"
              >
                <path d="M 0 1.8 L 8.2 5 L 0 8.2 z" fill="#0284c7" />
              </marker>
              {[
                { id: 'const-arr-basic', color: DIFFICULTY_COLORS['입문'] },
                { id: 'const-arr-mid', color: DIFFICULTY_COLORS['중급'] },
                { id: 'const-arr-adv', color: DIFFICULTY_COLORS['심화'] },
                ...KING_GOALS.map((g) => ({ id: `const-arr-${g.id}`, color: g.color })),
              ].map((m) => (
                <marker
                  key={m.id}
                  id={m.id}
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="5"
                  markerHeight="5"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1.8 L 8.2 5 L 0 8.2 z" fill={m.color} />
                </marker>
              ))}
            </defs>

            {WORLD_EDGES.map((edge) => {
              const pa = courseMap.has(edge.from) ? getModuleCompletionPct(edge.from) : 0;
              const pb = courseMap.has(edge.to) ? getModuleCompletionPct(edge.to) : 0;
              const isCompletedRoad = pa === 100 && pb === 100;
              const isProgressTrail = pa === 100 && pb > 0;
              const isLit = trace.isTracing && trace.litEdges.has(edge.id);
              const d = getEdgePath(edge);

              let stroke = '#cbd5e1';
              let strokeWidth = 1.2;
              let opacity = trace.isTracing ? 0.08 : 0.3;
              let marker = 'url(#const-arr-muted)';

              if (isCompletedRoad) {
                stroke = '#059669';
                strokeWidth = 3.6;
                opacity = 0.96;
                marker = 'url(#const-arr-done)';
              } else if (isProgressTrail) {
                stroke = '#0284c7';
                strokeWidth = 2.6;
                opacity = 0.85;
                marker = 'url(#const-arr-progress)';
              } else if (isLit) {
                const destStyle = getDestinationEdgeStyle(edge.to);
                stroke = destStyle.color;
                strokeWidth = 2.2;
                opacity = 0.82;
                marker = destStyle.marker;
              }

              return (
                <path
                  key={edge.id}
                  d={d}
                  fill="none"
                  stroke={stroke}
                  strokeWidth={strokeWidth}
                  strokeLinecap="round"
                  opacity={opacity}
                  markerEnd={marker}
                  style={{ transition: 'stroke 0.2s ease, stroke-width 0.2s ease, opacity 0.2s ease' }}
                />
              );
            })}
          </svg>

          {/* All 47 Course Nodes */}
          {WORLD_NODES.map((node) => {
            const entry = findCurriculumModuleById(node.id);
            const mod = entry?.module;
            const locked = mod ? Boolean(mod.isLocked) : true;
            const diffColor = mod ? DIFFICULTY_COLORS[mod.difficulty] : '#94a3b8';
            const pct = getModuleCompletionPct(node.id);
            const isDone = pct === 100;
            const isActive = pct > 0 || !locked;
            const isHov = hoveredId === node.id;
            const isLit = trace.isTracing && trace.litNodes.has(node.id);

            const diameter = node.r * 2;
            const orbitSize = diameter + 20;
            const orbitR = node.r + 7;
            const innerR = node.r - 5.5;
            const innerCirc = 2 * Math.PI * innerR;
            const dashOffset = innerCirc * (1 - pct / 100);
            const iconSize = node.r >= 30 ? 28 : node.r >= 22 ? 20 : 16;

            let filterStyle = 'grayscale(1) contrast(0.92)';
            let nodeOpacity = trace.isTracing ? 0.34 : 0.68;
            let borderColor = '#94a3b8';
            let bgColor = '#f8fafc';

            if (isDone) {
              filterStyle = 'none';
              nodeOpacity = 1;
              borderColor = '#059669';
              bgColor = '#ecfdf5';
            } else if (isActive) {
              filterStyle = 'none';
              nodeOpacity = 1;
              borderColor = diffColor;
              bgColor = '#ffffff';
            } else if (isHov) {
              filterStyle = 'grayscale(0.28) saturate(0.75) brightness(0.97)';
              nodeOpacity = 0.88;
              borderColor = `${diffColor}bb`;
              bgColor = '#ffffff';
            } else if (isLit) {
              filterStyle = 'grayscale(0.55) saturate(0.65)';
              nodeOpacity = 0.8;
              borderColor = `${diffColor}88`;
              bgColor = '#ffffff';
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
                  opacity: nodeOpacity,
                  zIndex: isHov ? 20 : isDone || isActive ? 10 : isLit ? 6 : 3,
                  transition: 'opacity 0.2s ease',
                }}
              >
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
                      stroke={trace.accent}
                      strokeWidth={2.3}
                      strokeDasharray="10 6 4 6"
                      strokeLinecap="round"
                      opacity={0.88}
                    />
                  </svg>
                )}

                <button
                  type="button"
                  onMouseEnter={(e) => {
                    setHoveredId(node.id);
                    setHoverPos({ x: e.clientX, y: e.clientY });
                  }}
                  onMouseMove={(e) => {
                    if (hoveredId === node.id) setHoverPos({ x: e.clientX, y: e.clientY });
                  }}
                  onMouseLeave={() => setHoveredId((prev) => (prev === node.id ? null : prev))}
                  onClick={() => handleCourseClick(node)}
                  style={{
                    position: 'relative',
                    width: '100%',
                    height: '100%',
                    borderRadius: '999px',
                    background: bgColor,
                    border: `${isDone ? 3 : isActive ? 2.5 : isHov ? 2.2 : 1.8}px solid ${borderColor}`,
                    boxSizing: 'border-box',
                    boxShadow: isDone
                      ? '0 6px 20px -4px rgba(5, 150, 105, 0.44)'
                      : isActive
                      ? `0 6px 18px -4px ${diffColor}40`
                      : isHov
                      ? '0 4px 12px -2px rgba(15, 23, 42, 0.14)'
                      : '0 1px 4px rgba(15, 23, 42, 0.06)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    padding: 0,
                    filter: filterStyle,
                    transform: isHov ? 'scale(1.06)' : 'scale(1)',
                    transition: 'transform 0.16s ease, filter 0.22s ease, border-color 0.2s ease, box-shadow 0.2s ease',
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
                    padding: '1px 5px',
                    borderRadius: '5px',
                    background: 'rgba(246, 250, 253, 0.88)',
                    color: isDone ? '#065f46' : isActive ? '#0f172a' : isHov ? '#334155' : '#64748b',
                    fontSize: node.r >= 30 ? '0.78rem' : '0.7rem',
                    fontWeight: isDone || isActive || isHov ? 800 : 600,
                    whiteSpace: 'nowrap',
                    pointerEvents: 'none',
                  }}
                >
                  {isEn ? node.label_en : node.label_ko}
                </span>
              </div>
            );
          })}

          {/* 6 Outer Perimeter "King" Destination Nodes */}
          {KING_GOALS.map((goal) => {
            const isHov = hoveredId === goal.id;
            const isPinned = pinnedGoalId === goal.id;
            const isReached = trace.isTracing && trace.litNodes.has(goal.id);
            const diameter = goal.r * 2;
            const orbitSize = diameter + 22;
            const orbitR = goal.r + 7;
            const isHighlighted = isHov || isPinned || isReached;

            return (
              <div
                key={goal.id}
                style={{
                  position: 'absolute',
                  left: `${goal.x - goal.r}px`,
                  top: `${goal.y - goal.r}px`,
                  width: `${diameter}px`,
                  height: `${diameter}px`,
                  zIndex: isHov || isPinned ? 18 : 8,
                  opacity: isHighlighted ? 0.94 : trace.isTracing ? 0.34 : 0.78,
                  transition: 'opacity 0.2s ease',
                }}
              >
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
                      stroke={goal.color}
                      strokeWidth={2.4}
                      strokeDasharray="10 6 4 6"
                      strokeLinecap="round"
                      opacity={0.9}
                    />
                  </svg>
                )}

                <button
                  type="button"
                  onMouseEnter={(e) => {
                    setHoveredId(goal.id);
                    setHoverPos({ x: e.clientX, y: e.clientY });
                  }}
                  onMouseMove={(e) => {
                    if (hoveredId === goal.id) setHoverPos({ x: e.clientX, y: e.clientY });
                  }}
                  onMouseLeave={() => setHoveredId((prev) => (prev === goal.id ? null : prev))}
                  onClick={() => handleKingClick(goal)}
                  style={{
                    position: 'relative',
                    width: '100%',
                    height: '100%',
                    borderRadius: '999px',
                    background: isPinned ? `${goal.color}1e` : isHighlighted ? '#ffffff' : '#f8fafc',
                    border: `${isPinned || isHov ? 3 : 2.2}px solid ${isHighlighted ? goal.color : '#94a3b8'}`,
                    boxSizing: 'border-box',
                    boxShadow: isHighlighted
                      ? `0 8px 22px -6px ${goal.color}45`
                      : '0 3px 10px rgba(15, 23, 42, 0.08)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.55rem',
                    cursor: 'pointer',
                    padding: 0,
                    filter: isHighlighted ? 'grayscale(0.15) saturate(0.85)' : 'grayscale(1)',
                    transform: isHov ? 'scale(1.06)' : 'scale(1)',
                    transition: 'all 0.2s ease',
                    zIndex: 2,
                  }}
                >
                  <span>{goal.icon}</span>

                  <span
                    style={{
                      position: 'absolute',
                      top: '-7px',
                      padding: '1px 6px',
                      borderRadius: '999px',
                      background: isHighlighted ? goal.color : '#64748b',
                      color: '#ffffff',
                      fontSize: '0.58rem',
                      fontWeight: 900,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '2px',
                      letterSpacing: '0.04em',
                    }}
                  >
                    <Crown size={9} />
                    <span>GOAL</span>
                  </span>
                </button>

                <span
                  style={{
                    position: 'absolute',
                    top: 'calc(100% + 6px)',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    padding: '2px 8px',
                    borderRadius: '999px',
                    background: isHighlighted ? `${goal.color}18` : 'rgba(246, 250, 253, 0.92)',
                    border: `1px solid ${isHighlighted ? `${goal.color}55` : '#e2e8f0'}`,
                    color: isHighlighted ? goal.color : '#475569',
                    fontSize: '0.74rem',
                    fontWeight: 900,
                    whiteSpace: 'nowrap',
                    pointerEvents: 'none',
                  }}
                >
                  {isEn ? goal.label_en : goal.label_ko}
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
              width: '248px',
              borderRadius: '14px',
              background: 'rgba(255, 255, 255, 0.74)',
              backdropFilter: 'blur(6px)',
              WebkitBackdropFilter: 'blur(6px)',
              border: '1px solid rgba(203, 213, 225, 0.85)',
              boxShadow: '0 10px 26px -8px rgba(15, 23, 42, 0.16)',
              padding: '11px 13px',
              pointerEvents: 'none',
              zIndex: 50,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '6px', marginBottom: '4px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', minWidth: 0 }}>
                {renderNodeIcon(hoveredCourse, 17)}
                <span style={{ fontSize: '0.82rem', fontWeight: 900, color: '#0f172a', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {isEn ? hoveredCourse.label_en : hoveredCourse.label_ko}
                </span>
              </div>
              <span style={{ padding: '1px 6px', borderRadius: '5px', background: `${diffColor}18`, color: diffColor, fontSize: '0.65rem', fontWeight: 800, flexShrink: 0 }}>
                {getDifficultyLabel(module.difficulty)} · {module.totalLevels}Lv
              </span>
            </div>

            <p style={{ margin: '0 0 8px 0', fontSize: '0.73rem', color: '#475569', lineHeight: 1.4 }}>
              {isEn ? hoveredCourse.short_en : hoveredCourse.short_ko}
            </p>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ flex: 1, height: '5px', borderRadius: '999px', background: '#e2e8f0', overflow: 'hidden' }}>
                <div
                  style={{
                    width: `${pct}%`,
                    height: '100%',
                    borderRadius: '999px',
                    background: pct === 100 ? '#059669' : '#0ea5e9',
                  }}
                />
              </div>
              <span style={{ fontSize: '0.67rem', fontWeight: 800, color: pct === 100 ? '#059669' : pct > 0 ? '#0284c7' : '#94a3b8', whiteSpace: 'nowrap' }}>
                {pct === 100 ? '✓ 100%' : pct > 0 ? `${pct}%` : locked ? (isEn ? 'Soon' : '준비 중') : (isEn ? 'Start' : '시작 가능')}
              </span>
            </div>
          </div>
        );
      })()}

      {hoveredKing && (
        <div
          style={{
            position: 'fixed',
            left: `${hoverCardPos.left}px`,
            top: `${hoverCardPos.top}px`,
            width: '248px',
            borderRadius: '14px',
            background: 'rgba(255, 255, 255, 0.74)',
            backdropFilter: 'blur(6px)',
            WebkitBackdropFilter: 'blur(6px)',
            border: `1.5px solid ${hoveredKing.color}66`,
            boxShadow: '0 10px 26px -8px rgba(15, 23, 42, 0.16)',
            padding: '11px 13px',
            pointerEvents: 'none',
            zIndex: 50,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
            <span style={{ fontSize: '1rem' }}>{hoveredKing.icon}</span>
            <span style={{ fontSize: '0.84rem', fontWeight: 900, color: hoveredKing.color }}>
              {isEn ? hoveredKing.label_en : hoveredKing.label_ko}
            </span>
          </div>
          <p style={{ margin: 0, fontSize: '0.73rem', color: '#475569', lineHeight: 1.4 }}>
            {isEn ? hoveredKing.short_en : hoveredKing.short_ko}
          </p>
        </div>
      )}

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

      {/* Top-Center Ultra-Slim Goal Guide Bar (Zero Canvas Clutter!) */}
      <div
        style={{
          position: 'absolute',
          top: '14px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 25,
          display: 'inline-flex',
          alignItems: 'center',
          gap: '4px',
          padding: '5px 7px',
          borderRadius: '999px',
          background: 'rgba(255, 255, 255, 0.86)',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
          border: '1px solid rgba(203, 213, 225, 0.9)',
          boxShadow: '0 6px 20px -6px rgba(15, 23, 42, 0.1)',
          maxWidth: 'calc(100vw - 28px)',
          overflowX: 'auto',
          scrollbarWidth: 'none',
        }}
      >
        <button
          type="button"
          onClick={() => {
            setPinnedGoalId(null);
            setShowOnboardingHint(false);
          }}
          style={{
            padding: '5px 11px',
            borderRadius: '999px',
            border: 'none',
            background: pinnedGoalId === null ? '#0f172a' : 'transparent',
            color: pinnedGoalId === null ? '#ffffff' : '#475569',
            fontSize: '0.73rem',
            fontWeight: 800,
            cursor: 'pointer',
            whiteSpace: 'nowrap',
            flexShrink: 0,
            transition: 'all 0.15s ease',
          }}
        >
          {isEn ? 'All' : '전체'}
        </button>

        {KING_GOALS.map((g) => {
          const isSel = pinnedGoalId === g.id;
          return (
            <button
              key={g.id}
              type="button"
              onClick={() => handleKingClick(g)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                padding: '5px 10px',
                borderRadius: '999px',
                border: isSel ? `1.5px solid ${g.color}` : '1.5px solid transparent',
                background: isSel ? `${g.color}18` : 'transparent',
                color: isSel ? g.color : '#475569',
                fontSize: '0.73rem',
                fontWeight: isSel ? 800 : 700,
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                flexShrink: 0,
                transition: 'all 0.15s ease',
              }}
            >
              <span style={{ fontSize: '0.85rem' }}>{g.icon}</span>
              <span>{isEn ? g.label_en : g.label_ko}</span>
            </button>
          );
        })}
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
            background: 'rgba(15, 23, 42, 0.82)',
            backdropFilter: 'blur(6px)',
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
              ? 'Click Python Basics to start · Scroll out or pick a goal above to trace paths'
              : 'Python 베이직을 눌러 시작하세요 · 휠 축소나 상단 목표 선택으로 전체 길을 탐색할 수 있어요'}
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
          background: 'rgba(255, 255, 255, 0.9)',
          border: '1px solid #cbd5e1',
          fontSize: '0.69rem',
          fontWeight: 700,
          color: '#64748b',
        }}
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
          <span style={{ width: '8px', height: '8px', borderRadius: '999px', background: '#94a3b8' }} />
          {isEn ? 'Unstarted' : '미시작'}
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
          <span style={{ width: '8px', height: '8px', borderRadius: '999px', background: '#0ea5e9' }} />
          {isEn ? 'Active' : '진행중'}
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
          <span style={{ width: '8px', height: '8px', borderRadius: '999px', background: '#059669' }} />
          {isEn ? 'Done' : '완료'}
        </span>
        <span style={{ width: '1px', height: '11px', background: '#cbd5e1' }} />
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
          <span style={{ width: '10px', height: '2.5px', borderRadius: '2px', background: '#10b981' }} />
          {isEn ? 'Basic' : '입문'}
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
          <span style={{ width: '10px', height: '2.5px', borderRadius: '2px', background: '#3b82f6' }} />
          {isEn ? 'Mid' : '중급'}
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
          <span style={{ width: '10px', height: '2.5px', borderRadius: '2px', background: '#a855f7' }} />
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
          background: 'rgba(255, 255, 255, 0.94)',
          border: '1.5px solid #cbd5e1',
          boxShadow: '0 6px 18px rgba(15, 23, 42, 0.08)',
        }}
      >
        <button
          type="button"
          aria-label="Zoom out"
          onClick={() => setZoom((z) => Math.max(0.36, Number((z / 1.18).toFixed(2))))}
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
          onClick={() => setZoom((z) => Math.min(2.4, Number((z * 1.18).toFixed(2))))}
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
            setZoom((z) => (z > 0.85 ? FULL_ZOOM : START_ZOOM));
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
          {zoom > 0.85
            ? isEn
              ? 'Full Map'
              : '전체 맵'
            : isEn
            ? 'Focus Start'
            : '출발지 확대'}
        </button>
        <button
          type="button"
          onClick={onSwitchToList}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '4px',
            padding: '6px 10px',
            borderRadius: '9px',
            background: '#f1f5f9',
            border: '1px solid #cbd5e1',
            color: '#334155',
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
          aria-label="Center view"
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
