import { PracticeRound, PracticeQuestion } from '@/lib/practiceTypes';

const b = (ans: string): string => '§'.repeat(ans.length + 1);

const SECTION_2_CSS = `* { box-sizing: border-box; }
body { font-family: system-ui, sans-serif; margin: 16px; color: #1e293b; background: #f8fafc; }
.tabs { display: flex; gap: 8px; margin-bottom: 12px; }
.tab { padding: 8px 14px; border: 1px solid #cbd5e1; border-radius: 6px; background: #fff; cursor: pointer; }
.tab.active { background: #2563eb; color: #fff; border-color: #2563eb; }
.panel { display: none; padding: 12px; border: 1px solid #cbd5e1; border-radius: 8px; background: #fff; margin-top: 8px; }
.panel.active, .panel.open { display: block; }
.acc-btn { width: 100%; text-align: left; padding: 10px 12px; border: 1px solid #cbd5e1; border-radius: 6px; background: #fff; cursor: pointer; font-weight: 600; margin-top: 8px; }
.acc-btn.active { background: #eff6ff; border-color: #2563eb; }
.modal { position: fixed; inset: 0; background: rgba(15, 23, 42, 0.5); display: flex; align-items: center; justify-content: center; }
.modal-box { background: #fff; padding: 20px; border-radius: 10px; min-width: 240px; }
.dropdown { position: relative; display: inline-block; }
.menu { margin-top: 6px; padding: 8px; border: 1px solid #cbd5e1; border-radius: 8px; background: #fff; list-style: none; }
.toast { padding: 10px 14px; border-radius: 8px; background: #0f172a; color: #fff; margin-top: 10px; }
.hidden { display: none; }`;

interface InteractiveRoundSpec {
  roundNumber: number;
  title_ko: string;
  title_en: string;
  description_ko: string;
  description_en: string;
  questions: PracticeQuestion[];
}

function mkRound(spec: InteractiveRoundSpec): PracticeRound {
  return {
    id: `web-interactive-r${spec.roundNumber}`,
    language: 'javascript',
    trackId: 'web-interactive',
    moduleId: 'web-interactive',
    roundNumber: spec.roundNumber,
    title_ko: spec.title_ko,
    title_en: spec.title_en,
    description_ko: spec.description_ko,
    description_en: spec.description_en,
    totalQuestions: spec.questions.length,
    unlockedBlocks: [],
    workspaceFiles: [{ path: 'style.css', content: SECTION_2_CSS }],
    questions: spec.questions,
  };
}

