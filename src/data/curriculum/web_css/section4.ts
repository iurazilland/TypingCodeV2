import { PracticeRound, PracticeQuestion } from '@/lib/practiceTypes';

const b = (ans: string): string => '§'.repeat(ans.length + 1);

const CSS_UNLOCKED_BLOCKS = ['css_comment', 'css_rule', 'css_decl'];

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
    unlockedBlocks: CSS_UNLOCKED_BLOCKS,
    questions: [
      {
        id: 1,
        step: 1,
        type: 'block',
        kind: 'standard',
        prompt_ko:
          '.row 요소가 플렉스 컨테이너가 되어 자식 항목이 가로로 나란히 놓이도록 CSS 블록을 조립해보세요.',
        prompt_en:
          'Assemble CSS blocks to turn .row into a one-dimensional flex layout container.',
        hint_ko:
          '.row 선택자 규칙 블록 안에 화면 표시 방식 선언을 넣어 유연한 배치를 활성화하세요.',
        hint_en:
          'Place a display declaration inside the .row rule block to activate one-dimensional layout.',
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
        type: 'block',
        kind: 'standard',
        prompt_ko:
          '.stack 요소가 플렉스 컨테이너로 동작하며 항목이 위에서 아래 세로 방향으로 쌓이도록 블록을 조립해보세요.',
        prompt_en:
          'Assemble CSS blocks on .stack as a flex container whose items stack vertically from top to bottom.',
        hint_ko:
          '.stack 규칙 안에 표시 방식 선언과 주축 방향을 세로로 잡는 선언을 차례로 배치하세요.',
        hint_en:
          'Inside .stack, place the container display declaration followed by the vertical axis direction declaration.',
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
        type: 'block',
        kind: 'standard',
        prompt_ko:
          '.panel을 플렉스 컨테이너로 만들고 아래에서 위로 세로 역순 배치한 뒤 안쪽 여백 12px과 배경색 #f1f5f9를 지정해보세요.',
        prompt_en:
          'Style .panel as a reversed vertical flex container with 12px inner spacing and #f1f5f9 background.',
        hint_ko:
          '.panel 규칙 안에 표시 방식, 세로 역순 방향, 안쪽 여백, 배경색 선언을 넣으세요.',
        hint_en:
          'Add display, reversed vertical direction, inner padding, and background color inside .panel.',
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
        type: 'block',
        kind: 'standard',
        prompt_ko:
          '.toolbar를 가로 정방향 플렉스와 상대 위치 방식, 안쪽 여백 10px로 설정하고 .btn:hover는 배경색 #1d4ed8과 글자색 #ffffff로 조립해보세요.',
        prompt_en:
          'Build .toolbar as a horizontal forward flex container positioned relative to its normal flow with 10px inner spacing, and set .btn:hover background to #1d4ed8 and text to #ffffff.',
        hint_ko:
          '.toolbar 규칙과 .btn:hover 규칙 블록 두 개를 만들고 각 선언을 알맞게 배치하세요.',
        hint_en:
          'Create separate .toolbar and .btn:hover rule blocks with their declarations.',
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
          '위에서 아래로 A, B, C 순서로 세로 배치됨',
          '위에서 아래로 C, B, A 순서로 세로 배치됨',
          '왼쪽에서 오른쪽으로 C, B, A 순서로 가로 배치됨',
          '세 항목이 한 위치에 겹쳐서 C만 보임',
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
          'row-reverse는 가로 주축의 시작점을 오른쪽으로 바꾸고, :hover 의사 클래스는 포인터가 올라간 요소에만 적용됩니다.',
        hint_en:
          'row-reverse starts the horizontal main axis from the right, and :hover applies only to the element under the pointer.',
        starterCode:
          '<div class="bar">\n  <span class="chip">First</span>\n  <span class="chip">Second</span>\n  <span class="chip">Third</span>\n</div>',
        targetCode:
          '.bar {\n  display: flex;\n  flex-direction: row-reverse;\n  padding: 10px;\n  border-radius: 8px;\n}\n.chip {\n  padding: 4px 8px;\n}\n.chip:hover {\n  color: #2563eb;\n}',
        choices: [
          '위에서 아래로 First, Second, Third가 쌓이고 전체 배경이 파란색이 됨',
          '왼쪽에서 오른쪽으로 First, Second, Third가 배치되고 테두리가 사라짐',
          '왼쪽에서 오른쪽으로 Third, Second, First 순서로 놓이며 마우스를 올린 칩의 글자가 파래짐',
          '오른쪽에서 왼쪽으로 세로 줄바꿈되며 모든 칩 글자가 항상 파란색임',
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
    unlockedBlocks: CSS_UNLOCKED_BLOCKS,
    questions: [
      {
        id: 1,
        step: 1,
        type: 'block',
        kind: 'standard',
        prompt_ko:
          '높이 120px인 .center-box를 플렉스 컨테이너로 만들고 주축과 교차축 모두 정가운데에 맞추도록 블록을 조립해보세요.',
        prompt_en:
          'Assemble CSS blocks on .center-box (120px tall) as a flex container aligned in the middle along both main and cross axes.',
        hint_ko:
          '.center-box 규칙 안에 표시 방식, 주축 정렬, 교차축 정렬, 높이 선언 블록을 배치하세요.',
        hint_en:
          'Place display, main-axis alignment, cross-axis alignment, and height declarations inside .center-box.',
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
        type: 'block',
        kind: 'standard',
        prompt_ko:
          '높이 100px인 .header를 플렉스 컨테이너로 만들고 각 항목 양옆 여백이 같게 주축을 배분하며 교차축 아래쪽 끝에 맞추도록 조립해보세요.',
        prompt_en:
          'Assemble .header (100px tall) as a flex container with equal space around each item on the main axis and items aligned to the bottom edge.',
        hint_ko:
          '.header 규칙 안에 표시 방식, 각 항목 양옆 균등 분배, 교차축 끝 맞춤, 높이 선언을 넣으세요.',
        hint_en:
          'Add display, around-item main-axis spacing, end cross-axis alignment, and height inside .header.',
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
        type: 'block',
        kind: 'standard',
        prompt_ko:
          '.hero를 세로 방향 플렉스 컨테이너로 만들고 주축과 교차축을 모두 한가운데에 맞추며 안쪽 여백 20px과 모서리 둥글기 12px을 조립해보세요.',
        prompt_en:
          'Assemble .hero as a vertical flex container aligned in the middle on both axes, with 20px inner spacing and 12px rounded corners.',
        hint_ko:
          '.hero 규칙 안에 세로 플렉스 설정, 두 축 중앙 정렬, 여백, 둥근 모서리 블록을 넣으세요.',
        hint_en:
          'Place vertical flex setup, both middle alignments, inner spacing, and corner rounding inside .hero.',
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
        type: 'block',
        kind: 'standard',
        prompt_ko:
          '.nav를 첫·끝 요소를 양 끝에 붙이고 세로 가운데에 맞춘 스크롤 상단 고정 바(위쪽 간격 0, 안쪽 여백 12px)로 만들고 .nav a:hover 글자색을 #2563eb으로 조립해보세요.',
        prompt_en:
          'Build .nav as a scroll-pinned top bar (0 from the top edge, 12px inner spacing) pushing outer items to the edges and aligning items in the middle vertically, with .nav a:hover text color #2563eb.',
        hint_ko:
          '.nav 규칙에 양 끝 분배·교차축 중앙 정렬과 스크롤 고정 위치 속성을 넣고, 별도 .nav a:hover 규칙으로 글자색을 지정하세요.',
        hint_en:
          'Configure edge-to-edge distribution, middle cross-axis alignment, and scroll-pinned positioning on .nav, then add a .nav a:hover color rule.',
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
          'Enter the align-items value that lines up text baselines.',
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
          '가로 한 줄로 오른쪽 끝에 모여 위쪽에 붙음',
          '가로 한 줄로 맨 위 정중앙에 배치됨',
          '세로로 쌓여 왼쪽 위 모서리에 붙음',
          '세로로 쌓여 컨테이너의 바닥 쪽 가로 가운데에 놓임',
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
          'Brand는 왼쪽, Login은 오른쪽 끝에 놓여 세로 중앙에 맞춰지고 Login에 커서를 올리면 파란색이 됨',
          'Brand와 Login이 세로로 쌓여 가운데 정렬되고 항상 파란색으로 표시됨',
          'Brand와 Login이 왼쪽 끝에 붙고 아래 테두리가 점선으로 표시됨',
          'Login이 먼저 왼쪽에 나오고 Brand가 오른쪽 끝에 배치됨',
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
    unlockedBlocks: CSS_UNLOCKED_BLOCKS,
    questions: [
      {
        id: 1,
        step: 1,
        type: 'block',
        kind: 'standard',
        prompt_ko:
          '.gallery를 플렉스 컨테이너로 만들고 공간이 부족하면 다음 줄로 넘어가며 항목 사이 간격이 12px이 되도록 조립해보세요.',
        prompt_en:
          'Assemble CSS blocks on .gallery as a flex container that breaks overflowing items onto new rows with 12px spacing between items.',
        hint_ko:
          '.gallery 규칙 안에 표시 방식, 줄바꿈 허용, 항목 간격 선언 블록을 순서대로 넣으세요.',
        hint_en:
          'Place display, line-breaking, and item-spacing declarations inside the .gallery rule.',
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
        type: 'block',
        kind: 'standard',
        prompt_ko:
          '.tag-list를 플렉스 컨테이너로 만들고 역순 줄바꿈을 적용하며 행 사이 간격 16px, 열 사이 간격 8px로 조립해보세요.',
        prompt_en:
          'Assemble .tag-list as a flex container with reversed line breaking, 16px vertical spacing between rows, and 8px horizontal spacing between columns.',
        hint_ko:
          '.tag-list 규칙 안에 표시 방식, 역순 줄바꿈, 행 간격, 열 간격 선언을 배치하세요.',
        hint_en:
          'Place display, reversed line-breaking, row spacing, and column spacing declarations inside .tag-list.',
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
          '[빈칸 채우기] .grid-row의 가로·세로 요소 사이 간격을 한 번에 16px로 지정하도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the shorthand property name that sets both row and column spacing to 16px.',
        hint_ko:
          '플렉스 아이템 사이의 행과 열 간격을 동시에 설정하는 축약 속성 이름을 입력하세요.',
        hint_en:
          'Enter the shorthand CSS property for spacing between flex items.',
        starterCode:
          '<div class="grid-row">\n  <div>Card A</div>\n  <div>Card B</div>\n</div>',
        templateCode: `.grid-row {\n  display: flex;\n  flex-wrap: wrap;\n  ${b('gap')}: 16px;\n}`,
        targetCode: '.grid-row {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 16px;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: 'Wrapped row with 16px gap' }],
      },
      {
        id: 5,
        step: 5,
        type: 'block',
        kind: 'standard',
        prompt_ko:
          '.cards를 줄바꿈과 주축 가운데 정렬, 항목 간격 16px, 안쪽 여백 16px의 플렉스 컨테이너로 만들고 .card는 너비 120px, 안쪽 여백 12px, 모서리 둥글기 8px로 조립해보세요.',
        prompt_en:
          'Build .cards as a line-breaking flex container aligned in the middle on the main axis with 16px item spacing and 16px inner spacing, and .card with 120px width, 12px inner spacing, and 8px rounded corners.',
        hint_ko:
          '.cards 규칙과 .card 규칙 두 개를 만들고 각각의 크기·간격·여백·모서리 선언을 채우세요.',
        hint_en:
          'Create separate .cards and .card rules with their layout, spacing, and sizing declarations.',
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
        type: 'block',
        kind: 'standard',
        prompt_ko:
          '.menu를 줄바꿈이 되고 항목 간격 12px, 안쪽 여백 12px, 배경색 #f8fafc인 플렉스 컨테이너로 만들고 .menu a:hover는 글자색 #2563eb이 되도록 조립해보세요.',
        prompt_en:
          'Build .menu as a line-breaking flex container with 12px item spacing, 12px inner spacing, and #f8fafc background, and set .menu a:hover text color to #2563eb.',
        hint_ko:
          '.menu 규칙에 줄바꿈·간격·배경 속성을 넣고 .menu a:hover 규칙에 글자색을 지정하세요.',
        hint_en:
          'Configure line breaking, spacing, and background on .menu, and add a .menu a:hover rule for text color.',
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
          '세 상자가 모두 한 줄에 들어가며 가로 간격이 20px이 됨',
          '한 줄에 상자 1개씩 총 3줄로 세로 배치됨',
          '첫 줄에 1·2가 10px 간격으로 놓이고, 20px 아래 둘째 줄에 3이 배치됨',
          '세 상자가 220px 폭을 넘겨 가로로 잘린 채 한 줄에 놓임',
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
          '자동으로 두 줄로 내려가며 모든 태그가 전부 보임',
          '한 줄을 유지한 채 180px 바깥으로 넘치는 부분이 잘려서 숨겨짐',
          '태그가 세로 방향(column)으로 바뀌어 위아래로 쌓임',
          '넘치는 태그의 모서리 둥글기가 자동으로 제거됨',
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
    unlockedBlocks: CSS_UNLOCKED_BLOCKS,
    questions: [
      {
        id: 1,
        step: 1,
        type: 'block',
        kind: 'standard',
        prompt_ko:
          '.row를 항목 간격 8px인 플렉스 컨테이너로 만들고 .grow 항목이 남은 가로 공간을 비율 1로 채우도록 조립해보세요.',
        prompt_en:
          'Assemble .row as a flex container with 8px spacing between items, and make .grow expand with a ratio of 1 to fill remaining space.',
        hint_ko:
          '.row 규칙에 플렉스·간격 블록을 넣고, .grow 규칙에 여유 공간 확장 비율 선언을 넣으세요.',
        hint_en:
          'Put display and item spacing in .row, and the growth-ratio declaration in .grow.',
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
        type: 'block',
        kind: 'standard',
        prompt_ko:
          '높이 120px인 .bar를 플렉스 컨테이너로 두고 기본 교차축 정렬은 위쪽 끝으로 설정하며 .pin 항목만 교차축 아래쪽 끝으로 개별 정렬하도록 조립해보세요.',
        prompt_en:
          'Build .bar (120px tall) as a flex container aligning items to the start edge by default, and override .pin to align to the end edge individually.',
        hint_ko:
          '.bar에는 컨테이너 전체 교차축 정렬을, .pin에는 단일 요소 개별 정렬 블록을 넣으세요.',
        hint_en:
          'Set container cross-axis alignment on .bar and per-item alignment on .pin.',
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
        type: 'block',
        kind: 'standard',
        prompt_ko:
          '.split(플렉스, 양끝 균등 분배, 간격 12px, 안쪽 여백 12px) 안의 .content가 확장 비율 1, 안쪽 여백 12px, 배경색 #f1f5f9, 모서리 둥글기 8px를 갖도록 조립해보세요.',
        prompt_en:
          'Build .split (flex, edge-to-edge distribution, 12px item spacing, 12px inner spacing) and .content (growth ratio 1, 12px inner spacing, #f1f5f9 background, 8px rounded corners).',
        hint_ko:
          '.split 규칙과 .content 규칙을 각각 만들고 여백·배경·확장 비율을 배치하세요.',
        hint_en:
          'Configure .split container rules and .content item growth and box styles.',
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
        type: 'block',
        kind: 'standard',
        prompt_ko:
          '.cards를 줄바꿈과 항목 간격 12px인 플렉스 컨테이너로, .card는 확장 비율 1, 안쪽 여백 14px, 1px 실선 테두리(#cbd5e1)로 설정하며 .card:hover 테두리 색을 #2563eb으로 조립해보세요.',
        prompt_en:
          'Build .cards (flex, line breaking, 12px item spacing), .card (growth ratio 1, 14px inner spacing, 1px solid-line #cbd5e1 border), and .card:hover border color #2563eb.',
        hint_ko:
          '컨테이너(.cards), 카드(.card), 상태(.card:hover) 세 개의 규칙 블록을 차례로 조립하세요.',
        hint_en:
          'Assemble three rule blocks: .cards, .card, and .card:hover.',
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
          '비율 확장 속성은 부모 컨테이너가 플렉스 방식일 때만 작동합니다.',
        hint_en:
          'Check the parent display mode required for flex item growth to take effect.',
        starterCode:
          '<div class="row">\n  <span>Label</span>\n  <div class="grow">Input Area</div>\n</div>',
        templateCode:
          '.row {\n  display: grid;\n  gap: 12px;\n}\n.grow {\n  flex-grow: 1;\n  padding: 12px;\n  border-radius: 8px;\n}',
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
          '[한 줄 완성] .wide 요소가 남은 공간을 2의 비율로 나누어 갖도록 한 줄을 완성해보세요.',
        prompt_en:
          '[One Line] Complete the line that gives .wide a growth ratio of 2.',
        hint_ko:
          '비율 확장 속성에 값 2를 지정한 한 줄을 작성하세요.',
        hint_en:
          'Write the flex-item growth declaration with a value of 2.',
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
          '.a는 100px, .b는 200px로 확장됨',
          '.a와 .b 모두 동일하게 150px씩 차지함',
          '.a는 200px, .b는 100px로 확장됨',
          '기본 너비가 0이므로 두 요소 모두 화면에 0px로 보임',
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
          '.box {\n  display: flex;\n  align-items: flex-start;\n  height: 120px;\n  padding: 10px;\n  border: 1px solid #cbd5e1;\n}\n.item {\n  padding: 8px;\n  border-radius: 6px;\n}\n.item.special {\n  align-self: flex-end;\n  background-color: #2563eb;\n  color: #ffffff;\n}',
        choices: [
          '세 항목 모두 아래쪽 끝에 맞춰 나란히 배치됨',
          '모든 항목이 120px 전체 높이로 늘어나서 채워짐',
          'Two가 첫 번째 자리로 이동해 위쪽에 붙음',
          'One과 Three는 위쪽에 붙고 파란색 Two만 아래쪽 끝에 놓임',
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
          '[빈칸 채우기] 어두운 상단 바 .navbar가 양끝 균등 배분과 세로 한가운데 정렬을 갖춘 상자가 되도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the blanks so the dark .navbar places items at opposite edges and aligned in the middle vertically.',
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
          '[빈칸 채우기] 둥근 카드들이 공간에 맞춰 다음 줄로 넘어가며 균일한 간격으로 화면을 채우도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the blanks so rounded .card items behave like a responsive card grid.',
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
          '[틀린 곳 수정] 높이 180px인 .sidebar 항목들이 위아래 세로 방향으로 배치되고 양끝에 놓이도록 틀린 곳을 수정해보세요.',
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
          'Check the wrap setting for an invalid CSS keyword.',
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
          '위에서 아래로 1, 2, 3 순서로 왼쪽에 붙어 배치됨',
          '위에서 아래로 3, 2, 1 순서로 위·중간·아래에 나뉘어 가로 가운데에 놓임',
          '왼쪽에서 오른쪽으로 3, 2, 1 순서로 한 줄에 놓임',
          '세 요소가 모두 바닥 가운데에 겹쳐서 표시됨',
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
          'box-sizing: border-box에서는 너비에서 양쪽 padding을 뺀 영역만 콘텐츠에 할당되며, flex-grow는 각 줄마다 남은 가로 공간을 독립적으로 나누어 채웁니다.',
        hint_en:
          'With box-sizing: border-box, inner content width excludes padding, and flex-grow distributes remaining space independently on each wrapped flex line.',
        starterCode:
          '<div class="container">\n  <div class="card">Card 1</div>\n  <div class="card">Card 2</div>\n  <div class="card wide">Card 3</div>\n</div>',
        targetCode:
          '.container {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 10px;\n  box-sizing: border-box;\n  width: 230px;\n  padding: 10px;\n}\n.card {\n  width: 100px;\n  border-radius: 8px;\n}\n.card.wide {\n  flex-grow: 1;\n}',
        choices: [
          '세 카드 모두 폭이 줄어들어 첫 줄에 나란히 배치됨',
          'Card 1만 첫 줄에 남고 Card 2와 Card 3이 둘째 줄로 내려감',
          '첫 줄에 Card 1·Card 2가 놓이고, 둘째 줄로 내려간 Card 3은 줄 전체 너비(210px)로 확장됨',
          'flex-wrap 때문에 Card 3의 flex-grow 속성이 무시되어 100px로 유지됨',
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
