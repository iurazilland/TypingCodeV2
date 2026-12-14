import { PracticeRound, PracticeQuestion } from '@/lib/practiceTypes';

const b = (ans: string): string => '§'.repeat(ans.length + 1);

interface ResponsiveRoundSpec {
  roundNumber: number;
  title_ko: string;
  title_en: string;
  description_ko: string;
  description_en: string;
  unlockedBlocks: string[];
  questions: PracticeQuestion[];
}

function mkRound(spec: ResponsiveRoundSpec): PracticeRound {
  return {
    id: `web-responsive-r${spec.roundNumber}`,
    language: 'web',
    trackId: 'web-responsive',
    moduleId: 'web-responsive',
    roundNumber: spec.roundNumber,
    title_ko: spec.title_ko,
    title_en: spec.title_en,
    description_ko: spec.description_ko,
    description_en: spec.description_en,
    totalQuestions: spec.questions.length,
    unlockedBlocks: spec.unlockedBlocks,
    questions: spec.questions,
  };
}

export const WEB_RESPONSIVE_SECTION_3: PracticeRound[] = [
  // ==========================================================================
  // Level 11 (15 Q): Smooth CSS Transitions (transition)
  // ==========================================================================
  mkRound({
    roundNumber: 11,
    title_ko: '부드러운 상태 전환(transition)과 타이밍',
    title_en: 'Smooth CSS Transitions',
    description_ko:
      '마우스 호버나 포커스 시 색상과 투명도가 급격히 변하지 않고 지정한 시간과 가속 곡선으로 부드럽게 이어지도록 전환 효과를 익힙니다.',
    description_en:
      'Learn CSS transition properties, durations, timing functions, and delays for smooth interactive state changes.',
    unlockedBlocks: [],
    questions: [
      {
        id: 1,
        step: 1,
        type: 'typing',
        kind: 'standard',
        prompt_ko:
          '.btn에 배경색 #2563eb와 글자색 #ffffff를 지정하고, 마우스를 올리면 배경색이 0.3초 동안 ease로 #1d4ed8까지 바뀌도록 작성해보세요.',
        prompt_en:
          'Give .btn a #2563eb background and #ffffff text, then transition its background to #1d4ed8 over 0.3s with ease on hover.',
        hint_ko:
          '전환 설정은 기본 선택자에 적어야 마우스를 떼었을 때도 부드럽게 돌아옵니다.',
        hint_en:
          'Put the transition in the base rule so the color also changes smoothly when the pointer leaves.',
        starterCode: '<button class="btn">Save</button>',
        targetCode:
          '.btn {\n  background-color: #2563eb;\n  color: #ffffff;\n  transition: background-color 0.3s ease;\n}\n.btn:hover {\n  background-color: #1d4ed8;\n}',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '.btn smoothly transitions background-color over 0.3s ease on hover',
          },
        ],
      },
      {
        id: 2,
        step: 2,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 내비게이션 링크의 글자색이 마우스를 올렸을 때 부드럽게 바뀌도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the rule so the navigation link color changes smoothly on hover.',
        hint_ko:
          '상태 변화가 지정한 시간 동안 이어지게 만드는 CSS 속성을 입력하세요.',
        hint_en:
          'Enter the CSS property that animates property changes over a duration.',
        starterCode: '<nav><a class="nav-link" href="#home">Home</a></nav>',
        templateCode: `.nav-link {\n  color: #334155;\n  ${b('transition')}: color 0.25s ease;\n}\n.nav-link:hover {\n  color: #2563eb;\n}`,
        targetCode:
          '.nav-link {\n  color: #334155;\n  transition: color 0.25s ease;\n}\n.nav-link:hover {\n  color: #2563eb;\n}',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '.nav-link transitions color over 0.25s ease on hover',
          },
        ],
      },
      {
        id: 3,
        step: 3,
        type: 'typing',
        kind: 'standard',
        prompt_ko:
          '.badge의 불투명도가 마우스를 올리면 0.8에서 1로 0.4초 동안 ease-in-out으로 바뀌도록 전환 속성을 각각 작성해보세요.',
        prompt_en:
          'Use individual transition properties to move .badge from opacity 0.8 to 1 on hover over 0.4s with ease-in-out.',
        hint_ko:
          '전환할 속성, 걸리는 시간, 속도 곡선을 각각 한 줄에 선언하세요.',
        hint_en:
          'Declare the transition property, duration, and timing function on separate lines.',
        starterCode: '<span class="badge">New</span>',
        targetCode:
          '.badge {\n  opacity: 0.8;\n  transition-property: opacity;\n  transition-duration: 0.4s;\n  transition-timing-function: ease-in-out;\n}\n.badge:hover {\n  opacity: 1;\n}',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '.badge fades opacity from 0.8 to 1 over 0.4s ease-in-out on hover',
          },
        ],
      },
      {
        id: 4,
        step: 4,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 패널 테두리 색상이 가속과 감속 구간이 대칭인 완만한 곡선으로 전환되도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the timing curve so the panel border color transitions on a symmetric slow-in, slow-out curve.',
        hint_ko:
          '가속 구간과 감속 구간이 서로 대칭인 표준 타이밍 함수 키워드를 적으세요.',
        hint_en:
          'Use the timing keyword whose acceleration and deceleration are symmetric.',
        starterCode: '<div class="panel">Summary Box</div>',
        templateCode: `.panel {\n  border: 2px solid #cbd5e1;\n  transition: border-color 0.3s ${b('ease-in-out')};\n}\n.panel:hover {\n  border-color: #3b82f6;\n}`,
        targetCode:
          '.panel {\n  border: 2px solid #cbd5e1;\n  transition: border-color 0.3s ease-in-out;\n}\n.panel:hover {\n  border-color: #3b82f6;\n}',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '.panel transitions border-color over 0.3s ease-in-out on hover',
          },
        ],
      },
      {
        id: 5,
        step: 5,
        type: 'typing',
        kind: 'standard',
        prompt_ko:
          '.chip의 배경이 --chip-bg의 #e2e8f0에서 마우스를 올렸을 때 --chip-hover의 #cbd5e1로 0.2초 동안 일정하게 바뀌도록 작성해보세요.',
        prompt_en:
          'Use --chip-bg (#e2e8f0) and --chip-hover (#cbd5e1) for a linear 0.2s background transition on .chip when hovered.',
        hint_ko:
          '기본 상태와 호버 상태에서 각각의 색상 변수를 var()로 불러오세요.',
        hint_en:
          'Read each color with var() in its corresponding state.',
        starterCode: '<button class="chip">Design</button>',
        targetCode:
          ':root {\n  --chip-bg: #e2e8f0;\n  --chip-hover: #cbd5e1;\n}\n.chip {\n  background-color: var(--chip-bg);\n  transition: background-color 0.2s linear;\n}\n.chip:hover {\n  background-color: var(--chip-hover);\n}',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '.chip transitions background-color linearly between CSS variable tokens',
          },
        ],
      },
      {
        id: 6,
        step: 6,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 검색 입력창을 클릭하거나 키보드로 선택했을 때 테두리 색이 부드럽게 강조되도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the selector so the search input border highlights smoothly when the user clicks or tabs into it.',
        hint_ko:
          '입력 요소가 활성화되어 입력을 받을 준비가 된 상태를 가리키는 가상 클래스를 입력하세요.',
        hint_en:
          'Enter the pseudo-class that matches an active form control ready for input.',
        starterCode: '<input class="search-input" type="search" placeholder="Search">',
        templateCode: `.search-input {\n  border: 2px solid #94a3b8;\n  transition: border-color 0.2s ease-out;\n}\n.search-input${b(':focus')} {\n  border-color: #2563eb;\n}`,
        targetCode:
          '.search-input {\n  border: 2px solid #94a3b8;\n  transition: border-color 0.2s ease-out;\n}\n.search-input:focus {\n  border-color: #2563eb;\n}',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '.search-input transitions border-color on :focus',
          },
        ],
      },
      {
        id: 7,
        step: 7,
        type: 'typing',
        kind: 'standard',
        prompt_ko:
          '.cta-btn에 clamp(0.6rem, 2vw, 1rem) 여백을 주고 마우스를 올리면 0.1초 뒤부터 0.3초 동안 ease-out으로 불투명도가 0.85가 되도록 작성해보세요.',
        prompt_en:
          'Give .cta-btn clamp(0.6rem, 2vw, 1rem) padding and transition its opacity to 0.85 on hover over 0.3s with ease-out after a 0.1s delay.',
        hint_ko:
          '전환을 한 줄로 작성할 때 두 시간 값 중 뒤쪽 값이 대기 시간입니다.',
        hint_en:
          'The second time value in the transition shorthand is the delay.',
        starterCode: '<button class="cta-btn">Get Started</button>',
        targetCode:
          '.cta-btn {\n  padding: clamp(0.6rem, 2vw, 1rem);\n  transition: opacity 0.3s ease-out 0.1s;\n}\n.cta-btn:hover {\n  opacity: 0.85;\n}',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '.cta-btn uses fluid clamp padding and delayed opacity transition',
          },
        ],
      },
      {
        id: 8,
        step: 8,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 반응형 배너 카드의 그림자 전환 시간이 올바르게 지정되도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the rule so the responsive banner specifies how long its shadow change lasts.',
        hint_ko:
          '전환이 지속되는 시간 길이를 설정하는 개별 CSS 속성 이름을 입력하세요.',
        hint_en:
          'Provide the individual CSS property that controls how long a transition takes.',
        starterCode: '<section class="banner">Responsive Guide</section>',
        templateCode: `.banner {\n  padding: clamp(1rem, 3vw, 2rem);\n  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);\n  transition-property: box-shadow;\n  ${b('transition-duration')}: 0.3s;\n}\n.banner:hover {\n  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.16);\n}`,
        targetCode:
          '.banner {\n  padding: clamp(1rem, 3vw, 2rem);\n  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);\n  transition-property: box-shadow;\n  transition-duration: 0.3s;\n}\n.banner:hover {\n  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.16);\n}',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '.banner transitions box-shadow over 0.3s on hover',
          },
        ],
      },
      {
        id: 9,
        step: 9,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 전역 테마 색상을 쓰는 링크 버튼의 배경색이 마우스를 올리면 부드럽게 바뀌도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the stylesheet so the link button uses global theme colors and its background changes smoothly on hover.',
        hint_ko:
          '테마 색상으로 표시된 링크 버튼의 배경이 마우스를 올리면 부드럽게 바뀌는 모습을 떠올려보세요.',
        hint_en:
          'Picture the themed link button smoothly changing its background color on hover.',
        starterCode: '<a class="pill" href="#docs">Read Docs</a>',
        templateCode: `${b(':root')} {\n  --accent: #0ea5e9;\n}\n.pill {\n  background-color: ${b('var(--accent)')};\n  ${b('transition')}: background-color 0.25s ease;\n}\n.pill:hover {\n  background-color: #0284c7;\n}`,
        targetCode:
          ':root {\n  --accent: #0ea5e9;\n}\n.pill {\n  background-color: var(--accent);\n  transition: background-color 0.25s ease;\n}\n.pill:hover {\n  background-color: #0284c7;\n}',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '.pill uses :root custom property with smooth hover background transition',
          },
        ],
      },
      {
        id: 10,
        step: 10,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko:
          '[틀린 곳 수정] 버튼 배경색이 즉시 바뀌지 않고 부드럽게 이어지도록 틀린 곳을 수정해보세요.',
        prompt_en:
          '[Fix Bug] Fix the wrong part so the button background changes smoothly instead of snapping instantly.',
        hint_ko:
          '전환에 걸리는 시간 값이 0초이면 애니메이션 효과가 눈으로 보이지 않습니다.',
        hint_en:
          'A zero-second duration causes an instant change rather than a smooth transition.',
        starterCode: '<button class="btn">Submit</button>',
        templateCode:
          '.btn {\n  background-color: #2563eb;\n  transition: background-color 0.0s ease;\n}\n.btn:hover {\n  background-color: #1d4ed8;\n}',
        targetCode:
          '.btn {\n  background-color: #2563eb;\n  transition: background-color 0.3s ease;\n}\n.btn:hover {\n  background-color: #1d4ed8;\n}',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '.btn transitions background-color over 0.3s ease',
          },
        ],
      },
      {
        id: 11,
        step: 11,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko:
          '[틀린 곳 수정] 테마 버튼에 마우스를 올렸을 때 투명도 변화가 부드럽게 이어지도록 틀린 곳을 수정해보세요.',
        prompt_en:
          '[Fix Bug] Fix the wrong part so the themed button smoothly animates its opacity change on hover.',
        hint_ko:
          '전환 대상으로 지정한 속성이 실제 호버 상태에서 변경하는 속성과 일치하는지 살펴보세요.',
        hint_en:
          'Check whether the transitioned property matches the property actually changed on hover.',
        starterCode: '<button class="action-btn">Upload</button>',
        templateCode:
          ':root {\n  --btn-bg: #0f172a;\n}\n.action-btn {\n  background-color: var(--btn-bg);\n  transition: display 0.3s ease;\n}\n.action-btn:hover {\n  opacity: 0.7;\n}',
        targetCode:
          ':root {\n  --btn-bg: #0f172a;\n}\n.action-btn {\n  background-color: var(--btn-bg);\n  transition: opacity 0.3s ease;\n}\n.action-btn:hover {\n  opacity: 0.7;\n}',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '.action-btn transitions opacity smoothly on hover',
          },
        ],
      },
      {
        id: 12,
        step: 12,
        type: 'typing',
        kind: 'one_line',
        prompt_ko:
          '[한 줄 완성] 알약 버튼의 배경색이 0.25초 동안 처음엔 빠르게 시작해 끝으로 갈수록 느려지며 전환되도록 한 줄을 완성해보세요.',
        prompt_en:
          '[One Line] Complete the line so the pill button background changes over 0.25s, starting fast and decelerating toward the end.',
        hint_ko:
          '시작부터 빠르게 움직이다 끝에서만 감속하는 타이밍 키워드를 사용하세요.',
        hint_en:
          'Declare the target property, 0.25s duration, and decelerating timing curve in one line.',
        starterCode: '<button class="pill-btn">Subscribe</button>',
        templateCode: `.pill-btn {\n  background-color: #10b981;\n  ${b('transition: background-color 0.25s ease-out;')}\n}\n.pill-btn:hover {\n  background-color: #059669;\n}`,
        targetCode:
          '.pill-btn {\n  background-color: #10b981;\n  transition: background-color 0.25s ease-out;\n}\n.pill-btn:hover {\n  background-color: #059669;\n}',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '.pill-btn transitions background-color over 0.25s ease-out',
          },
        ],
      },
      {
        id: 13,
        step: 13,
        type: 'typing',
        kind: 'one_line',
        prompt_ko:
          '[한 줄 완성] 전역 속도 변수(--speed)를 활용해 버튼 배경색이 기본 가속 곡선으로 부드럽게 바뀌는 한 줄을 완성해보세요.',
        prompt_en:
          '[One Line] Complete the line so the button background changes smoothly at the --speed rate with the standard easing curve.',
        hint_ko:
          '전환 시간 자리에 고정 숫자 대신 사용자 정의 변수를 호출해 결합해보세요.',
        hint_en:
          'Use the custom property to determine how long the background change takes.',
        starterCode: '<button class="theme-btn">Apply</button>',
        templateCode: `:root {\n  --brand: #6366f1;\n  --speed: 0.3s;\n}\n.theme-btn {\n  background-color: var(--brand);\n  ${b('transition: background-color var(--speed) ease;')}\n}\n.theme-btn:hover {\n  background-color: #4f46e5;\n}`,
        targetCode:
          ':root {\n  --brand: #6366f1;\n  --speed: 0.3s;\n}\n.theme-btn {\n  background-color: var(--brand);\n  transition: background-color var(--speed) ease;\n}\n.theme-btn:hover {\n  background-color: #4f46e5;\n}',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '.theme-btn transitions background-color using var(--speed)',
          },
        ],
      },
      {
        id: 14,
        step: 14,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko:
          '[출력 결과 예측] 다음 CSS 코드가 적용된 .tag 요소에 마우스를 올렸을 때의 화면 동작을 골라보세요.',
        prompt_en:
          '[Predict Output] Select what happens when a user hovers over .tag with this CSS.',
        hint_ko:
          '네 번째 값은 지연 시간이며, 두 번째 값은 실제 투명도 변화가 진행되는 시간입니다.',
        hint_en:
          'The fourth value delays the start, and the second value controls the duration of the fade.',
        starterCode: '<span class="tag">Featured</span>',
        targetCode:
          '.tag {\n  opacity: 1;\n  transition: opacity 0.4s ease 0.1s;\n}\n.tag:hover {\n  opacity: 0.6;\n}',
        choices: [
          '지연 없이 즉시 opacity 0.6 전환',
          '0.1초 대기 후 0.4초간 0.6으로 전환',
          '0.4초 대기 후 0.1초간 배경색만 변경',
          '전환 없이 마우스를 뗄 때만 0.6 고정',
        ],
        correctChoiceIndex: 1,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '0.1초 기다린 뒤 0.4초 동안 opacity가 0.6으로 부드럽게 바뀐다',
          },
        ],
      },
      {
        id: 15,
        step: 15,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko:
          '[출력 결과 예측] 화면 너비가 900px인 데스크톱 환경에서 .nav-item에 마우스를 올렸을 때의 결과를 골라보세요.',
        prompt_en:
          '[Predict Output] Select the visual result when hovering .nav-item on a 900px wide screen.',
        hint_ko:
          '모바일 우선 미디어 쿼리가 768px 이상에서 전환 시간을 재정의하며, 배경색은 변수를 따릅니다.',
        hint_en:
          'The min-width media query overrides transition-duration at 768px+, while colors use variables.',
        starterCode: '<nav><a class="nav-item" href="#about">About</a></nav>',
        targetCode:
          ':root {\n  --accent: #3b82f6;\n}\n.nav-item {\n  color: #1e293b;\n  transition: color 0.1s linear;\n}\n.nav-item:hover {\n  color: var(--accent);\n}\n@media (min-width: 768px) {\n  .nav-item {\n    transition-duration: 0.4s;\n  }\n}',
        choices: [
          '미디어 쿼리 미적용, 0.1초로만 전환',
          '0.4초간 일정 속도로 #3b82f6 전환',
          '0.4초간 배경색이 검은색으로 변경',
          'hover 시 #1e293b로 되돌아감',
        ],
        correctChoiceIndex: 1,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '글자색 변화가 0.4초 동안 일정한 속도로 #3b82f6까지 이어진다',
          },
        ],
      },
    ],
  }),

  // ==========================================================================
  // Level 12 (15 Q): 2D CSS Transforms (translate, scale, rotate)
  // ==========================================================================
  mkRound({
    roundNumber: 12,
    title_ko: '요소 변형(translate, scale, rotate)',
    title_en: '2D CSS Transforms',
    description_ko:
      '주변 레이아웃을 밀어내지 않고 요소를 이동(translate), 확대·축소(scale), 회전(rotate)하며 기준점(transform-origin)을 제어하는 방법을 익힙니다.',
    description_en:
      'Master 2D CSS transforms including translate, scale, rotate, transform-origin, and pairing transforms with transitions.',
    unlockedBlocks: [],
    questions: [
      {
        id: 1,
        step: 1,
        type: 'typing',
        kind: 'standard',
        prompt_ko:
          '.float-card에 마우스를 올리면 0.3초 동안 ease로 6px 위로 이동하도록 CSS를 작성해보세요.',
        prompt_en:
          'Make .float-card move up 6px on hover with a 0.3s ease transition.',
        hint_ko:
          '위쪽 이동은 세로축에 음수 값을 지정하고 전환은 기본 상태에서 설정하세요.',
        hint_en:
          'Use a negative vertical translation in the hover rule and set the transform transition in the base rule.',
        starterCode: '<article class="float-card"><h3>Update</h3></article>',
        targetCode:
          '.float-card {\n  transition: transform 0.3s ease;\n}\n.float-card:hover {\n  transform: translateY(-6px);\n}',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '.float-card lifts 6px upward smoothly on hover',
          },
        ],
      },
      {
        id: 2,
        step: 2,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 버튼에 마우스를 올렸을 때 위쪽으로 살짝 이동하는 변형이 적용되도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the rule so the button shifts upward on hover.',
        hint_ko:
          '이동, 확대, 회전 함수를 값으로 받는 CSS 변형 속성 이름을 입력하세요.',
        hint_en:
          'Enter the CSS property that accepts functions like translateY, scale, and rotate.',
        starterCode: '<button class="lift-btn">Explore</button>',
        templateCode: `.lift-btn {\n  transition: transform 0.25s ease;\n}\n.lift-btn:hover {\n  ${b('transform')}: translateY(-4px);\n}`,
        targetCode:
          '.lift-btn {\n  transition: transform 0.25s ease;\n}\n.lift-btn:hover {\n  transform: translateY(-4px);\n}',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '.lift-btn shifts up 4px smoothly on hover',
          },
        ],
      },
      {
        id: 3,
        step: 3,
        type: 'typing',
        kind: 'standard',
        prompt_ko:
          '.zoom-img에 마우스를 올리면 1.05배로 확대하고 .badge-tag는 항상 -3도 기울어지도록 작성해보세요.',
        prompt_en:
          'Scale .zoom-img to 1.05 on hover and rotate .badge-tag by -3 degrees in its base state.',
        hint_ko:
          '이미지의 호버 선택자와 태그의 기본 선택자에 각각 변형을 선언하세요.',
        hint_en:
          'Use the hover selector for the image transform and the base selector for the tag transform.',
        starterCode: '<div class="gallery"><img class="zoom-img" src="photo.jpg" alt="Preview"><div class="badge-tag">Hot</div></div>',
        targetCode:
          '.zoom-img:hover {\n  transform: scale(1.05);\n}\n.badge-tag {\n  transform: rotate(-3deg);\n}',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '.zoom-img scales to 1.05 on hover and .badge-tag rotates -3deg',
          },
        ],
      },
      {
        id: 4,
        step: 4,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 아이콘 버튼에 마우스를 올렸을 때 1.1배 크기로 커지도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the rule so the icon button enlarges to 1.1 times its size on hover.',
        hint_ko:
          '요소의 크기를 비율로 확대하거나 축소하는 2D 변형 함수를 입력하세요.',
        hint_en:
          'Use the 2D transform function that resizes an element by a multiplier.',
        starterCode: '<button class="icon-btn" aria-label="Like">+</button>',
        templateCode: `.icon-btn {\n  transition: transform 0.2s ease;\n}\n.icon-btn:hover {\n  transform: ${b('scale(1.1)')};\n}`,
        targetCode:
          '.icon-btn {\n  transition: transform 0.2s ease;\n}\n.icon-btn:hover {\n  transform: scale(1.1);\n}',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '.icon-btn scales to 1.1 smoothly on hover',
          },
        ],
      },
      {
        id: 5,
        step: 5,
        type: 'typing',
        kind: 'standard',
        prompt_ko:
          '.dial에 마우스를 올리면 중심을 기준으로 45도 회전하고 전환이 0.3초 동안 ease-out으로 진행되도록 작성해보세요.',
        prompt_en:
          'Rotate .dial 45 degrees around its center on hover with a 0.3s ease-out transition.',
        hint_ko:
          '변형의 기준점과 전환은 기본 규칙에 정하고 회전은 호버 규칙에 지정하세요.',
        hint_en:
          'Set the transform origin and transition in the base rule and the angle in the hover rule.',
        starterCode: '<button class="dial">Gear</button>',
        targetCode:
          '.dial {\n  transform-origin: center;\n  transition: transform 0.3s ease-out;\n}\n.dial:hover {\n  transform: rotate(45deg);\n}',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '.dial rotates 45deg around its center over 0.3s ease-out',
          },
        ],
      },
      {
        id: 6,
        step: 6,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 막대가 가운데가 아닌 왼쪽 끝을 기준으로 커지도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the rule so the bar grows from its left edge rather than its center.',
        hint_ko:
          '변형 효과가 시작되는 기준 좌표(원점)를 지정하는 CSS 속성을 입력하세요.',
        hint_en:
          'Specify the CSS property that sets the anchor point for transforms.',
        starterCode: '<div class="underline-bar"></div>',
        templateCode: `.underline-bar {\n  ${b('transform-origin')}: left center;\n  transition: transform 0.25s ease;\n}\n.underline-bar:hover {\n  transform: scale(1.2);\n}`,
        targetCode:
          '.underline-bar {\n  transform-origin: left center;\n  transition: transform 0.25s ease;\n}\n.underline-bar:hover {\n  transform: scale(1.2);\n}',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '.underline-bar scales anchored at left center',
          },
        ],
      },
      {
        id: 7,
        step: 7,
        type: 'typing',
        kind: 'standard',
        prompt_ko:
          '.media-box의 비율을 16대 9, 모서리 반경을 var(--radius, 1rem)으로 정하고 마우스를 올리면 0.3초 동안 ease로 4px 위로 이동하며 1.02배 커지도록 작성해보세요.',
        prompt_en:
          'Give .media-box a 16:9 ratio and var(--radius, 1rem) rounding, then move it up 4px and scale it to 1.02 on hover with a 0.3s ease transition.',
        hint_ko:
          '이동 함수와 확대 함수를 공백으로 이어 하나의 변형 값으로 적으세요.',
        hint_en:
          'Separate the translation and scaling functions with a space in one transform declaration.',
        starterCode: '<div class="media-box"><img src="cover.jpg" alt="Cover"></div>',
        targetCode:
          '.media-box {\n  aspect-ratio: 16 / 9;\n  border-radius: var(--radius, 1rem);\n  transition: transform 0.3s ease;\n}\n.media-box:hover {\n  transform: translateY(-4px) scale(1.02);\n}',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '.media-box keeps 16/9 ratio and lifts + scales smoothly on hover',
          },
        ],
      },
      {
        id: 8,
        step: 8,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 반응형 크기를 가진 핀 아이콘에 마우스를 올리면 시계 방향으로 15도 기울어지도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the rule so the fluidly sized pin icon tilts 15 degrees clockwise on hover.',
        hint_ko:
          'deg 단위를 사용해 요소를 회전시키는 2D 변형 함수를 작성하세요.',
        hint_en:
          'Write the 2D transform function that turns an element using deg units.',
        starterCode: '<div class="pin-icon">Pin</div>',
        templateCode: `.pin-icon {\n  width: clamp(2rem, 4vw, 3rem);\n  transition: transform 0.2s ease;\n}\n.pin-icon:hover {\n  transform: ${b('rotate(15deg)')};\n}`,
        targetCode:
          '.pin-icon {\n  width: clamp(2rem, 4vw, 3rem);\n  transition: transform 0.2s ease;\n}\n.pin-icon:hover {\n  transform: rotate(15deg);\n}',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '.pin-icon rotates 15deg on hover with clamp width',
          },
        ],
      },
      {
        id: 9,
        step: 9,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 정사각형 썸네일이 비율을 유지한 채 마우스를 올리면 1.08배로 부드럽게 확대되도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the stylesheet so the square thumbnail keeps its proportions and zooms smoothly to 1.08x on hover.',
        hint_ko:
          '마우스를 올렸을 때 썸네일이 정사각형을 유지하며 부드럽게 커지는 모습을 떠올려보세요.',
        hint_en:
          'Picture the thumbnail growing smoothly on hover while keeping its square shape.',
        starterCode: '<div class="thumb"><img src="avatar.jpg" alt="Profile"></div>',
        templateCode: `.thumb {\n  ${b('aspect-ratio')}: 1 / 1;\n  ${b('transition')}: transform 0.25s ease;\n}\n.thumb:hover {\n  transform: ${b('scale(1.08)')};\n}`,
        targetCode:
          '.thumb {\n  aspect-ratio: 1 / 1;\n  transition: transform 0.25s ease;\n}\n.thumb:hover {\n  transform: scale(1.08);\n}',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '.thumb maintains 1/1 aspect-ratio and scales to 1.08 on hover',
          },
        ],
      },
      {
        id: 10,
        step: 10,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko:
          '[틀린 곳 수정] 배지가 시계 방향으로 12도 정상 회전하도록 틀린 곳을 수정해보세요.',
        prompt_en:
          '[Fix Bug] Fix the wrong part so the badge rotates 12 degrees properly.',
        hint_ko:
          '회전 함수를 적용하려면 위치 이동 전용 이름이 아니라 통합 변형 속성을 사용해야 합니다.',
        hint_en:
          'Rotation functions need the all-purpose shape-changing property, not a move-only one.',
        starterCode: '<span class="badge">Sale</span>',
        templateCode:
          '.badge {\n  display: inline-block;\n  translate: rotate(12deg);\n}',
        targetCode:
          '.badge {\n  display: inline-block;\n  transform: rotate(12deg);\n}',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '.badge rotates 12deg using transform',
          },
        ],
      },
      {
        id: 11,
        step: 11,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko:
          '[틀린 곳 수정] 카드 영역에 마우스를 올렸을 때 위로 부드럽게 떠오르도록 틀린 곳을 수정해보세요.',
        prompt_en:
          '[Fix Bug] Fix the wrong part so the card lifts upward when the pointer rests on it.',
        hint_ko:
          '일반 카드 요소는 탭 초점 상태가 아니라 포인터가 올라간 상태에 반응해야 합니다.',
        hint_en:
          'A plain non-focusable card never receives keyboard focus, so it must react to the pointer resting on it.',
        starterCode: '<div class="card"><h2>Featured</h2></div>',
        templateCode:
          ':root {\n  --card-bg: #f8fafc;\n}\n.card {\n  background-color: var(--card-bg);\n  transition: transform 0.3s ease;\n}\n.card:focus {\n  transform: translateY(-6px);\n}',
        targetCode:
          ':root {\n  --card-bg: #f8fafc;\n}\n.card {\n  background-color: var(--card-bg);\n  transition: transform 0.3s ease;\n}\n.card:hover {\n  transform: translateY(-6px);\n}',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '.card lifts smoothly on :hover',
          },
        ],
      },
      {
        id: 12,
        step: 12,
        type: 'typing',
        kind: 'one_line',
        prompt_ko:
          '[한 줄 완성] 타일에 마우스를 올렸을 때 위쪽으로 8px 이동하도록 한 줄을 완성해보세요.',
        prompt_en:
          '[One Line] Complete the line so the tile moves upward by 8px on hover.',
        hint_ko:
          'Y축 음수 방향 이동을 적용하는 변형 선언을 한 줄로 작성하세요.',
        hint_en:
          'In CSS, a negative displacement along the vertical axis moves the element up.',
        starterCode: '<div class="tile">Dashboard</div>',
        templateCode: `.tile {\n  transition: transform 0.25s ease;\n}\n.tile:hover {\n  ${b('transform: translateY(-8px);')}\n}`,
        targetCode:
          '.tile {\n  transition: transform 0.25s ease;\n}\n.tile:hover {\n  transform: translateY(-8px);\n}',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '.tile translates -8px vertically on hover',
          },
        ],
      },
      {
        id: 13,
        step: 13,
        type: 'typing',
        kind: 'one_line',
        prompt_ko:
          '[한 줄 완성] 4:3 비율 카드에 마우스를 올렸을 때 위로 4px 이동하면서 1.03배 확대되도록 한 줄을 완성해보세요.',
        prompt_en:
          '[One Line] Complete the line so the 4:3 preview card moves up 4px and grows to 1.03x on hover.',
        hint_ko:
          '하나의 변형 속성 값 안에 세로 이동 함수와 배율 확대 함수를 공백으로 구분해 함께 적으세요.',
        hint_en:
          'Combine the vertical movement and resizing as functions in the same declaration.',
        starterCode: '<article class="preview-card">Preview</article>',
        templateCode: `.preview-card {\n  aspect-ratio: 4 / 3;\n  transition: transform 0.3s ease;\n}\n.preview-card:hover {\n  ${b('transform: translateY(-4px) scale(1.03);')}\n}`,
        targetCode:
          '.preview-card {\n  aspect-ratio: 4 / 3;\n  transition: transform 0.3s ease;\n}\n.preview-card:hover {\n  transform: translateY(-4px) scale(1.03);\n}',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '.preview-card combines translateY(-4px) and scale(1.03) on hover',
          },
        ],
      },
      {
        id: 14,
        step: 14,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko:
          '[출력 결과 예측] 다음 CSS가 적용된 .avatar에 마우스를 올렸을 때 나타나는 변화를 골라보세요.',
        prompt_en:
          '[Predict Output] Select what visually happens when hovering .avatar with this CSS.',
        hint_ko:
          'translateY 음수는 위쪽 이동을 뜻하며, transform은 주변 형제 요소의 배치 간격을 밀어내지 않습니다.',
        hint_en:
          'Negative translateY shifts up, and CSS transforms do not alter surrounding document layout flow.',
        starterCode: '<div class="row"><img class="avatar" src="user.png" alt="User"><span>Alex</span></div>',
        targetCode:
          '.avatar {\n  transition: transform 0.3s ease;\n}\n.avatar:hover {\n  transform: translateY(-10px) scale(1.1);\n}',
        choices: [
          '__PREVIEW__:<style>.row{display:flex;align-items:center;gap:12px;margin-top:24px;border-bottom:1px dashed #cbd5e1;padding-bottom:8px;font-family:sans-serif}.avatar{width:44px;height:44px;border-radius:50%;background:#3b82f6;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;transform:translateY(14px) scale(0.6)}.name{font-weight:700;color:#0f172a;transform:translateY(14px)}</style><div class="row"><div class="avatar">U</div><span class="name">Alex</span></div>',
          '__PREVIEW__:<style>.row{display:flex;align-items:center;gap:12px;margin-top:28px;border-bottom:1px dashed #cbd5e1;padding-bottom:8px;font-family:sans-serif}.avatar{width:44px;height:44px;border-radius:50%;background:#3b82f6;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;transform:translateY(-12px) scale(1.15);box-shadow:0 6px 12px rgba(37,99,235,0.28)}.name{font-weight:700;color:#0f172a}</style><div class="row"><div class="avatar">U</div><span class="name">Alex</span></div>',
          '__PREVIEW__:<style>.row{display:flex;align-items:center;gap:12px;margin-top:28px;border-bottom:1px dashed #cbd5e1;padding-bottom:8px;font-family:sans-serif}.avatar{width:44px;height:44px;border-radius:50%;background:#3b82f6;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;transform:translateY(-12px) scale(0.85)}.name{font-weight:700;color:#0f172a}</style><div class="row"><div class="avatar">U</div><span class="name">Alex</span></div>',
          '__PREVIEW__:<style>.row{display:flex;align-items:center;gap:12px;margin-top:28px;border-bottom:1px dashed #cbd5e1;padding-bottom:8px;font-family:sans-serif}.avatar{width:44px;height:44px;border-radius:50%;background:#3b82f6;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;transform:translateX(26px)}.name{font-weight:700;color:#0f172a}</style><div class="row"><div class="avatar">U</div><span class="name">Alex</span></div>',
        ],
        correctChoiceIndex: 1,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput:
              '주변 레이아웃을 밀어내지 않으면서 0.3초 동안 위로 10px 이동하고 1.1배 커진다',
          },
        ],
      },
      {
        id: 15,
        step: 15,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko:
          '[출력 결과 예측] 다음 반응형 카드 코드에서 .hero-card의 크기 비율과 호버 시 변형 결과를 골라보세요.',
        prompt_en:
          '[Predict Output] Select the accurate behavior of .hero-card proportions and hover transform.',
        hint_ko:
          '가로세로 비율과 clamp 여백이 유지되며, 음수 각도는 반시계 방향 회전을 의미합니다.',
        hint_en:
          'The 16/9 aspect ratio and fluid padding stay intact while negative degrees rotate counter-clockwise.',
        starterCode: '<section class="hero-card"><h2>Showcase</h2></section>',
        targetCode:
          '.hero-card {\n  aspect-ratio: 16 / 9;\n  padding: clamp(1rem, 3vw, 2rem);\n  transition: transform 0.3s ease;\n}\n.hero-card:hover {\n  transform: rotate(-2deg) scale(1.04);\n}',
        choices: [
          '__PREVIEW__:<style>.stage{display:flex;justify-content:center;padding-top:12px;font-family:sans-serif}.hero-card{width:170px;aspect-ratio:16/9;padding:14px;background:#2563eb;color:#fff;border-radius:8px;box-sizing:border-box;transform:rotate(-3deg) scale(1.05)}.hero-card h2{margin:0;font-size:15px}</style><div class="stage"><section class="hero-card"><h2>Showcase</h2></section></div>',
          '__PREVIEW__:<style>.stage{display:flex;justify-content:center;padding-top:12px;font-family:sans-serif}.hero-card{width:84px;aspect-ratio:1/1;padding:10px;background:#2563eb;color:#fff;border-radius:8px;box-sizing:border-box;transform:rotate(5deg)}.hero-card h2{margin:0;font-size:13px}</style><div class="stage"><section class="hero-card"><h2>Showcase</h2></section></div>',
          '__PREVIEW__:<style>.stage{display:flex;justify-content:center;padding-top:12px;font-family:sans-serif}.hero-card{width:170px;aspect-ratio:16/9;border:1px dashed #cbd5e1;border-radius:8px;opacity:0.08}.hero-card h2{margin:0;font-size:15px}</style><div class="stage"><section class="hero-card"><h2>Showcase</h2></section></div>',
          '__PREVIEW__:<style>.stage{display:flex;justify-content:center;padding-top:12px;font-family:sans-serif}.hero-card{width:170px;aspect-ratio:16/9;padding:14px;background:#2563eb;color:#fff;border-radius:8px;box-sizing:border-box;transform:scale(1.05)}.hero-card h2{margin:0;font-size:15px}</style><div class="stage"><section class="hero-card"><h2>Showcase</h2></section></div>',
        ],
        correctChoiceIndex: 0,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput:
              '16:9 비율을 유지한 채 호버 시 반시계 방향으로 2도 기울어지며 1.04배 커진다',
          },
        ],
      },
    ],
  }),

  // ==========================================================================
  // Level 13 (15 Q): Keyframe Animations (@keyframes, animation)
  // ==========================================================================
  mkRound({
    roundNumber: 13,
    title_ko: '단계별 애니메이션(@keyframes, animation)',
    title_en: 'Keyframe Animations',
    description_ko:
      '@keyframes로 애니메이션의 시작·중간·끝 장면을 정의하고 animation 속성으로 반복 횟수, 진행 방향, 종료 후 상태 유지까지 제어합니다.',
    description_en:
      'Define multi-step CSS animations using @keyframes and control duration, iteration count, fill mode, and direction.',
    unlockedBlocks: [],
    questions: [
      {
        id: 1,
        step: 1,
        type: 'typing',
        kind: 'standard',
        prompt_ko:
          '.banner에 불투명도 0에서 1까지 0.5초 동안 ease로 변한 뒤 최종 상태를 유지하는 fadeIn 애니메이션을 작성해보세요.',
        prompt_en:
          'Animate .banner with fadeIn from opacity 0 to 1 over 0.5s using ease and retain the final state.',
        hint_ko:
          '키프레임 중괄호 안에서 시작과 끝의 불투명도를 각각 선언하세요.',
        hint_en:
          'Declare the starting and ending opacity inside the keyframes rule.',
        starterCode: '<div class="banner">Welcome Back</div>',
        targetCode:
          '@keyframes fadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n.banner {\n  animation: fadeIn 0.5s ease forwards;\n}',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '.banner fades in over 0.5s and stays at opacity 1',
          },
        ],
      },
      {
        id: 2,
        step: 2,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 알람 카드가 위로 서서히 나타나는 애니메이션 단계를 정의하도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the rule header that defines the animation stages for slideUp.',
        hint_ko:
          '애니메이션의 시간별 장면을 선언할 때 사용하는 @ 규칙 키워드를 입력하세요.',
        hint_en:
          'Enter the CSS at-rule used to define named animation stages.',
        starterCode: '<div class="alert">Saved</div>',
        templateCode: `${b('@keyframes')} slideUp {\n  from {\n    opacity: 0;\n    transform: translateY(10px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.alert {\n  animation: slideUp 0.4s ease forwards;\n}`,
        targetCode:
          '@keyframes slideUp {\n  from {\n    opacity: 0;\n    transform: translateY(10px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.alert {\n  animation: slideUp 0.4s ease forwards;\n}',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '@keyframes slideUp animates .alert upward into view',
          },
        ],
      },
      {
        id: 3,
        step: 3,
        type: 'typing',
        kind: 'standard',
        prompt_ko:
          '.status-dot이 처음과 끝에는 원래 크기, 중간에는 1.06배가 되는 pulseBox 애니메이션을 1.5초 동안 ease-in-out으로 계속 반복하도록 작성해보세요.',
        prompt_en:
          'Make .status-dot repeat pulseBox with 1.5s ease-in-out cycles at normal scale at both ends and 1.06 scale halfway through.',
        hint_ko:
          '키프레임에 시작, 중간, 끝을 백분율로 표시하면 각 시점의 크기를 지정할 수 있습니다.',
        hint_en:
          'Use percentage keyframes to set the scale at the start, midpoint, and end.',
        starterCode: '<div class="status-dot">Live</div>',
        targetCode:
          '@keyframes pulseBox {\n  0% {\n    transform: scale(1);\n  }\n  50% {\n    transform: scale(1.06);\n  }\n  100% {\n    transform: scale(1);\n  }\n}\n.status-dot {\n  animation: pulseBox 1.5s ease-in-out infinite;\n}',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '.status-dot pulses continuously every 1.5s',
          },
        ],
      },
      {
        id: 4,
        step: 4,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 로딩 아이콘이 멈추지 않고 계속 회전하도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the animation rule so the loading icon spins continuously without stopping.',
        hint_ko:
          '애니메이션을 끝없이 반복 실행하게 만드는 반복 횟수 키워드를 입력하세요.',
        hint_en:
          'Enter the iteration count keyword that repeats an animation endlessly.',
        starterCode: '<div class="spinner">Loading</div>',
        templateCode: `@keyframes spinIcon {\n  from {\n    transform: rotate(0deg);\n  }\n  to {\n    transform: rotate(360deg);\n  }\n}\n.spinner {\n  animation: spinIcon 1s linear ${b('infinite')};\n}`,
        targetCode:
          '@keyframes spinIcon {\n  from {\n    transform: rotate(0deg);\n  }\n  to {\n    transform: rotate(360deg);\n  }\n}\n.spinner {\n  animation: spinIcon 1s linear infinite;\n}',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '.spinner rotates 360deg continuously at linear speed',
          },
        ],
      },
      {
        id: 5,
        step: 5,
        type: 'typing',
        kind: 'standard',
        prompt_ko:
          '.toast가 아래 12px 위치에서 투명하게 시작해 0.4초 동안 제자리로 올라오며 나타난 뒤 최종 상태를 유지하도록 slideIn을 작성하고 개별 애니메이션 속성으로 적용해보세요.',
        prompt_en:
          'Define slideIn so .toast starts transparent and 12px below its usual position, then use individual animation properties to reach and retain the visible final state after 0.4s.',
        hint_ko:
          '시작과 끝의 키프레임마다 세로 위치와 불투명도를 함께 지정하세요.',
        hint_en:
          'Declare both vertical translation and opacity at each endpoint.',
        starterCode: '<div class="toast">Message sent</div>',
        targetCode:
          '@keyframes slideIn {\n  from {\n    opacity: 0;\n    transform: translateY(12px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.toast {\n  animation-name: slideIn;\n  animation-duration: 0.4s;\n  animation-fill-mode: forwards;\n}',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '.toast slides in over 0.4s and retains final visible state',
          },
        ],
      },
      {
        id: 6,
        step: 6,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 모달 창이 등장 애니메이션을 마친 뒤에도 마지막 화면 상태를 그대로 유지하도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the rule so the modal keeps its final state after the animation ends.',
        hint_ko:
          '재생이 종료된 뒤 마지막 장면의 스타일을 고정시키는 채우기 모드 값을 입력하세요.',
        hint_en:
          'Enter the fill-mode value that preserves the final keyframe styles after completion.',
        starterCode: '<div class="modal-box">Confirm Action</div>',
        templateCode: `@keyframes popUp {\n  from {\n    opacity: 0;\n    transform: scale(0.95);\n  }\n  to {\n    opacity: 1;\n    transform: scale(1);\n  }\n}\n.modal-box {\n  animation: popUp 0.3s ease-out ${b('forwards')};\n}`,
        targetCode:
          '@keyframes popUp {\n  from {\n    opacity: 0;\n    transform: scale(0.95);\n  }\n  to {\n    opacity: 1;\n    transform: scale(1);\n  }\n}\n.modal-box {\n  animation: popUp 0.3s ease-out forwards;\n}',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '.modal-box scales in and stays at scale(1) opacity 1',
          },
        ],
      },
      {
        id: 7,
        step: 7,
        type: 'typing',
        kind: 'standard',
        prompt_ko:
          '.cta-badge에 배경색 var(--accent, #3b82f6)과 여백 clamp(0.4rem, 1.5vw, 0.8rem)을 주고, 불투명도 0.5와 1 사이를 1.2초 동안 ease로 왕복하는 glowRing을 반복해보세요.',
        prompt_en:
          'Style .cta-badge with var(--accent, #3b82f6) and clamp(0.4rem, 1.5vw, 0.8rem) padding, then repeat glowRing between opacity 0.5 and 1 in alternating 1.2s ease cycles.',
        hint_ko:
          '애니메이션 방향을 번갈아 바꾸면 끝에서 시작으로 갑자기 되돌아가지 않습니다.',
        hint_en:
          'An alternating animation direction lets each iteration pick up where the previous one ended.',
        starterCode: '<span class="cta-badge">Pro</span>',
        targetCode:
          '@keyframes glowRing {\n  0% {\n    opacity: 0.5;\n  }\n  100% {\n    opacity: 1;\n  }\n}\n.cta-badge {\n  background-color: var(--accent, #3b82f6);\n  padding: clamp(0.4rem, 1.5vw, 0.8rem);\n  animation: glowRing 1.2s ease infinite alternate;\n}',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '.cta-badge uses CSS var, clamp padding, and alternating pulse',
          },
        ],
      },
      {
        id: 8,
        step: 8,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 둥실거리는 배지가 위아래로 끊기지 않고 부드럽게 왕복 운동하도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the animation rule so the floating badge reverses smoothly back and forth.',
        hint_ko:
          '끝 지점에 도달한 뒤 다시 시작 지점으로 거꾸로 재생하게 만드는 방향 키워드를 입력하세요.',
        hint_en:
          'Provide the animation direction keyword that reverses playback on every other cycle.',
        starterCode: '<div class="float-badge">Live Tip</div>',
        templateCode: `@keyframes bobbing {\n  from {\n    transform: translateY(0);\n  }\n  to {\n    transform: translateY(-6px);\n  }\n}\n.float-badge {\n  background-color: var(--badge-bg, #e0f2fe);\n  animation: bobbing 2s ease-in-out infinite ${b('alternate')};\n}`,
        targetCode:
          '@keyframes bobbing {\n  from {\n    transform: translateY(0);\n  }\n  to {\n    transform: translateY(-6px);\n  }\n}\n.float-badge {\n  background-color: var(--badge-bg, #e0f2fe);\n  animation: bobbing 2s ease-in-out infinite alternate;\n}',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '.float-badge bobs smoothly up and down alternately',
          },
        ],
      },
      {
        id: 9,
        step: 9,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 유동적인 글꼴 크기를 가진 히어로 제목이 아래에서 위로 떠오르며 등장하도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the stylesheet so the fluidly sized hero title rises smoothly into view.',
        hint_ko:
          '히어로 제목이 제자리보다 아래에서 시작해 위로 움직이며 나타나는 모습을 떠올려보세요.',
        hint_en:
          'Picture the hero title rising from below its resting position as it comes into view.',
        starterCode: '<h1 class="hero-title">Build Fast</h1>',
        templateCode: `${b('@keyframes')} riseIn {\n  from {\n    opacity: 0;\n    ${b('transform')}: translateY(16px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.hero-title {\n  font-size: clamp(1.5rem, 4vw, 2.5rem);\n  ${b('animation')}: riseIn 0.6s ease forwards;\n}`,
        targetCode:
          '@keyframes riseIn {\n  from {\n    opacity: 0;\n    transform: translateY(16px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.hero-title {\n  font-size: clamp(1.5rem, 4vw, 2.5rem);\n  animation: riseIn 0.6s ease forwards;\n}',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '.hero-title scales font size with clamp and rises in cleanly',
          },
        ],
      },
      {
        id: 10,
        step: 10,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko:
          '[틀린 곳 수정] 알림 상자가 한 번만 등장하고 마지막 상태에 멈추어 유지되도록 틀린 곳을 수정해보세요.',
        prompt_en:
          '[Fix Bug] Fix the wrong part so the alert plays once and stays in its final visible state.',
        hint_ko:
          '계속 반복 재생하는 대신 재생을 끝낸 뒤 마지막 모습을 유지하는 설정이 필요합니다.',
        hint_en:
          'Instead of repeating endlessly, the animation needs to stop and retain its final state.',
        starterCode: '<div class="alert-box">Profile updated</div>',
        templateCode:
          '@keyframes fadeSlide {\n  from {\n    opacity: 0;\n    transform: translateY(10px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.alert-box {\n  animation: fadeSlide 0.5s ease infinite;\n}',
        targetCode:
          '@keyframes fadeSlide {\n  from {\n    opacity: 0;\n    transform: translateY(10px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.alert-box {\n  animation: fadeSlide 0.5s ease forwards;\n}',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '.alert-box plays fadeSlide once and holds final state',
          },
        ],
      },
      {
        id: 11,
        step: 11,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko:
          '[틀린 곳 수정] 로딩 아이콘에 정의된 회전 애니메이션이 정상 연결되어 작동하도록 틀린 곳을 수정해보세요.',
        prompt_en:
          '[Fix Bug] Fix the wrong part so the loader correctly references and runs its keyframe animation.',
        hint_ko:
          '로더에 지정한 애니메이션 이름이 상단에 정의한 장면 이름과 똑같이 일치하는지 대조해보세요.',
        hint_en:
          'Check that the animation name applied to .loader matches the defined @keyframes name.',
        starterCode: '<div class="loader">Syncing</div>',
        templateCode:
          ':root {\n  --accent: #3b82f6;\n}\n@keyframes spinLogo {\n  from {\n    transform: rotate(0deg);\n  }\n  to {\n    transform: rotate(360deg);\n  }\n}\n.loader {\n  color: var(--accent);\n  animation-name: spinIcon;\n  animation-duration: 1s;\n  animation-fill-mode: forwards;\n}',
        targetCode:
          ':root {\n  --accent: #3b82f6;\n}\n@keyframes spinLogo {\n  from {\n    transform: rotate(0deg);\n  }\n  to {\n    transform: rotate(360deg);\n  }\n}\n.loader {\n  color: var(--accent);\n  animation-name: spinLogo;\n  animation-duration: 1s;\n  animation-fill-mode: forwards;\n}',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '.loader runs spinLogo animation once and retains final state',
          },
        ],
      },
      {
        id: 12,
        step: 12,
        type: 'typing',
        kind: 'one_line',
        prompt_ko:
          '[한 줄 완성] 공지 영역에 등장 애니메이션이 0.4초 동안 기본 가속 곡선으로 한 번 재생된 뒤 끝 상태를 유지하도록 한 줄을 완성해보세요.',
        prompt_en:
          '[One Line] Complete the line so .notice fades into view over 0.4s with standard easing and retains its final appearance.',
        hint_ko:
          '애니메이션 이름, 재생 시간, 가속 곡선, 종료 후 상태 유지 옵션을 한 줄의 단축 속성에 담아보세요.',
        hint_en:
          'List the name, duration, easing curve, and end-state option in one shorthand.',
        starterCode: '<div class="notice">Maintenance complete</div>',
        templateCode: `@keyframes fadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n.notice {\n  ${b('animation: fadeIn 0.4s ease forwards;')}\n}`,
        targetCode:
          '@keyframes fadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n.notice {\n  animation: fadeIn 0.4s ease forwards;\n}',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '.notice runs fadeIn for 0.4s ease forwards',
          },
        ],
      },
      {
        id: 13,
        step: 13,
        type: 'typing',
        kind: 'one_line',
        prompt_ko:
          '[한 줄 완성] 펄스 링이 --duration 변수의 속도로 가속과 감속이 대칭인 곡선을 따라 끝없이 반복되도록 한 줄을 완성해보세요.',
        prompt_en:
          '[One Line] Complete the line so .pulse-ring repeats endlessly using --duration and a symmetric slow-in, slow-out curve.',
        hint_ko:
          '재생 시간 자리에 선언된 변수를 활용하고 끝없이 반복되도록 옵션을 함께 지정하세요.',
        hint_en:
          'Put the custom property in the duration slot and add the endless repeat keyword.',
        starterCode: '<div class="pulse-ring"></div>',
        templateCode: `:root {\n  --duration: 1.5s;\n}\n@keyframes ringPulse {\n  0% {\n    transform: scale(1);\n  }\n  100% {\n    transform: scale(1.1);\n  }\n}\n.pulse-ring {\n  ${b('animation: ringPulse var(--duration) ease-in-out infinite;')}\n}`,
        targetCode:
          ':root {\n  --duration: 1.5s;\n}\n@keyframes ringPulse {\n  0% {\n    transform: scale(1);\n  }\n  100% {\n    transform: scale(1.1);\n  }\n}\n.pulse-ring {\n  animation: ringPulse var(--duration) ease-in-out infinite;\n}',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '.pulse-ring repeats ringPulse using var(--duration)',
          },
        ],
      },
      {
        id: 14,
        step: 14,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko:
          '[출력 결과 예측] 다음 코드에서 .card의 등장 애니메이션이 0.5초 후 완전히 끝났을 때의 상태를 골라보세요.',
        prompt_en:
          '[Predict Output] Select the final state of .card after its 0.5s animation finishes.',
        hint_ko:
          '채우기 모드는 애니메이션이 끝난 뒤 어떤 장면의 스타일을 남길지 결정합니다.',
        hint_en:
          "The fill mode decides which keyframe's styles remain after the animation ends.",
        starterCode: '<article class="card">Lesson Complete</article>',
        targetCode:
          '@keyframes slideIn {\n  from {\n    opacity: 0;\n    transform: translateY(20px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.card {\n  opacity: 0;\n  animation: slideIn 0.5s ease forwards;\n}',
        choices: [
          '__PREVIEW__:<style>.frame{border:1px dashed #cbd5e1;border-radius:8px;padding:12px;min-height:76px;font-family:sans-serif}.card{opacity:0;background:#10b981;color:#fff;padding:14px;border-radius:6px;font-weight:700}</style><div class="frame"><article class="card">Lesson Complete</article></div>',
          '__PREVIEW__:<style>.frame{border:1px dashed #cbd5e1;border-radius:8px;padding:12px;min-height:76px;font-family:sans-serif}.card{opacity:1;transform:translateY(0);background:#10b981;color:#fff;padding:14px;border-radius:6px;font-weight:700;font-size:14px}</style><div class="frame"><article class="card">Lesson Complete</article></div>',
          '__PREVIEW__:<style>.frame{border:1px dashed #cbd5e1;border-radius:8px;padding:12px;min-height:76px;font-family:sans-serif}.card{opacity:0.45;transform:translateY(24px);background:#10b981;color:#fff;padding:14px;border-radius:6px;font-weight:700;font-size:14px}</style><div class="frame"><article class="card">Lesson Complete</article></div>',
          '__PREVIEW__:<style>.frame{border:1px dashed #cbd5e1;border-radius:8px;padding:12px;min-height:76px;font-family:sans-serif}.card{opacity:0.15;transform:translateY(14px);background:#10b981;color:#fff;padding:14px;border-radius:6px;font-weight:700;font-size:14px}</style><div class="frame"><article class="card">Lesson Complete</article></div>',
        ],
        correctChoiceIndex: 1,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: 'opacity: 1과 원래 위치(translateY(0)) 상태를 유지한 채 화면에 보인다',
          },
        ],
      },
      {
        id: 15,
        step: 15,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko:
          '[출력 결과 예측] 800px 너비의 태블릿 화면에서 .panel 요소가 어떻게 배치되고 움직이는지 골라보세요.',
        prompt_en:
          '[Predict Output] Select how .panel behaves on an 800px tablet screen.',
        hint_ko:
          '768px 이상 미디어 쿼리가 기본 여백과 애니메이션 속도를 함께 덮어씁니다.',
        hint_en:
          'At 768px and above, the media query updates padding and animation duration together.',
        starterCode: '<section class="panel">Dashboard</section>',
        targetCode:
          ':root {\n  --panel-bg: #f1f5f9;\n}\n@keyframes floatUp {\n  from {\n    opacity: 0;\n    transform: translateY(10px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.panel {\n  background-color: var(--panel-bg);\n  padding: 1rem;\n  animation: floatUp 0.6s ease forwards;\n}\n@media (min-width: 768px) {\n  .panel {\n    padding: 2rem;\n    animation-duration: 0.3s;\n  }\n}',
        choices: [
          '__PREVIEW__:<style>.panel{background:#f1f5f9;border:1px solid #cbd5e1;padding:30px;border-radius:6px;font-family:sans-serif;font-weight:700;color:#0f172a}.panel span{display:block;background:#fff;border:1px dashed #94a3b8;padding:6px 10px;font-size:13px}</style><section class="panel"><span>Dashboard</span></section>',
          '__PREVIEW__:<style>.panel{background:#f1f5f9;border:1px solid #cbd5e1;padding:12px;border-radius:6px;font-family:sans-serif;font-weight:700;color:#0f172a}.panel span{display:block;background:#fff;border:1px dashed #94a3b8;padding:6px 10px;font-size:13px}</style><section class="panel"><span>Dashboard</span></section>',
          '__PREVIEW__:<style>.panel{background:#f1f5f9;border:1px solid #cbd5e1;padding:30px;border-radius:6px;font-family:sans-serif;opacity:0.15;transform:translateY(14px)}.panel span{display:block;background:#fff;padding:6px 10px;font-size:13px}</style><section class="panel"><span>Dashboard</span></section>',
          '__PREVIEW__:<style>.panel{background:transparent;padding:12px;font-family:sans-serif;font-weight:700;color:#0f172a;transform:translateY(18px)}.panel span{display:block;border:1px dashed #94a3b8;padding:6px 10px;font-size:13px}</style><section class="panel"><span>Dashboard</span></section>',
        ],
        correctChoiceIndex: 0,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput:
              '배경색 #f1f5f9에 padding 2rem이 적용되고 0.3초 동안 위로 떠오른 뒤 고정된다',
          },
        ],
      },
    ],
  }),

  // ==========================================================================
  // Level 14 (15 Q): Interactive Card Motion & Accessibility (reduced-motion)
  // ==========================================================================
  mkRound({
    roundNumber: 14,
    title_ko: '호버 카드 모션과 접근성(reduced-motion)',
    title_en: 'Interactive Card Motion & Accessibility',
    description_ko:
      '입체감 있는 호버 카드 모션을 구현하고, 전정기관 민감 사용자나 모션 축소 설정을 켠 사용자를 위해 prefers-reduced-motion 미디어 쿼리로 움직임을 배려합니다.',
    description_en:
      'Build tactile hover card motion and honor user accessibility settings with prefers-reduced-motion media queries.',
    unlockedBlocks: [],
    questions: [
      {
        id: 1,
        step: 1,
        type: 'typing',
        kind: 'standard',
        prompt_ko:
          '.feature-card에 마우스를 올리면 6px 위로 이동하며 그림자가 0 12px 24px rgba(0, 0, 0, 0.12)로 바뀌고, 두 전환이 각각 0.25초 동안 ease로 진행되도록 작성해보세요.',
        prompt_en:
          'On hover, move .feature-card up 6px and set its shadow to 0 12px 24px rgba(0, 0, 0, 0.12), transitioning both over 0.25s with ease.',
        hint_ko:
          '두 속성의 전환 설정은 한 선언에서 쉼표로 구분하세요.',
        hint_en:
          'List the two transitions in one declaration separated by a comma.',
        starterCode: '<article class="feature-card"><h3>Speed</h3></article>',
        targetCode:
          '.feature-card {\n  transition: transform 0.25s ease, box-shadow 0.25s ease;\n}\n.feature-card:hover {\n  transform: translateY(-6px);\n  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.12);\n}',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '.feature-card elevates with lift and deeper shadow on hover',
          },
        ],
      },
      {
        id: 2,
        step: 2,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 운영체제에서 동작 줄이기 설정을 켠 사용자에게 카드 전환 움직임을 비활성화하도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the accessibility media query so card transitions turn off for users who ask the OS to minimize animation.',
        hint_ko:
          '사용자가 애니메이션 축소를 원하는지 묻는 미디어 특성 이름을 입력하세요.',
        hint_en:
          'Enter the media feature that asks whether the user wants less animation.',
        starterCode: '<div class="card">Course Card</div>',
        templateCode: `.card {\n  transition: transform 0.3s ease;\n}\n.card:hover {\n  transform: translateY(-4px);\n}\n@media (${b('prefers-reduced-motion')}: reduce) {\n  .card {\n    transition: none;\n  }\n}`,
        targetCode:
          '.card {\n  transition: transform 0.3s ease;\n}\n.card:hover {\n  transform: translateY(-4px);\n}\n@media (prefers-reduced-motion: reduce) {\n  .card {\n    transition: none;\n  }\n}',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: 'Disables .card transition when prefers-reduced-motion is reduce',
          },
        ],
      },
      {
        id: 3,
        step: 3,
        type: 'typing',
        kind: 'standard',
        prompt_ko:
          '시스템에서 동작 줄이기를 선택하면 .card의 전환과 .badge의 애니메이션을 끄도록 CSS를 작성해보세요.',
        prompt_en:
          'Write CSS that disables the .card transition and the .badge animation when the user prefers reduced motion.',
        hint_ko:
          '같은 미디어 쿼리 중괄호 안에 카드와 배지의 선택자를 각각 작성하세요.',
        hint_en:
          'Write separate rules for the card and badge inside the same media query.',
        starterCode: '<div class="card"><span class="badge">Live</span></div>',
        targetCode:
          '@media (prefers-reduced-motion: reduce) {\n  .card {\n    transition: none;\n  }\n  .badge {\n    animation: none;\n  }\n}',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: 'Resets transitions on .card and animations on .badge for reduced motion',
          },
        ],
      },
      {
        id: 4,
        step: 4,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 모션 최소화 환경을 선택한 사용자에게 배너 애니메이션이 꺼지도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the condition value so the banner animation turns off when the OS is set to minimize animation.',
        hint_ko:
          '움직임을 줄이도록 요청하는 상태임을 나타내는 미디어 특성 값을 입력하세요.',
        hint_en:
          'Enter the media feature value indicating the user prefers minimized motion.',
        starterCode: '<section class="banner">Notice</section>',
        templateCode: `@keyframes fadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n.banner {\n  animation: fadeIn 0.5s ease forwards;\n}\n@media (prefers-reduced-motion: ${b('reduce')}) {\n  .banner {\n    animation: none;\n  }\n}`,
        targetCode:
          '@keyframes fadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n.banner {\n  animation: fadeIn 0.5s ease forwards;\n}\n@media (prefers-reduced-motion: reduce) {\n  .banner {\n    animation: none;\n  }\n}',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: 'Matches prefers-reduced-motion: reduce to turn off .banner animation',
          },
        ],
      },
      {
        id: 5,
        step: 5,
        type: 'typing',
        kind: 'standard',
        prompt_ko:
          '.hero-card가 3초 동안 ease-in-out으로 제자리에서 6px 위로 올라갔다 돌아오는 floatCard를 반복하고 동작 줄이기를 선택하면 멈추도록 작성해보세요.',
        prompt_en:
          'Make .hero-card repeat floatCard, moving up 6px and back over 3s with ease-in-out, and stop the animation when the user prefers reduced motion.',
        hint_ko:
          '정상 재생을 지정한 기본 규칙 아래에 동작 줄이기 미디어 쿼리를 작성하세요.',
        hint_en:
          'Put the reduced-motion media query after the base rule that starts the animation.',
        starterCode: '<div class="hero-card">Interactive Preview</div>',
        targetCode:
          '@keyframes floatCard {\n  0% {\n    transform: translateY(0);\n  }\n  50% {\n    transform: translateY(-6px);\n  }\n  100% {\n    transform: translateY(0);\n  }\n}\n.hero-card {\n  animation: floatCard 3s ease-in-out infinite;\n}\n@media (prefers-reduced-motion: reduce) {\n  .hero-card {\n    animation: none;\n  }\n}',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '.hero-card floats gently unless reduced-motion is enabled',
          },
        ],
      },
      {
        id: 6,
        step: 6,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 4:3 비율 상품 카드가 모션 축소 모드에서 전환 효과를 완전히 끄도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the rule so the 4:3 product card disables its transition under reduced motion.',
        hint_ko:
          '전환 효과를 적용하지 않음을 명시하는 키워드를 입력하세요.',
        hint_en:
          'Enter the keyword that disables the transition property.',
        starterCode: '<article class="product-card">Headphones</article>',
        templateCode: `.product-card {\n  aspect-ratio: 4 / 3;\n  transition: transform 0.3s ease;\n}\n.product-card:hover {\n  transform: scale(1.03);\n}\n@media (prefers-reduced-motion: reduce) {\n  .product-card {\n    transition: ${b('none')};\n  }\n}`,
        targetCode:
          '.product-card {\n  aspect-ratio: 4 / 3;\n  transition: transform 0.3s ease;\n}\n.product-card:hover {\n  transform: scale(1.03);\n}\n@media (prefers-reduced-motion: reduce) {\n  .product-card {\n    transition: none;\n  }\n}',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '.product-card sets transition: none under reduced-motion',
          },
        ],
      },
      {
        id: 7,
        step: 7,
        type: 'typing',
        kind: 'standard',
        prompt_ko:
          '.info-card의 배경을 --card-bg로 지정해 기본 #ffffff에서 다크 모드 #1e293b로 바꾸고, 호버하면 0.25초 동안 ease로 4px 위로 이동하되 동작 줄이기에서는 전환을 끄도록 작성해보세요.',
        prompt_en:
          'Use --card-bg to switch the .info-card background from #ffffff to #1e293b in dark mode and move the card up 4px on hover with a 0.25s ease transition that is disabled for reduced motion.',
        hint_ko:
          '색상과 전환은 서로 다른 사용자 환경 설정을 확인하는 미디어 쿼리에서 변경하세요.',
        hint_en:
          'Use separate media queries for the color preference and the motion preference.',
        starterCode: '<article class="info-card">Guide</article>',
        targetCode:
          ':root {\n  --card-bg: #ffffff;\n}\n@media (prefers-color-scheme: dark) {\n  :root {\n    --card-bg: #1e293b;\n  }\n}\n.info-card {\n  background-color: var(--card-bg);\n  transition: transform 0.25s ease;\n}\n.info-card:hover {\n  transform: translateY(-4px);\n}\n@media (prefers-reduced-motion: reduce) {\n  .info-card {\n    transition: none;\n  }\n}',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '.info-card adapts to dark mode and respects reduced-motion',
          },
        ],
      },
      {
        id: 8,
        step: 8,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 16:9 미디어 카드에 마우스를 올렸을 때 위로 4px 떠오르는 호버 모션이 동작하도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the hover rule so the 16:9 media card lifts 4px upward on hover.',
        hint_ko:
          'Y축 위로 4px 이동시키는 변형 함수를 작성하세요.',
        hint_en:
          'Provide the transform function that shifts the element up by 4px.',
        starterCode: '<div class="media-card">Video Thumbnail</div>',
        templateCode: `.media-card {\n  aspect-ratio: 16 / 9;\n  background-color: var(--surface, #ffffff);\n  transition: transform 0.3s ease;\n}\n.media-card:hover {\n  transform: ${b('translateY(-4px)')};\n}\n@media (prefers-reduced-motion: reduce) {\n  .media-card {\n    transition: none;\n  }\n}`,
        targetCode:
          '.media-card {\n  aspect-ratio: 16 / 9;\n  background-color: var(--surface, #ffffff);\n  transition: transform 0.3s ease;\n}\n.media-card:hover {\n  transform: translateY(-4px);\n}\n@media (prefers-reduced-motion: reduce) {\n  .media-card {\n    transition: none;\n  }\n}',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '.media-card translates -4px vertically on hover with reduced-motion fallback',
          },
        ],
      },
      {
        id: 9,
        step: 9,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 접근성을 고려한 테마형 호버 카드가 마우스를 올렸을 때 위로 6px 이동하도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the accessible themed hover card that shifts 6px upward on hover.',
        hint_ko:
          '어두운 테마에서도 잘 보이는 카드가 마우스를 올리면 떠오르고, 움직임을 줄이길 원하는 사용자에게는 조용히 멈춰 있는 모습을 떠올려보세요.',
        hint_en:
          'Consider how the card should respond to the system’s appearance and motion settings.',
        starterCode: '<article class="motion-card">Accessibility</article>',
        templateCode: `:root {\n  --card-bg: #f8fafc;\n}\n@media (prefers-color-scheme: ${b('dark')}) {\n  :root {\n    --card-bg: #0f172a;\n  }\n}\n.motion-card {\n  background-color: var(--card-bg);\n  transition: transform 0.25s ease;\n}\n.motion-card:hover {\n  transform: ${b('translateY(-6px)')};\n}\n@media (${b('prefers-reduced-motion')}: reduce) {\n  .motion-card {\n    transition: none;\n  }\n}`,
        targetCode:
          ':root {\n  --card-bg: #f8fafc;\n}\n@media (prefers-color-scheme: dark) {\n  :root {\n    --card-bg: #0f172a;\n  }\n}\n.motion-card {\n  background-color: var(--card-bg);\n  transition: transform 0.25s ease;\n}\n.motion-card:hover {\n  transform: translateY(-6px);\n}\n@media (prefers-reduced-motion: reduce) {\n  .motion-card {\n    transition: none;\n  }\n}',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '.motion-card supports dark mode, hover lift, and reduced-motion fallback',
          },
        ],
      },
      {
        id: 10,
        step: 10,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko:
          '[틀린 곳 수정] 모션 줄이기 설정을 켠 사용자에게 배너 애니메이션이 비활성화되도록 틀린 곳을 수정해보세요.',
        prompt_en:
          '[Fix Bug] Fix the wrong part so the banner animation turns off for users who ask the OS to minimize animation.',
        hint_ko:
          '동작 축소 미디어 특성이 기대하는 유효한 값인지 살펴보세요.',
        hint_en:
          'Check whether the value inside the reduced-motion media query is a valid keyword.',
        starterCode: '<div class="banner">Welcome</div>',
        templateCode:
          '@keyframes slideBanner {\n  from {\n    transform: translateY(-10px);\n  }\n  to {\n    transform: translateY(0);\n  }\n}\n.banner {\n  animation: slideBanner 0.6s ease forwards;\n}\n@media (prefers-reduced-motion: normal) {\n  .banner {\n    animation: none;\n  }\n}',
        targetCode:
          '@keyframes slideBanner {\n  from {\n    transform: translateY(-10px);\n  }\n  to {\n    transform: translateY(0);\n  }\n}\n.banner {\n  animation: slideBanner 0.6s ease forwards;\n}\n@media (prefers-reduced-motion: reduce) {\n  .banner {\n    animation: none;\n  }\n}',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: 'Uses valid prefers-reduced-motion: reduce media condition',
          },
        ],
      },
      {
        id: 11,
        step: 11,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko:
          '[틀린 곳 수정] 모션 최소화 환경에서 미디어 카드 호버 시 크기 확대가 일어나지 않도록 틀린 곳을 수정해보세요.',
        prompt_en:
          '[Fix Bug] Fix the wrong part so the media card does not zoom on hover when reduced motion is active.',
        hint_ko:
          '접근성 조건 내부에서도 배율이 1보다 크면 여전히 확대 움직임이 발생합니다.',
        hint_en:
          'Any scale above the original size still makes the card grow when the motion preference applies.',
        starterCode: '<div class="media-card">Album</div>',
        templateCode:
          ':root {\n  --surface: #ffffff;\n}\n.media-card {\n  aspect-ratio: 16 / 9;\n  background-color: var(--surface);\n  transition: transform 0.3s ease;\n}\n.media-card:hover {\n  transform: scale(1.05);\n}\n@media (prefers-reduced-motion: reduce) {\n  .media-card:hover {\n    transform: scale(1.2);\n  }\n}',
        targetCode:
          ':root {\n  --surface: #ffffff;\n}\n.media-card {\n  aspect-ratio: 16 / 9;\n  background-color: var(--surface);\n  transition: transform 0.3s ease;\n}\n.media-card:hover {\n  transform: scale(1.05);\n}\n@media (prefers-reduced-motion: reduce) {\n  .media-card:hover {\n    transform: scale(1.0);\n  }\n}',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '.media-card:hover stays at scale(1.0) under reduced-motion',
          },
        ],
      },
      {
        id: 12,
        step: 12,
        type: 'typing',
        kind: 'one_line',
        prompt_ko:
          '[한 줄 완성] 모션 축소 모드에서 요약 타일의 투명도 전환이 적용되지 않도록 끄는 한 줄을 완성해보세요.',
        prompt_en:
          '[One Line] Complete the line so the .tile opacity fade is disabled for users who minimize motion.',
        hint_ko:
          '모션 축소 조건 안에서 전환 효과가 꺼지도록 선언 한 줄을 작성하세요.',
        hint_en:
          'Override the base declaration inside the media query so opacity changes immediately.',
        starterCode: '<div class="tile">Summary Tile</div>',
        templateCode: `.tile {\n  opacity: 1;\n  transition: opacity 0.3s ease;\n}\n.tile:hover {\n  opacity: 0.8;\n}\n@media (prefers-reduced-motion: reduce) {\n  .tile {\n    ${b('transition: none;')}\n  }\n}`,
        targetCode:
          '.tile {\n  opacity: 1;\n  transition: opacity 0.3s ease;\n}\n.tile:hover {\n  opacity: 0.8;\n}\n@media (prefers-reduced-motion: reduce) {\n  .tile {\n    transition: none;\n  }\n}',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: 'Sets transition: none for .tile in reduced-motion mode',
          },
        ],
      },
      {
        id: 13,
        step: 13,
        type: 'typing',
        kind: 'one_line',
        prompt_ko:
          '[한 줄 완성] 모션 최소화 설정이 켜진 경우를 감지해 내부 규칙을 여는 미디어 쿼리 한 줄을 완성해보세요.',
        prompt_en:
          '[One Line] Complete the opening line of the media query for users who ask the system to minimize motion.',
        hint_ko:
          '움직임 선호 조건을 확인하는 미디어 규칙 머리와 여는 중괄호까지 한 줄로 작성하세요.',
        hint_en:
          'Write the conditional rule header for the motion preference, ending with an opening brace.',
        starterCode: '<div class="card">Interactive</div>',
        templateCode: `:root {\n  --surface: #f8fafc;\n}\n.card {\n  background-color: var(--surface);\n  transition: transform 0.25s ease;\n}\n.card:hover {\n  transform: translateY(-4px);\n}\n${b('@media (prefers-reduced-motion: reduce) {')}\n  .card {\n    transition: none;\n  }\n}`,
        targetCode:
          ':root {\n  --surface: #f8fafc;\n}\n.card {\n  background-color: var(--surface);\n  transition: transform 0.25s ease;\n}\n.card:hover {\n  transform: translateY(-4px);\n}\n@media (prefers-reduced-motion: reduce) {\n  .card {\n    transition: none;\n  }\n}',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: 'Opens @media (prefers-reduced-motion: reduce) block around .card',
          },
        ],
      },
      {
        id: 14,
        step: 14,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko:
          '[출력 결과 예측] 운영체제에서 "동작 줄이기(reduced motion)"를 켠 사용자가 .card에 마우스를 올렸을 때의 결과를 골라보세요.',
        prompt_en:
          '[Predict Output] Select what happens when a reduced-motion user hovers over .card.',
        hint_ko:
          '전환 효과를 끄는 것과 상태 변화 자체를 없애는 것은 서로 다릅니다.',
        hint_en:
          'Disabling a transition is different from removing the state change itself.',
        starterCode: '<div class="card">Item</div>',
        targetCode:
          '.card {\n  transition: transform 0.3s ease;\n}\n.card:hover {\n  transform: translateY(-6px);\n}\n@media (prefers-reduced-motion: reduce) {\n  .card {\n    transition: none;\n  }\n}',
        choices: [
          '0.3초간 부드럽게 위로 이동',
          '전환 효과 없이 즉시 -6px 이동',
          '카드 전체가 화면에서 숨겨짐',
          '아무 변화 없이 0.3초 뒤 초기화',
        ],
        correctChoiceIndex: 1,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '부드러운 이동 애니메이션 없이 즉시 -6px 위치로 전환된다',
          },
        ],
      },
      {
        id: 15,
        step: 15,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko:
          '[출력 결과 예측] 다크 모드와 동작 줄이기 설정을 모두 켠 사용자가 .spotlight 카드를 볼 때의 결과를 골라보세요.',
        prompt_en:
          '[Predict Output] Select the visual result when both dark mode and reduced motion are enabled.',
        hint_ko:
          '두 미디어 쿼리는 각각 독립적으로 색상 변수와 애니메이션 해제 조건에 적용됩니다.',
        hint_en:
          'Both media queries apply independently: dark mode updates the token and reduced-motion disables animation.',
        starterCode: '<section class="spotlight">Highlight</section>',
        targetCode:
          ':root {\n  --spot-bg: #ffffff;\n}\n@media (prefers-color-scheme: dark) {\n  :root {\n    --spot-bg: #1e293b;\n  }\n}\n@keyframes pulseSpot {\n  0% {\n    transform: scale(1);\n  }\n  100% {\n    transform: scale(1.04);\n  }\n}\n.spotlight {\n  aspect-ratio: 16 / 9;\n  background-color: var(--spot-bg);\n  animation: pulseSpot 2s ease infinite alternate;\n}\n@media (prefers-reduced-motion: reduce) {\n  .spotlight {\n    animation: none;\n  }\n}',
        choices: [
          '#ffffff 배경, 펄스 애니메이션 유지',
          '#1e293b·16:9 유지, 애니메이션 정지',
          '비율 해제, 배경색 투명으로 변경',
          '다크 모드가 덮어써 애니메이션 지속',
        ],
        correctChoiceIndex: 1,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput:
              '배경색은 #1e293b 다크 테마가 적용되고 16:9 비율을 유지하며 펄스 애니메이션은 정지한다',
          },
        ],
      },
    ],
  }),

  // ==========================================================================
  // Level 15 (10 Q): Responsive UI Final Master Review (10-Step Finale)
  // ==========================================================================
  mkRound({
    roundNumber: 15,
    title_ko: '반응형 웹·애니메이션 파이널 종합',
    title_en: 'Responsive UI Final Master Review',
    description_ko:
      '유동 단위(clamp), 모바일 우선 미디어 쿼리, CSS 변수·다크 모드·비율 고정, 그리고 transition·transform·@keyframes·접근성까지 반응형 웹 전 과정을 최종 점검합니다.',
    description_en:
      'Final capstone review covering fluid units, mobile-first breakpoints, theme variables, dark mode, aspect-ratio, transitions, transforms, keyframes, and reduced-motion accessibility.',
    unlockedBlocks: [],
    questions: [
      {
        id: 1,
        step: 1,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 화면 너비에 따라 여백이 유동적으로 조절되고 768px 이상에서 2열 그리드로 확장되도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the responsive grid layout with fluid gap tokens and a 768px breakpoint.',
        hint_ko:
          '화면이 넓어질수록 카드 사이 간격이 자연스럽게 커지고, 태블릿 이상에서 두 열로 펼쳐지는 모습을 떠올려보세요.',
        hint_en:
          'Picture the spacing between items growing naturally with the screen, then the layout opening into two columns on wider screens.',
        starterCode: '<div class="grid"><div class="item">A</div><div class="item">B</div></div>',
        templateCode: `:root {\n  --gap: ${b('clamp')}(1rem, 3vw, 2rem);\n}\n.grid {\n  display: grid;\n  gap: ${b('var(--gap)')};\n  grid-template-columns: 1fr;\n}\n@media (${b('min-width')}: 768px) {\n  .grid {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}`,
        targetCode:
          ':root {\n  --gap: clamp(1rem, 3vw, 2rem);\n}\n.grid {\n  display: grid;\n  gap: var(--gap);\n  grid-template-columns: 1fr;\n}\n@media (min-width: 768px) {\n  .grid {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '.grid uses clamp gap token and expands to 2 columns at 768px+',
          },
        ],
      },
      {
        id: 2,
        step: 2,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 테마에 맞춰 바뀌는 미디어 카드가 호버 시 부드럽게 확대되도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the themed media card that zooms smoothly on hover.',
        hint_ko:
          '어두운 테마에서도 배경이 맞춰 바뀌는 16대 9 카드가 마우스를 올리면 부드럽게 커지는 모습을 떠올려보세요.',
        hint_en:
          'Picture a 16:9 card whose background follows the system theme and that zooms in smoothly on hover.',
        starterCode: '<div class="media"><img src="hero.jpg" alt="Hero"></div>',
        templateCode: `@media (prefers-color-scheme: ${b('dark')}) {\n  :root {\n    --surface: #1e293b;\n  }\n}\n.media {\n  ${b('aspect-ratio')}: 16 / 9;\n  background-color: var(--surface, #f8fafc);\n  ${b('transition')}: transform 0.3s ease;\n}\n.media:hover {\n  transform: scale(1.04);\n}`,
        targetCode:
          '@media (prefers-color-scheme: dark) {\n  :root {\n    --surface: #1e293b;\n  }\n}\n.media {\n  aspect-ratio: 16 / 9;\n  background-color: var(--surface, #f8fafc);\n  transition: transform 0.3s ease;\n}\n.media:hover {\n  transform: scale(1.04);\n}',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '.media supports dark mode, 16/9 aspect-ratio, and smooth hover zoom',
          },
        ],
      },
      {
        id: 3,
        step: 3,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 접근성을 고려한 패널 등장 애니메이션이 동작하도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the accessible panel entrance animation.',
        hint_ko:
          '패널이 아래에서 떠오르며 나타난 뒤 그 자리에 머물고, 움직임을 줄이길 원하는 사용자에게는 바로 보이는 모습을 떠올려보세요.',
        hint_en:
          'Picture the panel rising into view and staying put, while users who prefer less motion simply see it appear.',
        starterCode: '<section class="panel">Summary</section>',
        templateCode: `${b('@keyframes')} fadeUp {\n  from {\n    opacity: 0;\n    transform: translateY(12px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.panel {\n  max-width: 960px;\n  animation: fadeUp 0.5s ease ${b('forwards')};\n}\n@media (${b('prefers-reduced-motion')}: reduce) {\n  .panel {\n    animation: none;\n  }\n}`,
        targetCode:
          '@keyframes fadeUp {\n  from {\n    opacity: 0;\n    transform: translateY(12px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.panel {\n  max-width: 960px;\n  animation: fadeUp 0.5s ease forwards;\n}\n@media (prefers-reduced-motion: reduce) {\n  .panel {\n    animation: none;\n  }\n}',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '.panel animates with fadeUp forwards and disables on reduced motion',
          },
        ],
      },
      {
        id: 4,
        step: 4,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko:
          '[틀린 곳 수정] 모바일 우선 설계에 맞게 768px 이상 넓은 화면에서 3열 그리드로 바뀌도록 틀린 곳을 수정해보세요.',
        prompt_en:
          '[Fix Bug] Fix the wrong part so the mobile-first grid switches to 3 columns at 768px and wider.',
        hint_ko:
          '모바일 우선 방식에서는 지정한 기준 너비 이상일 때 다단 레이아웃을 확장해야 합니다.',
        hint_en:
          'Mobile-first breakpoints apply multi-column rules starting at or above the threshold width.',
        starterCode: '<div class="container"><div class="grid"><div>1</div><div>2</div><div>3</div></div></div>',
        templateCode:
          ':root {\n  --grid-gap: 1.5rem;\n}\n.container {\n  max-width: 1100px;\n}\n.grid {\n  display: grid;\n  gap: var(--grid-gap);\n  grid-template-columns: 1fr;\n}\n@media (max-width: 768px) {\n  .grid {\n    grid-template-columns: repeat(3, 1fr);\n  }\n}',
        targetCode:
          ':root {\n  --grid-gap: 1.5rem;\n}\n.container {\n  max-width: 1100px;\n}\n.grid {\n  display: grid;\n  gap: var(--grid-gap);\n  grid-template-columns: 1fr;\n}\n@media (min-width: 768px) {\n  .grid {\n    grid-template-columns: repeat(3, 1fr);\n  }\n}',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '.grid expands to 3 columns at min-width: 768px',
          },
        ],
      },
      {
        id: 5,
        step: 5,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko:
          '[틀린 곳 수정] 다크 모드를 지원하는 카드에 마우스를 올렸을 때 투명도가 부드럽게 변하도록 틀린 곳을 수정해보세요.',
        prompt_en:
          '[Fix Bug] Fix the wrong part so the dark-mode card fades smoothly when the pointer rests on it.',
        hint_ko:
          '포인터가 요소 위에 올라간 상태를 감지하는 가상 클래스가 올바른지 확인하세요.',
        hint_en:
          'Check whether the pseudo-class reacts to the pointer resting on the card rather than keyboard focus.',
        starterCode: '<article class="card">Theme Card</article>',
        templateCode:
          ':root {\n  --bg: #ffffff;\n}\n@media (prefers-color-scheme: dark) {\n  :root {\n    --bg: #0f172a;\n  }\n}\n.card {\n  background-color: var(--bg);\n  transition: opacity 0.3s ease;\n}\n.card:focus {\n  opacity: 0.85;\n}',
        targetCode:
          ':root {\n  --bg: #ffffff;\n}\n@media (prefers-color-scheme: dark) {\n  :root {\n    --bg: #0f172a;\n  }\n}\n.card {\n  background-color: var(--bg);\n  transition: opacity 0.3s ease;\n}\n.card:hover {\n  opacity: 0.85;\n}',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '.card changes opacity smoothly on :hover',
          },
        ],
      },
      {
        id: 6,
        step: 6,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko:
          '[틀린 곳 수정] 동작 줄이기 환경에서 반복 애니메이션이 올바른 대상에 적용되어 꺼지도록 틀린 곳을 수정해보세요.',
        prompt_en:
          '[Fix Bug] Fix the wrong part so the repeating animation turns off on the feature element under reduced motion.',
        hint_ko:
          '접근성 조건 안의 선택자 앞 기호가 HTML의 class 속성과 맞는지 확인하세요.',
        hint_en:
          'Check whether the selector prefix in the motion preference query matches the HTML class attribute.',
        starterCode: '<div class="feature">Highlight</div>',
        templateCode:
          '@keyframes pulseCard {\n  0% {\n    transform: scale(1);\n  }\n  100% {\n    transform: scale(1.04);\n  }\n}\n.feature {\n  animation: pulseCard 2s ease infinite;\n}\n@media (prefers-reduced-motion: reduce) {\n  #feature {\n    animation: none;\n  }\n}',
        targetCode:
          '@keyframes pulseCard {\n  0% {\n    transform: scale(1);\n  }\n  100% {\n    transform: scale(1.04);\n  }\n}\n.feature {\n  animation: pulseCard 2s ease infinite;\n}\n@media (prefers-reduced-motion: reduce) {\n  .feature {\n    animation: none;\n  }\n}',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '.feature sets animation: none when reduced-motion is preferred',
          },
        ],
      },
      {
        id: 7,
        step: 7,
        type: 'typing',
        kind: 'one_line',
        prompt_ko:
          '[한 줄 완성] 히어로 제목의 글자 크기가 화면 너비 3vw를 기준으로 최소 1.25rem에서 최대 2rem 사이로 유동 조절되도록 한 줄을 완성해보세요.',
        prompt_en:
          '[One Line] Complete the text-size line so .hero-title scales fluidly between 1.25rem and 2rem using 3vw.',
        hint_ko:
          '최솟값, 선호값, 최댓값 세 인자를 받는 유동 크기 함수로 글자 크기를 선언하세요.',
        hint_en:
          'Write the text-size declaration using the three-argument fluid range function.',
        starterCode: '<h1 class="hero-title">Responsive Web</h1>',
        templateCode: `:root {\n  --text: #0f172a;\n}\n@keyframes fadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n.hero-title {\n  color: var(--text);\n  ${b('font-size: clamp(1.25rem, 3vw, 2rem);')}\n  animation: fadeIn 0.5s ease forwards;\n}`,
        targetCode:
          ':root {\n  --text: #0f172a;\n}\n@keyframes fadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n.hero-title {\n  color: var(--text);\n  font-size: clamp(1.25rem, 3vw, 2rem);\n  animation: fadeIn 0.5s ease forwards;\n}',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '.hero-title applies fluid clamp font-size alongside var(--text) and fadeIn',
          },
        ],
      },
      {
        id: 8,
        step: 8,
        type: 'typing',
        kind: 'one_line',
        prompt_ko:
          '[한 줄 완성] 16:9 비율 카드의 변형과 그림자가 모두 0.25초 동안 기본 가속 곡선으로 부드럽게 전환되도록 한 줄을 완성해보세요.',
        prompt_en:
          '[One Line] Complete the line so both the card movement and its shadow change smoothly over 0.25s with standard easing.',
        hint_ko:
          '두 전환 대상을 쉼표로 구분해 한 줄의 단축 속성으로 작성하세요.',
        hint_en:
          'List both changing properties, separated by a comma, in one shorthand.',
        starterCode: '<article class="card">Master Project</article>',
        templateCode: `:root {\n  --card-bg: #ffffff;\n}\n.card {\n  aspect-ratio: 16 / 9;\n  background-color: var(--card-bg);\n  ${b('transition: transform 0.25s ease, box-shadow 0.25s ease;')}\n}\n.card:hover {\n  transform: translateY(-4px);\n  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.12);\n}\n@media (prefers-reduced-motion: reduce) {\n  .card {\n    transition: none;\n  }\n}`,
        targetCode:
          ':root {\n  --card-bg: #ffffff;\n}\n.card {\n  aspect-ratio: 16 / 9;\n  background-color: var(--card-bg);\n  transition: transform 0.25s ease, box-shadow 0.25s ease;\n}\n.card:hover {\n  transform: translateY(-4px);\n  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.12);\n}\n@media (prefers-reduced-motion: reduce) {\n  .card {\n    transition: none;\n  }\n}',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '.card transitions transform and box-shadow over 0.25s ease',
          },
        ],
      },
      {
        id: 9,
        step: 9,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko:
          '[출력 결과 예측] 화면 너비가 900px이고 다크 모드가 켜진 브라우저에서 .layout과 .card가 어떻게 표시되는지 골라보세요.',
        prompt_en:
          '[Predict Output] Select how .layout and .card render on a 900px screen in dark mode.',
        hint_ko:
          '화면 크기 조건과 색상 테마 조건은 서로 독립적으로 각각 참/거짓을 판정합니다.',
        hint_en:
          'Width and color-scheme media queries are evaluated independently of each other.',
        starterCode: '<div class="layout"><article class="card">A</article><article class="card">B</article></div>',
        targetCode:
          ':root {\n  --surface: #ffffff;\n  --gap: clamp(1rem, 2vw, 1.5rem);\n}\n@media (prefers-color-scheme: dark) {\n  :root {\n    --surface: #1e293b;\n  }\n}\n.layout {\n  display: grid;\n  gap: var(--gap);\n  grid-template-columns: 1fr;\n}\n.card {\n  background-color: var(--surface);\n}\n@media (min-width: 768px) {\n  .layout {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}',
        choices: [
          '__PREVIEW__:<style>.layout{display:grid;gap:12px;grid-template-columns:1fr;font-family:sans-serif}.card{background:#ffffff;color:#0f172a;border:1px solid #cbd5e1;padding:12px;border-radius:6px;font-weight:700;text-align:center}</style><div class="layout"><article class="card">A</article><article class="card">B</article></div>',
          '__PREVIEW__:<style>html,body{background:#0f172a !important}.layout{display:grid;gap:14px;grid-template-columns:repeat(2,1fr);font-family:sans-serif}.card{background:#1e293b;color:#f8fafc;border:1px solid #334155;padding:24px 12px;border-radius:6px;font-weight:700;text-align:center}</style><div class="layout"><article class="card">A</article><article class="card">B</article></div>',
          '__PREVIEW__:<style>html,body{background:#0f172a !important}.layout{display:grid;gap:0;grid-template-columns:repeat(2,1fr);font-family:sans-serif}.card{background:#1e293b;color:#f8fafc;border:1px solid #334155;padding:24px 12px;font-weight:700;text-align:center}</style><div class="layout"><article class="card">A</article><article class="card">B</article></div>',
          '__PREVIEW__:<style>html,body{background:#0f172a !important}.layout{display:none}</style><div class="layout"><article class="card">A</article><article class="card">B</article></div>',
        ],
        correctChoiceIndex: 1,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '2열 그리드 배치에 clamp 계산 간격이 적용되고 카드 배경색은 #1e293b가 된다',
          },
        ],
      },
      {
        id: 10,
        step: 10,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko:
          '[출력 결과 예측] 동작 줄이기(reduced motion) 설정이 꺼져 있는 일반 브라우저에서 .hero-tile이 화면에 등장한 뒤 마우스를 올렸을 때의 동작을 골라보세요.',
        prompt_en:
          '[Predict Output] Select how .hero-tile behaves in a standard browser with reduced motion disabled.',
        hint_ko:
          'animation은 정의한 장면을 스스로 재생하고, transition은 상태가 바뀔 때만 동작합니다.',
        hint_en:
          'Animations play their keyframes on their own, while transitions run only when a state changes.',
        starterCode: '<div class="hero-tile"><img src="banner.jpg" alt="Banner"></div>',
        targetCode:
          '@keyframes enterTile {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n.hero-tile {\n  aspect-ratio: 16 / 9;\n  animation: enterTile 0.4s ease forwards;\n  transition: transform 0.25s ease;\n}\n.hero-tile:hover {\n  transform: scale(1.03);\n}\n@media (prefers-reduced-motion: reduce) {\n  .hero-tile {\n    animation: none;\n    transition: none;\n  }\n}',
        choices: [
          '동작 줄이기 적용으로 움직임 없음',
          '0.4초 등장 고정 후 호버 시 1.03배',
          '등장 종료 후 투명도 0으로 복귀',
          '호버할 때마다 등장 애니메이션 반복',
        ],
        correctChoiceIndex: 1,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput:
              '16:9 비율로 0.4초간 서서히 나타나 고정된 뒤, 마우스를 올리면 0.25초 동안 1.03배로 확대된다',
          },
        ],
      },
    ],
  }),
];
