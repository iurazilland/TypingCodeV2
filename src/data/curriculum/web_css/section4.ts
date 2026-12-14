import { PracticeRound, PracticeQuestion } from '@/lib/practiceTypes';

const b = (ans: string): string => '§'.repeat(ans.length + 1);

interface CssRoundSpec {
  roundNumber: number;
  title_ko: string;
  title_en: string;
  description_ko: string;
  description_en: string;
  unlockedBlocks: string[];
  questions: PracticeQuestion[];
}

function mkRound(spec: CssRoundSpec): PracticeRound {
  return {
    id: `web-css-r${spec.roundNumber}`,
    language: 'web',
    trackId: 'web-css',
    moduleId: 'web-css',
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

export const WEB_CSS_SECTION_4: PracticeRound[] = [
  // ==========================================================================
  // Level 16 (15 Q): Flex Container & Direction
  // ==========================================================================
  mkRound({
    roundNumber: 16,
    title_ko: 'Flex 컨테이너와 주축 방향(flex-direction)',
    title_en: 'Flex Container & Direction',
    description_ko:
      '요소를 유연한 배치 상자로 전환하고 가로·세로 및 역순 주축 방향을 설정하는 기본 원리를 익힙니다.',
    description_en:
      'Turn an element into a flex container and control horizontal, vertical, and reversed main-axis directions.',
    unlockedBlocks: [],
    questions: [
      {
        id: 1,
        step: 1,
        type: 'typing',
        kind: 'standard',
        prompt_ko:
          '.row의 자식 요소를 가로 한 줄로 배치하는 CSS를 작성해보세요.',
        prompt_en:
          'Write CSS that lays out the children of .row in a single horizontal line.',
        hint_ko:
          '플렉스 배치는 기본적으로 자식 요소를 가로로 나란히 놓습니다.',
        hint_en:
          'Flex layout places children side by side by default.',
        starterCode:
          '<div class="row">\n  <div class="box">One</div>\n  <div class="box">Two</div>\n  <div class="box">Three</div>\n</div>',
        targetCode: '.row {\n  display: flex;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: 'Flex row container with 3 items' }],
      },
      {
        id: 2,
        step: 2,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] .menu 내부 링크들이 가로 한 줄로 배치되도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the declaration so links inside .menu sit in a one-dimensional horizontal row.',
        hint_ko:
          '요소를 유연한 배치 컨테이너로 바꾸는 화면 표시 방식 값을 입력하세요.',
        hint_en:
          'Enter the display value that activates one-dimensional container layout.',
        starterCode:
          '<nav class="menu">\n  <a href="#home">Home</a>\n  <a href="#docs">Docs</a>\n  <a href="#help">Help</a>\n</nav>',
        templateCode: `.menu {\n  display: ${b('flex')};\n}`,
        targetCode: '.menu {\n  display: flex;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: 'Flex navigation menu' }],
      },
      {
        id: 3,
        step: 3,
        type: 'typing',
        kind: 'standard',
        prompt_ko:
          '.stack의 항목을 위에서 아래로 쌓는 플렉스 레이아웃을 작성해보세요.',
        prompt_en:
          'Write a flex layout that stacks the items in .stack from top to bottom.',
        hint_ko:
          '플렉스 컨테이너의 주축을 세로로 바꾸면 항목이 위에서 아래로 쌓입니다.',
        hint_en:
          'Switch the flex container’s main axis to run vertically.',
        starterCode:
          '<div class="stack">\n  <div class="item">Top</div>\n  <div class="item">Middle</div>\n  <div class="item">Bottom</div>\n</div>',
        targetCode: '.stack {\n  display: flex;\n  flex-direction: column;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: 'Vertical flex column stack' }],
      },
      {
        id: 4,
        step: 4,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] .bar의 자식 항목들이 오른쪽에서 왼쪽 역순으로 나열되도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the direction value so .bar lays out items from right to left.',
        hint_ko:
          '가로 방향을 반대로 뒤집어 배치하는 주축 방향 값을 입력하세요.',
        hint_en:
          'Enter the main-axis value that reverses the horizontal flow.',
        starterCode:
          '<div class="bar">\n  <span>1</span>\n  <span>2</span>\n  <span>3</span>\n</div>',
        templateCode: `.bar {\n  display: flex;\n  flex-direction: ${b('row-reverse')};\n}`,
        targetCode: '.bar {\n  display: flex;\n  flex-direction: row-reverse;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: 'Reversed horizontal flex row' }],
      },
      {
        id: 5,
        step: 5,
        type: 'typing',
        kind: 'standard',
        prompt_ko:
          '.panel의 항목을 아래에서 위로 쌓고 안쪽 여백 12px과 배경색 #f1f5f9를 적용하는 플렉스 규칙을 작성해보세요.',
        prompt_en:
          'Write a flex rule for .panel that stacks items from bottom to top and gives the panel 12px of padding and a #f1f5f9 background.',
        hint_ko:
          '세로 주축의 방향을 뒤집으면 첫 항목이 아래쪽에 놓입니다.',
        hint_en:
          'Reversing the vertical main axis places the first item at the bottom.',
        starterCode:
          '<section class="panel">\n  <div class="card">First</div>\n  <div class="card">Second</div>\n</section>',
        targetCode:
          '.panel {\n  display: flex;\n  flex-direction: column-reverse;\n  padding: 12px;\n  background-color: #f1f5f9;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: 'Padded column-reverse panel' }],
      },
      {
        id: 6,
        step: 6,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] .tag-row의 항목들이 명시적으로 가로 방향으로 배치되도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the property name so .tag-row explicitly sets a horizontal main axis.',
        hint_ko:
          '플렉스 컨테이너에서 주축의 진행 방향을 결정하는 속성 이름을 입력하세요.',
        hint_en:
          'Enter the property name that defines the main-axis direction of a flex container.',
        starterCode:
          '<div class="tag-row">\n  <span class="tag">HTML</span>\n  <span class="tag">CSS</span>\n</div>',
        templateCode: `.tag-row {\n  display: flex;\n  ${b('flex-direction')}: row;\n  padding: 8px;\n  border-radius: 8px;\n}`,
        targetCode:
          '.tag-row {\n  display: flex;\n  flex-direction: row;\n  padding: 8px;\n  border-radius: 8px;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: 'Rounded horizontal tag row' }],
      },
      {
        id: 7,
        step: 7,
        type: 'typing',
        kind: 'standard',
        prompt_ko:
          '.toolbar를 상대 위치의 가로 플렉스 컨테이너로 설정해 안쪽 여백을 10px로 두고, 버튼에 마우스를 올리면 배경을 #1d4ed8, 글자를 #ffffff로 바꾸는 CSS를 작성해보세요.',
        prompt_en:
          'Write CSS for a relatively positioned .toolbar with forward horizontal flex flow and 10px of padding, giving .btn a #1d4ed8 background and #ffffff text on hover.',
        hint_ko:
          '도구 모음의 배치와 버튼에 마우스를 올렸을 때의 스타일은 별도 규칙에 작성하세요.',
        hint_en:
          'Use separate rules for the toolbar layout and the button’s hover styles.',
        starterCode:
          '<div class="toolbar">\n  <button class="btn">Save</button>\n  <button class="btn">Share</button>\n</div>',
        targetCode:
          '.toolbar {\n  display: flex;\n  flex-direction: row;\n  position: relative;\n  padding: 10px;\n}\n.btn:hover {\n  background-color: #1d4ed8;\n  color: #ffffff;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: 'Relative flex toolbar with hover button' }],
      },
      {
        id: 8,
        step: 8,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 테두리와 둥근 모서리를 가진 .col-card 내부 요소가 세로 방향으로 쌓이도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the direction value so items inside .col-card stack vertically.',
        hint_ko:
          '자식 요소를 위에서 아래 순서의 세로 줄로 배치하는 값을 입력하세요.',
        hint_en:
          'Enter the direction value that stacks flex items from top to bottom.',
        starterCode:
          '<article class="col-card">\n  <h3>Notice</h3>\n  <p>Flex layout ready.</p>\n</article>',
        templateCode: `.col-card {\n  display: flex;\n  flex-direction: ${b('column')};\n  border: 1px solid #cbd5e1;\n  border-radius: 10px;\n  padding: 12px;\n}`,
        targetCode:
          '.col-card {\n  display: flex;\n  flex-direction: column;\n  border: 1px solid #cbd5e1;\n  border-radius: 10px;\n  padding: 12px;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: 'Bordered vertical flex card' }],
      },
      {
        id: 9,
        step: 9,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] .nav가 어두운 배경을 가진 가로 상단 내비게이션 바로 동작하도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the blanks so .nav works as a dark horizontal navigation bar.',
        hint_ko:
          '가로 배치 컨테이너 설정과 바깥 테두리 안쪽 여백 개념을 함께 떠올려보세요.',
        hint_en:
          'Recall how one-dimensional horizontal container layout and inner box spacing work together.',
        starterCode:
          '<nav class="nav">\n  <a href="#about">About</a>\n  <a href="#work">Work</a>\n</nav>',
        templateCode: `.nav {\n  display: ${b('flex')};\n  flex-direction: ${b('row')};\n  ${b('padding')}: 12px;\n  background-color: #0f172a;\n}\n.nav a {\n  color: #f8fafc;\n}`,
        targetCode:
          '.nav {\n  display: flex;\n  flex-direction: row;\n  padding: 12px;\n  background-color: #0f172a;\n}\n.nav a {\n  color: #f8fafc;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: 'Dark padded flex navbar' }],
      },
      {
        id: 10,
        step: 10,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko:
          '[틀린 곳 수정] .card-list와 그 안의 항목들이 화면에 세로 방향으로 표시되도록 틀린 곳을 수정해보세요.',
        prompt_en:
          '[Fix Bug] Fix the wrong part so .card-list renders visibly as a vertical layout container.',
        hint_ko:
          '화면 표시 방식이 컨테이너를 숨기는 값으로 잘못 지정되어 있지 않은지 살펴보세요.',
        hint_en:
          'Check whether the display mode hides the container instead of activating one-dimensional layout.',
        starterCode:
          '<div class="card-list">\n  <div class="card">Alpha</div>\n  <div class="card">Beta</div>\n</div>',
        templateCode:
          '.card-list {\n  display: none;\n  flex-direction: column;\n}',
        targetCode:
          '.card-list {\n  display: flex;\n  flex-direction: column;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: 'Visible flex column card-list' }],
      },
      {
        id: 11,
        step: 11,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko:
          '[틀린 곳 수정] 둥근 알약 모양 버튼 목록이 세로 방향으로 올바르게 배치되도록 틀린 곳을 수정해보세요.',
        prompt_en:
          '[Fix Bug] Fix the wrong part so the rounded pill list stacks vertically.',
        hint_ko:
          '주축 방향에 유효한 세로 배치 값이 들어갔는지 확인해보세요.',
        hint_en:
          'Check whether the main-axis direction uses a valid vertical value.',
        starterCode:
          '<div class="pill-list">\n  <button class="pill">Code</button>\n  <button class="pill">Test</button>\n</div>',
        templateCode:
          '.pill-list {\n  display: flex;\n  flex-direction: inline;\n}\n.pill {\n  padding: 6px 12px;\n  border-radius: 999px;\n}',
        targetCode:
          '.pill-list {\n  display: flex;\n  flex-direction: column;\n}\n.pill {\n  padding: 6px 12px;\n  border-radius: 999px;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: 'Vertical rounded pill list' }],
      },
      {
        id: 12,
        step: 12,
        type: 'typing',
        kind: 'one_line',
        prompt_ko:
          '[한 줄 완성] .actions 내부 버튼들이 오른쪽에서 왼쪽 순서로 배치되는 한 줄을 완성해보세요.',
        prompt_en:
          '[One Line] Complete the line that arranges .actions items from right to left.',
        hint_ko:
          '주축 방향을 가로 역순으로 지정하는 속성 선언을 한 줄로 작성하세요.',
        hint_en:
          'Write the declaration setting the main axis to reversed horizontal order.',
        starterCode:
          '<div class="actions">\n  <button>Cancel</button>\n  <button>Confirm</button>\n</div>',
        templateCode: `.actions {\n  display: flex;\n  ${b('flex-direction: row-reverse;')}\n  padding: 8px;\n}`,
        targetCode:
          '.actions {\n  display: flex;\n  flex-direction: row-reverse;\n  padding: 8px;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: 'Right-to-left flex actions' }],
      },
      {
        id: 13,
        step: 13,
        type: 'typing',
        kind: 'one_line',
        prompt_ko:
          '[한 줄 완성] 카드 목록이 한 방향 축을 따라 배치되는 유연한 컨테이너로 동작하도록 한 줄을 완성해보세요.',
        prompt_en:
          '[One Line] Complete the line so .card-list activates one-dimensional flexible container layout.',
        hint_ko:
          '카드를 세로로 배치하기 전에 먼저 컨테이너의 표시 방식을 선언해야 합니다.',
        hint_en:
          'Direction settings only work after the container switches into its one-dimensional layout mode.',
        starterCode:
          '<div class="card-list">\n  <div class="card">Item A</div>\n  <div class="card">Item B</div>\n</div>',
        templateCode: `.card-list {\n  ${b('display: flex;')}\n  flex-direction: column;\n}\n.card {\n  padding: 12px;\n  border: 1px solid #cbd5e1;\n  border-radius: 8px;\n}\n.card:hover {\n  border-color: #2563eb;\n}`,
        targetCode:
          '.card-list {\n  display: flex;\n  flex-direction: column;\n}\n.card {\n  padding: 12px;\n  border: 1px solid #cbd5e1;\n  border-radius: 8px;\n}\n.card:hover {\n  border-color: #2563eb;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: 'Flex card list with hover border' }],
      },
      {
        id: 14,
        step: 14,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko:
          '[출력 결과 예측] 다음 CSS를 적용했을 때 화면에 세 항목이 놓이는 순서를 골라보세요.',
        prompt_en:
          '[Predict Output] Select the visual order of the three items with this CSS applied.',
        hint_ko:
          'column-reverse는 세로 주축의 시작점을 아래쪽으로 바꾸어 요소가 쌓이는 방향을 반대로 뒤집습니다.',
        hint_en:
          'column-reverse moves the vertical main-axis start to the bottom, reversing the stacking direction.',
        starterCode:
          '<div class="box">\n  <div>A</div>\n  <div>B</div>\n  <div>C</div>\n</div>',
        targetCode: '.box {\n  display: flex;\n  flex-direction: column-reverse;\n}',
        choices: [
          '__PREVIEW__:<style>.box{display:flex;flex-direction:column;gap:4px;}.box div{background:#dbeafe;border:1px solid #2563eb;padding:4px 12px;font-weight:bold;}</style><div class="box"><div>A</div><div>B</div><div>C</div></div>',
          '__PREVIEW__:<style>.box{display:flex;flex-direction:column-reverse;gap:4px;}.box div{background:#dbeafe;border:1px solid #2563eb;padding:4px 12px;font-weight:bold;}</style><div class="box"><div>A</div><div>B</div><div>C</div></div>',
          '__PREVIEW__:<style>.box{display:flex;flex-direction:row-reverse;gap:4px;}.box div{background:#dbeafe;border:1px solid #2563eb;padding:4px 12px;font-weight:bold;}</style><div class="box"><div>A</div><div>B</div><div>C</div></div>',
          '__PREVIEW__:<style>.box{display:flex;flex-direction:row;gap:4px;}.box div{background:#dbeafe;border:1px solid #2563eb;padding:4px 12px;font-weight:bold;}</style><div class="box"><div>A</div><div>B</div><div>C</div></div>',
        ],
        correctChoiceIndex: 1,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '위에서 아래로 C, B, A 순서로 세로 배치됨',
          },
        ],
      },
      {
        id: 15,
        step: 15,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko:
          '[출력 결과 예측] 다음 스타일이 적용된 .bar의 화면 배치와 마우스 올림 효과를 골라보세요.',
        prompt_en:
          '[Predict Output] Select the layout and hover effect produced by this CSS on .bar.',
        hint_ko:
          'row-reverse는 가로 주축의 시작점을 오른쪽으로 바꾸고, :hover 가상 클래스는 포인터가 올라간 요소에만 적용됩니다.',
        hint_en:
          'row-reverse starts the horizontal main axis from the right, and :hover applies only to the element under the pointer.',
        starterCode:
          '<div class="bar">\n  <span class="chip">First</span>\n  <span class="chip">Second</span>\n  <span class="chip">Third</span>\n</div>',
        targetCode:
          '.bar {\n  display: flex;\n  flex-direction: row-reverse;\n  padding: 10px;\n  border-radius: 8px;\n}\n.chip {\n  padding: 4px 8px;\n}\n.chip:hover {\n  color: #2563eb;\n}',
        choices: [
          '세로 First→Third, 전체 배경 파랑',
          '가로 First→Third, 테두리 사라짐',
          '가로 Third→First, 호버 칩만 파랑',
          '세로 줄바꿈, 모든 칩 글자 항상 파랑',
        ],
        correctChoiceIndex: 2,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput:
              '왼쪽에서 오른쪽으로 Third, Second, First 순서로 놓이며 마우스를 올린 칩의 글자가 파래짐',
          },
        ],
      },
    ],
  }),

  // ==========================================================================
  // Level 17 (15 Q): Justify Content & Align Items
  // ==========================================================================
  mkRound({
    roundNumber: 17,
    title_ko: '주축 정렬(justify-content)과 교차축 정렬(align-items)',
    title_en: 'Justify Content & Align Items',
    description_ko:
      '주축(justify-content)과 교차축(align-items) 정렬 옵션으로 요소를 가운데 배치하거나 간격을 분배하는 방법을 익힙니다.',
    description_en:
      'Align and distribute flex items across the main axis with justify-content and cross axis with align-items.',
    unlockedBlocks: [],
    questions: [
      {
        id: 1,
        step: 1,
        type: 'typing',
        kind: 'standard',
        prompt_ko:
          '높이 120px인 .center-box에서 항목을 가로와 세로 모두 가운데에 놓는 플렉스 규칙을 작성해보세요.',
        prompt_en:
          'Write a flex rule that centers the item horizontally and vertically inside the 120px-tall .center-box.',
        hint_ko:
          '한 축의 정렬을 바꿔도 다른 축의 정렬은 그대로이므로 두 축을 따로 설정하세요.',
        hint_en:
          'Set main-axis and cross-axis alignment independently.',
        starterCode:
          '<div class="center-box">\n  <span class="dot">Center</span>\n</div>',
        targetCode:
          '.center-box {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  height: 120px;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: 'Centered item in 120px box' }],
      },
      {
        id: 2,
        step: 2,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] .toolbar의 양 끝 항목은 바깥쪽 끝에 붙고 사이 공간이 균등하게 나뉘도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the spacing keyword so .toolbar pushes first and last items to the edges.',
        hint_ko:
          '첫 요소와 마지막 요소를 양 끝에 배치하고 그 사이 여백을 동일하게 채우는 값을 입력하세요.',
        hint_en:
          'Enter the distribution keyword that places outer items flush against the edges.',
        starterCode:
          '<header class="toolbar">\n  <span>Logo</span>\n  <span>Menu</span>\n  <span>User</span>\n</header>',
        templateCode: `.toolbar {\n  display: flex;\n  justify-content: ${b('space-between')};\n  align-items: center;\n}`,
        targetCode:
          '.toolbar {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: 'Toolbar with space-between' }],
      },
      {
        id: 3,
        step: 3,
        type: 'typing',
        kind: 'standard',
        prompt_ko:
          '높이 100px인 .header에서 각 항목의 양옆에 같은 공간을 배분하고 항목을 아래쪽에 맞추는 플렉스 규칙을 작성해보세요.',
        prompt_en:
          'Write a flex rule for the 100px-tall .header that gives each item equal space on either side and aligns items along the bottom.',
        hint_ko:
          '가로 여유 공간의 배분과 세로 위치의 정렬은 서로 다른 설정입니다.',
        hint_en:
          'Distribute horizontal space independently of the items’ vertical alignment.',
        starterCode:
          '<header class="header">\n  <span>Home</span>\n  <span>Blog</span>\n  <span>Contact</span>\n</header>',
        targetCode:
          '.header {\n  display: flex;\n  justify-content: space-around;\n  align-items: flex-end;\n  height: 100px;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: 'Bottom-aligned space-around header' }],
      },
      {
        id: 4,
        step: 4,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] .strip 내부 항목이 위쪽 가장자리에 정렬되도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the property name that aligns .strip items to the top of the cross axis.',
        hint_ko:
          '플렉스 컨테이너의 모든 자식 요소를 교차축 기준으로 정렬하는 속성 이름을 입력하세요.',
        hint_en:
          'Enter the container property that controls cross-axis alignment for all items.',
        starterCode:
          '<div class="strip">\n  <div>One</div>\n  <div>Two</div>\n  <div>Three</div>\n</div>',
        templateCode: `.strip {\n  display: flex;\n  justify-content: space-evenly;\n  ${b('align-items')}: flex-start;\n  height: 90px;\n}`,
        targetCode:
          '.strip {\n  display: flex;\n  justify-content: space-evenly;\n  align-items: flex-start;\n  height: 90px;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: 'Top-aligned evenly spaced strip' }],
      },
      {
        id: 5,
        step: 5,
        type: 'typing',
        kind: 'standard',
        prompt_ko:
          '.hero를 두 축에서 가운데 정렬된 세로 플렉스 컨테이너로 만들고, 20px 안쪽 여백과 12px 둥근 모서리를 적용해보세요.',
        prompt_en:
          'Style .hero as a vertical flex container centered on both axes, with 20px of padding and 12px rounded corners.',
        hint_ko:
          '항목을 세로로 쌓으면 주축은 세로, 교차축은 가로가 됩니다.',
        hint_en:
          'In a vertical flex layout, the main axis runs vertically and the cross axis runs horizontally.',
        starterCode:
          '<section class="hero">\n  <h2>Welcome</h2>\n  <p>Build layouts easily.</p>\n</section>',
        targetCode:
          '.hero {\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  align-items: center;\n  padding: 20px;\n  border-radius: 12px;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: 'Centered vertical hero box' }],
      },
      {
        id: 6,
        step: 6,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 어두운 배경의 .footer-bar 항목들이 오른쪽 끝에 모이도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the property name so .footer-bar aligns items to the end of the main axis.',
        hint_ko:
          '주축 방향을 따라 자식 요소의 정렬 위치를 결정하는 속성 이름을 입력하세요.',
        hint_en:
          'Enter the property that aligns items along the main axis.',
        starterCode:
          '<footer class="footer-bar">\n  <span>Terms</span>\n  <span>Privacy</span>\n</footer>',
        templateCode: `.footer-bar {\n  display: flex;\n  ${b('justify-content')}: flex-end;\n  align-items: center;\n  padding: 12px;\n  background-color: #1e293b;\n  color: #ffffff;\n}`,
        targetCode:
          '.footer-bar {\n  display: flex;\n  justify-content: flex-end;\n  align-items: center;\n  padding: 12px;\n  background-color: #1e293b;\n  color: #ffffff;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: 'Right-aligned dark footer bar' }],
      },
      {
        id: 7,
        step: 7,
        type: 'typing',
        kind: 'standard',
        prompt_ko:
          '.nav를 위쪽 간격 0과 안쪽 여백 12px인 스크롤 상단 고정 플렉스 바로 만들고, 항목은 양 끝과 세로 가운데에 맞추며 마우스를 올린 링크의 글자색은 #2563eb로 지정해보세요.',
        prompt_en:
          'Style .nav as a flex bar that sticks flush to the top on scroll, with 12px of padding, items at opposite ends and vertically centered, and #2563eb text on hovered links.',
        hint_ko:
          '스크롤 중의 위치는 .nav에, 마우스를 올린 링크의 색은 별도의 링크 규칙에 지정하세요.',
        hint_en:
          'Set sticky positioning on .nav and the hover color in a separate link rule.',
        starterCode:
          '<nav class="nav">\n  <a href="#home">Home</a>\n  <a href="#login">Login</a>\n</nav>',
        targetCode:
          '.nav {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  position: sticky;\n  top: 0;\n  padding: 12px;\n}\n.nav a:hover {\n  color: #2563eb;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: 'Sticky space-between navbar' }],
      },
      {
        id: 8,
        step: 8,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 테두리가 있는 .row 안에서 크기가 다른 글자들이 글자 밑선 기준으로 나란히 정렬되도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the cross-axis value so text of different sizes lines up along the bottom line of the letters.',
        hint_ko:
          '텍스트의 기준선(밑선)을 맞춰 세로 위치를 정렬하는 값을 입력하세요.',
        hint_en:
          'Align the text using the line the letters rest on.',
        starterCode:
          '<div class="row">\n  <span class="big">Title</span>\n  <span class="small">Subtitle</span>\n</div>',
        templateCode: `.row {\n  display: flex;\n  justify-content: center;\n  align-items: ${b('baseline')};\n  border: 1px solid #e2e8f0;\n  padding: 10px;\n}`,
        targetCode:
          '.row {\n  display: flex;\n  justify-content: center;\n  align-items: baseline;\n  border: 1px solid #e2e8f0;\n  padding: 10px;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: 'Baseline-aligned bordered flex row' }],
      },
      {
        id: 9,
        step: 9,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] .banner가 양쪽 끝에 요소를 배치하고 세로 한가운데로 맞춰진 둥근 상자가 되도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the blanks so .banner becomes a rounded bar with outer items pushed to the ends and aligned in the middle.',
        hint_ko:
          '요소 배치 방식과 주축·교차축 정렬 원리를 각 속성의 역할에 맞게 함께 채워보세요.',
        hint_en:
          'Combine container layout mode with main-axis distribution and cross-axis alignment.',
        starterCode:
          '<div class="banner">\n  <strong>Sale</strong>\n  <button>Shop</button>\n</div>',
        templateCode: `.banner {\n  display: ${b('flex')};\n  ${b('justify-content')}: space-between;\n  align-items: ${b('center')};\n  padding: 16px;\n  border-radius: 10px;\n}`,
        targetCode:
          '.banner {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 16px;\n  border-radius: 10px;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: 'Rounded centered space-between banner' }],
      },
      {
        id: 10,
        step: 10,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko:
          '[틀린 곳 수정] .center-stage의 항목이 가로와 세로 모두 가운데에 오도록 틀린 곳을 수정해보세요.',
        prompt_en:
          '[Fix Bug] Fix the wrong part so .center-stage places its item in the middle along both axes.',
        hint_ko:
          '주축 정렬에 CSS에서 지원하지 않는 단어가 들어가 있는지 확인해보세요.',
        hint_en:
          'Check whether the main-axis alignment uses a valid CSS keyword.',
        starterCode:
          '<div class="center-stage">\n  <button>Start</button>\n</div>',
        templateCode:
          '.center-stage {\n  display: flex;\n  justify-content: middle;\n  align-items: center;\n  height: 120px;\n}',
        targetCode:
          '.center-stage {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  height: 120px;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: 'Centered button on stage' }],
      },
      {
        id: 11,
        step: 11,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko:
          '[틀린 곳 수정] 스크롤 시 화면 상단에 달라붙는 헤더가 올바르게 동작하도록 틀린 곳을 수정해보세요.',
        prompt_en:
          '[Fix Bug] Fix the wrong part so the header stays attached to the top edge during scroll.',
        hint_ko:
          '기본 흐름 위치 방식에서는 top 좌표가 적용되지 않으므로 고정 흐름 방식을 확인해보세요.',
        hint_en:
          'Check the position mode, since top offsets have no effect under static positioning.',
        starterCode:
          '<header class="topbar">\n  <span>Brand</span>\n  <span>Profile</span>\n</header>',
        templateCode:
          '.topbar {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  position: static;\n  top: 0;\n  padding: 12px;\n}',
        targetCode:
          '.topbar {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  position: sticky;\n  top: 0;\n  padding: 12px;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: 'Sticky space-between topbar' }],
      },
      {
        id: 12,
        step: 12,
        type: 'typing',
        kind: 'one_line',
        prompt_ko:
          '[한 줄 완성] .row 안의 양 끝 항목은 가장자리에 붙고 사이 간격이 균등해지도록 한 줄을 완성해보세요.',
        prompt_en:
          '[One Line] Complete the line that pushes outer items in .row to the edges with equal gaps between.',
        hint_ko:
          '주축을 따라 양쪽 끝을 채워 간격을 분배하는 선언을 한 줄로 작성하세요.',
        hint_en:
          'Write the main-axis distribution declaration that places items edge-to-edge.',
        starterCode:
          '<div class="row">\n  <span>Left</span>\n  <span>Right</span>\n</div>',
        templateCode: `.row {\n  display: flex;\n  ${b('justify-content: space-between;')}\n  align-items: center;\n}`,
        targetCode:
          '.row {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: 'Row with space-between' }],
      },
      {
        id: 13,
        step: 13,
        type: 'typing',
        kind: 'one_line',
        prompt_ko:
          '[한 줄 완성] 안쪽 여백과 둥근 모서리를 가진 세로 .hero 요소의 자식들이 가로 한가운데로 모이도록 한 줄을 완성해보세요.',
        prompt_en:
          '[One Line] Complete the line that places children in the middle horizontally inside the vertical .hero container.',
        hint_ko:
          '주축이 세로일 때 가로 방향 정렬은 교차축 정렬 속성이 담당합니다.',
        hint_en:
          'When the main axis is vertical, horizontal alignment uses the cross-axis rule.',
        starterCode:
          '<section class="hero">\n  <h2>Guide</h2>\n  <p>Step by step</p>\n</section>',
        templateCode: `.hero {\n  display: flex;\n  flex-direction: column;\n  ${b('align-items: center;')}\n  padding: 24px;\n  border-radius: 12px;\n}`,
        targetCode:
          '.hero {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 24px;\n  border-radius: 12px;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: 'Horizontally centered column hero' }],
      },
      {
        id: 14,
        step: 14,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko:
          '[출력 결과 예측] 다음 CSS가 적용된 .panel 내부 요소의 배치 위치를 골라보세요.',
        prompt_en:
          '[Predict Output] Select where the items appear inside .panel with these CSS rules.',
        hint_ko:
          '주축이 세로(column)로 바뀌면 justify-content는 위아래, align-items는 좌우 정렬을 담당합니다.',
        hint_en:
          'With flex-direction: column, justify-content acts vertically and align-items acts horizontally.',
        starterCode:
          '<div class="panel">\n  <span>Item 1</span>\n  <span>Item 2</span>\n</div>',
        targetCode:
          '.panel {\n  display: flex;\n  flex-direction: column;\n  justify-content: flex-end;\n  align-items: center;\n  height: 200px;\n}',
        choices: [
          '__PREVIEW__:<style>.panel{display:flex;flex-direction:row;justify-content:flex-end;align-items:flex-start;height:200px;width:300px;background:#f1f5f9;border:2px solid #64748b;gap:4px;padding:6px;box-sizing:border-box;transform:scale(0.62);transform-origin:top left;}.panel span{background:#dbeafe;border:1px solid #2563eb;padding:4px 10px;}</style><div class="panel"><span>Item 1</span><span>Item 2</span></div>',
          '__PREVIEW__:<style>.panel{display:flex;flex-direction:row;justify-content:center;align-items:flex-start;height:200px;width:300px;background:#f1f5f9;border:2px solid #64748b;gap:4px;padding:6px;box-sizing:border-box;transform:scale(0.62);transform-origin:top left;}.panel span{background:#dbeafe;border:1px solid #2563eb;padding:4px 10px;}</style><div class="panel"><span>Item 1</span><span>Item 2</span></div>',
          '__PREVIEW__:<style>.panel{display:flex;flex-direction:column;justify-content:flex-start;align-items:flex-start;height:200px;width:300px;background:#f1f5f9;border:2px solid #64748b;gap:4px;padding:6px;box-sizing:border-box;transform:scale(0.62);transform-origin:top left;}.panel span{background:#dbeafe;border:1px solid #2563eb;padding:4px 10px;}</style><div class="panel"><span>Item 1</span><span>Item 2</span></div>',
          '__PREVIEW__:<style>.panel{display:flex;flex-direction:column;justify-content:flex-end;align-items:center;height:200px;width:300px;background:#f1f5f9;border:2px solid #64748b;gap:4px;padding:6px;box-sizing:border-box;transform:scale(0.62);transform-origin:top left;}.panel span{background:#dbeafe;border:1px solid #2563eb;padding:4px 10px;}</style><div class="panel"><span>Item 1</span><span>Item 2</span></div>',
        ],
        correctChoiceIndex: 3,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '세로로 쌓여 컨테이너의 바닥 쪽 가로 가운데에 놓임',
          },
        ],
      },
      {
        id: 15,
        step: 15,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko:
          '[출력 결과 예측] 다음 스타일이 적용된 .header의 화면 출력 결과를 골라보세요.',
        prompt_en:
          '[Predict Output] Select the visual result of .header with these styles.',
        hint_ko:
          'space-between은 첫 요소와 끝 요소를 주축 양쪽 가장자리에 붙이고, :hover 규칙은 마우스를 올렸을 때만 활성화됩니다.',
        hint_en:
          'space-between pins the first and last items to opposite main-axis edges, while :hover only triggers on pointer hover.',
        starterCode:
          '<header class="header">\n  <strong>Brand</strong>\n  <a class="nav-link" href="#login">Login</a>\n</header>',
        targetCode:
          '.header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 12px;\n  border-bottom: 1px solid #cbd5e1;\n}\n.nav-link:hover {\n  color: #2563eb;\n}',
        choices: [
          '__PREVIEW__:<style>.header{display:flex;justify-content:space-between;align-items:center;padding:12px;border-bottom:1px solid #cbd5e1;}.nav-link:hover{color:#2563eb;}</style><header class="header"><strong>Brand</strong><a class="nav-link" href="#login">Login</a></header>',
          '__PREVIEW__:<style>.header{display:flex;flex-direction:column;align-items:center;gap:6px;padding:12px;border-bottom:1px solid #cbd5e1;}.nav-link{color:#2563eb;}</style><header class="header"><strong>Brand</strong><a class="nav-link" href="#login">Login</a></header>',
          '__PREVIEW__:<style>.header{display:flex;justify-content:flex-start;align-items:center;gap:8px;padding:12px;border-bottom:2px dashed #cbd5e1;}</style><header class="header"><strong>Brand</strong><a class="nav-link" href="#login">Login</a></header>',
          '__PREVIEW__:<style>.header{display:flex;flex-direction:row-reverse;justify-content:space-between;align-items:center;padding:12px;border-bottom:1px solid #cbd5e1;}</style><header class="header"><strong>Brand</strong><a class="nav-link" href="#login">Login</a></header>',
        ],
        correctChoiceIndex: 0,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput:
              'Brand는 왼쪽, Login은 오른쪽 끝에 놓여 세로 중앙에 맞춰지고 Login에 커서를 올리면 파란색이 됨',
          },
        ],
      },
    ],
  }),

  // ==========================================================================
  // Level 18 (15 Q): Flex Wrap & Gap Spacing
  // ==========================================================================
  mkRound({
    roundNumber: 18,
    title_ko: '줄바꿈(flex-wrap)과 요소 간격(gap)',
    title_en: 'Flex Wrap & Gap Spacing',
    description_ko:
      '공간이 부족할 때 다음 줄로 넘기는 flex-wrap과 요소 사이의 일정한 간격을 주는 gap·row-gap·column-gap을 익힙니다.',
    description_en:
      'Wrap overflowing flex items onto new lines with flex-wrap and space items cleanly with gap properties.',
    unlockedBlocks: [],
    questions: [
      {
        id: 1,
        step: 1,
        type: 'typing',
        kind: 'standard',
        prompt_ko:
          '.gallery를 공간이 부족하면 다음 줄로 넘어가고 항목 사이가 12px씩 떨어지는 플렉스 레이아웃으로 만들어보세요.',
        prompt_en:
          'Style .gallery as a flex layout that starts a new row when items run out of room and keeps 12px between them.',
        hint_ko:
          '플렉스에서 줄바꿈 허용과 항목 사이 간격은 따로 설정할 수 있습니다.',
        hint_en:
          'Flex wrapping and the space between items are controlled separately.',
        starterCode:
          '<div class="gallery">\n  <div class="tile">1</div>\n  <div class="tile">2</div>\n  <div class="tile">3</div>\n</div>',
        targetCode:
          '.gallery {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: 'Wrapped flex gallery with 12px gap' }],
      },
      {
        id: 2,
        step: 2,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] .chips 항목들이 한 줄을 넘어가면 자연스럽게 다음 줄로 내려가도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the setting so overflowing items in .chips move down to a new row when space runs out.',
        hint_ko:
          '자식 요소의 자동 줄바꿈을 허용하는 키워드를 입력하세요.',
        hint_en:
          'Enter the keyword that allows items to break onto multiple lines.',
        starterCode:
          '<div class="chips">\n  <span>UI</span>\n  <span>Flex</span>\n  <span>Grid</span>\n</div>',
        templateCode: `.chips {\n  display: flex;\n  flex-wrap: ${b('wrap')};\n  gap: 8px;\n}`,
        targetCode: '.chips {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: 'Wrapped chips with 8px gap' }],
      },
      {
        id: 3,
        step: 3,
        type: 'typing',
        kind: 'standard',
        prompt_ko:
          '.tag-list에 새 줄이 반대 방향으로 쌓이는 플렉스 배치를 적용하고 행 간격은 16px, 열 간격은 8px로 지정해보세요.',
        prompt_en:
          'Style .tag-list as a flex container whose new rows stack in reverse, with 16px between rows and 8px between columns.',
        hint_ko:
          '줄이 쌓이는 방향과 한 줄 안에서 항목이 나열되는 방향을 구분하세요.',
        hint_en:
          'Reversing how the rows stack preserves the order of items within each row.',
        starterCode:
          '<div class="tag-list">\n  <span>Alpha</span>\n  <span>Beta</span>\n  <span>Gamma</span>\n</div>',
        targetCode:
          '.tag-list {\n  display: flex;\n  flex-wrap: wrap-reverse;\n  row-gap: 16px;\n  column-gap: 8px;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: 'Wrap-reverse list with split row/column gaps' }],
      },
      {
        id: 4,
        step: 4,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] .gap-row의 가로·세로 요소 사이 간격을 한 번에 16px로 지정하도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the shorthand property name that sets both row and column spacing to 16px.',
        hint_ko:
          '플렉스 아이템 사이의 행과 열 간격을 동시에 설정하는 축약 속성 이름을 입력하세요.',
        hint_en:
          'Enter the shorthand CSS property for spacing between flex items.',
        starterCode:
          '<div class="gap-row">\n  <div>Card A</div>\n  <div>Card B</div>\n</div>',
        templateCode: `.gap-row {\n  display: flex;\n  flex-wrap: wrap;\n  ${b('gap')}: 16px;\n}`,
        targetCode: '.gap-row {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 16px;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: 'Wrapped row with 16px gap' }],
      },
      {
        id: 5,
        step: 5,
        type: 'typing',
        kind: 'standard',
        prompt_ko:
          '.cards의 항목이 줄바꿈되면서 가로 가운데에 오도록 간격과 안쪽 여백을 각각 16px로 지정하고, 각 .card에 너비 120px, 안쪽 여백 12px, 둥근 모서리 8px을 적용해보세요.',
        prompt_en:
          'Create a centered, wrapping flex layout for .cards with 16px gaps and padding, giving each .card a width of 120px, 12px of padding, and 8px rounded corners.',
        hint_ko:
          '항목의 줄바꿈과 정렬은 부모에, 카드 자체의 너비와 모서리는 자식에 지정하세요.',
        hint_en:
          'Set wrapping and alignment on the parent and size and round each card in its own rule.',
        starterCode:
          '<div class="cards">\n  <div class="card">One</div>\n  <div class="card">Two</div>\n  <div class="card">Three</div>\n</div>',
        targetCode:
          '.cards {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: center;\n  gap: 16px;\n  padding: 16px;\n}\n.card {\n  width: 120px;\n  padding: 12px;\n  border-radius: 8px;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: 'Centered wrapped cards layout' }],
      },
      {
        id: 6,
        step: 6,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] .pill-box 항목이 줄바꿈 없이 한 줄로 유지되며 넘치는 부분이 잘리도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the property name that keeps .pill-box items on a single non-breaking line.',
        hint_ko:
          '자식 요소를 다음 줄로 넘길지 한 줄에 둘지 결정하는 속성 이름을 입력하세요.',
        hint_en:
          'Enter the property that controls whether items break onto new lines.',
        starterCode:
          '<div class="pill-box">\n  <span>News</span>\n  <span>Tech</span>\n  <span>Design</span>\n</div>',
        templateCode: `.pill-box {\n  display: flex;\n  ${b('flex-wrap')}: nowrap;\n  align-items: center;\n  gap: 10px;\n  overflow: hidden;\n}`,
        targetCode:
          '.pill-box {\n  display: flex;\n  flex-wrap: nowrap;\n  align-items: center;\n  gap: 10px;\n  overflow: hidden;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: 'Single-line pill box with overflow hidden' }],
      },
      {
        id: 7,
        step: 7,
        type: 'typing',
        kind: 'standard',
        prompt_ko:
          '.menu를 줄바꿈이 가능한 플렉스 메뉴로 만들고 간격과 안쪽 여백을 각각 12px, 배경색을 #f8fafc로 지정하며, 마우스를 올린 링크의 글자색을 #2563eb로 바꿔보세요.',
        prompt_en:
          'Create a wrapping flex menu with 12px gaps and padding, a #f8fafc background, and #2563eb text on hovered links.',
        hint_ko:
          '링크가 다음 줄로 넘어가는 동작은 메뉴에, 마우스를 올렸을 때의 색 변화는 링크에 지정하세요.',
        hint_en:
          'Set wrapping on the menu and the pointer-dependent color on its links.',
        starterCode:
          '<nav class="menu">\n  <a href="#a">Intro</a>\n  <a href="#b">Guide</a>\n  <a href="#c">API</a>\n</nav>',
        targetCode:
          '.menu {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px;\n  padding: 12px;\n  background-color: #f8fafc;\n}\n.menu a:hover {\n  color: #2563eb;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: 'Wrapped flex menu with link hover' }],
      },
      {
        id: 8,
        step: 8,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 테두리 상자 .photos 내부에서 위아래 줄 사이의 간격만 20px로 벌리도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the property name that sets only the vertical 20px spacing between broken lines.',
        hint_ko:
          '가로 열 간격과 별도로 줄(행) 사이의 세로 간격만 지정하는 속성 이름을 입력하세요.',
        hint_en:
          'Enter the property that controls spacing strictly between rows.',
        starterCode:
          '<div class="photos">\n  <div>Photo 1</div>\n  <div>Photo 2</div>\n  <div>Photo 3</div>\n</div>',
        templateCode: `.photos {\n  display: flex;\n  flex-wrap: wrap;\n  ${b('row-gap')}: 20px;\n  column-gap: 12px;\n  border: 1px solid #cbd5e1;\n  padding: 12px;\n}`,
        targetCode:
          '.photos {\n  display: flex;\n  flex-wrap: wrap;\n  row-gap: 20px;\n  column-gap: 12px;\n  border: 1px solid #cbd5e1;\n  padding: 12px;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: 'Bordered photo wrap with 20px row-gap' }],
      },
      {
        id: 9,
        step: 9,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] .board가 안쪽 여백과 둥근 모서리를 갖추고 공간이 부족하면 다음 줄로 넘어가며 항목 사이가 띄워지도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the blanks so .board acts as a padded, rounded container where items move down to a new row with even spacing.',
        hint_ko:
          '공간이 찼을 때 줄을 바꾸는 규칙과 요소 사이 간격을 주는 속성, 컨테이너 표시 방식을 함께 떠올려보세요.',
        hint_en:
          'Recall how line breaking, item spacing, and one-dimensional container mode work together.',
        starterCode:
          '<div class="board">\n  <div class="note">Note 1</div>\n  <div class="note">Note 2</div>\n</div>',
        templateCode: `.board {\n  display: ${b('flex')};\n  flex-wrap: ${b('wrap')};\n  justify-content: flex-start;\n  ${b('gap')}: 16px;\n  padding: 16px;\n  border-radius: 12px;\n}`,
        targetCode:
          '.board {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: flex-start;\n  gap: 16px;\n  padding: 16px;\n  border-radius: 12px;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: 'Rounded padded flex board' }],
      },
      {
        id: 10,
        step: 10,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko:
          '[틀린 곳 수정] .chip-grid의 항목이 좁은 폭에서 다음 줄로 넘어가며 정렬되도록 틀린 곳을 수정해보세요.',
        prompt_en:
          '[Fix Bug] Fix the wrong part so .chip-grid items move down to a new row when space runs out.',
        hint_ko:
          '줄바꿈 여부에 CSS에서 허용되지 않는 단어가 쓰이지 않았는지 확인해보세요.',
        hint_en:
          'Check whether the line-breaking property uses a valid CSS keyword.',
        starterCode:
          '<div class="chip-grid">\n  <span>CSS</span>\n  <span>Flex</span>\n  <span>Wrap</span>\n</div>',
        templateCode:
          '.chip-grid {\n  display: flex;\n  flex-wrap: none;\n  gap: 12px;\n}',
        targetCode:
          '.chip-grid {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: 'Wrapping chip grid' }],
      },
      {
        id: 11,
        step: 11,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko:
          '[틀린 곳 수정] .badge 항목들이 한 곳에 겹치지 않고 .badge-row 안에서 줄바꿈과 간격을 유지하며 나란히 놓이도록 틀린 곳을 수정해보세요.',
        prompt_en:
          '[Fix Bug] Fix the wrong part so .badge items stay in the multi-line flow instead of overlapping at one spot.',
        hint_ko:
          '자식 요소가 일반 배치 흐름에서 빠져나와 겹치게 만드는 위치 속성을 살펴보세요.',
        hint_en:
          'Check the position mode on .badge that takes items out of normal flex flow.',
        starterCode:
          '<div class="badge-row">\n  <span class="badge">New</span>\n  <span class="badge">Hot</span>\n  <span class="badge">Sale</span>\n</div>',
        templateCode:
          '.badge-row {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 10px;\n}\n.badge {\n  position: absolute;\n  padding: 4px 10px;\n  border-radius: 999px;\n}',
        targetCode:
          '.badge-row {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 10px;\n}\n.badge {\n  position: relative;\n  padding: 4px 10px;\n  border-radius: 999px;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: 'Non-overlapping wrapped badge row' }],
      },
      {
        id: 12,
        step: 12,
        type: 'typing',
        kind: 'one_line',
        prompt_ko:
          '[한 줄 완성] .tile-box의 요소들이 넘칠 때 다음 줄로 내려가도록 한 줄을 완성해보세요.',
        prompt_en:
          '[One Line] Complete the line so items in .tile-box move down to a new row when space runs out.',
        hint_ko:
          '줄바꿈을 허용하는 선언 전체를 한 줄로 작성하세요.',
        hint_en:
          'Write the complete declaration allowing items to break onto new lines.',
        starterCode:
          '<div class="tile-box">\n  <div>A</div>\n  <div>B</div>\n  <div>C</div>\n</div>',
        templateCode: `.tile-box {\n  display: flex;\n  ${b('flex-wrap: wrap;')}\n  gap: 12px;\n}`,
        targetCode: '.tile-box {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: 'Multi-line flex tile-box' }],
      },
      {
        id: 13,
        step: 13,
        type: 'typing',
        kind: 'one_line',
        prompt_ko:
          '[한 줄 완성] 안쪽 여백과 둥근 모서리를 가진 .tag-wrap 요소들 사이에 12px 간격이 생기도록 한 줄을 완성해보세요.',
        prompt_en:
          '[One Line] Complete the line adding 12px spacing between items in the padded, rounded .tag-wrap.',
        hint_ko:
          '줄바꿈되는 플렉스 항목 사이의 간격을 일괄 지정하는 한 줄을 작성하세요.',
        hint_en:
          'Write the declaration that sets 12px spacing between flex items.',
        starterCode:
          '<div class="tag-wrap">\n  <span>HTML</span>\n  <span>CSS</span>\n  <span>JS</span>\n</div>',
        templateCode: `.tag-wrap {\n  display: flex;\n  flex-wrap: wrap;\n  ${b('gap: 12px;')}\n  padding: 16px;\n  border-radius: 10px;\n}`,
        targetCode:
          '.tag-wrap {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px;\n  padding: 16px;\n  border-radius: 10px;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: 'Rounded tag-wrap with 12px gap' }],
      },
      {
        id: 14,
        step: 14,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko:
          '[출력 결과 예측] 너비가 220px인 .container 안에 너비 100px 상자 3개가 들어갈 때 화면 배치를 골라보세요.',
        prompt_en:
          '[Predict Output] Select how three 100px boxes arrange inside the 220px .container.',
        hint_ko:
          'flex-wrap: wrap은 현재 줄의 남은 가로 폭이 다음 아이템 너비보다 작을 때 새 행으로 넘기며, column-gap과 row-gap은 각각 열과 행 사이 간격만 담당합니다.',
        hint_en:
          'flex-wrap: wrap breaks to a new row when remaining width is smaller than the next item, and column-gap/row-gap apply separately to horizontal and vertical tracks.',
        starterCode:
          '<div class="container">\n  <div class="box">1</div>\n  <div class="box">2</div>\n  <div class="box">3</div>\n</div>',
        targetCode:
          '.container {\n  display: flex;\n  flex-wrap: wrap;\n  row-gap: 20px;\n  column-gap: 10px;\n  width: 220px;\n}\n.box {\n  width: 100px;\n  height: 40px;\n}',
        choices: [
          '__PREVIEW__:<style>.container{display:flex;flex-wrap:nowrap;column-gap:20px;width:220px;border:1px dashed #94a3b8;padding:4px;}.box{width:100px;height:40px;background:#dbeafe;border:1px solid #2563eb;display:flex;align-items:center;justify-content:center;font-weight:bold;box-sizing:border-box;}</style><div class="container"><div class="box">1</div><div class="box">2</div><div class="box">3</div></div>',
          '__PREVIEW__:<style>.container{display:flex;flex-direction:column;row-gap:6px;width:220px;border:1px dashed #94a3b8;padding:4px;}.box{width:100px;height:32px;background:#dbeafe;border:1px solid #2563eb;display:flex;align-items:center;justify-content:center;font-weight:bold;box-sizing:border-box;}</style><div class="container"><div class="box">1</div><div class="box">2</div><div class="box">3</div></div>',
          '__PREVIEW__:<style>.container{display:flex;flex-wrap:wrap;row-gap:20px;column-gap:10px;width:220px;border:1px dashed #94a3b8;padding:4px;}.box{width:100px;height:40px;background:#dbeafe;border:1px solid #2563eb;display:flex;align-items:center;justify-content:center;font-weight:bold;box-sizing:border-box;}</style><div class="container"><div class="box">1</div><div class="box">2</div><div class="box">3</div></div>',
          '__PREVIEW__:<style>.container{display:flex;flex-wrap:nowrap;column-gap:10px;width:220px;overflow:hidden;border:1px dashed #94a3b8;padding:4px;}.box{flex-shrink:0;width:100px;height:40px;background:#dbeafe;border:1px solid #2563eb;display:flex;align-items:center;justify-content:center;font-weight:bold;box-sizing:border-box;}</style><div class="container"><div class="box">1</div><div class="box">2</div><div class="box">3</div></div>',
        ],
        correctChoiceIndex: 2,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '첫 줄에 1·2가 10px 간격으로 놓이고, 20px 아래 둘째 줄에 3이 배치됨',
          },
        ],
      },
      {
        id: 15,
        step: 15,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko:
          '[출력 결과 예측] 다음 CSS에서 .tag 요소들이 .tags 너비(180px)를 넘길 때 나타나는 결과를 골라보세요.',
        prompt_en:
          '[Predict Output] Select what happens when .tag items exceed the 180px width of .tags.',
        hint_ko:
          'nowrap은 요소가 컨테이너 폭을 넘어도 줄을 바꾸지 않게 유지하며, overflow: hidden은 경계 바깥 영역을 잘라냅니다.',
        hint_en:
          'nowrap forces items onto a single line regardless of width, and overflow: hidden clips anything beyond the box boundary.',
        starterCode:
          '<div class="tags">\n  <span class="tag">Layout</span>\n  <span class="tag">Flexbox</span>\n  <span class="tag">Spacing</span>\n  <span class="tag">Responsive</span>\n</div>',
        targetCode:
          '.tags {\n  display: flex;\n  flex-wrap: nowrap;\n  gap: 8px;\n  width: 180px;\n  overflow: hidden;\n}\n.tag {\n  padding: 4px 10px;\n  border-radius: 999px;\n}\n.tag:hover {\n  background-color: #dbeafe;\n}',
        choices: [
          '__PREVIEW__:<style>.tags{display:flex;flex-wrap:wrap;gap:8px;width:180px;overflow:hidden;border:2px solid #64748b;padding:6px;background:#f8fafc;}.tag{padding:4px 10px;border-radius:999px;background:#e2e8f0;font-size:13px;}</style><div class="tags"><span class="tag">Layout</span><span class="tag">Flexbox</span><span class="tag">Spacing</span><span class="tag">Responsive</span></div>',
          '__PREVIEW__:<style>.tags{display:flex;flex-wrap:nowrap;gap:8px;width:180px;overflow:hidden;border:2px solid #64748b;padding:6px;background:#f8fafc;}.tag{padding:4px 10px;border-radius:999px;background:#e2e8f0;font-size:13px;}</style><div class="tags"><span class="tag">Layout</span><span class="tag">Flexbox</span><span class="tag">Spacing</span><span class="tag">Responsive</span></div>',
          '__PREVIEW__:<style>.tags{display:flex;flex-direction:column;gap:4px;width:180px;border:2px solid #64748b;padding:6px;background:#f8fafc;}.tag{padding:2px 10px;border-radius:999px;background:#e2e8f0;font-size:12px;width:fit-content;}</style><div class="tags"><span class="tag">Layout</span><span class="tag">Flexbox</span><span class="tag">Spacing</span><span class="tag">Responsive</span></div>',
          '__PREVIEW__:<style>.tags{display:flex;flex-wrap:wrap;gap:8px;width:180px;border:2px solid #64748b;padding:6px;background:#f8fafc;}.tag{padding:4px 10px;border-radius:0;background:#e2e8f0;font-size:13px;}</style><div class="tags"><span class="tag">Layout</span><span class="tag">Flexbox</span><span class="tag">Spacing</span><span class="tag">Responsive</span></div>',
        ],
        correctChoiceIndex: 1,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '한 줄을 유지한 채 180px 바깥으로 넘치는 부분이 잘려서 숨겨짐',
          },
        ],
      },
    ],
  }),

  // ==========================================================================
  // Level 19 (15 Q): Flex Grow & Align Self
  // ==========================================================================
  mkRound({
    roundNumber: 19,
    title_ko: '비율 확장(flex-grow)과 개별 정렬(align-self)',
    title_en: 'Flex Grow & Align Self',
    description_ko:
      '남은 여백을 아이템별로 나누어 늘리는 flex-grow와 특정 아이템 하나만 교차축 정렬을 덮어쓰는 align-self를 익힙니다.',
    description_en:
      'Distribute remaining space proportionally with flex-grow and override cross-axis alignment per item with align-self.',
    unlockedBlocks: [],
    questions: [
      {
        id: 1,
        step: 1,
        type: 'typing',
        kind: 'standard',
        prompt_ko:
          '.row를 간격 8px인 플렉스 컨테이너로 만들어 .grow가 확장 비율 1로 남은 가로 공간을 채우게 해보세요.',
        prompt_en:
          'Style .row as a flex container with 8px gaps and let .grow fill the remaining width with a growth factor of 1.',
        hint_ko:
          '남는 너비를 나눠 갖는 비율은 컨테이너 대신 늘어날 항목에 지정합니다.',
        hint_en:
          'Set the growth factor on the item that should expand.',
        starterCode:
          '<div class="row">\n  <div class="fixed">Menu</div>\n  <div class="grow">Content</div>\n</div>',
        targetCode: '.row {\n  display: flex;\n  gap: 8px;\n}\n.grow {\n  flex-grow: 1;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: 'Expanding .grow item in flex row' }],
      },
      {
        id: 2,
        step: 2,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] .main 영역이 .side보다 남은 공간을 2배 비율로 더 넓게 차지하도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the property name so .main claims twice as much remaining space as .side.',
        hint_ko:
          '남은 여유 공간을 나눠 갖는 비율 속성 이름을 입력하세요.',
        hint_en:
          'Enter the flex-item property that shares remaining space by ratio.',
        starterCode:
          '<div class="layout">\n  <main class="main">Main</main>\n  <aside class="side">Side</aside>\n</div>',
        templateCode: `.layout {\n  display: flex;\n  gap: 12px;\n}\n.main {\n  ${b('flex-grow')}: 2;\n}\n.side {\n  flex-grow: 1;\n}`,
        targetCode:
          '.layout {\n  display: flex;\n  gap: 12px;\n}\n.main {\n  flex-grow: 2;\n}\n.side {\n  flex-grow: 1;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: '2:1 flex-grow layout' }],
      },
      {
        id: 3,
        step: 3,
        type: 'typing',
        kind: 'standard',
        prompt_ko:
          '높이 120px인 플렉스 컨테이너 .bar에서 .pin만 아래쪽에 붙고 나머지 항목은 위쪽에 붙도록 CSS를 작성해보세요.',
        prompt_en:
          'Write CSS for a 120px-tall flex container .bar that aligns items to the top and places only .pin at the bottom.',
        hint_ko:
          '컨테이너의 기본 정렬은 원하는 항목에서만 따로 바꿀 수 있습니다.',
        hint_en:
          'A single item can override the container’s default cross-axis alignment.',
        starterCode:
          '<div class="bar">\n  <span>Note</span>\n  <span class="pin">Pinned</span>\n</div>',
        targetCode:
          '.bar {\n  display: flex;\n  align-items: flex-start;\n  height: 120px;\n}\n.pin {\n  align-self: flex-end;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: 'Individually bottom-aligned .pin item' }],
      },
      {
        id: 4,
        step: 4,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] .track 안의 .full 항목만 세로 전체 높이로 늘어나도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the item-level property so only .full stretches across the full height of .track.',
        hint_ko:
          '자식 요소 하나에만 교차축 정렬을 따로 지정하는 속성 이름을 입력하세요.',
        hint_en:
          'Enter the flex-item property that overrides cross-axis alignment.',
        starterCode:
          '<div class="track">\n  <div>Tag</div>\n  <div class="full">Full Height</div>\n</div>',
        templateCode: `.track {\n  display: flex;\n  align-items: center;\n  height: 100px;\n}\n.full {\n  ${b('align-self')}: stretch;\n}`,
        targetCode:
          '.track {\n  display: flex;\n  align-items: center;\n  height: 100px;\n}\n.full {\n  align-self: stretch;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: 'Stretched .full item inside centered track' }],
      },
      {
        id: 5,
        step: 5,
        type: 'typing',
        kind: 'standard',
        prompt_ko:
          '.split을 항목이 양 끝에 놓이는 플렉스 컨테이너로 만들고 간격과 안쪽 여백을 각각 12px로 두며, .content에 확장 비율 1과 안쪽 여백 12px, 배경색 #f1f5f9, 둥근 모서리 8px을 적용해보세요.',
        prompt_en:
          'Style .split as a flex container with items distributed to the edges and 12px gaps and padding, and give .content a growth factor of 1, 12px of padding, a #f1f5f9 background, and 8px rounded corners.',
        hint_ko:
          '.split은 항목 사이 공간을 정하고 .content는 남은 공간에서 얼마나 늘어날지 정합니다.',
        hint_en:
          'Let .split control spacing and .content control how much of the remaining width it takes.',
        starterCode:
          '<div class="split">\n  <aside>Menu</aside>\n  <div class="content">Article</div>\n</div>',
        targetCode:
          '.split {\n  display: flex;\n  justify-content: space-between;\n  gap: 12px;\n  padding: 12px;\n}\n.content {\n  flex-grow: 1;\n  padding: 12px;\n  background-color: #f1f5f9;\n  border-radius: 8px;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: 'Growing rounded content box' }],
      },
      {
        id: 6,
        step: 6,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 높이 80px인 .toolbar에서 .cta 버튼만 세로 한가운데에 놓이도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the alignment value so only .cta sits in the middle vertically inside .toolbar.',
        hint_ko:
          '교차축의 한가운데 위치로 맞추는 값을 입력하세요.',
        hint_en:
          'Enter the alignment keyword that places the item in the middle along the cross axis.',
        starterCode:
          '<div class="toolbar">\n  <span>Title</span>\n  <button class="cta">Save</button>\n</div>',
        templateCode: `.toolbar {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  height: 80px;\n  padding: 8px;\n}\n.cta {\n  align-self: ${b('center')};\n  background-color: #2563eb;\n  color: #ffffff;\n  border-radius: 6px;\n}`,
        targetCode:
          '.toolbar {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  height: 80px;\n  padding: 8px;\n}\n.cta {\n  align-self: center;\n  background-color: #2563eb;\n  color: #ffffff;\n  border-radius: 6px;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: 'Centered .cta button in top-aligned toolbar' }],
      },
      {
        id: 7,
        step: 7,
        type: 'typing',
        kind: 'standard',
        prompt_ko:
          '.cards를 간격 12px인 줄바꿈 플렉스 컨테이너로 만들고, .card에 확장 비율 1, 안쪽 여백 14px, #cbd5e1 색상의 1px 실선 테두리를 적용해 마우스를 올리면 테두리가 #2563eb로 바뀌게 해보세요.',
        prompt_en:
          'Create a wrapping .cards flex layout with 12px gaps and give each .card a growth factor of 1, 14px of padding, and a 1px solid #cbd5e1 border that turns #2563eb on hover.',
        hint_ko:
          '카드의 기본 테두리와 마우스를 올렸을 때 달라지는 테두리 색은 각각의 규칙에 지정하세요.',
        hint_en:
          'Use the base card rule for the border and the hover rule for its color change.',
        starterCode:
          '<div class="cards">\n  <div class="card">Plan A</div>\n  <div class="card">Plan B</div>\n</div>',
        targetCode:
          '.cards {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px;\n}\n.card {\n  flex-grow: 1;\n  padding: 14px;\n  border: 1px solid #cbd5e1;\n}\n.card:hover {\n  border-color: #2563eb;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: 'Growing wrapped cards with hover border' }],
      },
      {
        id: 8,
        step: 8,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 아래쪽 정렬된 .panel 안에서 .lead만 위쪽 끝에 붙도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the alignment value so only .lead pins to the top edge inside .panel.',
        hint_ko:
          '교차축의 시작 지점인 위쪽 끝에 개별 아이템을 붙이는 값을 입력하세요.',
        hint_en:
          'Enter the cross-axis value that pins this item to the start edge.',
        starterCode:
          '<div class="panel">\n  <div class="lead">Overview</div>\n  <button>Edit</button>\n</div>',
        templateCode: `.panel {\n  display: flex;\n  align-items: flex-end;\n  gap: 10px;\n  height: 110px;\n}\n.lead {\n  flex-grow: 1;\n  align-self: ${b('flex-start')};\n}`,
        targetCode:
          '.panel {\n  display: flex;\n  align-items: flex-end;\n  gap: 10px;\n  height: 110px;\n}\n.lead {\n  flex-grow: 1;\n  align-self: flex-start;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: 'Expanding top-aligned .lead item' }],
      },
      {
        id: 9,
        step: 9,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] .shell 안의 .main 영역이 남은 공간을 채우며 세로 전체로 펼쳐지도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the blanks so .main expands across remaining width and stretches vertically inside .shell.',
        hint_ko:
          '단일 요소의 교차축 덮어쓰기, 비율 확장, 부모 컨테이너 표시 방식이 함께 연결되도록 떠올려보세요.',
        hint_en:
          'Combine per-item cross-axis override, space expansion, and container layout mode.',
        starterCode:
          '<div class="shell">\n  <nav>Links</nav>\n  <main class="main">Workspace</main>\n</div>',
        templateCode: `.shell {\n  display: ${b('flex')};\n  align-items: flex-start;\n  gap: 16px;\n  height: 140px;\n  padding: 12px;\n}\n.main {\n  ${b('flex-grow')}: 1;\n  ${b('align-self')}: stretch;\n  background-color: #f8fafc;\n  border-radius: 8px;\n}`,
        targetCode:
          '.shell {\n  display: flex;\n  align-items: flex-start;\n  gap: 16px;\n  height: 140px;\n  padding: 12px;\n}\n.main {\n  flex-grow: 1;\n  align-self: stretch;\n  background-color: #f8fafc;\n  border-radius: 8px;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: 'Stretched growing .main workspace' }],
      },
      {
        id: 10,
        step: 10,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko:
          '[틀린 곳 수정] .action 요소 하나만 교차축 아래쪽 끝으로 내려가도록 틀린 곳을 수정해보세요.',
        prompt_en:
          '[Fix Bug] Fix the wrong part so only .action aligns to the bottom edge of .toolbar.',
        hint_ko:
          '글자 가로 정렬이 아니라 플렉스 항목 자신의 교차축 위치를 바꾸는 속성을 확인해보세요.',
        hint_en:
          'Check whether the property aligns text horizontally or overrides cross-axis flex item alignment.',
        starterCode:
          '<div class="toolbar">\n  <span>Status</span>\n  <button class="action">Apply</button>\n</div>',
        templateCode:
          '.toolbar {\n  display: flex;\n  align-items: flex-start;\n  height: 100px;\n}\n.action {\n  text-align: flex-end;\n}',
        targetCode:
          '.toolbar {\n  display: flex;\n  align-items: flex-start;\n  height: 100px;\n}\n.action {\n  align-self: flex-end;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: 'Bottom-aligned .action button' }],
      },
      {
        id: 11,
        step: 11,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko:
          '[틀린 곳 수정] .grow 요소가 비율 확장 속성에 따라 .row의 남은 가로 공간을 채우도록 틀린 곳을 수정해보세요.',
        prompt_en:
          '[Fix Bug] Fix the wrong part so .grow expands to fill the remaining width of .row via its growth ratio.',
        hint_ko:
          '확장 비율이 0이면 남은 공간을 전혀 나눠 갖지 않습니다.',
        hint_en:
          'A growth ratio of 0 claims none of the remaining space.',
        starterCode:
          '<div class="row">\n  <span>Label</span>\n  <div class="grow">Input Area</div>\n</div>',
        templateCode:
          '.row {\n  display: flex;\n  gap: 12px;\n}\n.grow {\n  flex-grow: 0;\n  padding: 12px;\n  border-radius: 8px;\n}',
        targetCode:
          '.row {\n  display: flex;\n  gap: 12px;\n}\n.grow {\n  flex-grow: 1;\n  padding: 12px;\n  border-radius: 8px;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: 'Expanding .grow item inside flex .row' }],
      },
      {
        id: 12,
        step: 12,
        type: 'typing',
        kind: 'one_line',
        prompt_ko:
          '[한 줄 완성] .wide 요소가 남은 공간에서 두 몫을 차지하도록 한 줄을 완성해보세요.',
        prompt_en:
          '[One Line] Complete the line so .wide claims two shares of the remaining space.',
        hint_ko:
          '남은 공간을 나눠 갖는 기준은 항목마다 정할 수 있습니다.',
        hint_en:
          'Each item can claim its own share of the remaining space.',
        starterCode:
          '<div class="row">\n  <div class="wide">Primary</div>\n  <div>Side</div>\n</div>',
        templateCode: `.row {\n  display: flex;\n  gap: 12px;\n}\n.wide {\n  ${b('flex-grow: 2;')}\n  padding: 10px;\n}`,
        targetCode:
          '.row {\n  display: flex;\n  gap: 12px;\n}\n.wide {\n  flex-grow: 2;\n  padding: 10px;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: 'Wide item with flex-grow 2' }],
      },
      {
        id: 13,
        step: 13,
        type: 'typing',
        kind: 'one_line',
        prompt_ko:
          '[한 줄 완성] 둥근 모서리의 .btn만 .bar 안에서 세로 한가운데로 오도록 한 줄을 완성해보세요.',
        prompt_en:
          '[One Line] Complete the line that puts only the rounded .btn in the middle vertically inside .bar.',
        hint_ko:
          '단일 아이템의 교차축 위치를 가운데로 재설정하는 선언을 작성하세요.',
        hint_en:
          'Write the item alignment declaration putting .btn in the middle on the cross axis.',
        starterCode:
          '<div class="bar">\n  <span>Title</span>\n  <button class="btn">Run</button>\n</div>',
        templateCode: `.bar {\n  display: flex;\n  align-items: flex-start;\n  height: 100px;\n  padding: 12px;\n}\n.btn {\n  ${b('align-self: center;')}\n  border-radius: 8px;\n}`,
        targetCode:
          '.bar {\n  display: flex;\n  align-items: flex-start;\n  height: 100px;\n  padding: 12px;\n}\n.btn {\n  align-self: center;\n  border-radius: 8px;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: 'Centered rounded .btn in .bar' }],
      },
      {
        id: 14,
        step: 14,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko:
          '[출력 결과 예측] 폭 300px인 .row 안에서 기본 너비가 0인 .a와 .b가 차지하는 최종 너비를 골라보세요.',
        prompt_en:
          '[Predict Output] Select the final widths of .a and .b inside the 300px .row container.',
        hint_ko:
          'flex-grow는 모든 항목의 기본 너비를 뺀 남은 여유 공간을 각 항목의 성장 비율 합으로 나누어 배분합니다.',
        hint_en:
          'flex-grow divides remaining space by the sum of all item growth factors and distributes shares proportionally.',
        starterCode:
          '<div class="row">\n  <div class="item a">A</div>\n  <div class="item b">B</div>\n</div>',
        targetCode:
          '.row {\n  display: flex;\n  width: 300px;\n}\n.item {\n  width: 0;\n}\n.a {\n  flex-grow: 1;\n}\n.b {\n  flex-grow: 2;\n}',
        choices: [
          '__PREVIEW__:<style>.row{display:flex;width:300px;border:2px solid #64748b;padding:4px;gap:4px;box-sizing:border-box;}.item{width:0;padding:10px 0;text-align:center;font-weight:bold;}.a{flex-grow:1;background:#bfdbfe;border:1px solid #2563eb;}.b{flex-grow:2;background:#fde68a;border:1px solid #d97706;}</style><div class="row"><div class="item a">A</div><div class="item b">B</div></div>',
          '__PREVIEW__:<style>.row{display:flex;width:300px;border:2px solid #64748b;padding:4px;gap:4px;box-sizing:border-box;}.item{width:0;padding:10px 0;text-align:center;font-weight:bold;}.a{flex-grow:1;background:#bfdbfe;border:1px solid #2563eb;}.b{flex-grow:1;background:#fde68a;border:1px solid #d97706;}</style><div class="row"><div class="item a">A</div><div class="item b">B</div></div>',
          '__PREVIEW__:<style>.row{display:flex;width:300px;border:2px solid #64748b;padding:4px;gap:4px;box-sizing:border-box;}.item{width:0;padding:10px 0;text-align:center;font-weight:bold;}.a{flex-grow:2;background:#bfdbfe;border:1px solid #2563eb;}.b{flex-grow:1;background:#fde68a;border:1px solid #d97706;}</style><div class="row"><div class="item a">A</div><div class="item b">B</div></div>',
          '__PREVIEW__:<style>.row{display:flex;width:300px;height:44px;border:2px solid #64748b;padding:4px;box-sizing:border-box;}.item{width:0;overflow:hidden;}</style><div class="row"><div class="item a">A</div><div class="item b">B</div></div>',
        ],
        correctChoiceIndex: 0,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '.a는 100px, .b는 200px로 확장됨',
          },
        ],
      },
      {
        id: 15,
        step: 15,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko:
          '[출력 결과 예측] 다음 CSS를 적용했을 때 .box 안의 일반 .item과 .special 요소의 위치를 골라보세요.',
        prompt_en:
          '[Predict Output] Select how regular .item elements and .special align inside .box.',
        hint_ko:
          '컨테이너의 align-items가 전체 기본 정렬을 정하더라도, 개별 요소에 지정한 align-self 값이 해당 요소에 우선 적용됩니다.',
        hint_en:
          'Even when align-items sets a container-wide default, an item-level align-self rule overrides it for that element.',
        starterCode:
          '<div class="box">\n  <div class="item">One</div>\n  <div class="item special">Two</div>\n  <div class="item">Three</div>\n</div>',
        targetCode:
          '.box {\n  display: flex;\n  align-items: flex-start;\n  height: 120px;\n  padding: 10px;\n  border: 1px solid #cbd5e1;\n}\n.item {\n  padding: 8px;\n  border-radius: 6px;\n}\n.special {\n  align-self: flex-end;\n  background-color: #2563eb;\n  color: #ffffff;\n}',
        choices: [
          '__PREVIEW__:<style>.box{display:flex;align-items:flex-end;gap:8px;height:120px;padding:10px;border:1px solid #cbd5e1;box-sizing:border-box;}.item{padding:8px;border-radius:6px;background:#e2e8f0;}.special{background-color:#2563eb;color:#ffffff;}</style><div class="box"><div class="item">One</div><div class="item special">Two</div><div class="item">Three</div></div>',
          '__PREVIEW__:<style>.box{display:flex;align-items:stretch;gap:8px;height:120px;padding:10px;border:1px solid #cbd5e1;box-sizing:border-box;}.item{padding:8px;border-radius:6px;background:#e2e8f0;}.special{background-color:#2563eb;color:#ffffff;}</style><div class="box"><div class="item">One</div><div class="item special">Two</div><div class="item">Three</div></div>',
          '__PREVIEW__:<style>.box{display:flex;align-items:flex-start;gap:8px;height:120px;padding:10px;border:1px solid #cbd5e1;box-sizing:border-box;}.item{padding:8px;border-radius:6px;background:#e2e8f0;}.special{order:-1;align-self:flex-start;background-color:#2563eb;color:#ffffff;}</style><div class="box"><div class="item">One</div><div class="item special">Two</div><div class="item">Three</div></div>',
          '__PREVIEW__:<style>.box{display:flex;align-items:flex-start;gap:8px;height:120px;padding:10px;border:1px solid #cbd5e1;box-sizing:border-box;}.item{padding:8px;border-radius:6px;background:#e2e8f0;}.special{align-self:flex-end;background-color:#2563eb;color:#ffffff;}</style><div class="box"><div class="item">One</div><div class="item special">Two</div><div class="item">Three</div></div>',
        ],
        correctChoiceIndex: 3,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: 'One과 Three는 위쪽에 붙고 파란색 Two만 아래쪽 끝에 놓임',
          },
        ],
      },
    ],
  }),

  // ==========================================================================
  // Level 20 (10 Q): Section 4 Flexbox Review Finale
  // ==========================================================================
  mkRound({
    roundNumber: 20,
    title_ko: 'Flexbox 레이아웃 종합',
    title_en: 'Section 4 Flexbox Review',
    description_ko:
      '컨테이너 방향·정렬·줄바꿈·간격·비율 확장과 박스 모델·상태 선택자를 결합해 실전 Flexbox 레이아웃을 완성합니다.',
    description_en:
      'Combine flex direction, alignment, wrapping, gap, and item growth with box model and state rules.',
    unlockedBlocks: [],
    questions: [
      {
        id: 1,
        step: 1,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 어두운 상단 바 .navbar의 로고와 링크가 바의 양옆에 반듯하게 자리 잡도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the blanks so the logo and link sit neatly on each side of the dark .navbar.',
        hint_ko:
          '교차축 한가운데 맞춤과 양 끝 배분, 컨테이너 표시 모드가 하나의 헤더 규칙으로 합쳐지게 해보세요.',
        hint_en:
          'Combine middle cross-axis alignment, edge-to-edge distribution, and layout mode activation.',
        starterCode:
          '<header class="navbar">\n  <strong>Studio</strong>\n  <a href="#join">Join</a>\n</header>',
        templateCode: `.navbar {\n  display: ${b('flex')};\n  justify-content: ${b('space-between')};\n  align-items: ${b('center')};\n  padding: 12px 16px;\n  background-color: #0f172a;\n  color: #ffffff;\n}`,
        targetCode:
          '.navbar {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 12px 16px;\n  background-color: #0f172a;\n  color: #ffffff;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: 'Dark centered space-between navbar' }],
      },
      {
        id: 2,
        step: 2,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 둥근 카드 목록이 공간에 맞춰 여러 줄로 고르게 펼쳐지도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the blanks so the rounded card list spreads evenly across multiple rows.',
        hint_ko:
          '여유 너비 확장 비율, 항목 간 간격, 줄바꿈 동작이 카드 목록 전체에 맞물리도록 떠올려보세요.',
        hint_en:
          'Combine item space expansion, item spacing, and line-breaking behavior.',
        starterCode:
          '<div class="card-grid">\n  <div class="card">One</div>\n  <div class="card">Two</div>\n  <div class="card">Three</div>\n</div>',
        templateCode: `.card-grid {\n  display: flex;\n  flex-direction: row;\n  flex-wrap: ${b('wrap')};\n  ${b('gap')}: 16px;\n  padding: 16px;\n}\n.card {\n  ${b('flex-grow')}: 1;\n  border: 1px solid #cbd5e1;\n  border-radius: 10px;\n}`,
        targetCode:
          '.card-grid {\n  display: flex;\n  flex-direction: row;\n  flex-wrap: wrap;\n  gap: 16px;\n  padding: 16px;\n}\n.card {\n  flex-grow: 1;\n  border: 1px solid #cbd5e1;\n  border-radius: 10px;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: 'Wrapped expanding card grid' }],
      },
      {
        id: 3,
        step: 3,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 세로 패널 .drawer의 하단 버튼 .cta가 오른쪽 끝에 둥글게 붙도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the blanks so the rounded .cta button pins to the right end inside the vertical .drawer panel.',
        hint_ko:
          '모서리 곡률과 개별 요소 교차축 정렬, 세로 주축 방향 설정을 전체 구조에 맞게 연결해보세요.',
        hint_en:
          'Connect corner rounding, single-item cross-axis alignment, and vertical main-axis flow.',
        starterCode:
          '<aside class="drawer">\n  <p>Summary</p>\n  <button class="cta">Next</button>\n</aside>',
        templateCode: `.drawer {\n  display: flex;\n  flex-direction: ${b('column')};\n  justify-content: space-between;\n  align-items: stretch;\n  height: 220px;\n}\n.cta {\n  ${b('align-self')}: flex-end;\n  padding: 8px 14px;\n  ${b('border-radius')}: 6px;\n}`,
        targetCode:
          '.drawer {\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n  align-items: stretch;\n  height: 220px;\n}\n.cta {\n  align-self: flex-end;\n  padding: 8px 14px;\n  border-radius: 6px;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: 'Column drawer with self-aligned CTA' }],
      },
      {
        id: 4,
        step: 4,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko:
          '[틀린 곳 수정] 높이 180px인 .sidebar 항목들이 위에서 아래 세로 방향으로 배치되도록 틀린 곳을 수정해보세요.',
        prompt_en:
          '[Fix Bug] Fix the wrong part so .sidebar arranges items vertically from top to bottom.',
        hint_ko:
          '주축 방향에 유효한 방향 값이 들어갔는지 확인해보세요.',
        hint_en:
          'Check whether the main-axis direction property uses a valid directional keyword.',
        starterCode:
          '<aside class="sidebar">\n  <div>Profile</div>\n  <div>Logout</div>\n</aside>',
        templateCode:
          '.sidebar {\n  display: flex;\n  flex-direction: center;\n  justify-content: space-between;\n  height: 180px;\n  padding: 12px;\n}',
        targetCode:
          '.sidebar {\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n  height: 180px;\n  padding: 12px;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: 'Vertical sidebar with space-between' }],
      },
      {
        id: 5,
        step: 5,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko:
          '[틀린 곳 수정] 마우스를 올리면 색이 바뀌는 .chip 목록이 공간 부족 시 다음 줄로 넘어가도록 틀린 곳을 수정해보세요.',
        prompt_en:
          '[Fix Bug] Fix the wrong part so the interactive .chip items move down to a new row when space runs out.',
        hint_ko:
          '줄바꿈 여부에 허용되지 않는 값이 적혀 있지 않은지 살펴보세요.',
        hint_en:
          'Check whether the container accepts the value used to control what happens when a row fills up.',
        starterCode:
          '<div class="chips">\n  <span class="chip">HTML</span>\n  <span class="chip">CSS</span>\n  <span class="chip">Flex</span>\n</div>',
        templateCode:
          '.chips {\n  display: flex;\n  flex-wrap: none;\n  gap: 10px;\n}\n.chip {\n  padding: 6px 12px;\n  border-radius: 999px;\n}\n.chip:hover {\n  background-color: #e2e8f0;\n}',
        targetCode:
          '.chips {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 10px;\n}\n.chip {\n  padding: 6px 12px;\n  border-radius: 999px;\n}\n.chip:hover {\n  background-color: #e2e8f0;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: 'Wrapping chip list with hover effect' }],
      },
      {
        id: 6,
        step: 6,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko:
          '[틀린 곳 수정] .header 안의 .badge 항목만 아래쪽 끝으로 내려가도록 틀린 곳을 수정해보세요.',
        prompt_en:
          '[Fix Bug] Fix the wrong part so only .badge aligns to the bottom of .header.',
        hint_ko:
          '텍스트 가로 정렬이 아니라 개별 플렉스 아이템의 교차축 위치를 바꾸는 속성을 확인해보세요.',
        hint_en:
          'Check whether the property targets text alignment instead of flex-item cross-axis alignment.',
        starterCode:
          '<div class="header">\n  <h2>Feed</h2>\n  <span class="badge">Live</span>\n</div>',
        templateCode:
          '.header {\n  display: flex;\n  align-items: flex-start;\n  height: 100px;\n  padding: 10px;\n}\n.badge {\n  flex-grow: 0;\n  text-align: flex-end;\n}',
        targetCode:
          '.header {\n  display: flex;\n  align-items: flex-start;\n  height: 100px;\n  padding: 10px;\n}\n.badge {\n  flex-grow: 0;\n  align-self: flex-end;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: 'Bottom-aligned .badge in .header' }],
      },
      {
        id: 7,
        step: 7,
        type: 'typing',
        kind: 'one_line',
        prompt_ko:
          '[한 줄 완성] .dock 안의 아이콘들이 양 끝 바깥 여백까지 포함해 모두 완전히 같은 간격으로 배치되도록 한 줄을 완성해보세요.',
        prompt_en:
          '[One Line] Complete the line that distributes .dock items with identical spacing at edges and between items.',
        hint_ko:
          '양 끝과 사이 간격을 모두 똑같은 너비로 분배하는 주축 정렬 선언을 작성하세요.',
        hint_en:
          'Write the main-axis distribution declaration that gives equal space at both edges and between items.',
        starterCode:
          '<div class="dock">\n  <span>Home</span>\n  <span>Search</span>\n  <span>Saved</span>\n</div>',
        templateCode: `.dock {\n  display: flex;\n  ${b('justify-content: space-evenly;')}\n  align-items: center;\n  padding: 12px;\n}`,
        targetCode:
          '.dock {\n  display: flex;\n  justify-content: space-evenly;\n  align-items: center;\n  padding: 12px;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: 'Evenly spaced flex dock' }],
      },
      {
        id: 8,
        step: 8,
        type: 'typing',
        kind: 'one_line',
        prompt_ko:
          '[한 줄 완성] .layout 안에서 .main 영역이 남은 공간을 채우며 확장되도록 한 줄을 완성해보세요.',
        prompt_en:
          '[One Line] Complete the line that lets .main expand to fill remaining space inside .layout.',
        hint_ko:
          '여유 공간을 1의 비율로 채우는 아이템 확장 선언을 작성하세요.',
        hint_en:
          'Write the item expansion declaration that fills leftover space at a ratio of 1.',
        starterCode:
          '<div class="layout">\n  <aside class="side">Nav</aside>\n  <main class="main">Content</main>\n</div>',
        templateCode: `.layout {\n  display: flex;\n  gap: 16px;\n}\n.main {\n  ${b('flex-grow: 1;')}\n  border: 1px solid #cbd5e1;\n}\n.main:hover {\n  border-color: #2563eb;\n}`,
        targetCode:
          '.layout {\n  display: flex;\n  gap: 16px;\n}\n.main {\n  flex-grow: 1;\n  border: 1px solid #cbd5e1;\n}\n.main:hover {\n  border-color: #2563eb;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: 'Expanding .main with hover border' }],
      },
      {
        id: 9,
        step: 9,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko:
          '[출력 결과 예측] 다음 CSS가 적용된 .stack 안의 숫자 1, 2, 3이 화면에 배치되는 모습을 골라보세요.',
        prompt_en:
          '[Predict Output] Select how items 1, 2, and 3 appear inside .stack with these CSS rules.',
        hint_ko:
          'column-reverse는 세로 주축의 시작·끝 방향을 뒤집고, justify-content와 align-items는 각각 주축과 교차축에 따라 배치 위치를 정합니다.',
        hint_en:
          'column-reverse flips the vertical main axis, while justify-content distributes along that axis and align-items aligns across the perpendicular axis.',
        starterCode:
          '<div class="stack">\n  <div>1</div>\n  <div>2</div>\n  <div>3</div>\n</div>',
        targetCode:
          '.stack {\n  display: flex;\n  flex-direction: column-reverse;\n  justify-content: space-between;\n  align-items: center;\n  height: 180px;\n}',
        choices: [
          '__PREVIEW__:<style>.stack{display:flex;flex-direction:column;justify-content:flex-start;align-items:flex-start;gap:4px;height:180px;width:280px;background:#f1f5f9;border:2px solid #64748b;padding:6px;box-sizing:border-box;transform:scale(0.68);transform-origin:top left;}.stack div{background:#dbeafe;border:1px solid #2563eb;padding:4px 14px;font-weight:bold;}</style><div class="stack"><div>1</div><div>2</div><div>3</div></div>',
          '__PREVIEW__:<style>.stack{display:flex;flex-direction:column-reverse;justify-content:space-between;align-items:center;height:180px;width:280px;background:#f1f5f9;border:2px solid #64748b;padding:6px;box-sizing:border-box;transform:scale(0.68);transform-origin:top left;}.stack div{background:#dbeafe;border:1px solid #2563eb;padding:4px 14px;font-weight:bold;}</style><div class="stack"><div>1</div><div>2</div><div>3</div></div>',
          '__PREVIEW__:<style>.stack{display:flex;flex-direction:row-reverse;justify-content:space-between;align-items:flex-start;height:180px;width:280px;background:#f1f5f9;border:2px solid #64748b;padding:6px;box-sizing:border-box;transform:scale(0.68);transform-origin:top left;}.stack div{background:#dbeafe;border:1px solid #2563eb;padding:4px 14px;font-weight:bold;}</style><div class="stack"><div>1</div><div>2</div><div>3</div></div>',
          '__PREVIEW__:<style>.stack{display:flex;flex-direction:column-reverse;justify-content:flex-start;align-items:center;gap:4px;height:180px;width:280px;background:#f1f5f9;border:2px solid #64748b;padding:6px;box-sizing:border-box;transform:scale(0.68);transform-origin:top left;}.stack div{background:#dbeafe;border:1px solid #2563eb;padding:4px 14px;font-weight:bold;}</style><div class="stack"><div>1</div><div>2</div><div>3</div></div>',
        ],
        correctChoiceIndex: 1,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '위에서 아래로 3, 2, 1 순서로 위·중간·아래에 나뉘어 가로 가운데에 놓임',
          },
        ],
      },
      {
        id: 10,
        step: 10,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko:
          '[출력 결과 예측] 다음 CSS가 적용된 .container 안의 카드 3개가 화면에 그려지는 결과를 골라보세요.',
        prompt_en:
          '[Predict Output] Select how the three cards render inside .container with these CSS rules.',
        hint_ko:
          'flex-grow는 각 줄마다 남은 가로 공간을 따로 나누어 채웁니다.',
        hint_en:
          'flex-grow distributes the remaining horizontal space independently on each line.',
        starterCode:
          '<div class="container">\n  <div class="card">Card 1</div>\n  <div class="card">Card 2</div>\n  <div class="card wide">Card 3</div>\n</div>',
        targetCode:
          '.container {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 10px;\n  width: 210px;\n}\n.card {\n  width: 100px;\n  border-radius: 8px;\n}\n.wide {\n  flex-grow: 1;\n}',
        choices: [
          '__PREVIEW__:<style>.container{display:flex;flex-wrap:nowrap;gap:10px;width:210px;border:1px dashed #94a3b8;padding:4px;}.card{width:100px;border-radius:8px;background:#dbeafe;border:1px solid #2563eb;padding:6px 4px;box-sizing:border-box;text-align:center;font-size:13px;}</style><div class="container"><div class="card">Card 1</div><div class="card">Card 2</div><div class="card wide">Card 3</div></div>',
          '__PREVIEW__:<style>.container{display:flex;flex-wrap:wrap;gap:10px;width:210px;border:1px dashed #94a3b8;padding:4px;}.card{width:130px;border-radius:8px;background:#dbeafe;border:1px solid #2563eb;padding:6px;box-sizing:border-box;text-align:center;font-size:13px;}.wide{width:70px;}</style><div class="container"><div class="card">Card 1</div><div class="card">Card 2</div><div class="card wide">Card 3</div></div>',
          '__PREVIEW__:<style>.container{display:flex;flex-wrap:wrap;gap:10px;width:210px;border:1px dashed #94a3b8;padding:4px;}.card{width:100px;border-radius:8px;background:#dbeafe;border:1px solid #2563eb;padding:8px;box-sizing:border-box;text-align:center;font-size:13px;}.wide{flex-grow:1;}</style><div class="container"><div class="card">Card 1</div><div class="card">Card 2</div><div class="card wide">Card 3</div></div>',
          '__PREVIEW__:<style>.container{display:flex;flex-wrap:wrap;gap:10px;width:210px;border:1px dashed #94a3b8;padding:4px;}.card{width:100px;border-radius:8px;background:#dbeafe;border:1px solid #2563eb;padding:8px;box-sizing:border-box;text-align:center;font-size:13px;}</style><div class="container"><div class="card">Card 1</div><div class="card">Card 2</div><div class="card wide">Card 3</div></div>',
        ],
        correctChoiceIndex: 2,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput:
              '첫 줄에 Card 1·Card 2가 놓이고, 둘째 줄로 내려간 Card 3은 줄 전체 너비(210px)로 확장됨',
          },
        ],
      },
    ],
  }),
];
