'use client';

import React, { useMemo, useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  Check,
  Crown,
  List,
  Lock,
  Minus,
  Play,
  Plus,
  RotateCcw,
} from 'lucide-react';
import {
  DIFFICULTY_COLORS,
  findCurriculumModuleById,
  CourseModule,
} from '@/lib/curriculum';
import LanguageIcon from '@/components/LanguageIcon';

interface WorldNode {
  id: string; // 1:1 with CourseModule.id (all 39 real modules)
  x: number;
  y: number;
  r: number;
  lang: string;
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

const WORLD_W = 1460;
const WORLD_H = 920;
const START_ZOOM = 1.38;
const FULL_ZOOM = 0.72;

// 6 Outer "King" Destination Nodes sitting along the constellation perimeter
const KING_GOALS: KingGoalNode[] = [
  {
    id: 'goal-ai',
    roadmapId: 'ai-data',
    x: 730,
    y: 78,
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
    x: 1320,
    y: 256,
    r: 36,
    icon: '🌐',
    color: '#f97316',
    label_ko: '웹 프론트엔드',
    label_en: 'Web Frontend',
    short_ko: '반응형 화면과 TypeScript·React 웹 앱 제작',
    short_en: 'Responsive UIs and TypeScript/React web apps',
  },
  {
    id: 'goal-backend',
    roadmapId: 'backend',
    x: 1316,
    y: 668,
    r: 36,
    icon: '🖥️',
    color: '#0891b2',
    label_ko: '백엔드 · 서버',
    label_en: 'Backend Server',
    short_ko: 'DB·리눅스·API 서버와 고성능 분산 백엔드',
    short_en: 'Databases, Linux, and scalable backend APIs',
  },
  {
    id: 'goal-cs',
    roadmapId: 'cs-algo',
    x: 142,
    y: 224,
    r: 36,
    icon: '🎓',
    color: '#6366f1',
    label_ko: '알고리즘 · 시스템',
    label_en: 'CS & Systems',
    short_ko: '자료구조·C++ STL 코딩테스트와 시스템 언어',
    short_en: 'Data structures, C++ STL, and systems engineering',
  },
  {
    id: 'goal-game',
    roadmapId: 'game-mobile',
    x: 148,
    y: 590,
    r: 36,
    icon: '🎮',
    color: '#9333ea',
    label_ko: '게임 개발',
    label_en: 'Game Dev',
    short_ko: 'Unity C# 게임 로직과 Modern C++ 엔진 기초',
    short_en: 'Unity C# gameplay and Modern C++ engines',
  },
  {
    id: 'goal-mobile',
    roadmapId: 'game-mobile',
    x: 422,
    y: 842,
    r: 34,
    icon: '📱',
    color: '#ec4899',
    label_ko: '모바일 · 임베디드',
    label_en: 'Mobile & IoT',
    short_ko: 'SwiftUI 네이티브 iOS 앱과 아두이노 하드웨어 제어',
    short_en: 'Native SwiftUI iOS apps and Arduino hardware',
  },
];

// All 39 real curriculum modules arranged as an organic constellation between Python Basics & the 6 King Nodes
const WORLD_NODES: WorldNode[] = [
  // Center Hub (Starter)
  {
    id: 'py-basic', x: 730, y: 460, r: 34, lang: 'python',
    label_ko: 'Python 베이직', label_en: 'Python Basics',
    short_ko: '입출력·제어문·자료구조·함수·클래스 기초 완주',
    short_en: 'Core Python syntax, control flow, collections & OOP',
  },

  // --- Top Cluster: AI & Data ---
  {
    id: 'py-advanced', x: 726, y: 318, r: 21, lang: 'python',
    label_ko: 'Python 어드밴스', label_en: 'Python Adv',
    short_ko: '데코레이터·제너레이터·심화 OOP 모듈 설계',
    short_en: 'Decorators, generators, and deep OOP design',
  },
  {
    id: 'py-bigdata', x: 660, y: 212, r: 19, lang: 'python',
    label_ko: 'Python 빅데이터', label_en: 'Big Data',
    short_ko: 'NumPy 행렬 연산과 Pandas 데이터 분석·정제',
    short_en: 'NumPy arrays and Pandas DataFrame analytics',
  },
  {
    id: 'py-ai', x: 786, y: 186, r: 20, lang: 'python',
    label_ko: 'Python 인공지능', label_en: 'AI & ML',
    short_ko: '텐서·선형 회귀·경사하강법과 신경망 기초',
    short_en: 'Tensors, regression, gradient descent & neural nets',
  },

  // --- Upper-Right Cluster: Web Frontend & JS Ecosystem ---
  {
    id: 'web-html', x: 888, y: 374, r: 23, lang: 'web',
    label_ko: 'HTML5 기초', label_en: 'HTML5',
    short_ko: '시맨틱 태그로 웹 페이지의 뼈대 구성',
    short_en: 'Structure web pages with semantic HTML5 tags',
  },
  {
    id: 'web-css', x: 990, y: 266, r: 19, lang: 'web',
    label_ko: 'CSS 레이아웃', label_en: 'CSS Layout',
    short_ko: 'Flexbox·Grid로 모던 웹 화면 배치와 스타일링',
    short_en: 'Modern layout design with Flexbox and CSS Grid',
  },
  {
    id: 'web-responsive', x: 1142, y: 188, r: 18, lang: 'web',
    label_ko: '반응형 웹 UI', label_en: 'Responsive UI',
    short_ko: '모바일·데스크톱 화면 크기에 반응하는 유동 UI',
    short_en: 'Fluid multi-device UI with media queries',
  },
  {
    id: 'js-basic', x: 1004, y: 392, r: 23, lang: 'javascript',
    label_ko: 'JS 베이직', label_en: 'JS Basics',
    short_ko: '웹 화면을 움직이는 자바스크립트와 DOM 이벤트',
    short_en: 'Interactive browser logic and DOM events',
  },
  {
    id: 'js-advanced', x: 1126, y: 382, r: 19, lang: 'javascript',
    label_ko: 'JS 비동기·심화', label_en: 'JS Async',
    short_ko: 'Promise·async/await와 Fetch 비동기 통신',
    short_en: 'Promises, async/await, and Fetch APIs',
  },
  {
    id: 'js-ts', x: 1188, y: 288, r: 19, lang: 'javascript',
    label_ko: 'TypeScript', label_en: 'TypeScript',
    short_ko: '정적 타입과 인터페이스로 안전한 JS 개발',
    short_en: 'Static types and interfaces for scalable JS',
  },
  {
    id: 'js-react', x: 1218, y: 382, r: 20, lang: 'javascript',
    label_ko: 'React UI', label_en: 'React UI',
    short_ko: '컴포넌트와 Hooks 기반 모던 프론트엔드 앱',
    short_en: 'Component architecture and React state Hooks',
  },

  // --- Lower-Right Cluster: Backend · DB · Linux · Java · Go · .NET ---
  {
    id: 'sql-basic', x: 874, y: 540, r: 23, lang: 'sql',
    label_ko: 'SQL 베이직', label_en: 'SQL Basics',
    short_ko: 'SELECT·WHERE·정렬로 데이터베이스 핵심 조회',
    short_en: 'Query, filter, and sort relational data with SQL',
  },
  {
    id: 'sql-advanced', x: 996, y: 516, r: 19, lang: 'sql',
    label_ko: 'SQL 심화·조인', label_en: 'SQL Joins',
    short_ko: '다중 테이블 JOIN과 서브쿼리·집계 분석',
    short_en: 'Multi-table JOINs, subqueries, and aggregations',
  },
  {
    id: 'js-node', x: 1172, y: 492, r: 19, lang: 'javascript',
    label_ko: 'Node.js 서버', label_en: 'Node.js API',
    short_ko: '자바스크립트로 REST API 백엔드 서버 구축',
    short_en: 'Build REST API servers with JavaScript',
  },
  {
    id: 'linux-basic', x: 842, y: 652, r: 21, lang: 'linux',
    label_ko: '리눅스 CLI', label_en: 'Linux CLI',
    short_ko: '터미널 디렉토리 탐색과 필수 파일 제어 명령어',
    short_en: 'Essential terminal navigation and file commands',
  },
  {
    id: 'linux-shell', x: 974, y: 632, r: 18, lang: 'linux',
    label_ko: '쉘·파이프라인', label_en: 'Shell & Pipe',
    short_ko: 'grep 필터링과 파이프(|)·리다이렉션 데이터 가공',
    short_en: 'Text filtering with grep, pipes, and redirection',
  },
  {
    id: 'linux-admin', x: 1118, y: 616, r: 18, lang: 'linux',
    label_ko: '리눅스 시스템', label_en: 'Linux Admin',
    short_ko: '권한(chmod)·프로세스·서버 네트워크 운영 제어',
    short_en: 'Permissions, processes, and server operations',
  },
  {
    id: 'java-basic', x: 928, y: 742, r: 21, lang: 'java',
    label_ko: 'Java 베이직', label_en: 'Java Basics',
    short_ko: '강력한 정적 타입과 클래스 기반 객체지향 기초',
    short_en: 'Strongly typed classes and Java OOP foundations',
  },
  {
    id: 'java-advanced', x: 1066, y: 728, r: 19, lang: 'java',
    label_ko: 'Java 심화', label_en: 'Java Adv',
    short_ko: '제네릭·컬렉션 프레임워크와 스트림 데이터 처리',
    short_en: 'Generics, Collections, and Stream processing',
  },
  {
    id: 'java-spring', x: 1196, y: 718, r: 19, lang: 'java',
    label_ko: 'Java Spring', label_en: 'Java Spring',
    short_ko: 'DI와 REST 컨트롤러 기반 실무 백엔드 서버',
    short_en: 'Enterprise REST backends with Spring Boot',
  },
  {
    id: 'go-basic', x: 794, y: 786, r: 19, lang: 'go',
    label_ko: 'Go 베이직', label_en: 'Go Basics',
    short_ko: '간결하고 빠른 클라우드 시대 백엔드 언어 기초',
    short_en: 'Fast, clean cloud-native Go fundamentals',
  },
  {
    id: 'go-backend', x: 952, y: 834, r: 18, lang: 'go',
    label_ko: 'Go 백엔드 API', label_en: 'Go Backend',
    short_ko: '표준 net/http로 초경량 고성능 웹 API 구현',
    short_en: 'Lightweight web APIs with standard net/http',
  },
  {
    id: 'go-concurrency', x: 1130, y: 822, r: 18, lang: 'go',
    label_ko: 'Go 동시성', label_en: 'Go Concurrency',
    short_ko: '고루틴과 채널로 대용량 병렬 처리 제어',
    short_en: 'Concurrent pipelines with Goroutines & Channels',
  },
  {
    id: 'cs-dotnet', x: 1190, y: 586, r: 18, lang: 'csharp',
    label_ko: 'ASP.NET Core', label_en: 'ASP.NET Core',
    short_ko: 'C# 기반 고성능 웹 API 및 클라우드 백엔드',
    short_en: 'High-performance C# web APIs with ASP.NET Core',
  },

  // --- Upper-Left Cluster: CS · Algorithms · Systems ---
  {
    id: 'c-basic', x: 562, y: 422, r: 23, lang: 'c',
    label_ko: 'C언어 베이직', label_en: 'C Basics',
    short_ko: '컴퓨터 원리·자료형·printf/scanf 정통 기초',
    short_en: 'Low-level C fundamentals and control flow',
  },
  {
    id: 'c-advanced', x: 432, y: 368, r: 19, lang: 'c',
    label_ko: 'C 포인터·메모리', label_en: 'C Pointers',
    short_ko: '메모리 주소·포인터 연산·구조체와 동적 할당',
    short_en: 'Memory addresses, pointers, and dynamic allocation',
  },
  {
    id: 'c-datastruct', x: 294, y: 344, r: 19, lang: 'c',
    label_ko: 'C 자료구조', label_en: 'C Data Struct',
    short_ko: '연결 리스트·스택·큐·트리를 포인터로 직접 구현',
    short_en: 'Build linked lists, stacks, queues & trees in C',
  },
  {
    id: 'cpp-basic', x: 484, y: 274, r: 21, lang: 'cpp',
    label_ko: 'C++ 베이직', label_en: 'C++ Basics',
    short_ko: 'C 문법 위에 객체지향 클래스와 참조자 확장',
    short_en: 'C++ OOP classes, references, and fast I/O',
  },
  {
    id: 'cpp-stl', x: 348, y: 256, r: 19, lang: 'cpp',
    label_ko: 'C++ STL', label_en: 'C++ STL',
    short_ko: 'vector·map·정렬·우선순위 큐로 코테 최적화',
    short_en: 'STL containers and algorithms for coding tests',
  },
  {
    id: 'cpp-modern', x: 222, y: 438, r: 19, lang: 'cpp',
    label_ko: 'Modern C++', label_en: 'Modern C++',
    short_ko: '스마트 포인터·람다·고성능 게임/시스템 설계',
    short_en: 'Smart pointers, lambdas, and modern engines',
  },
  {
    id: 'rust-basic', x: 526, y: 174, r: 20, lang: 'rust',
    label_ko: 'Rust 베이직', label_en: 'Rust Basics',
    short_ko: '안전한 시스템 언어 Rust의 불변성과 패턴 매칭',
    short_en: 'Safe systems syntax, immutability & pattern match',
  },
  {
    id: 'rust-advanced', x: 392, y: 158, r: 18, lang: 'rust',
    label_ko: 'Rust 소유권', label_en: 'Rust Ownership',
    short_ko: '소유권·빌림·라이프타임으로 메모리 안전 보장',
    short_en: 'Compile-time memory safety via Ownership & Borrow',
  },
  {
    id: 'rust-systems', x: 266, y: 146, r: 18, lang: 'rust',
    label_ko: 'Rust 시스템', label_en: 'Rust Systems',
    short_ko: '트레이트와 무결점 동시성 저수준 시스템 구현',
    short_en: 'Traits and fearless zero-cost concurrency',
  },

  // --- Lower-Left Cluster: Game Dev & Mobile / Embedded ---
  {
    id: 'cs-basic', x: 544, y: 558, r: 22, lang: 'csharp',
    label_ko: 'C# 베이직', label_en: 'C# Basics',
    short_ko: '프로퍼티·LINQ·객체지향으로 게임과 .NET 입문',
    short_en: 'Clean OOP, properties, and LINQ foundations',
  },
  {
    id: 'cs-unity', x: 344, y: 562, r: 20, lang: 'csharp',
    label_ko: 'Unity 게임', label_en: 'Unity Game',
    short_ko: '게임 루프·물리 충돌·캐릭터 제어 스크립팅',
    short_en: 'Unity game loops, physics, and scripting',
  },
  {
    id: 'c-arduino', x: 436, y: 484, r: 18, lang: 'c',
    label_ko: 'C 아두이노', label_en: 'C Arduino',
    short_ko: '센서 입력·핀 입출력·PWM 모터 하드웨어 제어',
    short_en: 'Control sensors, pins, and motors with C',
  },
  {
    id: 'swift-basic', x: 642, y: 678, r: 21, lang: 'swift',
    label_ko: 'Swift 베이직', label_en: 'Swift Basics',
    short_ko: '옵셔널 안전성과 모던 프로토콜 기반 애플 언어',
    short_en: 'Safe optionals and modern Swift foundations',
  },
  {
    id: 'swift-swiftui', x: 572, y: 774, r: 18, lang: 'swift',
    label_ko: 'SwiftUI 화면', label_en: 'SwiftUI',
    short_ko: '선언형 스택 레이아웃과 @State 반응형 iOS UI',
    short_en: 'Declarative stacks and @State reactive UI',
  },
  {
    id: 'swift-ios', x: 480, y: 710, r: 19, lang: 'swift',
    label_ko: 'iOS 앱 설계', label_en: 'iOS MVVM',
    short_ko: 'MVVM 구조와 async/await 비동기 모바일 앱',
    short_en: 'Production MVVM architecture and async/await',
  },
];

// Rich associative knowledge graph (all genuine technical relationships & cross-links, OpenTutorials style!)
const WORLD_EDGES: WorldEdge[] = [
  // Center Python Basics connections
  { id: 'py->py-adv', from: 'py-basic', to: 'py-advanced' },
  { id: 'py->html', from: 'py-basic', to: 'web-html' },
  { id: 'py->sql', from: 'py-basic', to: 'sql-basic' },
  { id: 'py->c', from: 'py-basic', to: 'c-basic' },
  { id: 'py->linux', from: 'py-basic', to: 'linux-basic' },
  { id: 'py->cs', from: 'py-basic', to: 'cs-basic' },
  { id: 'py->swift', from: 'py-basic', to: 'swift-basic' },

  // AI & Data web (including SQL <-> BigData cross-association!)
  { id: 'py-adv->bigdata', from: 'py-advanced', to: 'py-bigdata' },
  { id: 'py-adv->ai', from: 'py-advanced', to: 'py-ai' },
  { id: 'bigdata->ai', from: 'py-bigdata', to: 'py-ai' },
  { id: 'sql-adv->bigdata', from: 'sql-advanced', to: 'py-bigdata' },
  { id: 'bigdata->goal-ai', from: 'py-bigdata', to: 'goal-ai' },
  { id: 'ai->goal-ai', from: 'py-ai', to: 'goal-ai' },

  // Web Frontend & JS rich cross-links
  { id: 'html->css', from: 'web-html', to: 'web-css' },
  { id: 'css->resp', from: 'web-css', to: 'web-responsive' },
  { id: 'css->react', from: 'web-css', to: 'js-react' },
  { id: 'html->js', from: 'web-html', to: 'js-basic' },
  { id: 'js->js-adv', from: 'js-basic', to: 'js-advanced' },
  { id: 'js-adv->ts', from: 'js-advanced', to: 'js-ts' },
  { id: 'js-adv->react', from: 'js-advanced', to: 'js-react' },
  { id: 'ts->react', from: 'js-ts', to: 'js-react' },
  { id: 'resp->goal-fe', from: 'web-responsive', to: 'goal-frontend' },
  { id: 'ts->goal-fe', from: 'js-ts', to: 'goal-frontend' },
  { id: 'react->goal-fe', from: 'js-react', to: 'goal-frontend' },

  // JS/TS -> Backend Node.js bridge
  { id: 'js-adv->node', from: 'js-advanced', to: 'js-node' },
  { id: 'ts->node', from: 'js-ts', to: 'js-node' },

  // Backend · DB · Linux · Java · Go · .NET rich convergence
  { id: 'sql->sql-adv', from: 'sql-basic', to: 'sql-advanced' },
  { id: 'sql->linux', from: 'sql-basic', to: 'linux-basic' },
  { id: 'sql-adv->node', from: 'sql-advanced', to: 'js-node' },
  { id: 'sql-adv->spring', from: 'sql-advanced', to: 'java-spring' },
  { id: 'sql-adv->dotnet', from: 'sql-advanced', to: 'cs-dotnet' },
  { id: 'sql-adv->go-be', from: 'sql-advanced', to: 'go-backend' },
  { id: 'linux->shell', from: 'linux-basic', to: 'linux-shell' },
  { id: 'shell->admin', from: 'linux-shell', to: 'linux-admin' },
  { id: 'linux->java', from: 'linux-basic', to: 'java-basic' },
  { id: 'linux->go', from: 'linux-basic', to: 'go-basic' },
  { id: 'java->java-adv', from: 'java-basic', to: 'java-advanced' },
  { id: 'java-adv->spring', from: 'java-advanced', to: 'java-spring' },
  { id: 'go->go-be', from: 'go-basic', to: 'go-backend' },
  { id: 'go-be->go-conc', from: 'go-backend', to: 'go-concurrency' },
  { id: 'node->goal-be', from: 'js-node', to: 'goal-backend' },
  { id: 'admin->goal-be', from: 'linux-admin', to: 'goal-backend' },
  { id: 'spring->goal-be', from: 'java-spring', to: 'goal-backend' },
  { id: 'go-conc->goal-be', from: 'go-concurrency', to: 'goal-backend' },
  { id: 'dotnet->goal-be', from: 'cs-dotnet', to: 'goal-backend' },

  // CS · Algorithms · Systems rich associations
  { id: 'c->c-adv', from: 'c-basic', to: 'c-advanced' },
  { id: 'c-adv->ds', from: 'c-advanced', to: 'c-datastruct' },
  { id: 'c->cpp', from: 'c-basic', to: 'cpp-basic' },
  { id: 'c-adv->cpp', from: 'c-advanced', to: 'cpp-basic' },
  { id: 'cpp->stl', from: 'cpp-basic', to: 'cpp-stl' },
  { id: 'ds->stl', from: 'c-datastruct', to: 'cpp-stl' },
  { id: 'stl->cpp-mod', from: 'cpp-stl', to: 'cpp-modern' },
  { id: 'c-adv->rust', from: 'c-advanced', to: 'rust-basic' },
  { id: 'cpp->rust', from: 'cpp-basic', to: 'rust-basic' },
  { id: 'rust->rust-adv', from: 'rust-basic', to: 'rust-advanced' },
  { id: 'rust-adv->rust-sys', from: 'rust-advanced', to: 'rust-systems' },
  { id: 'ds->goal-cs', from: 'c-datastruct', to: 'goal-cs' },
  { id: 'stl->goal-cs', from: 'cpp-stl', to: 'goal-cs' },
  { id: 'cpp-mod->goal-cs', from: 'cpp-modern', to: 'goal-cs' },
  { id: 'rust-sys->goal-cs', from: 'rust-systems', to: 'goal-cs' },

  // OOP lineage & Game / Mobile / Embedded associations
  { id: 'c->arduino', from: 'c-basic', to: 'c-arduino' },
  { id: 'c->cs', from: 'c-basic', to: 'cs-basic' },
  { id: 'cs->unity', from: 'cs-basic', to: 'cs-unity' },
  { id: 'cs->dotnet', from: 'cs-basic', to: 'cs-dotnet' },
  { id: 'cs->java', from: 'cs-basic', to: 'java-basic' },
  { id: 'unity->goal-game', from: 'cs-unity', to: 'goal-game' },
  { id: 'cpp-mod->goal-game', from: 'cpp-modern', to: 'goal-game' },
  { id: 'swift->swiftui', from: 'swift-basic', to: 'swift-swiftui' },
  { id: 'swiftui->ios', from: 'swift-swiftui', to: 'swift-ios' },
  { id: 'ios->goal-mobile', from: 'swift-ios', to: 'goal-mobile' },
  { id: 'arduino->goal-mobile', from: 'c-arduino', to: 'goal-mobile' },
];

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