export const WEB_INTERACTIVE_SECTION_2: PracticeRound[] = [
  // ==========================================================================
  // Level 6 (15 Q): Tab Menu Switching Pattern
  // ==========================================================================
  mkRound({
    roundNumber: 6,
    title_ko: '탭(Tab) 메뉴 전환 패턴',
    title_en: 'Tab Menu Switching Pattern',
    description_ko: '여러 탭 버튼과 콘텐츠 패널을 한 번에 순회하며 활성 클래스를 일괄 전환하는 패턴을 익힙니다.',
    description_en: 'Switch active tab buttons and matching content panels by iterating over element lists.',
    questions: [
      {
        id: 1,
        step: 1,
        type: 'typing',
        kind: 'standard',
        prompt_ko: '모든 .tab 버튼 중 클릭한 버튼에만 active 클래스를 적용하도록 코드를 작성해보세요.',
        prompt_en: 'Write code so only the clicked .tab button gets the active class.',
        hint_ko: 'querySelectorAll로 모든 탭을 가져온 뒤 클릭 시 전체에서 active를 제거하고 현재 탭에 추가하세요.',
        hint_en: 'Select all tabs with querySelectorAll, remove active from all on click, then add it to the clicked tab.',
        starterCode: '<div class="tabs"><button id="t1" class="tab active">Home</button><button id="t2" class="tab">Docs</button><button id="t3" class="tab">Help</button></div>',
        targetCode: `const tabs = document.querySelectorAll('.tab');
tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
  });
});`,
        testCases: [{ id: 1, input: '', expectedOutput: '', domEvents: [{ selector: '#t2', type: 'click' }] }],
      },
      {
        id: 2,
        step: 2,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 여러 탭 버튼을 한꺼번에 선택해 클릭한 버튼만 활성화되도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the blank to select all tab buttons and activate only the clicked one.',
        hint_ko: '선택자에 일치하는 모든 요소를 목록으로 반환하는 DOM 선택 메서드를 적어보세요.',
        hint_en: 'Use the DOM method that returns all elements matching a CSS selector.',
        starterCode: '<div class="tabs"><button id="t1" class="tab active">News</button><button id="t2" class="tab">Tech</button></div>',
        templateCode: `const tabs = document.${b('querySelectorAll')}('.tab');
tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
  });
});`,
        targetCode: `const tabs = document.querySelectorAll('.tab');
tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
  });
});`,
        testCases: [{ id: 1, input: '', expectedOutput: '', domEvents: [{ selector: '#t2', type: 'click' }] }],
      },
      {
        id: 3,
        step: 3,
        type: 'typing',
        kind: 'standard',
        prompt_ko: '탭을 클릭하면 활성 탭을 전환하고 #view에 클릭한 탭의 텍스트를 표시해보세요.',
        prompt_en: 'Switch the active tab on click and display the clicked tab text inside #view.',
        hint_ko: '클릭 이벤트 안에서 active 전환 후 view.textContent에 tab.textContent를 대입하세요.',
        hint_en: 'Inside the click handler, switch active and assign tab.textContent to view.textContent.',
        starterCode: '<div class="tabs"><button id="t1" class="tab active">Info</button><button id="t2" class="tab">Plan</button></div><p id="view">Info</p>',
        targetCode: `const tabs = document.querySelectorAll('.tab');
const view = document.getElementById('view');
tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
    view.textContent = tab.textContent;
  });
});`,
        testCases: [{ id: 1, input: '', expectedOutput: '', domEvents: [{ selector: '#t2', type: 'click' }] }],
      },
      {
        id: 4,
        step: 4,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 모든 탭의 활성 표시를 먼저 초기화한 뒤 클릭한 탭을 활성화하도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the blank to reset all tabs before activating the clicked tab.',
        hint_ko: '목록의 각 요소를 순서대로 순회하며 콜백을 실행하는 메서드를 적어보세요.',
        hint_en: 'Use the iteration method that runs a callback for each item in the NodeList.',
        starterCode: '<div class="tabs"><button id="t1" class="tab active">One</button><button id="t2" class="tab">Two</button></div>',
        templateCode: `const tabs = document.querySelectorAll('.tab');
tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.${b('forEach')}((t) => t.classList.remove('active'));
    tab.classList.add('active');
  });
});`,
        targetCode: `const tabs = document.querySelectorAll('.tab');
tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
  });
});`,
        testCases: [{ id: 1, input: '', expectedOutput: '', domEvents: [{ selector: '#t2', type: 'click' }] }],
      },
      {
        id: 5,
        step: 5,
        type: 'typing',
        kind: 'standard',
        prompt_ko: '탭 클릭 시 data-panel 값과 같은 id를 가진 .panel만 active 클래스로 전환해보세요.',
        prompt_en: 'On tab click, switch active on tabs and activate only the .panel matching data-panel.',
        hint_ko: 'tabs와 panels 모두 active를 제거한 뒤 tab.dataset.panel로 대상 패널을 찾아 active를 추가하세요.',
        hint_en: 'Remove active from both tabs and panels, then activate the panel matching tab.dataset.panel.',
        starterCode: '<div class="tabs"><button id="t1" class="tab active" data-panel="p1">Tab 1</button><button id="t2" class="tab" data-panel="p2">Tab 2</button></div><div id="p1" class="panel active">Panel 1</div><div id="p2" class="panel">Panel 2</div>',
        targetCode: `const tabs = document.querySelectorAll('.tab');
const panels = document.querySelectorAll('.panel');
tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((t) => t.classList.remove('active'));
    panels.forEach((p) => p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(tab.dataset.panel).classList.add('active');
  });
});`,
        testCases: [{ id: 1, input: '', expectedOutput: '', domEvents: [{ selector: '#t2', type: 'click' }] }],
      },
      {
        id: 6,
        step: 6,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 새 탭을 선택할 때 기존에 열려 있던 패널이 닫히도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the blank so previously active panels are cleared when switching tabs.',
        hint_ko: '요소에서 특정 클래스를 지우는 메서드를 적어보세요.',
        hint_en: 'Use the classList method that deletes a class name.',
        starterCode: '<div class="tabs"><button id="t1" class="tab active" data-panel="p1">A</button><button id="t2" class="tab" data-panel="p2">B</button></div><div id="p1" class="panel active">Alpha</div><div id="p2" class="panel">Beta</div>',
        templateCode: `const tabs = document.querySelectorAll('.tab');
const panels = document.querySelectorAll('.panel');
tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((t) => t.classList.remove('active'));
    panels.forEach((p) => p.classList.${b('remove')}('active'));
    tab.classList.add('active');
    document.getElementById(tab.dataset.panel).classList.add('active');
  });
});`,
        targetCode: `const tabs = document.querySelectorAll('.tab');
const panels = document.querySelectorAll('.panel');
tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((t) => t.classList.remove('active'));
    panels.forEach((p) => p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(tab.dataset.panel).classList.add('active');
  });
});`,
        testCases: [{ id: 1, input: '', expectedOutput: '', domEvents: [{ selector: '#t2', type: 'click' }] }],
      },
      {
        id: 7,
        step: 7,
        type: 'typing',
        kind: 'standard',
        prompt_ko: '탭을 클릭할 때마다 활성 탭을 전환하고 총 전환 횟수를 #count에 표시해보세요.',
        prompt_en: 'Switch the active tab on click and display the total switch count in #count.',
        hint_ko: 'let count = 0을 선언해 탭 클릭마다 1씩 증가시키고 countEl.textContent를 갱신하세요.',
        hint_en: 'Declare let count = 0, increment it on each tab click, and update countEl.textContent.',
        starterCode: '<div class="tabs"><button id="t1" class="tab active">Day</button><button id="t2" class="tab">Week</button></div><p id="count">0</p>',
        targetCode: `const tabs = document.querySelectorAll('.tab');
const countEl = document.getElementById('count');
let count = 0;
tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
    count += 1;
    countEl.textContent = count;
  });
});`,
        testCases: [{ id: 1, input: '', expectedOutput: '', domEvents: [{ selector: '#t2', type: 'click' }, { selector: '#t1', type: 'click' }] }],
      },
      {
        id: 8,
        step: 8,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 클릭한 탭의 사용자 정의 데이터 값을 #info에 표시하도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the blank to display the clicked tab custom data attribute inside #info.',
        hint_ko: 'HTML의 data-* 속성 값을 JS 객체 형태로 읽는 속성을 떠올려보세요.',
        hint_en: 'Recall the element property used to read data-* attributes.',
        starterCode: '<div class="tabs"><button id="t1" class="tab active" data-info="Overview">One</button><button id="t2" class="tab" data-info="Pricing">Two</button></div><p id="info">Overview</p>',
        templateCode: `const tabs = document.querySelectorAll('.tab');
const info = document.getElementById('info');
tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
    info.textContent = tab.${b('dataset')}.info;
  });
});`,
        targetCode: `const tabs = document.querySelectorAll('.tab');
const info = document.getElementById('info');
tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
    info.textContent = tab.dataset.info;
  });
});`,
        testCases: [{ id: 1, input: '', expectedOutput: '', domEvents: [{ selector: '#t2', type: 'click' }] }],
      },
      {
        id: 9,
        step: 9,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 탭 클릭 시 해당하는 패널만 활성화되고 상태 문구가 갱신되도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the blanks so clicking a tab activates its matching panel and updates the badge.',
        hint_ko: '모든 패널을 선택하는 메서드와 id로 대상 패널을 찾는 메서드를 각각 채워보세요.',
        hint_en: 'Fill in the method to select all panels and the method to locate the target panel by id.',
        starterCode: '<div class="tabs"><button id="t1" class="tab active" data-panel="p1">All</button><button id="t2" class="tab" data-panel="p2">Saved</button></div><div id="p1" class="panel active">All items</div><div id="p2" class="panel">Saved items</div><span id="badge">All</span>',
        templateCode: `const tabs = document.querySelectorAll('.tab');
const panels = document.${b('querySelectorAll')}('.panel');
const badge = document.getElementById('badge');
tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((t) => t.classList.remove('active'));
    panels.forEach((p) => p.classList.remove('active'));
    tab.classList.add('active');
    document.${b('getElementById')}(tab.dataset.panel).classList.add('active');
    badge.textContent = tab.textContent;
  });
});`,
        targetCode: `const tabs = document.querySelectorAll('.tab');
const panels = document.querySelectorAll('.panel');
const badge = document.getElementById('badge');
tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((t) => t.classList.remove('active'));
    panels.forEach((p) => p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(tab.dataset.panel).classList.add('active');
    badge.textContent = tab.textContent;
  });
});`,
        testCases: [{ id: 1, input: '', expectedOutput: '', domEvents: [{ selector: '#t2', type: 'click' }] }],
      },
      {
        id: 10,
        step: 10,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko: '[틀린 곳 수정] 클릭한 탭만 활성화되고 기존 활성 탭은 해제되도록 틀린 곳을 수정해보세요.',
        prompt_en: '[Fix Bug] Fix the bug so only the clicked tab stays active and previous tabs are cleared.',
        hint_ko: '반복문 내부에서 어떤 변수의 클래스를 제거하고 있는지 확인해보세요.',
        hint_en: 'Check which variable has its active class removed inside the inner loop.',
        starterCode: '<div class="tabs"><button id="t1" class="tab active">One</button><button id="t2" class="tab">Two</button></div>',
        templateCode: `const tabs = document.querySelectorAll('.tab');
tabs.forEach((btn) => {
  btn.addEventListener('click', () => {
    tabs.forEach((one) => btn.classList.remove('active'));
    btn.classList.add('active');
  });
});`,
        targetCode: `const tabs = document.querySelectorAll('.tab');
tabs.forEach((btn) => {
  btn.addEventListener('click', () => {
    tabs.forEach((one) => one.classList.remove('active'));
    btn.classList.add('active');
  });
});`,
        testCases: [{ id: 1, input: '', expectedOutput: '', domEvents: [{ selector: '#t2', type: 'click' }] }],
      },
      {
        id: 11,
        step: 11,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko: '[틀린 곳 수정] 클릭한 탭과 연결된 패널만 화면에 표시되도록 틀린 곳을 수정해보세요.',
        prompt_en: '[Fix Bug] Fix the bug so only the panel matching the clicked tab becomes active.',
        hint_ko: '패널의 id와 선택한 대상 값을 비교하는 방향이 반대로 되어 있습니다.',
        hint_en: 'The comparison between each panel id and the target id is inverted.',
        starterCode: '<div class="tabs"><button id="t1" class="tab active" data-panel="p1">First</button><button id="t2" class="tab" data-panel="p2">Second</button></div><div id="p1" class="panel active">Box 1</div><div id="p2" class="panel">Box 2</div>',
        templateCode: `const tabs = document.querySelectorAll('.tab');
const panels = document.querySelectorAll('.panel');
tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const id = tab.dataset.panel;
    tabs.forEach((t) => t.classList.toggle('active', t === tab));
    panels.forEach((p) => p.classList.toggle('active', p.id !== id));
  });
});`,
        targetCode: `const tabs = document.querySelectorAll('.tab');
const panels = document.querySelectorAll('.panel');
tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const id = tab.dataset.panel;
    tabs.forEach((t) => t.classList.toggle('active', t === tab));
    panels.forEach((p) => p.classList.toggle('active', p.id === id));
  });
});`,
        testCases: [{ id: 1, input: '', expectedOutput: '', domEvents: [{ selector: '#t2', type: 'click' }] }],
      },
      {
        id: 12,
        step: 12,
        type: 'typing',
        kind: 'one_line',
        prompt_ko: '[한 줄 완성] 클릭한 탭을 활성화하기 전에 모든 탭의 활성 클래스를 제거하도록 빈 줄을 완성해보세요.',
        prompt_en: '[Complete Line] Complete the line to remove the active class from all tabs before activating the clicked one.',
        hint_ko: 'tabs 목록을 순회하며 각 요소 t에서 active 클래스를 제거하는 한 줄을 작성하세요.',
        hint_en: 'Iterate over tabs and remove the active class from each item t.',
        starterCode: '<div class="tabs"><button id="t1" class="tab active">A</button><button id="t2" class="tab">B</button></div>',
        templateCode: `const tabs = document.querySelectorAll('.tab');
tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    ${b("tabs.forEach((t) => t.classList.remove('active'));")}
    tab.classList.add('active');
  });
});`,
        targetCode: `const tabs = document.querySelectorAll('.tab');
tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
  });
});`,
        testCases: [{ id: 1, input: '', expectedOutput: '', domEvents: [{ selector: '#t2', type: 'click' }] }],
      },
      {
        id: 13,
        step: 13,
        type: 'typing',
        kind: 'one_line',
        prompt_ko: '[한 줄 완성] 클릭한 탭의 데이터 값에 해당하는 패널에 활성 클래스를 추가하도록 빈 줄을 완성해보세요.',
        prompt_en: '[Complete Line] Complete the line to add the active class to the panel matching the clicked tab.',
        hint_ko: 'id로 패널을 조회하는 메서드에 tab.dataset.panel을 전달하고 active를 추가하세요.',
        hint_en: 'Look up the panel using tab.dataset.panel and add the active class to it.',
        starterCode: '<div class="tabs"><button id="t1" class="tab active" data-panel="p1">A</button><button id="t2" class="tab" data-panel="p2">B</button></div><div id="p1" class="panel active">One</div><div id="p2" class="panel">Two</div>',
        templateCode: `const tabs = document.querySelectorAll('.tab');
const panels = document.querySelectorAll('.panel');
tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((t) => t.classList.remove('active'));
    panels.forEach((p) => p.classList.remove('active'));
    tab.classList.add('active');
    ${b("document.getElementById(tab.dataset.panel).classList.add('active');")}
  });
});`,
        targetCode: `const tabs = document.querySelectorAll('.tab');
const panels = document.querySelectorAll('.panel');
tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((t) => t.classList.remove('active'));
    panels.forEach((p) => p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(tab.dataset.panel).classList.add('active');
  });
});`,
        testCases: [{ id: 1, input: '', expectedOutput: '', domEvents: [{ selector: '#t2', type: 'click' }] }],
      },
      {
        id: 14,
        step: 14,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko: '[출력 결과 예측] 다음 코드를 실행했을 때 출력 결과를 골라보세요.',
        prompt_en: '[Predict Output] Choose the output produced by the following code.',
        hint_ko: '모든 탭을 비활성화한 뒤 지정한 인덱스 하나만 true로 바꾸는 흐름을 따라가세요.',
        hint_en: 'Trace how all entries are reset to false before setting the selected index to true.',
        targetCode: `const tabs = [true, false, false];
const pick = 2;
tabs.forEach((_, i) => {
  tabs[i] = i === pick;
});
console.log(tabs.join(','));`,
        choices: ['true,false,false', 'false,true,false', 'false,false,true', 'true,false,true'],
        correctChoiceIndex: 2,
        expectedOutput: 'false,false,true',
      },
      {
        id: 15,
        step: 15,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko: '[출력 결과 예측] 다음 코드를 실행했을 때 출력 결과를 골라보세요.',
        prompt_en: '[Predict Output] Choose the output produced by the following code.',
        hint_ko: '탭 전환 함수가 두 번 호출될 때 마지막 활성 탭과 누적 전환 횟수를 확인하세요.',
        hint_en: 'Track the final active tab name and total switch count after two calls.',
        targetCode: `const names = ['Home', 'Docs', 'Help'];
let active = 'Home';
let switches = 0;
function selectTab(idx) {
  active = names[idx];
  switches += 1;
}
selectTab(1);
selectTab(2);
console.log(active + ':' + switches);`,
        choices: ['Docs:1', 'Docs:2', 'Help:1', 'Help:2'],
        correctChoiceIndex: 3,
        expectedOutput: 'Help:2',
      },
    ],
  }),

  // ==========================================================================
  // Level 7 (15 Q): Accordion & Accessibility Attributes
  // ==========================================================================
  mkRound({
    roundNumber: 7,
    title_ko: '아코디언(Accordion)과 접근성 속성',
    title_en: 'Accordion & Accessibility Attributes',
    description_ko: '질문 버튼 클릭 시 다음 형제 패널을 펼치고 접으며 접근성 속성을 동기화하는 방법을 익힙니다.',
    description_en: 'Toggle sibling answer panels and synchronize aria-expanded attributes on accordion buttons.',
    questions: [
      {
        id: 1,
        step: 1,
        type: 'typing',
        kind: 'standard',
        prompt_ko: '#q1 버튼을 클릭하면 바로 다음 형제 요소의 open 클래스를 토글하도록 작성해보세요.',
        prompt_en: 'Toggle the open class on the next sibling element when #q1 is clicked.',
        hint_ko: 'btn.nextElementSibling으로 바로 아래 패널을 찾고 classList.toggle을 호출하세요.',
        hint_en: 'Access the answer panel with btn.nextElementSibling and call classList.toggle.',
        starterCode: '<button id="q1" class="acc-btn">What is DOM?</button><div id="a1" class="panel">Document Object Model</div>',
        targetCode: `const btn = document.getElementById('q1');
btn.addEventListener('click', () => {
  const panel = btn.nextElementSibling;
  panel.classList.toggle('open');
});`,
        testCases: [{ id: 1, input: '', expectedOutput: '', domEvents: [{ selector: '#q1', type: 'click' }] }],
      },
      {
        id: 2,
        step: 2,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 질문 버튼 바로 다음에 있는 답변 패널이 열리고 닫히도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the blank to toggle the answer panel immediately following the button.',
        hint_ko: '같은 부모 아래 바로 뒤에 위치한 형제 요소를 가리키는 속성을 적어보세요.',
        hint_en: 'Use the DOM property that points to the immediately following sibling element.',
        starterCode: '<button id="q1" class="acc-btn">Shipping time?</button><div id="a1" class="panel">2 business days</div>',
        templateCode: `const btn = document.getElementById('q1');
btn.addEventListener('click', () => {
  const panel = btn.${b('nextElementSibling')};
  panel.classList.toggle('open');
});`,
        targetCode: `const btn = document.getElementById('q1');
btn.addEventListener('click', () => {
  const panel = btn.nextElementSibling;
  panel.classList.toggle('open');
});`,
        testCases: [{ id: 1, input: '', expectedOutput: '', domEvents: [{ selector: '#q1', type: 'click' }] }],
      },
      {
        id: 3,
        step: 3,
        type: 'typing',
        kind: 'standard',
        prompt_ko: '#q1 클릭 시 다음 형제 패널의 open 클래스를 토글하고 버튼의 aria-expanded 속성을 상태에 맞게 갱신해보세요.',
        prompt_en: 'On #q1 click, toggle open on the next sibling panel and sync aria-expanded on the button.',
        hint_ko: 'toggle의 반환값(불리언)을 String으로 변환해 setAttribute로 aria-expanded에 저장하세요.',
        hint_en: 'Pass String(isOpen) to setAttribute for aria-expanded using the boolean returned by toggle.',
        starterCode: '<button id="q1" class="acc-btn" aria-expanded="false">Refund policy?</button><div id="a1" class="panel">Within 14 days</div>',
        targetCode: `const btn = document.getElementById('q1');
btn.addEventListener('click', () => {
  const isOpen = btn.nextElementSibling.classList.toggle('open');
  btn.setAttribute('aria-expanded', String(isOpen));
});`,
        testCases: [{ id: 1, input: '', expectedOutput: '', domEvents: [{ selector: '#q1', type: 'click' }] }],
      },
      {
        id: 4,
        step: 4,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 패널이 열렸을 때 버튼의 펼침 접근성 속성이 갱신되도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the blank to update the button accessibility attribute when toggled.',
        hint_ko: 'HTML 속성의 이름과 새 값을 지정하는 DOM 메서드를 적어보세요.',
        hint_en: 'Use the DOM method that writes an attribute name and value to an element.',
        starterCode: '<button id="q1" class="acc-btn" aria-expanded="false">Free trial?</button><div id="a1" class="panel">7 days free</div>',
        templateCode: `const btn = document.getElementById('q1');
btn.addEventListener('click', () => {
  const isOpen = btn.nextElementSibling.classList.toggle('open');
  btn.${b('setAttribute')}('aria-expanded', String(isOpen));
});`,
        targetCode: `const btn = document.getElementById('q1');
btn.addEventListener('click', () => {
  const isOpen = btn.nextElementSibling.classList.toggle('open');
  btn.setAttribute('aria-expanded', String(isOpen));
});`,
        testCases: [{ id: 1, input: '', expectedOutput: '', domEvents: [{ selector: '#q1', type: 'click' }] }],
      },
      {
        id: 5,
        step: 5,
        type: 'typing',
        kind: 'standard',
        prompt_ko: '여러 .acc-btn 질문 버튼이 각자 자신의 다음 형제 패널을 열고 닫으며 aria-expanded를 갱신하도록 작성해보세요.',
        prompt_en: 'Allow each .acc-btn to toggle its own sibling panel and update aria-expanded.',
        hint_ko: 'querySelectorAll과 forEach로 모든 질문 버튼에 동일한 클릭 이벤트 리스너를 등록하세요.',
        hint_en: 'Use querySelectorAll and forEach to bind the click handler to every accordion button.',
        starterCode: '<button id="q1" class="acc-btn" aria-expanded="false">Q1</button><div id="a1" class="panel">Answer 1</div><button id="q2" class="acc-btn" aria-expanded="false">Q2</button><div id="a2" class="panel">Answer 2</div>',
        targetCode: `const btns = document.querySelectorAll('.acc-btn');
btns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const isOpen = btn.nextElementSibling.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(isOpen));
  });
});`,
        testCases: [{ id: 1, input: '', expectedOutput: '', domEvents: [{ selector: '#q2', type: 'click' }] }],
      },
      {
        id: 6,
        step: 6,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 여러 질문 버튼 중 클릭한 항목의 패널이 열리고 닫히도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the blank so each clicked accordion button switches its panel state.',
        hint_ko: '클래스가 없으면 추가하고 있으면 제거하는 메서드를 적어보세요.',
        hint_en: 'Use the classList method that adds a class if absent or removes it if present.',
        starterCode: '<button id="q1" class="acc-btn" aria-expanded="false">Q1</button><div id="a1" class="panel">A1</div><button id="q2" class="acc-btn" aria-expanded="false">Q2</button><div id="a2" class="panel">A2</div>',
        templateCode: `const btns = document.querySelectorAll('.acc-btn');
btns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const isOpen = btn.nextElementSibling.classList.${b('toggle')}('open');
    btn.setAttribute('aria-expanded', String(isOpen));
  });
});`,
        targetCode: `const btns = document.querySelectorAll('.acc-btn');
btns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const isOpen = btn.nextElementSibling.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(isOpen));
  });
});`,
        testCases: [{ id: 1, input: '', expectedOutput: '', domEvents: [{ selector: '#q1', type: 'click' }, { selector: '#q2', type: 'click' }] }],
      },
      {
        id: 7,
        step: 7,
        type: 'typing',
        kind: 'standard',
        prompt_ko: '한 질문을 클릭하면 다른 모든 패널은 닫고 클릭한 질문의 패널만 열리며 aria-expanded를 동기화해보세요.',
        prompt_en: 'Close all other panels when one accordion button is clicked, opening only the clicked item.',
        hint_ko: '모든 버튼과 패널을 초기화한 뒤 클릭한 버튼의 다음 형제에 open을 추가하고 aria-expanded를 true로 바꾸세요.',
        hint_en: 'Reset every button and sibling panel first, then open the clicked button panel and set aria-expanded to true.',
        starterCode: '<button id="q1" class="acc-btn" aria-expanded="true">Q1</button><div id="a1" class="panel open">A1</div><button id="q2" class="acc-btn" aria-expanded="false">Q2</button><div id="a2" class="panel">A2</div>',
        targetCode: `const btns = document.querySelectorAll('.acc-btn');
btns.forEach((btn) => {
  btn.addEventListener('click', () => {
    btns.forEach((b) => {
      b.nextElementSibling.classList.remove('open');
      b.setAttribute('aria-expanded', 'false');
    });
    btn.nextElementSibling.classList.add('open');
    btn.setAttribute('aria-expanded', 'true');
  });
});`,
        testCases: [{ id: 1, input: '', expectedOutput: '', domEvents: [{ selector: '#q2', type: 'click' }] }],
      },
      {
        id: 8,
        step: 8,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 버튼의 현재 펼침 속성 값을 읽어 상태 문구를 전환하도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the blank to read the current expanded attribute and update the status text.',
        hint_ko: '요소의 HTML 속성 값을 문자열로 읽어오는 메서드를 적어보세요.',
        hint_en: 'Use the DOM method that reads an attribute value from an element.',
        starterCode: '<button id="q1" class="acc-btn" aria-expanded="false">Details</button><div id="a1" class="panel">More info</div><p id="state">Closed</p>',
        templateCode: `const btn = document.getElementById('q1');
const state = document.getElementById('state');
btn.addEventListener('click', () => {
  const wasOpen = btn.${b('getAttribute')}('aria-expanded') === 'true';
  btn.nextElementSibling.classList.toggle('open', !wasOpen);
  btn.setAttribute('aria-expanded', String(!wasOpen));
  state.textContent = wasOpen ? 'Closed' : 'Open';
});`,
        targetCode: `const btn = document.getElementById('q1');
const state = document.getElementById('state');
btn.addEventListener('click', () => {
  const wasOpen = btn.getAttribute('aria-expanded') === 'true';
  btn.nextElementSibling.classList.toggle('open', !wasOpen);
  btn.setAttribute('aria-expanded', String(!wasOpen));
  state.textContent = wasOpen ? 'Closed' : 'Open';
});`,
        testCases: [{ id: 1, input: '', expectedOutput: '', domEvents: [{ selector: '#q1', type: 'click' }] }],
      },
      {
        id: 9,
        step: 9,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 클릭한 질문의 답변 패널을 열고 버튼의 강조 표시와 접근성 속성을 함께 갱신하도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the blanks so clicking a question toggles its panel, button highlight, and accessibility state.',
        hint_ko: '바로 다음 형제 요소를 찾는 속성과 HTML 속성을 설정하는 메서드를 각각 채워보세요.',
        hint_en: 'Fill in the sibling property and the method for updating the HTML attribute.',
        starterCode: '<button id="q1" class="acc-btn" aria-expanded="false">Q1</button><div id="a1" class="panel">A1</div><button id="q2" class="acc-btn" aria-expanded="false">Q2</button><div id="a2" class="panel">A2</div>',
        templateCode: `const btns = document.querySelectorAll('.acc-btn');
btns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const isOpen = btn.${b('nextElementSibling')}.classList.toggle('open');
    btn.classList.toggle('active', isOpen);
    btn.${b('setAttribute')}('aria-expanded', String(isOpen));
  });
});`,
        targetCode: `const btns = document.querySelectorAll('.acc-btn');
btns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const isOpen = btn.nextElementSibling.classList.toggle('open');
    btn.classList.toggle('active', isOpen);
    btn.setAttribute('aria-expanded', String(isOpen));
  });
});`,
        testCases: [{ id: 1, input: '', expectedOutput: '', domEvents: [{ selector: '#q1', type: 'click' }] }],
      },
      {
        id: 10,
        step: 10,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko: '[틀린 곳 수정] 패널이 열릴 때 버튼의 접근성 속성이 올바르게 기록되도록 틀린 곳을 수정해보세요.',
        prompt_en: '[Fix Bug] Fix the bug so the button accessibility attribute is updated when the panel toggles.',
        hint_ko: '속성을 읽는 메서드가 아니라 값을 저장하는 메서드를 호출해야 합니다.',
        hint_en: 'You need the method that writes an attribute value rather than reading it.',
        starterCode: '<button id="q1" class="acc-btn" aria-expanded="false">FAQ</button><div id="a1" class="panel">Answer</div>',
        templateCode: `const btn = document.getElementById('q1');
btn.addEventListener('click', () => {
  const open = btn.nextElementSibling.classList.toggle('open');
  btn.getAttribute('aria-expanded', String(open));
});`,
        targetCode: `const btn = document.getElementById('q1');
btn.addEventListener('click', () => {
  const open = btn.nextElementSibling.classList.toggle('open');
  btn.setAttribute('aria-expanded', String(open));
});`,
        testCases: [{ id: 1, input: '', expectedOutput: '', domEvents: [{ selector: '#q1', type: 'click' }] }],
      },
      {
        id: 11,
        step: 11,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko: '[틀린 곳 수정] 답변 패널이 열렸을 때 접근성 속성도 열림 상태로 일치하도록 틀린 곳을 수정해보세요.',
        prompt_en: '[Fix Bug] Fix the bug so the expanded attribute matches the panel open state.',
        hint_ko: '열림과 닫힘에 대응하는 두 문자열의 위치가 서로 뒤바뀌어 있습니다.',
        hint_en: 'The two string values for the open and closed states are swapped.',
        starterCode: '<button id="q1" class="acc-btn" aria-expanded="false">Help</button><div id="a1" class="panel">Guide</div>',
        templateCode: `const btn = document.getElementById('q1');
btn.addEventListener('click', () => {
  const open = btn.nextElementSibling.classList.toggle('open');
  btn.setAttribute('aria-expanded', open ? 'false' : 'true');
});`,
        targetCode: `const btn = document.getElementById('q1');
btn.addEventListener('click', () => {
  const open = btn.nextElementSibling.classList.toggle('open');
  btn.setAttribute('aria-expanded', open ? 'true' : 'false');
});`,
        testCases: [{ id: 1, input: '', expectedOutput: '', domEvents: [{ selector: '#q1', type: 'click' }] }],
      },
      {
        id: 12,
        step: 12,
        type: 'typing',
        kind: 'one_line',
        prompt_ko: '[한 줄 완성] 클릭한 질문 버튼 바로 다음 형제 패널을 변수에 담도록 빈 줄을 완성해보세요.',
        prompt_en: '[Complete Line] Complete the line to store the button next sibling panel in a constant named panel.',
        hint_ko: 'btn의 다음 형제 요소를 읽어 const panel에 대입하는 한 줄을 작성하세요.',
        hint_en: 'Assign btn.nextElementSibling to const panel.',
        starterCode: '<button id="q1" class="acc-btn" aria-expanded="false">Q1</button><div id="a1" class="panel">A1</div>',
        templateCode: `const btn = document.getElementById('q1');
btn.addEventListener('click', () => {
  ${b('const panel = btn.nextElementSibling;')}
  const isOpen = panel.classList.toggle('open');
  btn.setAttribute('aria-expanded', String(isOpen));
});`,
        targetCode: `const btn = document.getElementById('q1');
btn.addEventListener('click', () => {
  const panel = btn.nextElementSibling;
  const isOpen = panel.classList.toggle('open');
  btn.setAttribute('aria-expanded', String(isOpen));
});`,
        testCases: [{ id: 1, input: '', expectedOutput: '', domEvents: [{ selector: '#q1', type: 'click' }] }],
      },
      {
        id: 13,
        step: 13,
        type: 'typing',
        kind: 'one_line',
        prompt_ko: '[한 줄 완성] 패널의 열림 여부에 맞춰 버튼의 접근성 속성을 갱신하도록 빈 줄을 완성해보세요.',
        prompt_en: '[Complete Line] Complete the line to update aria-expanded on the button using isOpen.',
        hint_ko: 'btn의 aria-expanded 속성에 String(isOpen)을 설정하는 한 줄을 작성하세요.',
        hint_en: 'Call setAttribute on btn with aria-expanded and String(isOpen).',
        starterCode: '<button id="q1" class="acc-btn" aria-expanded="false">Q1</button><div id="a1" class="panel">A1</div>',
        templateCode: `const btn = document.getElementById('q1');
btn.addEventListener('click', () => {
  const isOpen = btn.nextElementSibling.classList.toggle('open');
  ${b("btn.setAttribute('aria-expanded', String(isOpen));")}
});`,
        targetCode: `const btn = document.getElementById('q1');
btn.addEventListener('click', () => {
  const isOpen = btn.nextElementSibling.classList.toggle('open');
  btn.setAttribute('aria-expanded', String(isOpen));
});`,
        testCases: [{ id: 1, input: '', expectedOutput: '', domEvents: [{ selector: '#q1', type: 'click' }] }],
      },
      {
        id: 14,
        step: 14,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko: '[출력 결과 예측] 다음 코드를 실행했을 때 출력 결과를 골라보세요.',
        prompt_en: '[Predict Output] Choose the output produced by the following code.',
        hint_ko: 'toggle 함수를 세 번 호출했을 때 open 값과 문자열 변환 결과를 순서대로 추적하세요.',
        hint_en: 'Trace the open boolean after three toggle calls and its string value.',
        targetCode: `let open = false;
function toggleAcc() {
  open = !open;
  return String(open);
}
toggleAcc();
toggleAcc();
const aria = toggleAcc();
console.log(aria);`,
        choices: ['false', 'true', 'open', 'closed'],
        correctChoiceIndex: 1,
        expectedOutput: 'true',
      },
      {
        id: 15,
        step: 15,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko: '[출력 결과 예측] 다음 코드를 실행했을 때 출력 결과를 골라보세요.',
        prompt_en: '[Predict Output] Choose the output produced by the following code.',
        hint_ko: '한 항목을 열 때 나머지를 모두 닫는 단독 아코디언의 최종 상태를 확인하세요.',
        hint_en: 'Check the final open states when opening one item closes all others.',
        targetCode: `const panels = [false, false, false];
function openOnly(idx) {
  panels.forEach((_, i) => {
    panels[i] = i === idx;
  });
}
openOnly(0);
openOnly(2);
const count = panels.filter(Boolean).length;
console.log(count + ':' + panels[2]);`,
        choices: ['1:false', '1:true', '2:true', '2:false'],
        correctChoiceIndex: 1,
        expectedOutput: '1:true',
      },
    ],
  }),

  // ==========================================================================
  // Level 8 (15 Q): Modal Open/Close & Keyboard Events
  // ==========================================================================
  mkRound({
    roundNumber: 8,
    title_ko: '모달(Modal) 열기·닫기와 키보드 이벤트',
    title_en: 'Modal Open/Close & Keyboard Events',
    description_ko: '모달 창을 버튼과 배경 클릭, Escape 키보드 이벤트로 열고 닫는 인터랙션을 구현합니다.',
    description_en: 'Open and close modal dialogs using buttons, backdrop clicks, and the Escape key.',
    questions: [
      {
        id: 1,
        step: 1,
        type: 'typing',
        kind: 'standard',
        prompt_ko: '#open-btn 클릭 시 #modal의 hidden 클래스를 제거하고, #close-btn 클릭 시 hidden 클래스를 추가해보세요.',
        prompt_en: 'Remove hidden from #modal when #open-btn is clicked, and add hidden when #close-btn is clicked.',
        hint_ko: '열기 버튼에는 classList.remove, 닫기 버튼에는 classList.add를 연결하세요.',
        hint_en: 'Connect classList.remove to the open button and classList.add to the close button.',
        starterCode: '<button id="open-btn">Open</button><div id="modal" class="modal hidden"><div id="modal-box" class="modal-box"><p>Hello</p><button id="close-btn">Close</button></div></div>',
        targetCode: `const modal = document.getElementById('modal');
const openBtn = document.getElementById('open-btn');
const closeBtn = document.getElementById('close-btn');
openBtn.addEventListener('click', () => {
  modal.classList.remove('hidden');
});
closeBtn.addEventListener('click', () => {
  modal.classList.add('hidden');
});`,
        testCases: [{ id: 1, input: '', expectedOutput: '', domEvents: [{ selector: '#open-btn', type: 'click' }, { selector: '#close-btn', type: 'click' }] }],
      },
      {
        id: 2,
        step: 2,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 열기 버튼을 클릭했을 때 숨겨진 모달이 화면에 나타나도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the blank so clicking the open button reveals the hidden modal.',
        hint_ko: '요소에서 숨김 클래스를 없애는 메서드를 적어보세요.',
        hint_en: 'Use the classList method that deletes the hidden class.',
        starterCode: '<button id="open-btn">Open</button><div id="modal" class="modal hidden"><div class="modal-box"><p>Alert</p></div></div>',
        templateCode: `const modal = document.getElementById('modal');
const openBtn = document.getElementById('open-btn');
openBtn.addEventListener('click', () => {
  modal.classList.${b('remove')}('hidden');
});`,
        targetCode: `const modal = document.getElementById('modal');
const openBtn = document.getElementById('open-btn');
openBtn.addEventListener('click', () => {
  modal.classList.remove('hidden');
});`,
        testCases: [{ id: 1, input: '', expectedOutput: '', domEvents: [{ selector: '#open-btn', type: 'click' }] }],
      },
      {
        id: 3,
        step: 3,
        type: 'typing',
        kind: 'standard',
        prompt_ko: '#modal 배경 영역을 직접 클릭했을 때만 모달이 닫히도록(hidden 추가) 작성해보세요.',
        prompt_en: 'Close #modal by adding hidden only when the backdrop itself is clicked.',
        hint_ko: 'modal 클릭 리스너에서 e.target이 modal과 같을 때만 hidden 클래스를 추가하세요.',
        hint_en: 'Inside the modal click listener, add hidden only when e.target equals modal.',
        starterCode: '<button id="open-btn">Open</button><div id="modal" class="modal"><div id="modal-box" class="modal-box"><p>Content</p></div></div>',
        targetCode: `const modal = document.getElementById('modal');
modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    modal.classList.add('hidden');
  }
});`,
        testCases: [{ id: 1, input: '', expectedOutput: '', domEvents: [{ selector: '#modal-box', type: 'click' }, { selector: '#modal', type: 'click' }] }],
      },
      {
        id: 4,
        step: 4,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 모달 내부 상자가 아닌 바깥 배경을 클릭했을 때만 닫히도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the blank so the modal closes only when clicking the outer backdrop.',
        hint_ko: '실제로 클릭이 발생한 가장 안쪽 요소를 가리키는 이벤트 속성을 적어보세요.',
        hint_en: 'Use the event property referencing the exact element that was clicked.',
        starterCode: '<div id="modal" class="modal"><div id="modal-box" class="modal-box"><p>Dialog</p></div></div>',
        templateCode: `const modal = document.getElementById('modal');
modal.addEventListener('click', (e) => {
  if (e.${b('target')} === modal) {
    modal.classList.add('hidden');
  }
});`,
        targetCode: `const modal = document.getElementById('modal');
modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    modal.classList.add('hidden');
  }
});`,
        testCases: [{ id: 1, input: '', expectedOutput: '', domEvents: [{ selector: '#modal', type: 'click' }] }],
      },
      {
        id: 5,
        step: 5,
        type: 'typing',
        kind: 'standard',
        prompt_ko: '#open-btn으로 모달을 열고, 문서에서 Escape 키를 누르면 모달이 닫히도록 작성해보세요.',
        prompt_en: 'Open #modal with #open-btn and close it when the Escape key is pressed on document.',
        hint_ko: "document에 keydown 이벤트를 등록하고 e.key === 'Escape'일 때 hidden 클래스를 추가하세요.",
        hint_en: "Listen for keydown on document and add hidden when e.key === 'Escape'.",
        starterCode: '<button id="open-btn">Open</button><div id="modal" class="modal hidden"><div class="modal-box"><p>Press Esc</p></div></div>',
        targetCode: `const modal = document.getElementById('modal');
document.getElementById('open-btn').addEventListener('click', () => {
  modal.classList.remove('hidden');
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    modal.classList.add('hidden');
  }
});`,
        testCases: [{ id: 1, input: '', expectedOutput: '', domEvents: [{ selector: '#open-btn', type: 'click' }, { type: 'keydown', key: 'Escape' }] }],
      },
      {
        id: 6,
        step: 6,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 키보드를 눌렀을 때 모달이 닫히도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the blank to listen for key presses that close the modal.',
        hint_ko: '키보드 키가 눌리는 순간 발생하는 이벤트 이름을 적어보세요.',
        hint_en: 'Enter the keyboard event name fired when a key is pressed.',
        starterCode: '<div id="modal" class="modal"><div class="modal-box"><p>Popup</p></div></div>',
        templateCode: `const modal = document.getElementById('modal');
document.addEventListener('${b('keydown')}', (e) => {
  if (e.key === 'Escape') {
    modal.classList.add('hidden');
  }
});`,
        targetCode: `const modal = document.getElementById('modal');
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    modal.classList.add('hidden');
  }
});`,
        testCases: [{ id: 1, input: '', expectedOutput: '', domEvents: [{ type: 'keydown', key: 'Escape' }] }],
      },
      {
        id: 7,
        step: 7,
        type: 'typing',
        kind: 'standard',
        prompt_ko: '모달을 열면 #status를 Open으로, 닫기 버튼이나 Escape 키로 닫으면 Closed로 바꾸도록 작성해보세요.',
        prompt_en: 'Set #status to Open when opening #modal, and to Closed when closed via button or Escape.',
        hint_ko: '닫기 동작을 함수로 묶거나 두 이벤트에서 모두 hidden 추가와 status.textContent 변경을 수행하세요.',
        hint_en: 'Add hidden and set status.textContent to Closed in both the close button and Escape handlers.',
        starterCode: '<button id="open-btn">Open</button><span id="status">Closed</span><div id="modal" class="modal hidden"><div class="modal-box"><button id="close-btn">X</button></div></div>',
        targetCode: `const modal = document.getElementById('modal');
const status = document.getElementById('status');
function closeModal() {
  modal.classList.add('hidden');
  status.textContent = 'Closed';
}
document.getElementById('open-btn').addEventListener('click', () => {
  modal.classList.remove('hidden');
  status.textContent = 'Open';
});
document.getElementById('close-btn').addEventListener('click', closeModal);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});`,
        testCases: [{ id: 1, input: '', expectedOutput: '', domEvents: [{ selector: '#open-btn', type: 'click' }, { type: 'keydown', key: 'Escape' }] }],
      },
      {
        id: 8,
        step: 8,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 눌린 키의 이름을 확인해 모달을 닫고 상태 문구를 바꾸도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the blank to inspect the pressed key name and close the modal.',
        hint_ko: '키보드 이벤트 객체에서 눌린 키 문자열을 담고 있는 속성을 적어보세요.',
        hint_en: 'Use the keyboard event property that holds the pressed key name.',
        starterCode: '<span id="status">Open</span><div id="modal" class="modal"><div class="modal-box"><p>Modal</p></div></div>',
        templateCode: `const modal = document.getElementById('modal');
const status = document.getElementById('status');
document.addEventListener('keydown', (e) => {
  if (e.${b('key')} === 'Escape') {
    modal.classList.add('hidden');
    status.textContent = 'Closed';
  }
});`,
        targetCode: `const modal = document.getElementById('modal');
const status = document.getElementById('status');
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    modal.classList.add('hidden');
    status.textContent = 'Closed';
  }
});`,
        testCases: [{ id: 1, input: '', expectedOutput: '', domEvents: [{ type: 'keydown', key: 'Escape' }] }],
      },
      {
        id: 9,
        step: 9,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 열기 버튼, 배경 클릭, 키보드 닫기 동작이 모두 작동하도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the blanks so opening, backdrop clicks, and keyboard closing all work.',
        hint_ko: '숨김 클래스 제거, 클릭 대상 확인, 키보드 이벤트 이름을 순서에 맞게 채워보세요.',
        hint_en: 'Fill in removing the class, checking the event target, and the keyboard event type.',
        starterCode: '<button id="open-btn">Open</button><div id="modal" class="modal hidden"><div id="modal-box" class="modal-box"><p>Info</p></div></div>',
        templateCode: `const modal = document.getElementById('modal');
document.getElementById('open-btn').addEventListener('click', () => {
  modal.classList.${b('remove')}('hidden');
});
modal.addEventListener('click', (e) => {
  if (e.${b('target')} === modal) modal.classList.add('hidden');
});
document.addEventListener('${b('keydown')}', (e) => {
  if (e.key === 'Escape') modal.classList.add('hidden');
});`,
        targetCode: `const modal = document.getElementById('modal');
document.getElementById('open-btn').addEventListener('click', () => {
  modal.classList.remove('hidden');
});
modal.addEventListener('click', (e) => {
  if (e.target === modal) modal.classList.add('hidden');
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') modal.classList.add('hidden');
});`,
        testCases: [{ id: 1, input: '', expectedOutput: '', domEvents: [{ selector: '#open-btn', type: 'click' }, { type: 'keydown', key: 'Escape' }] }],
      },
      {
        id: 10,
        step: 10,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko: '[틀린 곳 수정] 지정된 닫기 키를 눌렀을 때만 모달이 닫히도록 틀린 곳을 수정해보세요.',
        prompt_en: '[Fix Bug] Fix the bug so the modal closes only when the Escape key is pressed.',
        hint_ko: '눌린 키를 비교하는 조건이 반대로 작성되어 있습니다.',
        hint_en: 'The condition checking the pressed key is inverted.',
        starterCode: '<button id="open-btn">Open</button><div id="modal" class="modal hidden"><div class="modal-box"><p>Dialog</p></div></div>',
        templateCode: `const modal = document.getElementById('modal');
document.getElementById('open-btn').addEventListener('click', () => {
  modal.classList.remove('hidden');
});
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') {
    modal.classList.add('hidden');
  }
});`,
        targetCode: `const modal = document.getElementById('modal');
document.getElementById('open-btn').addEventListener('click', () => {
  modal.classList.remove('hidden');
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    modal.classList.add('hidden');
  }
});`,
        testCases: [{ id: 1, input: '', expectedOutput: '', domEvents: [{ selector: '#open-btn', type: 'click' }, { type: 'keydown', key: 'Escape' }] }],
      },
      {
        id: 11,
        step: 11,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko: '[틀린 곳 수정] 모달 안쪽을 눌렀을 때는 유지되고 바깥 배경을 눌렀을 때만 닫히도록 틀린 곳을 수정해보세요.',
        prompt_en: '[Fix Bug] Fix the bug so clicking inside the dialog keeps it open while clicking the backdrop closes it.',
        hint_ko: '클릭된 요소와 배경 요소가 일치할 때 닫히도록 조건을 확인해보세요.',
        hint_en: 'Check the comparison so it closes only when the clicked target equals modal.',
        starterCode: '<button id="open-btn">Open</button><div id="modal" class="modal hidden"><div id="modal-box" class="modal-box"><p>Box</p></div></div>',
        templateCode: `const modal = document.getElementById('modal');
document.getElementById('open-btn').addEventListener('click', () => {
  modal.classList.remove('hidden');
});
modal.addEventListener('click', (e) => {
  if (e.target !== modal) {
    modal.classList.add('hidden');
  }
});`,
        targetCode: `const modal = document.getElementById('modal');
document.getElementById('open-btn').addEventListener('click', () => {
  modal.classList.remove('hidden');
});
modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    modal.classList.add('hidden');
  }
});`,
        testCases: [{ id: 1, input: '', expectedOutput: '', domEvents: [{ selector: '#open-btn', type: 'click' }, { selector: '#modal-box', type: 'click' }] }],
      },
      {
        id: 12,
        step: 12,
        type: 'typing',
        kind: 'one_line',
        prompt_ko: '[한 줄 완성] 배경을 직접 클릭했을 때만 모달을 숨기도록 빈 줄을 완성해보세요.',
        prompt_en: '[Complete Line] Complete the line to hide the modal only when the backdrop itself is clicked.',
        hint_ko: 'e.target이 modal과 같으면 modal에 hidden 클래스를 추가하는 한 줄 조건문을 작성하세요.',
        hint_en: 'Write a one-line if statement checking e.target === modal to add hidden.',
        starterCode: '<div id="modal" class="modal"><div id="modal-box" class="modal-box"><p>Hi</p></div></div>',
        templateCode: `const modal = document.getElementById('modal');
modal.addEventListener('click', (e) => {
  ${b("if (e.target === modal) modal.classList.add('hidden');")}
});`,
        targetCode: `const modal = document.getElementById('modal');
modal.addEventListener('click', (e) => {
  if (e.target === modal) modal.classList.add('hidden');
});`,
        testCases: [{ id: 1, input: '', expectedOutput: '', domEvents: [{ selector: '#modal', type: 'click' }] }],
      },
      {
        id: 13,
        step: 13,
        type: 'typing',
        kind: 'one_line',
        prompt_ko: '[한 줄 완성] 닫기 키 입력을 감지해 모달을 숨기도록 빈 줄을 완성해보세요.',
        prompt_en: '[Complete Line] Complete the line to hide the modal when the Escape key is pressed.',
        hint_ko: "e.key가 'Escape'일 때 modal에 hidden 클래스를 추가하는 한 줄 조건문을 작성하세요.",
        hint_en: "Write a one-line if statement checking e.key === 'Escape' to add hidden.",
        starterCode: '<div id="modal" class="modal"><div class="modal-box"><p>Hi</p></div></div>',
        templateCode: `const modal = document.getElementById('modal');
document.addEventListener('keydown', (e) => {
  ${b("if (e.key === 'Escape') modal.classList.add('hidden');")}
});`,
        targetCode: `const modal = document.getElementById('modal');
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') modal.classList.add('hidden');
});`,
        testCases: [{ id: 1, input: '', expectedOutput: '', domEvents: [{ type: 'keydown', key: 'Escape' }] }],
      },
      {
        id: 14,
        step: 14,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko: '[출력 결과 예측] 다음 코드를 실행했을 때 출력 결과를 골라보세요.',
        prompt_en: '[Predict Output] Choose the output produced by the following code.',
        hint_ko: 'Enter 키는 모달을 닫지 않고 Escape 키만 hidden 상태를 true로 바꿉니다.',
        hint_en: 'Only Escape sets hidden to true; Enter leaves it unchanged.',
        targetCode: `let hidden = true;
hidden = false;
const keys = ['Enter', 'Space', 'Escape'];
keys.forEach((k) => {
  if (k === 'Escape') hidden = true;
});
console.log(hidden);`,
        choices: ['true', 'false', 'Escape', 'Enter'],
        correctChoiceIndex: 0,
        expectedOutput: 'true',
      },
      {
        id: 15,
        step: 15,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko: '[출력 결과 예측] 다음 코드를 실행했을 때 출력 결과를 골라보세요.',
        prompt_en: '[Predict Output] Choose the output produced by the following code.',
        hint_ko: 'box 클릭은 무시되고 modal 클릭만 상태를 닫힘으로 바꿉니다.',
        hint_en: 'Clicking box is ignored while clicking modal closes the dialog.',
        targetCode: `let open = false;
let opens = 0;
function show() { open = true; opens += 1; }
function onClick(target) {
  if (target === 'modal') open = false;
}
show();
onClick('box');
show();
onClick('modal');
console.log(opens + ':' + open);`,
        choices: ['1:false', '2:true', '2:false', '1:true'],
        correctChoiceIndex: 2,
        expectedOutput: '2:false',
      },
    ],
  }),

  // ==========================================================================
  // Level 9 (15 Q): Dropdown Menu & Outside Click Close (Dropdown Only)
  // ==========================================================================
  mkRound({
    roundNumber: 9,
    title_ko: '드롭다운 메뉴와 외부 클릭 닫기',
    title_en: 'Dropdown Menu & Outside Click Close',
    description_ko: '이벤트 전파를 제어하고 요소 포함 여부를 판별해 드롭다운 메뉴를 외부 클릭으로 닫습니다.',
    description_en: 'Control event propagation and check element containment to close dropdown menus on outside clicks.',
    questions: [
      {
        id: 1,
        step: 1,
        type: 'typing',
        kind: 'standard',
        prompt_ko: '#menu-btn 클릭 시 이벤트 전파를 막고 #menu의 hidden 클래스를 토글하도록 작성해보세요.',
        prompt_en: 'Stop event propagation on #menu-btn click and toggle hidden on #menu.',
        hint_ko: '클릭 리스너에서 e.stopPropagation()을 먼저 호출한 뒤 menu.classList.toggle을 실행하세요.',
        hint_en: 'Call e.stopPropagation() first inside the click listener, then toggle hidden on menu.',
        starterCode: '<div id="dropdown" class="dropdown"><button id="menu-btn">Profile</button><ul id="menu" class="menu hidden"><li>Settings</li><li>Logout</li></ul></div>',
        targetCode: `const btn = document.getElementById('menu-btn');
const menu = document.getElementById('menu');
btn.addEventListener('click', (e) => {
  e.stopPropagation();
  menu.classList.toggle('hidden');
});`,
        testCases: [{ id: 1, input: '', expectedOutput: '', domEvents: [{ selector: '#menu-btn', type: 'click' }] }],
      },
      {
        id: 2,
        step: 2,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 메뉴 버튼 클릭이 문서 전체로 퍼지지 않도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the blank so the button click does not bubble up to the document.',
        hint_ko: '이벤트 버블링 전파를 중단하는 이벤트 메서드를 적어보세요.',
        hint_en: 'Use the event method that stops bubbling to parent elements.',
        starterCode: '<div id="dropdown" class="dropdown"><button id="menu-btn">Account</button><ul id="menu" class="menu hidden"><li>Profile</li></ul></div>',
        templateCode: `const btn = document.getElementById('menu-btn');
const menu = document.getElementById('menu');
btn.addEventListener('click', (e) => {
  e.${b('stopPropagation')}();
  menu.classList.toggle('hidden');
});
document.addEventListener('click', () => {
  menu.classList.add('hidden');
});`,
        targetCode: `const btn = document.getElementById('menu-btn');
const menu = document.getElementById('menu');
btn.addEventListener('click', (e) => {
  e.stopPropagation();
  menu.classList.toggle('hidden');
});
document.addEventListener('click', () => {
  menu.classList.add('hidden');
});`,
        testCases: [{ id: 1, input: '', expectedOutput: '', domEvents: [{ selector: '#menu-btn', type: 'click' }] }],
      },
      {
        id: 3,
        step: 3,
        type: 'typing',
        kind: 'standard',
        prompt_ko: '#menu-btn으로 드롭다운을 열고 닫되, 문서의 바깥 영역을 클릭하면 #menu가 닫히도록 작성해보세요.',
        prompt_en: 'Toggle #menu with #menu-btn and close #menu when clicking outside on document.',
        hint_ko: '버튼 클릭에서는 전파를 막고 토글하며, document 클릭에서는 hidden 클래스를 추가하세요.',
        hint_en: 'Stop propagation and toggle on button click, and add hidden in a document click listener.',
        starterCode: '<div id="dropdown" class="dropdown"><button id="menu-btn">Menu</button><ul id="menu" class="menu hidden"><li>Edit</li><li>Share</li></ul></div>',
        targetCode: `const btn = document.getElementById('menu-btn');
const menu = document.getElementById('menu');
btn.addEventListener('click', (e) => {
  e.stopPropagation();
  menu.classList.toggle('hidden');
});
document.addEventListener('click', () => {
  menu.classList.add('hidden');
});`,
        testCases: [{ id: 1, input: '', expectedOutput: '', domEvents: [{ selector: '#menu-btn', type: 'click' }, { type: 'click' }] }],
      },
      {
        id: 4,
        step: 4,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 메뉴 버튼을 누를 때마다 드롭다운이 열리고 닫히도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the blank so clicking the button alternates opening and closing the menu.',
        hint_ko: '숨김 클래스를 번갈아 붙였다 떼는 메서드를 적어보세요.',
        hint_en: 'Use the classList method that switches a class on and off.',
        starterCode: '<div id="dropdown" class="dropdown"><button id="menu-btn">Options</button><ul id="menu" class="menu hidden"><li>Copy</li></ul></div>',
        templateCode: `const btn = document.getElementById('menu-btn');
const menu = document.getElementById('menu');
btn.addEventListener('click', (e) => {
  e.stopPropagation();
  menu.classList.${b('toggle')}('hidden');
});
document.addEventListener('click', () => {
  menu.classList.add('hidden');
});`,
        targetCode: `const btn = document.getElementById('menu-btn');
const menu = document.getElementById('menu');
btn.addEventListener('click', (e) => {
  e.stopPropagation();
  menu.classList.toggle('hidden');
});
document.addEventListener('click', () => {
  menu.classList.add('hidden');
});`,
        testCases: [{ id: 1, input: '', expectedOutput: '', domEvents: [{ selector: '#menu-btn', type: 'click' }] }],
      },
      {
        id: 5,
        step: 5,
        type: 'typing',
        kind: 'standard',
        prompt_ko: '#dropdown 바깥을 클릭했을 때만 #menu를 닫도록 contains 검사를 사용해 작성해보세요.',
        prompt_en: 'Use containment checking so #menu closes only when clicking outside #dropdown.',
        hint_ko: 'document 클릭 리스너에서 !dropdown.contains(e.target)일 때 hidden을 추가하세요.',
        hint_en: 'In a document click listener, add hidden when !dropdown.contains(e.target).',
        starterCode: '<div id="dropdown" class="dropdown"><button id="menu-btn">More</button><ul id="menu" class="menu hidden"><li id="item1">Help</li></ul></div>',
        targetCode: `const dropdown = document.getElementById('dropdown');
const btn = document.getElementById('menu-btn');
const menu = document.getElementById('menu');
btn.addEventListener('click', () => {
  menu.classList.toggle('hidden');
});
document.addEventListener('click', (e) => {
  if (!dropdown.contains(e.target)) {
    menu.classList.add('hidden');
  }
});`,
        testCases: [{ id: 1, input: '', expectedOutput: '', domEvents: [{ selector: '#menu-btn', type: 'click' }, { selector: '#item1', type: 'click' }, { type: 'click' }] }],
      },
      {
        id: 6,
        step: 6,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 클릭한 위치가 드롭다운 내부에 포함되지 않을 때만 메뉴를 닫도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the blank so the menu closes only when the click target is outside the dropdown.',
        hint_ko: '특정 노드가 다른 요소를 자손으로 포함하는지 확인하는 메서드를 적어보세요.',
        hint_en: 'Use the DOM node method that checks whether an element is inside another.',
        starterCode: '<div id="dropdown" class="dropdown"><button id="menu-btn">User</button><ul id="menu" class="menu hidden"><li>Sign out</li></ul></div>',
        templateCode: `const dropdown = document.getElementById('dropdown');
const btn = document.getElementById('menu-btn');
const menu = document.getElementById('menu');
btn.addEventListener('click', () => {
  menu.classList.toggle('hidden');
});
document.addEventListener('click', (e) => {
  if (!dropdown.${b('contains')}(e.target)) {
    menu.classList.add('hidden');
  }
});`,
        targetCode: `const dropdown = document.getElementById('dropdown');
const btn = document.getElementById('menu-btn');
const menu = document.getElementById('menu');
btn.addEventListener('click', () => {
  menu.classList.toggle('hidden');
});
document.addEventListener('click', (e) => {
  if (!dropdown.contains(e.target)) {
    menu.classList.add('hidden');
  }
});`,
        testCases: [{ id: 1, input: '', expectedOutput: '', domEvents: [{ selector: '#menu-btn', type: 'click' }, { type: 'click' }] }],
      },
      {
        id: 7,
        step: 7,
        type: 'typing',
        kind: 'standard',
        prompt_ko: '드롭다운 항목(.menu-item)을 클릭하면 data-value 값을 #picked에 표시하고 메뉴를 닫으며, 외부 클릭 시에도 닫히도록 작성해보세요.',
        prompt_en: 'Show the clicked .menu-item data-value in #picked and close the menu, also closing on outside clicks.',
        hint_ko: '항목 클릭에서 picked.textContent를 갱신하고 hidden을 추가한 뒤, document 클릭에서 외부 여부를 검사하세요.',
        hint_en: 'Update picked.textContent and hide menu on item click, and check outside clicks on document.',
        starterCode: '<div id="dropdown" class="dropdown"><button id="menu-btn">Filter</button><ul id="menu" class="menu hidden"><li id="m1" class="menu-item" data-value="New">Newest</li><li id="m2" class="menu-item" data-value="Top">Popular</li></ul></div><p id="picked">None</p>',
        targetCode: `const dropdown = document.getElementById('dropdown');
const btn = document.getElementById('menu-btn');
const menu = document.getElementById('menu');
const picked = document.getElementById('picked');
btn.addEventListener('click', () => {
  menu.classList.toggle('hidden');
});
document.querySelectorAll('.menu-item').forEach((item) => {
  item.addEventListener('click', () => {
    picked.textContent = item.dataset.value;
    menu.classList.add('hidden');
  });
});
document.addEventListener('click', (e) => {
  if (!dropdown.contains(e.target)) menu.classList.add('hidden');
});`,
        testCases: [{ id: 1, input: '', expectedOutput: '', domEvents: [{ selector: '#menu-btn', type: 'click' }, { selector: '#m2', type: 'click' }] }],
      },
      {
        id: 8,
        step: 8,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 외부 영역을 클릭하면 메뉴를 숨기고 버튼의 펼침 상태도 닫힘으로 바꾸도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the blank so outside clicks hide the menu and reset the button expanded state.',
        hint_ko: '숨김 클래스를 메뉴에 붙이는 메서드를 적어보세요.',
        hint_en: 'Use the classList method that applies the hidden class.',
        starterCode: '<div id="dropdown" class="dropdown"><button id="menu-btn" aria-expanded="false">Sort</button><ul id="menu" class="menu hidden"><li>Name</li></ul></div>',
        templateCode: `const dropdown = document.getElementById('dropdown');
const btn = document.getElementById('menu-btn');
const menu = document.getElementById('menu');
btn.addEventListener('click', () => {
  const hidden = menu.classList.toggle('hidden');
  btn.setAttribute('aria-expanded', String(!hidden));
});
document.addEventListener('click', (e) => {
  if (!dropdown.contains(e.target)) {
    menu.classList.${b('add')}('hidden');
    btn.setAttribute('aria-expanded', 'false');
  }
});`,
        targetCode: `const dropdown = document.getElementById('dropdown');
const btn = document.getElementById('menu-btn');
const menu = document.getElementById('menu');
btn.addEventListener('click', () => {
  const hidden = menu.classList.toggle('hidden');
  btn.setAttribute('aria-expanded', String(!hidden));
});
document.addEventListener('click', (e) => {
  if (!dropdown.contains(e.target)) {
    menu.classList.add('hidden');
    btn.setAttribute('aria-expanded', 'false');
  }
});`,
        testCases: [{ id: 1, input: '', expectedOutput: '', domEvents: [{ selector: '#menu-btn', type: 'click' }, { type: 'click' }] }],
      },
      {
        id: 9,
        step: 9,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 드롭다운 항목 선택 시 선택한 값을 표시하고 외부 클릭 시 메뉴를 닫도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the blanks to display the chosen item value and close the menu on outside clicks.',
        hint_ko: '사용자 정의 데이터 속성과 요소 포함 여부를 판별하는 메서드를 각각 채워보세요.',
        hint_en: 'Fill in the custom data property and the element containment method.',
        starterCode: '<div id="dropdown" class="dropdown"><button id="menu-btn">Lang</button><ul id="menu" class="menu hidden"><li id="m1" class="menu-item" data-code="EN">English</li><li id="m2" class="menu-item" data-code="KO">Korean</li></ul></div><span id="lang">EN</span>',
        templateCode: `const dropdown = document.getElementById('dropdown');
const menu = document.getElementById('menu');
const lang = document.getElementById('lang');
document.getElementById('menu-btn').addEventListener('click', () => {
  menu.classList.toggle('hidden');
});
document.querySelectorAll('.menu-item').forEach((item) => {
  item.addEventListener('click', () => {
    lang.textContent = item.${b('dataset')}.code;
    menu.classList.add('hidden');
  });
});
document.addEventListener('click', (e) => {
  if (!dropdown.${b('contains')}(e.target)) menu.classList.add('hidden');
});`,
        targetCode: `const dropdown = document.getElementById('dropdown');
const menu = document.getElementById('menu');
const lang = document.getElementById('lang');
document.getElementById('menu-btn').addEventListener('click', () => {
  menu.classList.toggle('hidden');
});
document.querySelectorAll('.menu-item').forEach((item) => {
  item.addEventListener('click', () => {
    lang.textContent = item.dataset.code;
    menu.classList.add('hidden');
  });
});
document.addEventListener('click', (e) => {
  if (!dropdown.contains(e.target)) menu.classList.add('hidden');
});`,
        testCases: [{ id: 1, input: '', expectedOutput: '', domEvents: [{ selector: '#menu-btn', type: 'click' }, { selector: '#m2', type: 'click' }] }],
      },
      {
        id: 10,
        step: 10,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko: '[틀린 곳 수정] 드롭다운 바깥 영역을 클릭했을 때 메뉴가 정상적으로 닫히도록 틀린 곳을 수정해보세요.',
        prompt_en: '[Fix Bug] Fix the bug so clicking outside the dropdown closes the menu.',
        hint_ko: '부모 컨테이너가 클릭 대상을 포함하는지 확인해야 하는데 주체와 대상이 뒤바뀌어 있습니다.',
        hint_en: 'The container and target in the containment check are reversed.',
        starterCode: '<div id="dropdown" class="dropdown"><button id="menu-btn">Menu</button><ul id="menu" class="menu hidden"><li>Profile</li></ul></div>',
        templateCode: `const dropdown = document.getElementById('dropdown');
const menu = document.getElementById('menu');
document.getElementById('menu-btn').addEventListener('click', () => {
  menu.classList.toggle('hidden');
});
document.addEventListener('click', (e) => {
  if (!e.target.contains(dropdown)) {
    menu.classList.add('hidden');
  }
});`,
        targetCode: `const dropdown = document.getElementById('dropdown');
const menu = document.getElementById('menu');
document.getElementById('menu-btn').addEventListener('click', () => {
  menu.classList.toggle('hidden');
});
document.addEventListener('click', (e) => {
  if (!dropdown.contains(e.target)) {
    menu.classList.add('hidden');
  }
});`,
        testCases: [{ id: 1, input: '', expectedOutput: '', domEvents: [{ selector: '#menu-btn', type: 'click' }, { type: 'click' }] }],
      },
      {
        id: 11,
        step: 11,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko: '[틀린 곳 수정] 문서 바깥을 클릭했을 때 열려 있는 드롭다운이 닫히도록 틀린 곳을 수정해보세요.',
        prompt_en: '[Fix Bug] Fix the bug so an outside document click closes the open dropdown.',
        hint_ko: '문서에 등록된 이벤트 종류가 마우스 클릭과 맞지 않습니다.',
        hint_en: 'The event type registered on document does not match a mouse click.',
        starterCode: '<div id="dropdown" class="dropdown"><button id="menu-btn">Open</button><ul id="menu" class="menu hidden"><li>Item</li></ul></div>',
        templateCode: `const btn = document.getElementById('menu-btn');
const menu = document.getElementById('menu');
btn.addEventListener('click', (e) => {
  e.stopPropagation();
  menu.classList.toggle('hidden');
});
document.addEventListener('focus', () => {
  menu.classList.add('hidden');
});`,
        targetCode: `const btn = document.getElementById('menu-btn');
const menu = document.getElementById('menu');
btn.addEventListener('click', (e) => {
  e.stopPropagation();
  menu.classList.toggle('hidden');
});
document.addEventListener('click', () => {
  menu.classList.add('hidden');
});`,
        testCases: [{ id: 1, input: '', expectedOutput: '', domEvents: [{ selector: '#menu-btn', type: 'click' }, { type: 'click' }] }],
      },
      {
        id: 12,
        step: 12,
        type: 'typing',
        kind: 'one_line',
        prompt_ko: '[한 줄 완성] 메뉴 버튼 클릭이 문서로 전파되지 않도록 빈 줄을 완성해보세요.',
        prompt_en: '[Complete Line] Complete the line to prevent the button click from bubbling to document.',
        hint_ko: '이벤트 객체 e에서 전파를 중단하는 메서드를 호출하세요.',
        hint_en: 'Call the method on event e that stops propagation.',
        starterCode: '<div id="dropdown" class="dropdown"><button id="menu-btn">Menu</button><ul id="menu" class="menu hidden"><li>Home</li></ul></div>',
        templateCode: `const btn = document.getElementById('menu-btn');
const menu = document.getElementById('menu');
btn.addEventListener('click', (e) => {
  ${b('e.stopPropagation();')}
  menu.classList.toggle('hidden');
});
document.addEventListener('click', () => {
  menu.classList.add('hidden');
});`,
        targetCode: `const btn = document.getElementById('menu-btn');
const menu = document.getElementById('menu');
btn.addEventListener('click', (e) => {
  e.stopPropagation();
  menu.classList.toggle('hidden');
});
document.addEventListener('click', () => {
  menu.classList.add('hidden');
});`,
        testCases: [{ id: 1, input: '', expectedOutput: '', domEvents: [{ selector: '#menu-btn', type: 'click' }] }],
      },
      {
        id: 13,
        step: 13,
        type: 'typing',
        kind: 'one_line',
        prompt_ko: '[한 줄 완성] 드롭다운 바깥을 클릭했을 때 메뉴를 숨기도록 빈 줄을 완성해보세요.',
        prompt_en: '[Complete Line] Complete the line to hide the menu when clicking outside the dropdown.',
        hint_ko: 'dropdown이 e.target을 포함하지 않을 때 menu에 hidden 클래스를 추가하는 한 줄을 작성하세요.',
        hint_en: 'Write a one-line if check using !dropdown.contains(e.target) to add hidden to menu.',
        starterCode: '<div id="dropdown" class="dropdown"><button id="menu-btn">Menu</button><ul id="menu" class="menu hidden"><li>About</li></ul></div>',
        templateCode: `const dropdown = document.getElementById('dropdown');
const menu = document.getElementById('menu');
document.getElementById('menu-btn').addEventListener('click', () => {
  menu.classList.toggle('hidden');
});
document.addEventListener('click', (e) => {
  ${b("if (!dropdown.contains(e.target)) menu.classList.add('hidden');")}
});`,
        targetCode: `const dropdown = document.getElementById('dropdown');
const menu = document.getElementById('menu');
document.getElementById('menu-btn').addEventListener('click', () => {
  menu.classList.toggle('hidden');
});
document.addEventListener('click', (e) => {
  if (!dropdown.contains(e.target)) menu.classList.add('hidden');
});`,
        testCases: [{ id: 1, input: '', expectedOutput: '', domEvents: [{ selector: '#menu-btn', type: 'click' }, { type: 'click' }] }],
      },
      {
        id: 14,
        step: 14,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko: '[출력 결과 예측] 다음 코드를 실행했을 때 출력 결과를 골라보세요.',
        prompt_en: '[Predict Output] Choose the output produced by the following code.',
        hint_ko: '전파가 막힌 버튼 클릭에서는 문서 핸들러가 실행되지 않고, 외부 클릭에서만 닫힙니다.',
        hint_en: 'Stopped propagation skips the document handler; an outside click closes the menu.',
        targetCode: `let hidden = true;
function clickBtn(stop) {
  hidden = !hidden;
  if (!stop) hidden = true;
}
clickBtn(true);
console.log(hidden);`,
        choices: ['true', 'false', 'stop', 'undefined'],
        correctChoiceIndex: 1,
        expectedOutput: 'false',
      },
      {
        id: 15,
        step: 15,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko: '[출력 결과 예측] 다음 코드를 실행했을 때 출력 결과를 골라보세요.',
        prompt_en: '[Predict Output] Choose the output produced by the following code.',
        hint_ko: '항목 선택 후 외부 클릭이 이어질 때 선택된 값과 최종 숨김 여부를 확인하세요.',
        hint_en: 'Track both the picked label and the hidden flag after selection and outside click.',
        targetCode: `let hidden = true;
let picked = 'None';
hidden = false;
picked = 'Dark';
hidden = true;
const inside = false;
if (!inside) hidden = true;
console.log(picked + ':' + hidden);`,
        choices: ['None:true', 'Dark:false', 'Dark:true', 'None:false'],
        correctChoiceIndex: 2,
        expectedOutput: 'Dark:true',
      },
    ],
  }),

  // ==========================================================================
  // Level 10 (10 Q Finale): Section 2 Comprehensive Review
  // ==========================================================================
  mkRound({
    roundNumber: 10,
    title_ko: '섹션 2 종합 문제풀이',
    title_en: 'Section 2 Comprehensive Review',
    description_ko: '탭과 아코디언, 모달, 드롭다운, 알림 배너까지 섹션 2의 핵심 인터랙션을 종합 검증합니다.',
    description_en: 'Review tabs, accordions, modals, dropdowns, and toast banners together with Section 1 skills.',
    questions: [
      {
        id: 1,
        step: 1,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 탭을 클릭하면 해당 패널만 활성화되고 제목이 바뀌도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the blanks so clicking a tab activates its panel and updates the title.',
        hint_ko: '모든 패널을 선택하는 메서드와 id로 일치하는 패널을 찾는 메서드를 각각 떠올려보세요.',
        hint_en: 'Recall the methods for selecting all panels and finding one panel by id.',
        starterCode: '<div class="tabs"><button id="t1" class="tab active" data-panel="p1">Intro</button><button id="t2" class="tab" data-panel="p2">Guide</button></div><div id="p1" class="panel active">Start</div><div id="p2" class="panel">Steps</div><h2 id="heading">Intro</h2>',
        templateCode: `const tabs = document.querySelectorAll('.tab');
const panels = document.${b('querySelectorAll')}('.panel');
const heading = document.getElementById('heading');
tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((t) => t.classList.remove('active'));
    panels.forEach((p) => p.classList.remove('active'));
    tab.classList.add('active');
    document.${b('getElementById')}(tab.dataset.panel).classList.add('active');
    heading.textContent = tab.textContent;
  });
});`,
        targetCode: `const tabs = document.querySelectorAll('.tab');
const panels = document.querySelectorAll('.panel');
const heading = document.getElementById('heading');
tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((t) => t.classList.remove('active'));
    panels.forEach((p) => p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(tab.dataset.panel).classList.add('active');
    heading.textContent = tab.textContent;
  });
});`,
        testCases: [{ id: 1, input: '', expectedOutput: '', domEvents: [{ selector: '#t2', type: 'click' }] }],
      },
      {
        id: 2,
        step: 2,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 아코디언 버튼 클릭 시 답변을 펼치고 접근성 속성과 클릭 횟수를 갱신하도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the blanks to toggle the answer panel, update accessibility state, and count clicks.',
        hint_ko: '다음 형제 요소를 참조하는 속성과 HTML 속성을 기록하는 메서드를 채워보세요.',
        hint_en: 'Fill in the next sibling property and the attribute-setting method.',
        starterCode: '<button id="q1" class="acc-btn" aria-expanded="false">FAQ</button><div id="a1" class="panel">Details</div><span id="clicks">0</span>',
        templateCode: `const btn = document.getElementById('q1');
const clicks = document.getElementById('clicks');
let count = 0;
btn.addEventListener('click', () => {
  const isOpen = btn.${b('nextElementSibling')}.classList.toggle('open');
  btn.${b('setAttribute')}('aria-expanded', String(isOpen));
  count += 1;
  clicks.textContent = count;
});`,
        targetCode: `const btn = document.getElementById('q1');
const clicks = document.getElementById('clicks');
let count = 0;
btn.addEventListener('click', () => {
  const isOpen = btn.nextElementSibling.classList.toggle('open');
  btn.setAttribute('aria-expanded', String(isOpen));
  count += 1;
  clicks.textContent = count;
});`,
        testCases: [{ id: 1, input: '', expectedOutput: '', domEvents: [{ selector: '#q1', type: 'click' }] }],
      },
      {
        id: 3,
        step: 3,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 저장 버튼 클릭 시 알림 배너를 표시하고 닫기 키를 누르면 숨기도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the blanks to reveal the toast banner on save and hide it on Escape.',
        hint_ko: '숨김 클래스 제거, 키보드 이벤트 이름, 눌린 키 속성을 각각 채워보세요.',
        hint_en: 'Fill in removing the class, the keyboard event type, and the pressed key property.',
        starterCode: '<button id="save-btn">Save</button><div id="toast" class="toast hidden">Saved!</div>',
        templateCode: `const toast = document.getElementById('toast');
document.getElementById('save-btn').addEventListener('click', () => {
  toast.classList.${b('remove')}('hidden');
});
document.addEventListener('${b('keydown')}', (e) => {
  if (e.${b('key')} === 'Escape') {
    toast.classList.add('hidden');
  }
});`,
        targetCode: `const toast = document.getElementById('toast');
document.getElementById('save-btn').addEventListener('click', () => {
  toast.classList.remove('hidden');
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    toast.classList.add('hidden');
  }
});`,
        testCases: [{ id: 1, input: '', expectedOutput: '', domEvents: [{ selector: '#save-btn', type: 'click' }, { type: 'keydown', key: 'Escape' }] }],
      },
      {
        id: 4,
        step: 4,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko: '[틀린 곳 수정] 드롭다운 바깥 영역을 클릭했을 때 메뉴가 닫히도록 틀린 곳을 수정해보세요.',
        prompt_en: '[Fix Bug] Fix the bug so clicking outside the dropdown hides the menu.',
        hint_ko: '포함 여부를 확인하는 주체 요소와 클릭 대상 요소의 순서를 확인해보세요.',
        hint_en: 'Check the order of the container and event target in the containment test.',
        starterCode: '<div id="box" class="dropdown"><button id="menu-btn">Menu</button><ul id="menu" class="menu hidden"><li>Account</li></ul></div>',
        templateCode: `const box = document.getElementById('box');
const menu = document.getElementById('menu');
document.getElementById('menu-btn').addEventListener('click', () => {
  menu.classList.toggle('hidden');
});
document.addEventListener('click', (e) => {
  if (!e.target.contains(box)) {
    menu.classList.add('hidden');
  }
});`,
        targetCode: `const box = document.getElementById('box');
const menu = document.getElementById('menu');
document.getElementById('menu-btn').addEventListener('click', () => {
  menu.classList.toggle('hidden');
});
document.addEventListener('click', (e) => {
  if (!box.contains(e.target)) {
    menu.classList.add('hidden');
  }
});`,
        testCases: [{ id: 1, input: '', expectedOutput: '', domEvents: [{ selector: '#menu-btn', type: 'click' }, { type: 'click' }] }],
      },
      {
        id: 5,
        step: 5,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko: '[틀린 곳 수정] 아코디언이 열릴 때 버튼의 접근성 상태가 열림으로 표시되도록 틀린 곳을 수정해보세요.',
        prompt_en: '[Fix Bug] Fix the bug so the button expanded attribute reflects the open panel state.',
        hint_ko: '패널이 열렸을 때와 닫혔을 때 들어가는 문자열 값이 반대로 되어 있습니다.',
        hint_en: 'The string values for the open and closed branches are reversed.',
        starterCode: '<button id="q1" class="acc-btn" aria-expanded="false">Info</button><div id="a1" class="panel">Text</div>',
        templateCode: `const btn = document.getElementById('q1');
btn.addEventListener('click', () => {
  const open = btn.nextElementSibling.classList.toggle('open');
  btn.setAttribute('aria-expanded', open ? 'false' : 'true');
});`,
        targetCode: `const btn = document.getElementById('q1');
btn.addEventListener('click', () => {
  const open = btn.nextElementSibling.classList.toggle('open');
  btn.setAttribute('aria-expanded', open ? 'true' : 'false');
});`,
        testCases: [{ id: 1, input: '', expectedOutput: '', domEvents: [{ selector: '#q1', type: 'click' }] }],
      },
      {
        id: 6,
        step: 6,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko: '[틀린 곳 수정] 열기 버튼을 클릭했을 때 숨겨진 모달이 화면에 나타나도록 틀린 곳을 수정해보세요.',
        prompt_en: '[Fix Bug] Fix the bug so clicking the open button displays the hidden modal.',
        hint_ko: '모달을 숨기고 있는 실제 클래스 이름을 제거해야 합니다.',
        hint_en: 'Remove the class that is actually hiding the modal.',
        starterCode: '<button id="open-btn">Open</button><div id="modal" class="modal hidden"><div class="modal-box"><button id="close-btn">Close</button></div></div>',
        templateCode: `const modal = document.getElementById('modal');
document.getElementById('open-btn').addEventListener('click', () => {
  modal.classList.remove('active');
});
document.getElementById('close-btn').addEventListener('click', () => {
  modal.classList.add('hidden');
});`,
        targetCode: `const modal = document.getElementById('modal');
document.getElementById('open-btn').addEventListener('click', () => {
  modal.classList.remove('hidden');
});
document.getElementById('close-btn').addEventListener('click', () => {
  modal.classList.add('hidden');
});`,
        testCases: [{ id: 1, input: '', expectedOutput: '', domEvents: [{ selector: '#open-btn', type: 'click' }] }],
      },
      {
        id: 7,
        step: 7,
        type: 'typing',
        kind: 'one_line',
        prompt_ko: '[한 줄 완성] 선택한 탭의 대상 id와 일치하는 패널만 활성화하도록 빈 줄을 완성해보세요.',
        prompt_en: '[Complete Line] Complete the line to toggle active on each panel based on whether its id matches.',
        hint_ko: 'panels를 순회하며 p.id === id 조건으로 active 클래스를 토글하세요.',
        hint_en: 'Loop over panels and toggle active using p.id === id as the second argument.',
        starterCode: '<div class="tabs"><button id="t1" class="tab active" data-panel="p1">One</button><button id="t2" class="tab" data-panel="p2">Two</button></div><div id="p1" class="panel active">A</div><div id="p2" class="panel">B</div>',
        templateCode: `const tabs = document.querySelectorAll('.tab');
const panels = document.querySelectorAll('.panel');
tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const id = tab.dataset.panel;
    tabs.forEach((t) => t.classList.toggle('active', t === tab));
    ${b("panels.forEach((p) => p.classList.toggle('active', p.id === id));")}
  });
});`,
        targetCode: `const tabs = document.querySelectorAll('.tab');
const panels = document.querySelectorAll('.panel');
tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const id = tab.dataset.panel;
    tabs.forEach((t) => t.classList.toggle('active', t === tab));
    panels.forEach((p) => p.classList.toggle('active', p.id === id));
  });
});`,
        testCases: [{ id: 1, input: '', expectedOutput: '', domEvents: [{ selector: '#t2', type: 'click' }] }],
      },
      {
        id: 8,
        step: 8,
        type: 'typing',
        kind: 'one_line',
        prompt_ko: '[한 줄 완성] 닫기 키를 눌렀을 때 알림 배너를 숨기도록 빈 줄을 완성해보세요.',
        prompt_en: '[Complete Line] Complete the line to hide the toast banner when Escape is pressed.',
        hint_ko: "e.key가 'Escape'일 때 toast에 hidden 클래스를 추가하는 한 줄을 작성하세요.",
        hint_en: "Write a one-line if statement checking e.key === 'Escape' to add hidden to toast.",
        starterCode: '<button id="notify-btn">Notify</button><div id="toast" class="toast hidden">Done!</div>',
        templateCode: `const toast = document.getElementById('toast');
document.getElementById('notify-btn').addEventListener('click', () => {
  toast.classList.remove('hidden');
});
document.addEventListener('keydown', (e) => {
  ${b("if (e.key === 'Escape') toast.classList.add('hidden');")}
});`,
        targetCode: `const toast = document.getElementById('toast');
document.getElementById('notify-btn').addEventListener('click', () => {
  toast.classList.remove('hidden');
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') toast.classList.add('hidden');
});`,
        testCases: [{ id: 1, input: '', expectedOutput: '', domEvents: [{ selector: '#notify-btn', type: 'click' }, { type: 'keydown', key: 'Escape' }] }],
      },
      {
        id: 9,
        step: 9,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko: '[출력 결과 예측] 다음 코드를 실행했을 때 출력 결과를 골라보세요.',
        prompt_en: '[Predict Output] Choose the output produced by the following code.',
        hint_ko: '활성 탭을 변경하고 두 아코디언 항목을 토글한 뒤 열린 개수를 세어보세요.',
        hint_en: 'Track the active tab name and count how many accordion items remain true.',
        targetCode: `let tab = 'Tab1';
const acc = [false, false];
tab = 'Tab2';
acc[0] = !acc[0];
acc[1] = !acc[1];
acc[0] = !acc[0];
const openCount = acc.filter(Boolean).length;
console.log(tab + '-' + openCount);`,
        choices: ['Tab1-1', 'Tab2-0', 'Tab2-1', 'Tab2-2'],
        correctChoiceIndex: 2,
        expectedOutput: 'Tab2-1',
      },
      {
        id: 10,
        step: 10,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko: '[출력 결과 예측] 다음 코드를 실행했을 때 출력 결과를 골라보세요.',
        prompt_en: '[Predict Output] Choose the output produced by the following code.',
        hint_ko: '외부 클릭은 드롭다운만 닫고, Escape 키는 모달과 토스트 배너를 함께 닫습니다.',
        hint_en: 'Outside click closes the dropdown, while Escape closes both modal and toast.',
        targetCode: `let modalHidden = false;
let menuHidden = false;
let toastHidden = false;
const outsideClick = true;
if (outsideClick) menuHidden = true;
const key = 'Escape';
if (key === 'Escape') {
  modalHidden = true;
  toastHidden = true;
}
console.log([modalHidden, menuHidden, toastHidden].join(','));`,
        choices: ['false,true,true', 'true,false,true', 'true,true,false', 'true,true,true'],
        correctChoiceIndex: 3,
        expectedOutput: 'true,true,true',
      },
    ],
  }),
];