  const [zoom, setZoom] = useState<number>(START_ZOOM);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const dragRef = useRef<{ sx: number; sy: number; px: number; py: number; moved: boolean } | null>(null);

  // Strict hover-only state (either a course node ID or a King Goal ID like 'goal-ai')
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [hoverPos, setHoverPos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [pinnedGoalId, setPinnedGoalId] = useState<string | null>(null);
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
      const delta = e.deltaY < 0 ? 0.12 : -0.12;
      setZoom((prev) => Math.max(0.52, Math.min(1.85, Number((prev + delta).toFixed(2)))));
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

  // Build adjacency lists for dynamic BFS backtracking / forward reachability (no rigid preset lines!)
  const { incoming, outgoing } = useMemo(() => {
    const inc = new Map<string, WorldEdge[]>();
    const out = new Map<string, WorldEdge[]>();
    for (const e of WORLD_EDGES) {
      if (!inc.has(e.to)) inc.set(e.to, []);
      if (!out.has(e.from)) out.set(e.from, []);
      inc.get(e.to)!.push(e);
      out.get(e.from)!.push(e);
    }
    return { incoming: inc, outgoing: out };
  }, []);

  const getModuleCompletionPct = (nodeId: string): number => {
    const entry = findCurriculumModuleById(nodeId);
    if (!entry || entry.module.isLocked) return 0;
    const done = progressByModule[nodeId] || 0;
    return Math.min(100, Math.round((done / Math.max(1, entry.module.totalLevels)) * 100));
  };

  // Dynamic constellation trace:
  // - Hovering/pinning a King Goal -> traces ALL prerequisite paths leading into that goal!
  // - Hovering a course node -> traces direct ancestors back to start + direct forward connections & reachable King Goals!
  const focusId = hoveredId || pinnedGoalId;
  const trace = useMemo(() => {
    const litNodes = new Set<string>();
    const litEdges = new Set<string>();
    const reachableGoals: KingGoalNode[] = [];
    let accent = '#0ea5e9';

    if (!focusId) {
      return { litNodes, litEdges, reachableGoals, accent, isTracing: false };
    }

    if (kingMap.has(focusId)) {
      const kg = kingMap.get(focusId)!;
      accent = kg.color;
      reachableGoals.push(kg);
      // BFS backward from King Goal to illuminate every valid road leading to this destination!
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
      return { litNodes, litEdges, reachableGoals, accent, isTracing: true };
    }

    // Focus is a course node: trace prerequisites backward + forward connections to King Goals
    litNodes.add(focusId);
    const entry = findCurriculumModuleById(focusId);
    if (entry) accent = DIFFICULTY_COLORS[entry.module.difficulty] || '#0ea5e9';

    // Backward BFS (how to get here)
    const qb = [focusId];
    const seenB = new Set([focusId]);
    while (qb.length > 0) {
      const cur = qb.shift()!;
      for (const e of incoming.get(cur) || []) {
        litEdges.add(e.id);
        litNodes.add(e.from);
        if (!seenB.has(e.from)) {
          seenB.add(e.from);
          qb.push(e.from);
        }
      }
    }

    // Forward BFS (where this course leads & which King Goals it unlocks!)
    const qf = [focusId];
    const seenF = new Set([focusId]);
    const goalSeen = new Set<string>();
    while (qf.length > 0) {
      const cur = qf.shift()!;
      for (const e of outgoing.get(cur) || []) {
        litEdges.add(e.id);
        litNodes.add(e.to);
        if (kingMap.has(e.to) && !goalSeen.has(e.to)) {
          goalSeen.add(e.to);
          reachableGoals.push(kingMap.get(e.to)!);
        }
        if (!seenF.has(e.to) && !kingMap.has(e.to)) {
          seenF.add(e.to);
          qf.push(e.to);
        }
      }
    }

    return { litNodes, litEdges, reachableGoals, accent, isTracing: true };
  }, [focusId, kingMap, incoming, outgoing]);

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
    if ((e.target as HTMLElement).closest('button, a, aside')) return;
    setHoveredId(null);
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
        : `${title} 과정은 오픈 준비 중입니다. Python 베이직부터 정복해보세요!`
    );
    if (noticeTimerRef.current) clearTimeout(noticeTimerRef.current);
    noticeTimerRef.current = setTimeout(() => setLockedNotice(null), 2600);
  };

  const handleKingClick = (goal: KingGoalNode) => {
    if (dragRef.current?.moved) return;
    setPinnedGoalId((prev) => (prev === goal.id ? null : goal.id));
    onSelectRoadmap(goal.roadmapId);
    // Automatically zoom out slightly if zoomed way in so the full path to the King Goal is visible
    if (zoom > 0.95) {
      setZoom(FULL_ZOOM);
      setPan({ x: 0, y: 0 });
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
    const pad = 18;
    let left = hoverPos.x + pad;
    let top = hoverPos.y - cardH / 2;
    if (left + cardW > window.innerWidth - 14) left = hoverPos.x - cardW - pad;
    if (left < 14) left = 14;
    if (top < 74) top = 74;
    if (top + cardH > window.innerHeight - 14) top = window.innerHeight - cardH - 14;
    return { left, top };
  }, [hoverPos]);

  const pyMod = findCurriculumModuleById('py-basic')?.module;
  const pyPct = getModuleCompletionPct('py-basic');
  const pyNext = nextLevelByModule['py-basic'] || 1;

  // Compute left-panel step summary for current focus (King Goal or Hovered Course)
  const panelGoal =
    (hoveredKing || (pinnedGoalId ? kingMap.get(pinnedGoalId) : null)) ||
    trace.reachableGoals[0] ||
    null;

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
        backgroundSize: '24px 24px',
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
          1. INTERACTIVE CONSTELLATION WORLD CANVAS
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
          {/* SVG Layer: Associative Constellation Arrows + Strictly Hover-Only Rotating Ring */}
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
                id="const-arr-lit"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="5"
                markerHeight="5"
                orient="auto-start-reverse"
              >
                <path d="M 0 1.8 L 8.2 5 L 0 8.2 z" fill={trace.accent} />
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
            </defs>

            {WORLD_EDGES.map((edge) => {
              const pa = courseMap.has(edge.from) ? getModuleCompletionPct(edge.from) : 0;
              const pb = courseMap.has(edge.to) ? getModuleCompletionPct(edge.to) : 0;
              const isCompletedRoad = pa === 100 && pb === 100;
              const isProgressTrail = pa === 100 && pb > 0;
              const isLit = trace.isTracing && trace.litEdges.has(edge.id);
              const d = getEdgePath(edge);

              let stroke = '#cbd5e1';
              let strokeWidth = 1.25;
              let opacity = trace.isTracing ? 0.22 : 0.62;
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
                marker = 'url(#const-arr-lit)';
              } else if (isLit) {
                // Subtle, clear contrast when tracing paths (never overblown neon)
                stroke = trace.accent;
                strokeWidth = 2.1;
                opacity = 0.68;
                marker = 'url(#const-arr-lit)';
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

          {/* All 39 Course Nodes: Unstarted = Grayscale -> Hover = Soft Color (dimmer than active) -> Active/Done = Vivid Full Color */}
          {WORLD_NODES.map((node) => {
            const entry = findCurriculumModuleById(node.id);
            const mod = entry?.module;
            const locked = mod ? Boolean(mod.isLocked) : true;
            const diffColor = mod ? DIFFICULTY_COLORS[mod.difficulty] : '#94a3b8';
            const pct = getModuleCompletionPct(node.id);
            const isDone = pct === 100;
            const isActive = pct > 0 || !locked; // Unlocked/started or completed = vivid color!
            const isHov = hoveredId === node.id;
            const isLit = trace.isTracing && trace.litNodes.has(node.id);

            const diameter = node.r * 2;
            const orbitSize = diameter + 20;
            const orbitR = node.r + 7;
            const innerR = node.r - 5.5;
            const innerCirc = 2 * Math.PI * innerR;
            const dashOffset = innerCirc * (1 - pct / 100);
            const iconSize = node.r >= 30 ? 28 : node.r >= 22 ? 20 : 16;

            // 3-tier color & brightness hierarchy:
            // Tier 1 (Completed / Actively learning): Full vibrant color, opacity 1
            // Tier 2 (Unstarted + Hovered or in traced path): Gentle muted color, softer than active
            // Tier 3 (Unstarted + Idle): Full grayscale, calm subdued presence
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
              // Softly lit with gentle color — intentionally less bright than active/completed nodes!
              filterStyle = 'grayscale(0.28) saturate(0.75) brightness(0.97)';
              nodeOpacity = 0.88;
              borderColor = `${diffColor}bb`;
              bgColor = '#ffffff';
            } else if (isLit) {
              filterStyle = 'grayscale(0.55) saturate(0.65)';
              nodeOpacity = 0.78;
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
                {/* Strictly Hover-Only Slow Rotating Orbit Ring — pixel-exact concentric with circle */}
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
                  {/* Inner Round Progress Ring — 100% centered inside padding box */}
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
                    <LanguageIcon language={node.lang} size={iconSize} />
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

                {/* Label positioned strictly BELOW the circle without shifting circle center */}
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

          {/* 6 Outer Perimeter "King" Destination Nodes (AI, Frontend, Backend, CS, Game, Mobile/IoT) */}
          {KING_GOALS.map((goal) => {
            const isHov = hoveredId === goal.id;
            const isPinned = pinnedGoalId === goal.id;
            const isReachedByTrace = trace.isTracing && trace.litNodes.has(goal.id);
            const diameter = goal.r * 2;
            const orbitSize = diameter + 22;
            const orbitR = goal.r + 7;
            const isHighlighted = isHov || isPinned || isReachedByTrace;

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
                  opacity: isHighlighted ? 0.94 : trace.isTracing ? 0.36 : 0.78,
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
                    background: isPinned
                      ? `${goal.color}1e`
                      : isHighlighted
                      ? '#ffffff'
                      : '#f8fafc',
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
          2. FLOATING LEFT GOAL & PATH PANEL (DYNAMICALLY SYNCED ON HOVER)
          ===================================================================== */}
      <aside
        style={{
          position: 'absolute',
          left: '18px',
          top: '18px',
          width: '264px',
          maxWidth: 'calc(100vw - 36px)',
          borderRadius: '20px',
          background: 'rgba(255, 255, 255, 0.94)',
          backdropFilter: 'blur(10px)',
          border: '1.5px solid #cbd5e1',
          boxShadow: '0 10px 30px -8px rgba(15, 23, 42, 0.12)',
          padding: '14px 15px',
          zIndex: 25,
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontSize: '0.82rem', fontWeight: 900, color: '#0f172a' }}>
            {isEn ? 'Destination Goals' : '목표별 학습 지도'}
          </span>
          {pinnedGoalId && (
            <button
              type="button"
              onClick={() => setPinnedGoalId(null)}
              style={{
                border: 'none',
                background: 'transparent',
                color: '#0284c7',
                fontSize: '0.7rem',
                fontWeight: 800,
                cursor: 'pointer',
                padding: 0,
              }}
            >
              {isEn ? 'Clear' : '선택 해제'}
            </button>
          )}
        </div>

        {/* 6 King Goal Quick Selectors */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }}>
          {KING_GOALS.map((g) => {
            const isSelected = pinnedGoalId === g.id || hoveredId === g.id;
            const isReachable = hoveredCourse !== null && trace.reachableGoals.some((rg) => rg.id === g.id);
            return (
              <button
                key={g.id}
                type="button"
                onMouseEnter={() => setHoveredId(g.id)}
                onMouseLeave={() => setHoveredId((prev) => (prev === g.id ? null : prev))}
                onClick={() => handleKingClick(g)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '6px 8px',
                  borderRadius: '11px',
                  background: isSelected || isReachable ? `${g.color}18` : '#f8fafc',
                  border: isSelected
                    ? `1.6px solid ${g.color}`
                    : isReachable
                    ? `1.3px solid ${g.color}70`
                    : '1px solid #e2e8f0',
                  color: isSelected || isReachable ? '#0f172a' : '#475569',
                  fontSize: '0.72rem',
                  fontWeight: isSelected || isReachable ? 800 : 600,
                  cursor: 'pointer',
                  textAlign: 'left',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  transition: 'all 0.14s ease',
                }}
              >
                <span style={{ fontSize: '0.9rem', flexShrink: 0 }}>{g.icon}</span>
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {isEn ? g.label_en : g.label_ko}
                </span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Live Path Readout */}
        <div
          style={{
            padding: '10px 11px',
            borderRadius: '12px',
            background: '#f8fafc',
            border: '1px solid #e2e8f0',
            fontSize: '0.73rem',
            color: '#475569',
            lineHeight: 1.45,
          }}
        >
          {hoveredCourse ? (
            <>
              <div style={{ fontWeight: 800, color: '#0f172a', marginBottom: '3px' }}>
                {isEn ? hoveredCourse.label_en : hoveredCourse.label_ko}
              </div>
              {trace.reachableGoals.length > 0 ? (
                <div>
                  {isEn ? 'Connects to: ' : '연결 목표: '}
                  <strong style={{ color: '#0f172a' }}>
                    {trace.reachableGoals.map((rg) => (isEn ? rg.label_en : rg.label_ko)).join(', ')}
                  </strong>
                </div>
              ) : (
                <div>{isEn ? hoveredCourse.short_en : hoveredCourse.short_ko}</div>
              )}
            </>
          ) : panelGoal ? (
            <>
              <div style={{ fontWeight: 800, color: panelGoal.color, marginBottom: '3px' }}>
                {panelGoal.icon} {isEn ? panelGoal.label_en : panelGoal.label_ko}
              </div>
              <div>{isEn ? panelGoal.short_en : panelGoal.short_ko}</div>
            </>
          ) : (
            <div>
              {isEn
                ? 'Hover any course or outer goal to reveal every connected path.'
                : '노드나 외곽 목표에 마우스를 올리면 연결된 모든 갈래길이 표시됩니다.'}
            </div>
          )}
        </div>

        {/* Direct Starter CTA */}
        <Link
          href={pyMod?.practiceUrl || '/practice/python_basic'}
          style={{
            textDecoration: 'none',
            padding: '9px 12px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #059669 0%, #0ea5e9 100%)',
            color: '#ffffff',
            fontSize: '0.78rem',
            fontWeight: 800,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px',
            boxShadow: '0 4px 12px rgba(14, 165, 233, 0.24)',
          }}
        >
          <Play size={12} fill="#ffffff" />
          <span>
            {pyPct > 0
              ? isEn
                ? `Continue Python (Lv.${pyNext})`
                : `Python 베이직 Lv.${pyNext} 이어하기`
              : isEn
              ? 'Start Python Basics'
              : 'Python 베이직 시작하기'}
          </span>
          <ArrowRight size={12} />
        </Link>

        {/* Minimal Footer: Color Status Legend + List View Switch */}
        <div
          style={{
            paddingTop: '8px',
            borderTop: '1px solid #e2e8f0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '6px',
          }}
        >
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '0.67rem', fontWeight: 700, color: '#64748b' }}>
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
              fontSize: '0.69rem',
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
          3. STRICTLY HOVER-ONLY COMPACT MAP CARD (MINIMAL 2-3 LINES!)
          ===================================================================== */}
      {hoveredCourse && hoveredCourseEntry && (() => {
        const { track, module } = hoveredCourseEntry;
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
              background: 'rgba(255, 255, 255, 0.96)',
              border: '1px solid #cbd5e1',
              boxShadow: '0 12px 28px -8px rgba(15, 23, 42, 0.2)',
              padding: '11px 13px',
              pointerEvents: 'none',
              zIndex: 50,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '6px', marginBottom: '4px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', minWidth: 0 }}>
                <LanguageIcon language={track.id} size={18} />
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
            background: 'rgba(255, 255, 255, 0.96)',
            border: `1.5px solid ${hoveredKing.color}60`,
            boxShadow: '0 12px 28px -8px rgba(15, 23, 42, 0.2)',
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

      {/* =====================================================================
          4. BOTTOM-RIGHT ZOOM & VIEW CONTROLS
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
          onClick={() => setZoom((z) => Math.max(0.52, Number((z - 0.16).toFixed(2))))}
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
              ? 'Full Map'
              : '전체 맵 보기'
            : isEn
            ? 'Focus Start'
            : '출발지 확대'}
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
