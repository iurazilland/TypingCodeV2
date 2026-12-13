import { PracticeRound, PracticeQuestion } from '@/lib/practiceTypes';

const b = (ans: string): string => '§'.repeat(ans.length + 1);

interface InteractiveRoundSpec {
  roundNumber: number;
  title_ko: string;
  title_en: string;
  description_ko: string;
  description_en: string;
  css: string;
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
    workspaceFiles: [{ path: 'style.css', content: spec.css }],
    questions: spec.questions,
  };
}

const CSS_LV1 = `body {
  font-family: system-ui, sans-serif;
  padding: 20px;
  background: #f8fafc;
  color: #0f172a;
}
.card {
  max-width: 280px;
  padding: 18px;
  border-radius: 12px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  text-align: center;
}
.count {
  font-size: 32px;
  font-weight: 700;
  margin: 10px 0;
}
.row {
  display: flex;
  gap: 8px;
  justify-content: center;
}
.btn {
  padding: 8px 14px;
  border: none;
  border-radius: 8px;
  background: #2563eb;
  color: #ffffff;
  font-weight: 600;
  cursor: pointer;
}
.btn-sub {
  background: #64748b;
}`;

const CSS_LV2 = `body {
  font-family: system-ui, sans-serif;
  padding: 20px;
  background: #f1f5f9;
}
.card {
  max-width: 300px;
  padding: 20px;
  border-radius: 12px;
  background: #ffffff;
  color: #0f172a;
  border: 1px solid #cbd5e1;
  transition: background 0.2s, color 0.2s;
}
.card.dark {
  background: #0f172a;
  color: #f8fafc;
  border-color: #334155;
}
.panel {
  margin-top: 12px;
  padding: 12px;
  border-radius: 8px;
  background: #e2e8f0;
  color: #334155;
}
.panel.active {
  background: #dbeafe;
  color: #1d4ed8;
}
.btn {
  padding: 8px 14px;
  border: none;
  border-radius: 8px;
  background: #334155;
  color: #ffffff;
  cursor: pointer;
}
.btn.active {
  background: #e11d48;
}`;

const CSS_LV3 = `body {
  font-family: system-ui, sans-serif;
  padding: 20px;
  background: #f8fafc;
  color: #0f172a;
}
.card {
  max-width: 320px;
  padding: 18px;
  border-radius: 12px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
}
.card.active {
  border-color: #2563eb;
  background: #eff6ff;
}
.bar {
  width: 100%;
  height: 14px;
  border-radius: 999px;
  background: #e2e8f0;
  overflow: hidden;
  margin: 12px 0;
}
.bar-fill {
  width: 0%;
  height: 100%;
  background: #2563eb;
  transition: width 0.2s;
}
.badge {
  display: inline-block;
  padding: 4px 10px;
  border-radius: 999px;
  background: #e2e8f0;
  color: #0f172a;
  font-size: 13px;
}
.btn {
  padding: 8px 14px;
  border: none;
  border-radius: 8px;
  background: #2563eb;
  color: #ffffff;
  cursor: pointer;
}
.btn:disabled {
  background: #94a3b8;
  cursor: not-allowed;
}`;

const CSS_LV4 = `body {
  font-family: system-ui, sans-serif;
  padding: 20px;
  background: #f8fafc;
  color: #0f172a;
}
.card {
  max-width: 320px;
  padding: 18px;
  border-radius: 12px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
}
.preview {
  height: 56px;
  border-radius: 8px;
  background: #e2e8f0;
  margin-bottom: 12px;
}
.palette,
.stars,
.row {
  display: flex;
  gap: 8px;
}
.swatch,
.btn {
  padding: 8px 12px;
  border: none;
  border-radius: 8px;
  background: #1e293b;
  color: #ffffff;
  cursor: pointer;
}`;

const CSS_LV5 = `body {
  font-family: system-ui, sans-serif;
  padding: 20px;
  background: #f1f5f9;
  color: #0f172a;
}
.card {
  max-width: 340px;
  padding: 20px;
  border-radius: 12px;
  background: #ffffff;
  border: 1px solid #cbd5e1;
}
.card.dark {
  background: #0f172a;
  color: #f8fafc;
  border-color: #334155;
}
.bar {
  width: 100%;
  height: 12px;
  border-radius: 999px;
  background: #e2e8f0;
  overflow: hidden;
  margin: 12px 0;
}
.bar-fill {
  width: 0%;
  height: 100%;
  background: #16a34a;
}
.row {
  display: flex;
  gap: 8px;
  margin-top: 10px;
}
.btn {
  padding: 8px 12px;
  border: none;
  border-radius: 8px;
  background: #2563eb;
  color: #ffffff;
  cursor: pointer;
}
.btn:disabled {
  background: #94a3b8;
  cursor: not-allowed;
}`;

export const WEB_INTERACTIVE_SECTION_1: PracticeRound[] = [
  // ==========================================================================
  // Level 1 (15 Q): Click Events & Counter State
  // ==========================================================================
  mkRound({
    roundNumber: 1,
    title_ko: '클릭 이벤트와 카운터 상태 제어',
    title_en: 'Click Events & Counter State',
    description_ko: '버튼 클릭 이벤트를 등록하고 상태 변수를 갱신해 화면의 숫자 카운터를 실시간으로 제어합니다.',
    description_en: 'Attach click listeners and update state variables to control a live counter on screen.',
    css: CSS_LV1,
    questions: [
      {
        id: 1,
        step: 1,
        type: 'typing',
        kind: 'standard',
        prompt_ko: '버튼(#inc)을 클릭할 때마다 count를 1씩 늘리고 #count 화면에 표시하는 코드를 작성해보세요.',
        prompt_en: 'Write code that increments count by 1 and updates #count each time #inc is clicked.',
        hint_ko: 'let으로 count를 선언하고 addEventListener로 click 이벤트를 등록한 뒤 textContent를 갱신합니다.',
        hint_en: 'Declare count with let, register a click listener, and update textContent.',
        starterCode: '<div class="card"><p id="count" class="count">0</p><button id="inc" class="btn">+1</button></div>',
        targetCode: `let count = 0;
const countEl = document.querySelector('#count');
const incBtn = document.querySelector('#inc');
incBtn.addEventListener('click', () => {
  count += 1;
  countEl.textContent = count;
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#inc', type: 'click' },
              { selector: '#inc', type: 'click' },
            ],
          },
        ],
      },
      {
        id: 2,
        step: 2,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 버튼을 누를 때마다 점수가 1씩 올라가도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the code so pressing the button increases the score by 1.',
        hint_ko: '마우스로 버튼을 누를 때 발생하는 이벤트 이름을 문자열로 적어보세요.',
        hint_en: 'Enter the event name fired when a button is pressed.',
        starterCode: '<div class="card"><p id="score" class="count">0</p><button id="add" class="btn">Add</button></div>',
        templateCode: `let score = 0;
const scoreEl = document.querySelector('#score');
const addBtn = document.querySelector('#add');
addBtn.addEventListener(${b("'click'")}, () => {
  score += 1;
  scoreEl.textContent = score;
});`,
        targetCode: `let score = 0;
const scoreEl = document.querySelector('#score');
const addBtn = document.querySelector('#add');
addBtn.addEventListener('click', () => {
  score += 1;
  scoreEl.textContent = score;
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#add', type: 'click' },
              { selector: '#add', type: 'click' },
            ],
          },
        ],
      },
      {
        id: 3,
        step: 3,
        type: 'typing',
        kind: 'standard',
        prompt_ko: '초기값이 5인 num을 버튼(#dec) 클릭마다 1씩 줄여 #num에 표시하는 코드를 작성해보세요.',
        prompt_en: 'Write code that starts num at 5 and decreases it by 1 in #num whenever #dec is clicked.',
        hint_ko: '상태 변수 num을 5로 시작하고 클릭 핸들러 안에서 1씩 감소시킨 뒤 화면 텍스트를 갱신합니다.',
        hint_en: 'Start num at 5, subtract 1 inside the click handler, and update the display text.',
        starterCode: '<div class="card"><p id="num" class="count">5</p><button id="dec" class="btn">-1</button></div>',
        targetCode: `let num = 5;
const numEl = document.querySelector('#num');
const decBtn = document.querySelector('#dec');
decBtn.addEventListener('click', () => {
  num -= 1;
  numEl.textContent = num;
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#dec', type: 'click' },
              { selector: '#dec', type: 'click' },
            ],
          },
        ],
      },
      {
        id: 4,
        step: 4,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 변경된 방문 횟수가 화면 요소에 표시되도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the code so the updated visit count appears on screen.',
        hint_ko: 'HTML 요소 안의 텍스트를 읽거나 바꿀 때 사용하는 속성을 입력하세요.',
        hint_en: 'Use the property that sets the plain text inside an element.',
        starterCode: '<div class="card"><p id="visits" class="count">0</p><button id="up" class="btn">Visit</button></div>',
        templateCode: `let visits = 0;
const visitsEl = document.querySelector('#visits');
const upBtn = document.querySelector('#up');
upBtn.addEventListener('click', () => {
  visits += 1;
  visitsEl.${b('textContent')} = visits;
});`,
        targetCode: `let visits = 0;
const visitsEl = document.querySelector('#visits');
const upBtn = document.querySelector('#up');
upBtn.addEventListener('click', () => {
  visits += 1;
  visitsEl.textContent = visits;
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#up', type: 'click' }],
          },
        ],
      },
      {
        id: 5,
        step: 5,
        type: 'typing',
        kind: 'standard',
        prompt_ko: '#inc 클릭 시 count를 1 늘리고 #reset 클릭 시 0으로 초기화해 #count에 표시하는 코드를 작성해보세요.',
        prompt_en: 'Write code where #inc increments count by 1 and #reset sets it back to 0 in #count.',
        hint_ko: '두 버튼에 각각 클릭 이벤트를 연결해 같은 count 변수를 수정하고 화면에 반영합니다.',
        hint_en: 'Attach click listeners to both buttons to update the shared count and display.',
        starterCode: '<div class="card"><p id="count" class="count">0</p><div class="row"><button id="inc" class="btn">+1</button><button id="reset" class="btn btn-sub">Reset</button></div></div>',
        targetCode: `let count = 0;
const countEl = document.querySelector('#count');
const incBtn = document.querySelector('#inc');
const resetBtn = document.querySelector('#reset');
incBtn.addEventListener('click', () => {
  count += 1;
  countEl.textContent = count;
});
resetBtn.addEventListener('click', () => {
  count = 0;
  countEl.textContent = count;
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#inc', type: 'click' },
              { selector: '#inc', type: 'click' },
              { selector: '#reset', type: 'click' },
            ],
          },
        ],
      },
      {
        id: 6,
        step: 6,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 초기화 버튼에 클릭 동작이 연결되도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the code so the reset button responds to clicks.',
        hint_ko: '요소에 이벤트 핸들러를 등록할 때 호출하는 메서드를 적어보세요.',
        hint_en: 'Enter the method used to attach an event listener to an element.',
        starterCode: '<div class="card"><p id="count" class="count">0</p><div class="row"><button id="inc" class="btn">+1</button><button id="reset" class="btn btn-sub">Reset</button></div></div>',
        templateCode: `let count = 0;
const countEl = document.querySelector('#count');
const incBtn = document.querySelector('#inc');
const resetBtn = document.querySelector('#reset');
incBtn.addEventListener('click', () => {
  count += 1;
  countEl.textContent = count;
});
resetBtn.${b('addEventListener')}('click', () => {
  count = 0;
  countEl.textContent = count;
});`,
        targetCode: `let count = 0;
const countEl = document.querySelector('#count');
const incBtn = document.querySelector('#inc');
const resetBtn = document.querySelector('#reset');
incBtn.addEventListener('click', () => {
  count += 1;
  countEl.textContent = count;
});
resetBtn.addEventListener('click', () => {
  count = 0;
  countEl.textContent = count;
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#inc', type: 'click' },
              { selector: '#reset', type: 'click' },
            ],
          },
        ],
      },
      {
        id: 7,
        step: 7,
        type: 'typing',
        kind: 'standard',
        prompt_ko: '#inc는 1 증가시키고 #dec는 count가 0보다 클 때만 1 감소시켜 #count에 표시하는 코드를 작성해보세요.',
        prompt_en: 'Write code where #inc adds 1 and #dec subtracts 1 only when count is greater than 0.',
        hint_ko: '감소 핸들러 안에서 조건문으로 0 이하로 내려가지 않도록 확인한 뒤 화면을 갱신합니다.',
        hint_en: 'Guard the decrement inside an if check so count never drops below 0.',
        starterCode: '<div class="card"><p id="count" class="count">0</p><div class="row"><button id="dec" class="btn btn-sub">-1</button><button id="inc" class="btn">+1</button></div></div>',
        targetCode: `let count = 0;
const countEl = document.querySelector('#count');
const incBtn = document.querySelector('#inc');
const decBtn = document.querySelector('#dec');
incBtn.addEventListener('click', () => {
  count += 1;
  countEl.textContent = count;
});
decBtn.addEventListener('click', () => {
  if (count > 0) {
    count -= 1;
    countEl.textContent = count;
  }
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#dec', type: 'click' },
              { selector: '#inc', type: 'click' },
              { selector: '#inc', type: 'click' },
              { selector: '#dec', type: 'click' },
            ],
          },
        ],
      },
      {
        id: 8,
        step: 8,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 수량이 음수가 되지 않도록 0보다 클 때만 감소하게 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the condition so the quantity only decreases when above 0.',
        hint_ko: '현재 수량 변수가 0보다 큰지 비교하는 조건을 적어보세요.',
        hint_en: 'Write the comparison checking whether qty is greater than 0.',
        starterCode: '<div class="card"><p id="qty" class="count">1</p><button id="dec" class="btn btn-sub">-1</button></div>',
        templateCode: `let qty = 1;
const qtyEl = document.querySelector('#qty');
const decBtn = document.querySelector('#dec');
decBtn.addEventListener('click', () => {
  if (${b('qty > 0')}) {
    qty -= 1;
    qtyEl.textContent = qty;
  }
});`,
        targetCode: `let qty = 1;
const qtyEl = document.querySelector('#qty');
const decBtn = document.querySelector('#dec');
decBtn.addEventListener('click', () => {
  if (qty > 0) {
    qty -= 1;
    qtyEl.textContent = qty;
  }
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#dec', type: 'click' },
              { selector: '#dec', type: 'click' },
            ],
          },
        ],
      },
      {
        id: 9,
        step: 9,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 버튼을 누를 때마다 점수가 2씩 누적되어 화면에 갱신되도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the code so each button click adds 2 points and updates the display.',
        hint_ko: '재할당 가능한 변수 선언, 클릭 이벤트 이름, 텍스트 출력 속성을 차례로 떠올려보세요.',
        hint_en: 'Think of the mutable variable keyword, click event name, and text property.',
        starterCode: '<div class="card"><p id="pts" class="count">0</p><button id="add2" class="btn">+2</button></div>',
        templateCode: `${b('let')} pts = 0;
const ptsEl = document.querySelector('#pts');
const addBtn = document.querySelector('#add2');
addBtn.addEventListener(${b("'click'")}, () => {
  pts += 2;
  ptsEl.${b('textContent')} = pts;
});`,
        targetCode: `let pts = 0;
const ptsEl = document.querySelector('#pts');
const addBtn = document.querySelector('#add2');
addBtn.addEventListener('click', () => {
  pts += 2;
  ptsEl.textContent = pts;
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#add2', type: 'click' },
              { selector: '#add2', type: 'click' },
            ],
          },
        ],
      },
      {
        id: 10,
        step: 10,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko: '[틀린 곳 수정] 증가 버튼을 클릭할 때 카운터 숫자가 올라가도록 틀린 곳을 수정해보세요.',
        prompt_en: '[Fix Bug] Fix the code so clicking the increment button increases the counter.',
        hint_ko: '클릭했을 때 숫자가 줄어들지 않고 늘어나야 합니다.',
        hint_en: 'The counter should go up instead of down on click.',
        starterCode: '<div class="card"><p id="count" class="count">0</p><button id="inc" class="btn">+1</button></div>',
        templateCode: `let count = 0;
const countEl = document.querySelector('#count');
const incBtn = document.querySelector('#inc');
incBtn.addEventListener('click', () => {
  count -= 1;
  countEl.textContent = count;
});`,
        targetCode: `let count = 0;
const countEl = document.querySelector('#count');
const incBtn = document.querySelector('#inc');
incBtn.addEventListener('click', () => {
  count += 1;
  countEl.textContent = count;
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#inc', type: 'click' }],
          },
        ],
      },
      {
        id: 11,
        step: 11,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko: '[틀린 곳 수정] 버튼을 마우스로 눌렀을 때 카운터가 반응하도록 틀린 곳을 수정해보세요.',
        prompt_en: '[Fix Bug] Fix the code so the counter responds when the button is clicked.',
        hint_ko: '버튼에 등록된 이벤트 종류가 클릭 동작과 일치하는지 확인해보세요.',
        hint_en: 'Check whether the registered event type matches a button click.',
        starterCode: '<div class="card"><p id="count" class="count">0</p><button id="inc" class="btn">+1</button></div>',
        templateCode: `let count = 0;
const countEl = document.querySelector('#count');
const incBtn = document.querySelector('#inc');
incBtn.addEventListener('input', () => {
  count += 1;
  countEl.textContent = count;
});`,
        targetCode: `let count = 0;
const countEl = document.querySelector('#count');
const incBtn = document.querySelector('#inc');
incBtn.addEventListener('click', () => {
  count += 1;
  countEl.textContent = count;
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#inc', type: 'click' }],
          },
        ],
      },
      {
        id: 12,
        step: 12,
        type: 'typing',
        kind: 'one_line',
        prompt_ko: '[한 줄 완성] 버튼을 클릭할 때마다 count 값이 1씩 증가하도록 빈 줄을 완성해보세요.',
        prompt_en: '[One Line] Complete the line so count increases by 1 on each click.',
        hint_ko: '복합 대입을 사용해 count에 1을 더하는 한 줄을 작성하세요.',
        hint_en: 'Write the statement that adds 1 to count.',
        starterCode: '<div class="card"><p id="count" class="count">0</p><button id="inc" class="btn">+1</button></div>',
        templateCode: `let count = 0;
const countEl = document.querySelector('#count');
const incBtn = document.querySelector('#inc');
incBtn.addEventListener('click', () => {
  ${b('count += 1;')}
  countEl.textContent = count;
});`,
        targetCode: `let count = 0;
const countEl = document.querySelector('#count');
const incBtn = document.querySelector('#inc');
incBtn.addEventListener('click', () => {
  count += 1;
  countEl.textContent = count;
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#inc', type: 'click' },
              { selector: '#inc', type: 'click' },
            ],
          },
        ],
      },
      {
        id: 13,
        step: 13,
        type: 'typing',
        kind: 'one_line',
        prompt_ko: '[한 줄 완성] 갱신된 count 값이 화면의 #count 요소에 나타나도록 빈 줄을 완성해보세요.',
        prompt_en: '[One Line] Complete the line so the updated count is shown inside #count.',
        hint_ko: '선택해 둔 countEl 요소의 텍스트를 count로 바꾸는 한 줄을 작성하세요.',
        hint_en: 'Assign count to the text property of countEl.',
        starterCode: '<div class="card"><p id="count" class="count">0</p><button id="inc" class="btn">+1</button></div>',
        templateCode: `let count = 0;
const countEl = document.querySelector('#count');
const incBtn = document.querySelector('#inc');
incBtn.addEventListener('click', () => {
  count += 1;
  ${b('countEl.textContent = count;')}
});`,
        targetCode: `let count = 0;
const countEl = document.querySelector('#count');
const incBtn = document.querySelector('#inc');
incBtn.addEventListener('click', () => {
  count += 1;
  countEl.textContent = count;
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#inc', type: 'click' }],
          },
        ],
      },
      {
        id: 14,
        step: 14,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko: '[출력 결과 예측] 아래 코드를 실행했을 때 출력되는 결과를 골라보세요.',
        prompt_en: '[Predict Output] Choose the output produced by running this code.',
        hint_ko: '초기값에서 두 번 증가한 뒤 최종 상태를 확인해보세요.',
        hint_en: 'Trace the initial value through two increments.',
        targetCode: `let count = 1;
function onClick() {
  count += 1;
}
onClick();
onClick();
console.log(count);`,
        choices: ['1', '2', '3', '4'],
        correctChoiceIndex: 2,
      },
      {
        id: 15,
        step: 15,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko: '[출력 결과 예측] 아래 코드를 실행했을 때 출력되는 결과를 골라보세요.',
        prompt_en: '[Predict Output] Choose the output produced by running this code.',
        hint_ko: '조건문이 참일 때만 값이 감소하고, 초기화 함수가 호출되면 0이 됩니다.',
        hint_en: 'Check when the guard allows decrementing and what reset does.',
        targetCode: `let count = 2;
function dec() {
  if (count > 0) count -= 1;
}
dec();
dec();
dec();
console.log(count);`,
        choices: ['-1', '0', '1', '2'],
        correctChoiceIndex: 1,
      },
    ],
  }),

  // ==========================================================================
  // Level 2 (15 Q): Class Toggling & Dark Mode
  // ==========================================================================
  mkRound({
    roundNumber: 2,
    title_ko: '클래스 토글과 다크모드 전환',
    title_en: 'Class Toggling & Dark Mode',
    description_ko: '요소의 클래스를 추가·제거·토글하고 포함 여부를 확인해 다크모드와 버튼 활성 상태를 전환합니다.',
    description_en: 'Add, remove, toggle, and check CSS classes to switch dark mode and active UI states.',
    css: CSS_LV2,
    questions: [
      {
        id: 16,
        step: 1,
        type: 'typing',
        kind: 'standard',
        prompt_ko: '#themeBtn을 클릭할 때마다 #card의 dark 클래스를 토글하는 코드를 작성해보세요.',
        prompt_en: 'Write code that toggles the dark class on #card each time #themeBtn is clicked.',
        hint_ko: 'classList.toggle에 클래스 이름 dark를 전달해 클릭마다 상태를 반전시킵니다.',
        hint_en: 'Pass dark to classList.toggle inside the click listener.',
        starterCode: '<div id="card" class="card"><h3>Theme Card</h3><button id="themeBtn" class="btn">Toggle Theme</button></div>',
        targetCode: `const card = document.querySelector('#card');
const themeBtn = document.querySelector('#themeBtn');
themeBtn.addEventListener('click', () => {
  card.classList.toggle('dark');
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#themeBtn', type: 'click' }],
          },
        ],
      },
      {
        id: 17,
        step: 2,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 좋아요 버튼을 누를 때마다 활성 상태가 켜지고 꺼지도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the code so clicking the like button switches its active state.',
        hint_ko: '클래스가 없으면 붙이고 있으면 떼는 메서드를 입력하세요.',
        hint_en: 'Use the method that adds a class if absent and removes it if present.',
        starterCode: '<div class="card"><button id="likeBtn" class="btn">Like</button></div>',
        templateCode: `const likeBtn = document.querySelector('#likeBtn');
likeBtn.addEventListener('click', () => {
  likeBtn.classList.${b('toggle')}('active');
});`,
        targetCode: `const likeBtn = document.querySelector('#likeBtn');
likeBtn.addEventListener('click', () => {
  likeBtn.classList.toggle('active');
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#likeBtn', type: 'click' }],
          },
        ],
      },
      {
        id: 18,
        step: 3,
        type: 'typing',
        kind: 'standard',
        prompt_ko: '#onBtn 클릭 시 #panel에 active 클래스를 추가하고 #offBtn 클릭 시 제거하는 코드를 작성해보세요.',
        prompt_en: 'Write code where #onBtn adds active to #panel and #offBtn removes it.',
        hint_ko: '두 버튼에 각각 classList.add와 classList.remove를 연결하세요.',
        hint_en: 'Use classList.add on #onBtn and classList.remove on #offBtn.',
        starterCode: '<div class="card"><button id="onBtn" class="btn">On</button> <button id="offBtn" class="btn">Off</button><div id="panel" class="panel">Status Panel</div></div>',
        targetCode: `const panel = document.querySelector('#panel');
const onBtn = document.querySelector('#onBtn');
const offBtn = document.querySelector('#offBtn');
onBtn.addEventListener('click', () => {
  panel.classList.add('active');
});
offBtn.addEventListener('click', () => {
  panel.classList.remove('active');
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#onBtn', type: 'click' },
              { selector: '#offBtn', type: 'click' },
              { selector: '#onBtn', type: 'click' },
            ],
          },
        ],
      },
      {
        id: 19,
        step: 4,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 닫기 버튼을 눌렀을 때 패널의 활성 스타일이 해제되도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the code so clicking the close button clears the active state.',
        hint_ko: '요소에서 특정 클래스를 지우는 메서드를 적어보세요.',
        hint_en: 'Enter the method that deletes a class from an element.',
        starterCode: '<div class="card"><button id="offBtn" class="btn">Close</button><div id="panel" class="panel active">Open Panel</div></div>',
        templateCode: `const panel = document.querySelector('#panel');
const offBtn = document.querySelector('#offBtn');
offBtn.addEventListener('click', () => {
  panel.classList.${b('remove')}('active');
});`,
        targetCode: `const panel = document.querySelector('#panel');
const offBtn = document.querySelector('#offBtn');
offBtn.addEventListener('click', () => {
  panel.classList.remove('active');
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#offBtn', type: 'click' }],
          },
        ],
      },
      {
        id: 20,
        step: 5,
        type: 'typing',
        kind: 'standard',
        prompt_ko: '#modeBtn 클릭 시 #card의 dark 클래스를 토글하고 포함 여부에 따라 #label을 Night 또는 Light로 바꾸세요.',
        prompt_en: 'Toggle dark on #card when #modeBtn is clicked and set #label to Night or Light accordingly.',
        hint_ko: 'classList.contains로 dark 적용 여부를 확인해 textContent를 갱신합니다.',
        hint_en: 'Check classList.contains after toggling and update textContent.',
        starterCode: '<div id="card" class="card"><p id="label">Light</p><button id="modeBtn" class="btn">Switch</button></div>',
        targetCode: `const card = document.querySelector('#card');
const label = document.querySelector('#label');
const modeBtn = document.querySelector('#modeBtn');
modeBtn.addEventListener('click', () => {
  card.classList.toggle('dark');
  label.textContent = card.classList.contains('dark') ? 'Night' : 'Light';
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#modeBtn', type: 'click' }],
          },
        ],
      },
      {
        id: 21,
        step: 6,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 다크모드 적용 여부를 확인해 안내 문구를 바꾸도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the code to check whether dark mode is active before updating the label.',
        hint_ko: '특정 클래스가 들어 있는지 참·거짓으로 알려주는 메서드를 적어보세요.',
        hint_en: 'Use the method that returns true if a class is present.',
        starterCode: '<div id="card" class="card"><p id="label">Light</p><button id="modeBtn" class="btn">Switch</button></div>',
        templateCode: `const card = document.querySelector('#card');
const label = document.querySelector('#label');
const modeBtn = document.querySelector('#modeBtn');
modeBtn.addEventListener('click', () => {
  card.classList.toggle('dark');
  if (card.classList.${b('contains')}('dark')) {
    label.textContent = 'Dark';
  } else {
    label.textContent = 'Light';
  }
});`,
        targetCode: `const card = document.querySelector('#card');
const label = document.querySelector('#label');
const modeBtn = document.querySelector('#modeBtn');
modeBtn.addEventListener('click', () => {
  card.classList.toggle('dark');
  if (card.classList.contains('dark')) {
    label.textContent = 'Dark';
  } else {
    label.textContent = 'Light';
  }
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#modeBtn', type: 'click' }],
          },
        ],
      },
      {
        id: 22,
        step: 7,
        type: 'typing',
        kind: 'standard',
        prompt_ko: '#likeBtn 클릭 시 active 클래스를 토글하고 활성 상태면 likes를 1 늘리고 아니면 1 줄여 #likes에 표시하세요.',
        prompt_en: 'Toggle active on #likeBtn and increment or decrement likes in #likes based on its state.',
        hint_ko: '토글 직후 active 포함 여부를 검사해 카운터를 증감하고 화면에 출력합니다.',
        hint_en: 'After toggling, check whether active is present to adjust likes and update #likes.',
        starterCode: '<div class="card"><p id="likes">0</p><button id="likeBtn" class="btn">Like</button></div>',
        targetCode: `let likes = 0;
const likesEl = document.querySelector('#likes');
const likeBtn = document.querySelector('#likeBtn');
likeBtn.addEventListener('click', () => {
  likeBtn.classList.toggle('active');
  likes += likeBtn.classList.contains('active') ? 1 : -1;
  likesEl.textContent = likes;
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#likeBtn', type: 'click' },
              { selector: '#likeBtn', type: 'click' },
              { selector: '#likeBtn', type: 'click' },
            ],
          },
        ],
      },
      {
        id: 23,
        step: 8,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 즐겨찾기 버튼의 클래스 목록을 제어해 활성 상태를 전환하도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the code to access the button class collection and switch its active state.',
        hint_ko: '요소의 클래스 목록을 다루는 속성을 적어보세요.',
        hint_en: 'Enter the element property that exposes class manipulation methods.',
        starterCode: '<div class="card"><button id="favBtn" class="btn">Star</button></div>',
        templateCode: `const favBtn = document.querySelector('#favBtn');
favBtn.addEventListener('click', () => {
  favBtn.${b('classList')}.toggle('active');
});`,
        targetCode: `const favBtn = document.querySelector('#favBtn');
favBtn.addEventListener('click', () => {
  favBtn.classList.toggle('active');
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#favBtn', type: 'click' }],
          },
        ],
      },
      {
        id: 24,
        step: 9,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 버튼 클릭 시 다크모드를 전환하고 현재 모드 문구를 화면에 표시하도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the code to switch dark mode and display the current mode text.',
        hint_ko: '클래스 반전, 포함 여부 확인, 텍스트 갱신 속성을 차례로 떠올려보세요.',
        hint_en: 'Recall the methods for toggling and checking classes and the text property.',
        starterCode: '<div id="card" class="card"><p id="status">Light</p><button id="modeBtn" class="btn">Mode</button></div>',
        templateCode: `const card = document.querySelector('#card');
const statusEl = document.querySelector('#status');
const modeBtn = document.querySelector('#modeBtn');
modeBtn.addEventListener('click', () => {
  card.classList.${b('toggle')}('dark');
  const isDark = card.classList.${b('contains')}('dark');
  statusEl.${b('textContent')} = isDark ? 'Dark' : 'Light';
});`,
        targetCode: `const card = document.querySelector('#card');
const statusEl = document.querySelector('#status');
const modeBtn = document.querySelector('#modeBtn');
modeBtn.addEventListener('click', () => {
  card.classList.toggle('dark');
  const isDark = card.classList.contains('dark');
  statusEl.textContent = isDark ? 'Dark' : 'Light';
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#modeBtn', type: 'click' }],
          },
        ],
      },
      {
        id: 25,
        step: 10,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko: '[틀린 곳 수정] 버튼을 클릭할 때 카드에 다크모드가 켜지고 꺼지도록 틀린 곳을 수정해보세요.',
        prompt_en: '[Fix Bug] Fix the code so clicking the button switches dark mode on and off.',
        hint_ko: '현재 코드는 클래스를 지우기만 해서 다크모드가 켜지지 않습니다.',
        hint_en: 'The current code only removes the class instead of toggling it.',
        starterCode: '<div id="card" class="card"><h3>Mode</h3><button id="modeBtn" class="btn">Switch</button></div>',
        templateCode: `const card = document.querySelector('#card');
const modeBtn = document.querySelector('#modeBtn');
modeBtn.addEventListener('click', () => {
  card.classList.remove('dark');
});`,
        targetCode: `const card = document.querySelector('#card');
const modeBtn = document.querySelector('#modeBtn');
modeBtn.addEventListener('click', () => {
  card.classList.toggle('dark');
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#modeBtn', type: 'click' }],
          },
        ],
      },
      {
        id: 26,
        step: 11,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko: '[틀린 곳 수정] 다크모드가 켜졌을 때 Night, 꺼졌을 때 Light가 표시되도록 틀린 곳을 수정해보세요.',
        prompt_en: '[Fix Bug] Fix the code so Night is shown when dark mode is on and Light when off.',
        hint_ko: '참일 때와 거짓일 때 표시되는 문구의 순서가 뒤바뀌어 있습니다.',
        hint_en: 'The two label strings are reversed for the true and false branches.',
        starterCode: '<div id="card" class="card"><p id="label">Light</p><button id="modeBtn" class="btn">Switch</button></div>',
        templateCode: `const card = document.querySelector('#card');
const label = document.querySelector('#label');
const modeBtn = document.querySelector('#modeBtn');
modeBtn.addEventListener('click', () => {
  card.classList.toggle('dark');
  const isDark = card.classList.contains('dark');
  label.textContent = isDark ? 'Light' : 'Night';
});`,
        targetCode: `const card = document.querySelector('#card');
const label = document.querySelector('#label');
const modeBtn = document.querySelector('#modeBtn');
modeBtn.addEventListener('click', () => {
  card.classList.toggle('dark');
  const isDark = card.classList.contains('dark');
  label.textContent = isDark ? 'Night' : 'Light';
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#modeBtn', type: 'click' }],
          },
        ],
      },
      {
        id: 27,
        step: 12,
        type: 'typing',
        kind: 'one_line',
        prompt_ko: '[한 줄 완성] 클릭 시 #card의 dark 클래스를 토글하도록 빈 줄을 완성해보세요.',
        prompt_en: '[One Line] Complete the line to switch the dark class on #card when clicked.',
        hint_ko: 'card의 클래스 목록에서 dark를 토글하는 한 줄을 작성하세요.',
        hint_en: 'Toggle dark on card.classList.',
        starterCode: '<div id="card" class="card"><h3>Theme</h3><button id="themeBtn" class="btn">Toggle</button></div>',
        templateCode: `const card = document.querySelector('#card');
const themeBtn = document.querySelector('#themeBtn');
themeBtn.addEventListener('click', () => {
  ${b("card.classList.toggle('dark');")}
});`,
        targetCode: `const card = document.querySelector('#card');
const themeBtn = document.querySelector('#themeBtn');
themeBtn.addEventListener('click', () => {
  card.classList.toggle('dark');
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#themeBtn', type: 'click' }],
          },
        ],
      },
      {
        id: 28,
        step: 13,
        type: 'typing',
        kind: 'one_line',
        prompt_ko: '[한 줄 완성] 다크모드 여부에 따라 #badge에 ON 또는 OFF를 표시하도록 빈 줄을 완성해보세요.',
        prompt_en: '[One Line] Complete the line to show ON or OFF in #badge based on whether dark mode is active.',
        hint_ko: 'dark 클래스 포함 여부를 삼항 조건으로 확인해 badge 텍스트에 대입하세요.',
        hint_en: 'Use classList.contains with a ternary to set badge.textContent.',
        starterCode: '<div id="card" class="card"><span id="badge">OFF</span> <button id="modeBtn" class="btn">Mode</button></div>',
        templateCode: `const card = document.querySelector('#card');
const badge = document.querySelector('#badge');
const modeBtn = document.querySelector('#modeBtn');
modeBtn.addEventListener('click', () => {
  card.classList.toggle('dark');
  ${b("badge.textContent = card.classList.contains('dark') ? 'ON' : 'OFF';")}
});`,
        targetCode: `const card = document.querySelector('#card');
const badge = document.querySelector('#badge');
const modeBtn = document.querySelector('#modeBtn');
modeBtn.addEventListener('click', () => {
  card.classList.toggle('dark');
  badge.textContent = card.classList.contains('dark') ? 'ON' : 'OFF';
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#modeBtn', type: 'click' }],
          },
        ],
      },
      {
        id: 29,
        step: 14,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko: '[출력 결과 예측] 아래 코드를 실행했을 때 출력되는 결과를 골라보세요.',
        prompt_en: '[Predict Output] Choose the output produced by running this code.',
        hint_ko: '불리언 상태가 세 번 반전된 뒤의 값을 따라가보세요.',
        hint_en: 'Track the boolean flag across three toggles.',
        targetCode: `let isDark = false;
isDark = !isDark;
isDark = !isDark;
isDark = !isDark;
console.log(isDark ? 'Dark' : 'Light');`,
        choices: ['Dark', 'Light', 'true', 'false'],
        correctChoiceIndex: 0,
      },
      {
        id: 30,
        step: 15,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko: '[출력 결과 예측] 아래 코드를 실행했을 때 출력되는 결과를 골라보세요.',
        prompt_en: '[Predict Output] Choose the output produced by running this code.',
        hint_ko: '활성 상태가 켜질 때는 1 증가하고 꺼질 때는 1 감소합니다.',
        hint_en: 'Likes increase when active turns true and decrease when it turns false.',
        targetCode: `let active = false;
let likes = 10;
function tap() {
  active = !active;
  likes += active ? 1 : -1;
}
tap();
tap();
console.log(likes);`,
        choices: ['9', '10', '11', '12'],
        correctChoiceIndex: 1,
      },
    ],
  }),

  // ==========================================================================
  // Level 3 (15 Q): Inline Styles, Attributes & Button Lock
  // ==========================================================================
  mkRound({
    roundNumber: 3,
    title_ko: '스타일·속성 제어와 버튼 잠금',
    title_en: 'Inline Styles, Attributes & Button Lock',
    description_ko: '요소의 인라인 스타일과 HTML 속성을 제어하고 조건에 따라 버튼을 비활성화하는 방법을 익힙니다.',
    description_en: 'Control inline styles and HTML attributes dynamically and disable buttons when limits are reached.',
    css: CSS_LV3,
    questions: [
      {
        id: 31,
        step: 1,
        type: 'typing',
        kind: 'standard',
        prompt_ko: '#growBtn을 클릭하면 #bar의 가로 너비를 60%로 바꾸는 코드를 작성해보세요.',
        prompt_en: 'Write code that sets the width of #bar to 60% when #growBtn is clicked.',
        hint_ko: '요소의 style.width 속성에 퍼센트 문자열을 대입하세요.',
        hint_en: 'Assign a percentage string to bar.style.width inside the click handler.',
        starterCode: '<div class="card"><div class="bar"><div id="bar" class="bar-fill"></div></div><button id="growBtn" class="btn">Fill 60%</button></div>',
        targetCode: `const bar = document.querySelector('#bar');
const growBtn = document.querySelector('#growBtn');
growBtn.addEventListener('click', () => {
  bar.style.width = '60%';
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#growBtn', type: 'click' }],
          },
        ],
      },
      {
        id: 32,
        step: 2,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 버튼을 클릭했을 때 진행 바의 너비가 80%로 바뀌도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the code so clicking the button changes the bar width to 80%.',
        hint_ko: '요소의 인라인 CSS 속성에 접근하는 이름을 입력하세요.',
        hint_en: 'Enter the property used to modify inline CSS on an element.',
        starterCode: '<div class="card"><div class="bar"><div id="bar" class="bar-fill"></div></div><button id="fillBtn" class="btn">Fill 80%</button></div>',
        templateCode: `const bar = document.querySelector('#bar');
const fillBtn = document.querySelector('#fillBtn');
fillBtn.addEventListener('click', () => {
  bar.${b('style')}.width = '80%';
});`,
        targetCode: `const bar = document.querySelector('#bar');
const fillBtn = document.querySelector('#fillBtn');
fillBtn.addEventListener('click', () => {
  bar.style.width = '80%';
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#fillBtn', type: 'click' }],
          },
        ],
      },
      {
        id: 33,
        step: 3,
        type: 'typing',
        kind: 'standard',
        prompt_ko: '#sendBtn을 한 번 클릭하면 버튼을 비활성화하고 글자를 Sent로 바꾸는 코드를 작성해보세요.',
        prompt_en: 'Write code that disables #sendBtn and changes its text to Sent after one click.',
        hint_ko: 'disabled 속성을 true로 설정하고 textContent를 변경하세요.',
        hint_en: 'Set sendBtn.disabled to true and update its textContent.',
        starterCode: '<div class="card"><button id="sendBtn" class="btn">Send</button></div>',
        targetCode: `const sendBtn = document.querySelector('#sendBtn');
sendBtn.addEventListener('click', () => {
  sendBtn.disabled = true;
  sendBtn.textContent = 'Sent';
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#sendBtn', type: 'click' },
              { selector: '#sendBtn', type: 'click' },
            ],
          },
        ],
      },
      {
        id: 34,
        step: 4,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 쿠폰 버튼을 한 번 누른 뒤 다시 누를 수 없도록 잠그게 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the code so the claim button locks after a single click.',
        hint_ko: '버튼을 비활성화 상태로 만드는 불리언 속성을 적어보세요.',
        hint_en: 'Enter the boolean property that disables a button.',
        starterCode: '<div class="card"><button id="claimBtn" class="btn">Claim</button></div>',
        templateCode: `const claimBtn = document.querySelector('#claimBtn');
claimBtn.addEventListener('click', () => {
  claimBtn.${b('disabled')} = true;
  claimBtn.textContent = 'Done';
});`,
        targetCode: `const claimBtn = document.querySelector('#claimBtn');
claimBtn.addEventListener('click', () => {
  claimBtn.disabled = true;
  claimBtn.textContent = 'Done';
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#claimBtn', type: 'click' }],
          },
        ],
      },
      {
        id: 35,
        step: 5,
        type: 'typing',
        kind: 'standard',
        prompt_ko: '#readyBtn 클릭 시 #badge에 aria-label 속성을 Ready로 설정하고 배경색을 navy로 바꾸는 코드를 작성해보세요.',
        prompt_en: 'Set aria-label to Ready and backgroundColor to navy on #badge when #readyBtn is clicked.',
        hint_ko: 'setAttribute로 속성을 지정하고 style.backgroundColor로 배경색을 변경합니다.',
        hint_en: 'Use setAttribute for aria-label and style.backgroundColor for the color.',
        starterCode: '<div class="card"><span id="badge" class="badge">Wait</span> <button id="readyBtn" class="btn">Ready</button></div>',
        targetCode: `const badge = document.querySelector('#badge');
const readyBtn = document.querySelector('#readyBtn');
readyBtn.addEventListener('click', () => {
  badge.setAttribute('aria-label', 'Ready');
  badge.style.backgroundColor = 'navy';
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#readyBtn', type: 'click' }],
          },
        ],
      },
      {
        id: 36,
        step: 6,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 버튼 클릭 시 배지에 접근성 역할 속성이 추가되도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the code so clicking the button sets the role attribute on the badge.',
        hint_ko: 'HTML 속성의 이름과 값을 지정하는 메서드를 적어보세요.',
        hint_en: 'Enter the method that assigns an HTML attribute name and value.',
        starterCode: '<div class="card"><span id="badge" class="badge">Info</span> <button id="markBtn" class="btn">Mark</button></div>',
        templateCode: `const badge = document.querySelector('#badge');
const markBtn = document.querySelector('#markBtn');
markBtn.addEventListener('click', () => {
  badge.${b('setAttribute')}('role', 'status');
});`,
        targetCode: `const badge = document.querySelector('#badge');
const markBtn = document.querySelector('#markBtn');
markBtn.addEventListener('click', () => {
  badge.setAttribute('role', 'status');
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#markBtn', type: 'click' }],
          },
        ],
      },
      {
        id: 37,
        step: 7,
        type: 'typing',
        kind: 'standard',
        prompt_ko: '#stepBtn 클릭마다 pct를 25씩 늘려 #bar 너비에 반영하고 100 이상이면 버튼을 잠그는 코드를 작성해보세요.',
        prompt_en: 'Increase pct by 25 on #stepBtn click, update #bar width, and disable the button at 100 or more.',
        hint_ko: '숫자 pct 뒤에 퍼센트 기호를 붙여 너비를 설정하고 조건문으로 disabled를 true로 바꿉니다.',
        hint_en: 'Append a percent sign to pct for bar.style.width and disable stepBtn at 100.',
        starterCode: '<div class="card"><div class="bar"><div id="bar" class="bar-fill"></div></div><button id="stepBtn" class="btn">+25%</button></div>',
        targetCode: `let pct = 0;
const bar = document.querySelector('#bar');
const stepBtn = document.querySelector('#stepBtn');
stepBtn.addEventListener('click', () => {
  pct += 25;
  bar.style.width = pct + '%';
  if (pct >= 100) {
    stepBtn.disabled = true;
  }
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#stepBtn', type: 'click' },
              { selector: '#stepBtn', type: 'click' },
              { selector: '#stepBtn', type: 'click' },
              { selector: '#stepBtn', type: 'click' },
              { selector: '#stepBtn', type: 'click' },
            ],
          },
        ],
      },
      {
        id: 38,
        step: 8,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 진행률이 100에 도달하면 버튼이 비활성화되도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the condition so the button locks once progress reaches 100.',
        hint_ko: 'pct가 100 이상인지 비교하는 조건을 적어보세요.',
        hint_en: 'Write the condition checking whether pct is at least 100.',
        starterCode: '<div class="card"><div class="bar"><div id="bar" class="bar-fill"></div></div><button id="stepBtn" class="btn">+50%</button></div>',
        templateCode: `let pct = 0;
const bar = document.querySelector('#bar');
const stepBtn = document.querySelector('#stepBtn');
stepBtn.addEventListener('click', () => {
  pct += 50;
  bar.style.width = pct + '%';
  if (${b('pct >= 100')}) {
    stepBtn.disabled = true;
  }
});`,
        targetCode: `let pct = 0;
const bar = document.querySelector('#bar');
const stepBtn = document.querySelector('#stepBtn');
stepBtn.addEventListener('click', () => {
  pct += 50;
  bar.style.width = pct + '%';
  if (pct >= 100) {
    stepBtn.disabled = true;
  }
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#stepBtn', type: 'click' },
              { selector: '#stepBtn', type: 'click' },
              { selector: '#stepBtn', type: 'click' },
            ],
          },
        ],
      },
      {
        id: 39,
        step: 9,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 완료 버튼을 누르면 카드를 활성화하고 진행 바를 가득 채운 뒤 버튼을 잠그도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the code to activate the card, fill the bar to 100%, and lock the button.',
        hint_ko: '클래스 추가 메서드, 너비 스타일 속성, 버튼 비활성화 속성을 떠올려보세요.',
        hint_en: 'Think of adding a class, setting bar width, and disabling the button.',
        starterCode: '<div id="card" class="card"><div class="bar"><div id="bar" class="bar-fill"></div></div><button id="doneBtn" class="btn">Complete</button></div>',
        templateCode: `const card = document.querySelector('#card');
const bar = document.querySelector('#bar');
const doneBtn = document.querySelector('#doneBtn');
doneBtn.addEventListener('click', () => {
  card.classList.${b('add')}('active');
  bar.style.${b('width')} = '100%';
  doneBtn.${b('disabled')} = true;
});`,
        targetCode: `const card = document.querySelector('#card');
const bar = document.querySelector('#bar');
const doneBtn = document.querySelector('#doneBtn');
doneBtn.addEventListener('click', () => {
  card.classList.add('active');
  bar.style.width = '100%';
  doneBtn.disabled = true;
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#doneBtn', type: 'click' }],
          },
        ],
      },
      {
        id: 40,
        step: 10,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko: '[틀린 곳 수정] 버튼 클릭 시 배지에 알림 역할 속성이 설정되도록 틀린 곳을 수정해보세요.',
        prompt_en: '[Fix Bug] Fix the code so clicking the button sets the alert role attribute on the badge.',
        hint_ko: '속성을 읽는 메서드가 아니라 새 값을 지정하는 메서드를 써야 합니다.',
        hint_en: 'Use the attribute setter method instead of the getter.',
        starterCode: '<div class="card"><span id="badge" class="badge">Notice</span> <button id="alertBtn" class="btn">Alert</button></div>',
        templateCode: `const badge = document.querySelector('#badge');
const alertBtn = document.querySelector('#alertBtn');
alertBtn.addEventListener('click', () => {
  badge.getAttribute('role', 'alert');
});`,
        targetCode: `const badge = document.querySelector('#badge');
const alertBtn = document.querySelector('#alertBtn');
alertBtn.addEventListener('click', () => {
  badge.setAttribute('role', 'alert');
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#alertBtn', type: 'click' }],
          },
        ],
      },
      {
        id: 41,
        step: 11,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko: '[틀린 곳 수정] 버튼을 2번 클릭했을 때 잠기도록 틀린 곳을 수정해보세요.',
        prompt_en: '[Fix Bug] Fix the code so the button locks once it has been clicked 2 times.',
        hint_ko: '비교 방향이 반대여서 첫 클릭에 바로 잠겨버립니다.',
        hint_en: 'The comparison direction is reversed, locking on the first click.',
        starterCode: '<div class="card"><p id="count">0</p><button id="tapBtn" class="btn">Tap</button></div>',
        templateCode: `let count = 0;
const countEl = document.querySelector('#count');
const tapBtn = document.querySelector('#tapBtn');
tapBtn.addEventListener('click', () => {
  count += 1;
  countEl.textContent = count;
  tapBtn.disabled = count <= 2;
});`,
        targetCode: `let count = 0;
const countEl = document.querySelector('#count');
const tapBtn = document.querySelector('#tapBtn');
tapBtn.addEventListener('click', () => {
  count += 1;
  countEl.textContent = count;
  tapBtn.disabled = count >= 2;
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#tapBtn', type: 'click' },
              { selector: '#tapBtn', type: 'click' },
              { selector: '#tapBtn', type: 'click' },
            ],
          },
        ],
      },
      {
        id: 42,
        step: 12,
        type: 'typing',
        kind: 'one_line',
        prompt_ko: '[한 줄 완성] 현재 pct 값을 진행 바의 가로 너비 퍼센트로 적용하도록 빈 줄을 완성해보세요.',
        prompt_en: '[One Line] Complete the line to apply pct as the percentage width of #bar.',
        hint_ko: 'bar의 인라인 너비 스타일에 pct와 퍼센트 문자를 이어 대입하세요.',
        hint_en: 'Set bar.style.width using pct followed by a percent sign.',
        starterCode: '<div class="card"><div class="bar"><div id="bar" class="bar-fill"></div></div><button id="stepBtn" class="btn">+20%</button></div>',
        templateCode: `let pct = 0;
const bar = document.querySelector('#bar');
const stepBtn = document.querySelector('#stepBtn');
stepBtn.addEventListener('click', () => {
  pct += 20;
  ${b("bar.style.width = pct + '%';")}
});`,
        targetCode: `let pct = 0;
const bar = document.querySelector('#bar');
const stepBtn = document.querySelector('#stepBtn');
stepBtn.addEventListener('click', () => {
  pct += 20;
  bar.style.width = pct + '%';
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#stepBtn', type: 'click' },
              { selector: '#stepBtn', type: 'click' },
            ],
          },
        ],
      },
      {
        id: 43,
        step: 13,
        type: 'typing',
        kind: 'one_line',
        prompt_ko: '[한 줄 완성] 버튼 클릭 시 #muteBtn에 aria-pressed 속성을 true로 지정하도록 빈 줄을 완성해보세요.',
        prompt_en: '[One Line] Complete the line to set aria-pressed to true on #muteBtn when clicked.',
        hint_ko: '속성 설정 메서드로 속성 이름과 문자열 값을 전달하세요.',
        hint_en: 'Call setAttribute with the attribute name and string value.',
        starterCode: '<div class="card"><button id="muteBtn" class="btn">Mute</button></div>',
        templateCode: `const muteBtn = document.querySelector('#muteBtn');
muteBtn.addEventListener('click', () => {
  ${b("muteBtn.setAttribute('aria-pressed', 'true');")}
});`,
        targetCode: `const muteBtn = document.querySelector('#muteBtn');
muteBtn.addEventListener('click', () => {
  muteBtn.setAttribute('aria-pressed', 'true');
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#muteBtn', type: 'click' }],
          },
        ],
      },
      {
        id: 44,
        step: 14,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko: '[출력 결과 예측] 아래 코드를 실행했을 때 출력되는 결과를 골라보세요.',
        prompt_en: '[Predict Output] Choose the output produced by running this code.',
        hint_ko: '한 번 클릭할 때마다 25씩 늘어나고 두 번 실행한 결과를 문자열로 이어봅니다.',
        hint_en: 'Add 25 twice and concatenate with the percent sign.',
        targetCode: `let pct = 0;
pct += 25;
pct += 25;
console.log(pct + '%');`,
        choices: ['25%', '50%', '75%', '100%'],
        correctChoiceIndex: 1,
      },
      {
        id: 45,
        step: 15,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko: '[출력 결과 예측] 아래 코드를 실행했을 때 출력되는 결과를 골라보세요.',
        prompt_en: '[Predict Output] Choose the output produced by running this code.',
        hint_ko: 'disabled가 true가 된 이후의 호출은 즉시 종료되어 값이 바뀌지 않습니다.',
        hint_en: 'Calls after disabled becomes true return early without changing count.',
        targetCode: `let count = 0;
let disabled = false;
function press() {
  if (disabled) return;
  count += 1;
  if (count >= 2) disabled = true;
}
press();
press();
press();
console.log(count);`,
        choices: ['1', '2', '3', '0'],
        correctChoiceIndex: 1,
      },
    ],
  }),

  // ==========================================================================
  // Level 4 (15 Q): Dataset Attributes & Event Target
  // ==========================================================================
  mkRound({
    roundNumber: 4,
    title_ko: '데이터 속성(dataset)과 이벤트 대상',
    title_en: 'Dataset Attributes & Event Target',
    description_ko: 'event.target과 dataset 속성으로 클릭된 요소의 데이터를 읽어 테마와 점수를 동적으로 반영합니다.',
    description_en: 'Read custom data attributes from event.target to update themes, labels, and ratings dynamically.',
    css: CSS_LV4,
    questions: [
      {
        id: 46,
        step: 1,
        type: 'typing',
        kind: 'standard',
        prompt_ko: '#palette 클릭 시 클릭된 버튼의 data-color 값을 읽어 #preview 배경색에 적용하는 코드를 작성해보세요.',
        prompt_en: 'Read data-color from the clicked button inside #palette and apply it to #preview backgroundColor.',
        hint_ko: 'e.target.dataset.color가 있을 때만 preview.style.backgroundColor에 대입합니다.',
        hint_en: 'Read e.target.dataset.color and apply it if present.',
        starterCode: '<div class="card"><div id="preview" class="preview"></div><div id="palette" class="palette"><button id="swBlue" class="swatch" data-color="steelblue">Blue</button><button id="swCoral" class="swatch" data-color="coral">Coral</button></div></div>',
        targetCode: `const preview = document.querySelector('#preview');
const palette = document.querySelector('#palette');
palette.addEventListener('click', (e) => {
  const color = e.target.dataset.color;
  if (color) {
    preview.style.backgroundColor = color;
  }
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#swBlue', type: 'click' }],
          },
        ],
      },
      {
        id: 47,
        step: 2,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 클릭된 색상 버튼의 사용자 정의 데이터 값을 읽도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the code to read the custom data value from the clicked color button.',
        hint_ko: 'HTML의 data-* 속성에 접근할 때 사용하는 객체 이름을 입력하세요.',
        hint_en: 'Enter the property used to access data-* attributes.',
        starterCode: '<div class="card"><div id="preview" class="preview"></div><div id="palette" class="palette"><button id="swGreen" class="swatch" data-color="seagreen">Green</button></div></div>',
        templateCode: `const preview = document.querySelector('#preview');
const palette = document.querySelector('#palette');
palette.addEventListener('click', (e) => {
  const color = e.target.${b('dataset')}.color;
  if (color) {
    preview.style.backgroundColor = color;
  }
});`,
        targetCode: `const preview = document.querySelector('#preview');
const palette = document.querySelector('#palette');
palette.addEventListener('click', (e) => {
  const color = e.target.dataset.color;
  if (color) {
    preview.style.backgroundColor = color;
  }
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#swGreen', type: 'click' }],
          },
        ],
      },
      {
        id: 48,
        step: 3,
        type: 'typing',
        kind: 'standard',
        prompt_ko: '#stars 클릭 시 클릭된 버튼의 data-score 값을 #out에 표시하는 코드를 작성해보세요.',
        prompt_en: 'Read data-score from the clicked button inside #stars and display it in #out.',
        hint_ko: 'e.target.dataset.score 값이 존재하면 out.textContent에 반영합니다.',
        hint_en: 'Check e.target.dataset.score and assign it to out.textContent.',
        starterCode: '<div class="card"><p id="out">0</p><div id="stars" class="stars"><button id="s3" class="btn" data-score="3">3</button><button id="s5" class="btn" data-score="5">5</button></div></div>',
        targetCode: `const out = document.querySelector('#out');
const stars = document.querySelector('#stars');
stars.addEventListener('click', (e) => {
  const score = e.target.dataset.score;
  if (score) {
    out.textContent = score;
  }
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#s5', type: 'click' }],
          },
        ],
      },
      {
        id: 49,
        step: 4,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 실제로 클릭된 별점 요소를 가리키도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the code to reference the actual element that was clicked.',
        hint_ko: '이벤트 객체에서 이벤트가 발생한 대상 요소를 나타내는 속성을 입력하세요.',
        hint_en: 'Enter the event property that points to the clicked element.',
        starterCode: '<div class="card"><p id="out">0</p><div id="stars" class="stars"><button id="s4" class="btn" data-score="4">4</button></div></div>',
        templateCode: `const out = document.querySelector('#out');
const stars = document.querySelector('#stars');
stars.addEventListener('click', (e) => {
  const score = e.${b('target')}.dataset.score;
  if (score) {
    out.textContent = score;
  }
});`,
        targetCode: `const out = document.querySelector('#out');
const stars = document.querySelector('#stars');
stars.addEventListener('click', (e) => {
  const score = e.target.dataset.score;
  if (score) {
    out.textContent = score;
  }
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#s4', type: 'click' }],
          },
        ],
      },
      {
        id: 50,
        step: 5,
        type: 'typing',
        kind: 'standard',
        prompt_ko: '#picker 클릭 시 data-bg-color 속성을 읽어 #card의 배경색으로 적용하는 코드를 작성해보세요.',
        prompt_en: 'Read data-bg-color from clicked buttons in #picker and apply it to #card backgroundColor.',
        hint_ko: '하이픈이 들어간 data-bg-color는 자바스크립트에서 카멜 표기법으로 접근합니다.',
        hint_en: 'Hyphenated data-bg-color maps to camelCase on dataset.',
        starterCode: '<div id="card" class="card"><div id="picker" class="row"><button id="optWarm" class="btn" data-bg-color="ivory">Warm</button><button id="optCool" class="btn" data-bg-color="aliceblue">Cool</button></div></div>',
        targetCode: `const card = document.querySelector('#card');
const picker = document.querySelector('#picker');
picker.addEventListener('click', (e) => {
  const bg = e.target.dataset.bgColor;
  if (bg) {
    card.style.backgroundColor = bg;
  }
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#optCool', type: 'click' }],
          },
        ],
      },
      {
        id: 51,
        step: 6,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 하이픈이 있는 배경색 데이터 속성을 읽어 카드에 반영하도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the code to read the hyphenated background color data attribute.',
        hint_ko: 'data-bg-color의 하이픈을 없애고 두 번째 단어 첫 글자를 대문자로 적어보세요.',
        hint_en: 'Convert bg-color to camelCase for dataset access.',
        starterCode: '<div id="card" class="card"><div id="picker" class="row"><button id="optWarm" class="btn" data-bg-color="ivory">Warm</button></div></div>',
        templateCode: `const card = document.querySelector('#card');
const picker = document.querySelector('#picker');
picker.addEventListener('click', (e) => {
  const bg = e.target.dataset.${b('bgColor')};
  if (bg) {
    card.style.backgroundColor = bg;
  }
});`,
        targetCode: `const card = document.querySelector('#card');
const picker = document.querySelector('#picker');
picker.addEventListener('click', (e) => {
  const bg = e.target.dataset.bgColor;
  if (bg) {
    card.style.backgroundColor = bg;
  }
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#optWarm', type: 'click' }],
          },
        ],
      },
      {
        id: 52,
        step: 7,
        type: 'typing',
        kind: 'standard',
        prompt_ko: '#controls 클릭 시 버튼의 data-step 값을 숫자로 변환해 total에 더하고 #total에 표시하는 코드를 작성해보세요.',
        prompt_en: 'Convert data-step from clicked buttons in #controls to a number, add it to total, and update #total.',
        hint_ko: 'dataset 값은 문자열이므로 Number로 변환한 뒤 total에 누적하세요.',
        hint_en: 'Wrap the dataset string in Number before adding it to total.',
        starterCode: '<div class="card"><p id="total">0</p><div id="controls" class="row"><button id="step1" class="btn" data-step="1">+1</button><button id="step5" class="btn" data-step="5">+5</button></div></div>',
        targetCode: `let total = 0;
const totalEl = document.querySelector('#total');
const controls = document.querySelector('#controls');
controls.addEventListener('click', (e) => {
  const step = e.target.dataset.step;
  if (step) {
    total += Number(step);
    totalEl.textContent = total;
  }
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#step1', type: 'click' },
              { selector: '#step5', type: 'click' },
            ],
          },
        ],
      },
      {
        id: 53,
        step: 8,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 데이터 속성에서 읽은 값을 숫자로 더해 합계를 구하도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the code so the step value is converted to a number before adding.',
        hint_ko: '문자열을 숫자로 바꾸는 내장 함수를 적어보세요.',
        hint_en: 'Use the built-in function that converts a string to a number.',
        starterCode: '<div class="card"><p id="total">0</p><div id="controls" class="row"><button id="step5" class="btn" data-step="5">+5</button></div></div>',
        templateCode: `let total = 0;
const totalEl = document.querySelector('#total');
const controls = document.querySelector('#controls');
controls.addEventListener('click', (e) => {
  const step = e.target.dataset.step;
  if (step) {
    total += ${b('Number')}(step);
    totalEl.textContent = total;
  }
});`,
        targetCode: `let total = 0;
const totalEl = document.querySelector('#total');
const controls = document.querySelector('#controls');
controls.addEventListener('click', (e) => {
  const step = e.target.dataset.step;
  if (step) {
    total += Number(step);
    totalEl.textContent = total;
  }
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#step5', type: 'click' },
              { selector: '#step5', type: 'click' },
            ],
          },
        ],
      },
      {
        id: 54,
        step: 9,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 선택한 모드 버튼의 데이터 값을 읽어 카드 속성과 화면 문구에 반영하도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the code to read the clicked mode data and update both the card attribute and label.',
        hint_ko: '클릭 대상, 데이터 속성 객체, HTML 속성 지정 메서드를 차례로 떠올려보세요.',
        hint_en: 'Recall the clicked element property, dataset object, and attribute setter.',
        starterCode: '<div id="card" class="card"><p id="label">none</p><div id="modes" class="row"><button id="mPro" class="btn" data-mode="pro">Pro</button><button id="mEco" class="btn" data-mode="eco">Eco</button></div></div>',
        templateCode: `const card = document.querySelector('#card');
const label = document.querySelector('#label');
const modes = document.querySelector('#modes');
modes.addEventListener('click', (e) => {
  const mode = e.${b('target')}.${b('dataset')}.mode;
  if (mode) {
    card.${b('setAttribute')}('data-active', mode);
    label.textContent = mode;
  }
});`,
        targetCode: `const card = document.querySelector('#card');
const label = document.querySelector('#label');
const modes = document.querySelector('#modes');
modes.addEventListener('click', (e) => {
  const mode = e.target.dataset.mode;
  if (mode) {
    card.setAttribute('data-active', mode);
    label.textContent = mode;
  }
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#mPro', type: 'click' }],
          },
        ],
      },
      {
        id: 55,
        step: 10,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko: '[틀린 곳 수정] 색상 버튼을 클릭했을 때 미리보기 배경색이 바뀌도록 틀린 곳을 수정해보세요.',
        prompt_en: '[Fix Bug] Fix the code so clicking a color swatch updates the preview background.',
        hint_ko: 'HTML 버튼에 선언된 데이터 속성 이름과 자바스크립트에서 읽는 이름이 일치하는지 확인하세요.',
        hint_en: 'Check whether the dataset key matches the HTML data attribute name.',
        starterCode: '<div class="card"><div id="preview" class="preview"></div><div id="palette" class="palette"><button id="swBlue" class="swatch" data-color="steelblue">Blue</button></div></div>',
        templateCode: `const preview = document.querySelector('#preview');
const palette = document.querySelector('#palette');
palette.addEventListener('click', (e) => {
  const c = e.target.dataset.theme;
  if (c) {
    preview.style.backgroundColor = c;
  }
});`,
        targetCode: `const preview = document.querySelector('#preview');
const palette = document.querySelector('#palette');
palette.addEventListener('click', (e) => {
  const c = e.target.dataset.color;
  if (c) {
    preview.style.backgroundColor = c;
  }
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#swBlue', type: 'click' }],
          },
        ],
      },
      {
        id: 56,
        step: 11,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko: '[틀린 곳 수정] 증가 버튼을 여러 번 눌렀을 때 문자열이 이어지지 않고 숫자로 합산되도록 틀린 곳을 수정해보세요.',
        prompt_en: '[Fix Bug] Fix the code so clicking the step buttons adds numbers instead of concatenating strings.',
        hint_ko: '문자열로 변환하면 숫자가 더해지지 않고 글자가 옆으로 붙습니다.',
        hint_en: 'Converting to a string joins characters instead of adding numbers.',
        starterCode: '<div class="card"><p id="total">0</p><div id="controls" class="row"><button id="step5" class="btn" data-step="5">+5</button></div></div>',
        templateCode: `let total = 0;
const totalEl = document.querySelector('#total');
const controls = document.querySelector('#controls');
controls.addEventListener('click', (e) => {
  const step = e.target.dataset.step;
  if (step) {
    total += String(step);
    totalEl.textContent = total;
  }
});`,
        targetCode: `let total = 0;
const totalEl = document.querySelector('#total');
const controls = document.querySelector('#controls');
controls.addEventListener('click', (e) => {
  const step = e.target.dataset.step;
  if (step) {
    total += Number(step);
    totalEl.textContent = total;
  }
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#step5', type: 'click' },
              { selector: '#step5', type: 'click' },
            ],
          },
        ],
      },
      {
        id: 57,
        step: 12,
        type: 'typing',
        kind: 'one_line',
        prompt_ko: '[한 줄 완성] 클릭된 요소의 data-color 값을 color 변수에 저장하도록 빈 줄을 완성해보세요.',
        prompt_en: '[One Line] Complete the line to store the clicked element data-color value in color.',
        hint_ko: '이벤트 대상의 데이터 속성에서 color를 꺼내 const 변수에 담으세요.',
        hint_en: 'Read e.target.dataset.color into const color.',
        starterCode: '<div class="card"><div id="preview" class="preview"></div><div id="palette" class="palette"><button id="swCoral" class="swatch" data-color="coral">Coral</button></div></div>',
        templateCode: `const preview = document.querySelector('#preview');
const palette = document.querySelector('#palette');
palette.addEventListener('click', (e) => {
  ${b('const color = e.target.dataset.color;')}
  if (color) {
    preview.style.backgroundColor = color;
  }
});`,
        targetCode: `const preview = document.querySelector('#preview');
const palette = document.querySelector('#palette');
palette.addEventListener('click', (e) => {
  const color = e.target.dataset.color;
  if (color) {
    preview.style.backgroundColor = color;
  }
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#swCoral', type: 'click' }],
          },
        ],
      },
      {
        id: 58,
        step: 13,
        type: 'typing',
        kind: 'one_line',
        prompt_ko: '[한 줄 완성] 클릭된 버튼의 data-step 값을 숫자로 바꿔 total에 더하도록 빈 줄을 완성해보세요.',
        prompt_en: '[One Line] Complete the line to convert data-step to a number and add it to total.',
        hint_ko: 'step 값을 숫자로 변환해 total에 누적 대입하세요.',
        hint_en: 'Add Number(step) to total.',
        starterCode: '<div class="card"><p id="total">0</p><div id="controls" class="row"><button id="step3" class="btn" data-step="3">+3</button></div></div>',
        templateCode: `let total = 0;
const totalEl = document.querySelector('#total');
const controls = document.querySelector('#controls');
controls.addEventListener('click', (e) => {
  const step = e.target.dataset.step;
  if (step) {
    ${b('total += Number(step);')}
    totalEl.textContent = total;
  }
});`,
        targetCode: `let total = 0;
const totalEl = document.querySelector('#total');
const controls = document.querySelector('#controls');
controls.addEventListener('click', (e) => {
  const step = e.target.dataset.step;
  if (step) {
    total += Number(step);
    totalEl.textContent = total;
  }
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#step3', type: 'click' },
              { selector: '#step3', type: 'click' },
            ],
          },
        ],
      },
      {
        id: 59,
        step: 14,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko: '[출력 결과 예측] 아래 코드를 실행했을 때 출력되는 결과를 골라보세요.',
        prompt_en: '[Predict Output] Choose the output produced by running this code.',
        hint_ko: '객체에서 꺼낸 문자열 값을 숫자로 바꾼 뒤 덧셈 결과를 확인하세요.',
        hint_en: 'Convert the string property to a number before adding.',
        targetCode: `const dataset = { step: '5' };
let total = 10;
total += Number(dataset.step);
console.log(total);`,
        choices: ['105', '15', '5', '10'],
        correctChoiceIndex: 1,
      },
      {
        id: 60,
        step: 15,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko: '[출력 결과 예측] 아래 코드를 실행했을 때 출력되는 결과를 골라보세요.',
        prompt_en: '[Predict Output] Choose the output produced by running this code.',
        hint_ko: '속성이 없는 경우 undefined가 되어 조건문이 실행되지 않습니다.',
        hint_en: 'A missing property is undefined, so the if block is skipped.',
        targetCode: `const dataset = { color: 'navy' };
let bg = 'white';
if (dataset.theme) {
  bg = dataset.theme;
} else if (dataset.color) {
  bg = dataset.color;
}
console.log(bg);`,
        choices: ['white', 'navy', 'undefined', 'theme'],
        correctChoiceIndex: 1,
      },
    ],
  }),

  // ==========================================================================
  // Level 5 (10 Q Finale): Section 1 Capstone Challenge
  // ==========================================================================
  mkRound({
    roundNumber: 5,
    title_ko: '섹션 1 종합 문제풀이',
    title_en: 'Section 1 Capstone Challenge',
    description_ko: '클릭 카운터, 클래스 토글, 스타일·잠금 제어, 데이터 속성을 결합해 섹션 1 핵심 인터랙션을 완성합니다.',
    description_en: 'Combine click counters, class toggles, styles, button locks, and datasets to master Section 1.',
    css: CSS_LV5,
    questions: [
      {
        id: 61,
        step: 1,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 클릭마다 진행률을 25%씩 올려 진행 바 너비에 반영하도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the code to increase progress by 25% on each click and update the bar width.',
        hint_ko: '재할당 변수 선언, 클릭 이벤트 이름, 인라인 너비 속성을 떠올려보세요.',
        hint_en: 'Recall mutable variable declaration, click event name, and inline width.',
        starterCode: '<div class="card"><div class="bar"><div id="bar" class="bar-fill"></div></div><button id="stepBtn" class="btn">+25%</button></div>',
        templateCode: `${b('let')} pct = 0;
const bar = document.querySelector('#bar');
const stepBtn = document.querySelector('#stepBtn');
stepBtn.addEventListener(${b("'click'")}, () => {
  pct += 25;
  bar.style.${b('width')} = pct + '%';
});`,
        targetCode: `let pct = 0;
const bar = document.querySelector('#bar');
const stepBtn = document.querySelector('#stepBtn');
stepBtn.addEventListener('click', () => {
  pct += 25;
  bar.style.width = pct + '%';
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#stepBtn', type: 'click' },
              { selector: '#stepBtn', type: 'click' },
            ],
          },
        ],
      },
      {
        id: 62,
        step: 2,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 테마 버튼 클릭 시 다크모드를 전환하고 현재 상태를 화면 문구로 표시하도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the code to switch dark mode and show the active mode text.',
        hint_ko: '클래스 반전, 포함 여부 검사, 텍스트 속성을 차례로 생각해보세요.',
        hint_en: 'Think of toggling a class, checking if it exists, and setting text.',
        starterCode: '<div id="card" class="card"><p id="label">Light</p><button id="modeBtn" class="btn">Theme</button></div>',
        templateCode: `const card = document.querySelector('#card');
const label = document.querySelector('#label');
const modeBtn = document.querySelector('#modeBtn');
modeBtn.addEventListener('click', () => {
  card.classList.${b('toggle')}('dark');
  const isDark = card.classList.${b('contains')}('dark');
  label.${b('textContent')} = isDark ? 'Dark' : 'Light';
});`,
        targetCode: `const card = document.querySelector('#card');
const label = document.querySelector('#label');
const modeBtn = document.querySelector('#modeBtn');
modeBtn.addEventListener('click', () => {
  card.classList.toggle('dark');
  const isDark = card.classList.contains('dark');
  label.textContent = isDark ? 'Dark' : 'Light';
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#modeBtn', type: 'click' }],
          },
        ],
      },
      {
        id: 63,
        step: 3,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 데이터 속성만큼 점수를 더해 10 이상이 되면 버튼을 잠그도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the code to add the button data step and disable it once total reaches 10.',
        hint_ko: '데이터 속성 접근, 숫자 변환 함수, 버튼 잠금 속성을 차례로 떠올려보세요.',
        hint_en: 'Recall dataset access, numeric conversion, and the button lock property.',
        starterCode: '<div class="card"><p id="total">0</p><button id="addBtn" class="btn" data-step="5">+5</button></div>',
        templateCode: `let total = 0;
const totalEl = document.querySelector('#total');
const addBtn = document.querySelector('#addBtn');
addBtn.addEventListener('click', (e) => {
  total += ${b('Number')}(e.target.${b('dataset')}.step);
  totalEl.textContent = total;
  if (total >= 10) {
    addBtn.${b('disabled')} = true;
  }
});`,
        targetCode: `let total = 0;
const totalEl = document.querySelector('#total');
const addBtn = document.querySelector('#addBtn');
addBtn.addEventListener('click', (e) => {
  total += Number(e.target.dataset.step);
  totalEl.textContent = total;
  if (total >= 10) {
    addBtn.disabled = true;
  }
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#addBtn', type: 'click' },
              { selector: '#addBtn', type: 'click' },
              { selector: '#addBtn', type: 'click' },
            ],
          },
        ],
      },
      {
        id: 64,
        step: 4,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko: '[틀린 곳 수정] 버튼을 클릭했을 때 카운터 숫자가 1씩 증가하도록 틀린 곳을 수정해보세요.',
        prompt_en: '[Fix Bug] Fix the code so clicking the button increments the counter by 1.',
        hint_ko: '등록된 이벤트 종류가 클릭 동작과 맞는지 확인해보세요.',
        hint_en: 'Check whether the event type matches a click interaction.',
        starterCode: '<div class="card"><p id="count">0</p><button id="inc" class="btn">+1</button></div>',
        templateCode: `let count = 0;
const countEl = document.querySelector('#count');
const incBtn = document.querySelector('#inc');
incBtn.addEventListener('focus', () => {
  count += 1;
  countEl.textContent = count;
});`,
        targetCode: `let count = 0;
const countEl = document.querySelector('#count');
const incBtn = document.querySelector('#inc');
incBtn.addEventListener('click', () => {
  count += 1;
  countEl.textContent = count;
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#inc', type: 'click' }],
          },
        ],
      },
      {
        id: 65,
        step: 5,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko: '[틀린 곳 수정] 버튼을 누를 때마다 카드의 다크모드가 켜지고 꺼지도록 틀린 곳을 수정해보세요.',
        prompt_en: '[Fix Bug] Fix the code so pressing the button switches dark mode on and off.',
        hint_ko: '클래스를 제거만 하면 다크모드가 새로 적용되지 않습니다.',
        hint_en: 'Only removing the class prevents dark mode from turning on.',
        starterCode: '<div id="card" class="card"><h3>Panel</h3><button id="modeBtn" class="btn">Toggle</button></div>',
        templateCode: `const card = document.querySelector('#card');
const modeBtn = document.querySelector('#modeBtn');
modeBtn.addEventListener('click', () => {
  card.classList.remove('dark');
});`,
        targetCode: `const card = document.querySelector('#card');
const modeBtn = document.querySelector('#modeBtn');
modeBtn.addEventListener('click', () => {
  card.classList.toggle('dark');
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#modeBtn', type: 'click' }],
          },
        ],
      },
      {
        id: 66,
        step: 6,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko: '[틀린 곳 수정] 데이터 속성의 단계 값을 숫자로 누적해 합계를 표시하도록 틀린 곳을 수정해보세요.',
        prompt_en: '[Fix Bug] Fix the code so the custom data step value is added numerically to total.',
        hint_ko: '문자열로 변환해 더하면 숫자가 합산되지 않고 이어 붙습니다.',
        hint_en: 'Converting to a string concatenates instead of adding.',
        starterCode: '<div class="card"><p id="total">0</p><div id="controls" class="row"><button id="step2" class="btn" data-step="2">+2</button></div></div>',
        templateCode: `let total = 0;
const totalEl = document.querySelector('#total');
const controls = document.querySelector('#controls');
controls.addEventListener('click', (e) => {
  const step = e.target.dataset.step;
  if (step) {
    total += String(step);
    totalEl.textContent = total;
  }
});`,
        targetCode: `let total = 0;
const totalEl = document.querySelector('#total');
const controls = document.querySelector('#controls');
controls.addEventListener('click', (e) => {
  const step = e.target.dataset.step;
  if (step) {
    total += Number(step);
    totalEl.textContent = total;
  }
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#step2', type: 'click' },
              { selector: '#step2', type: 'click' },
            ],
          },
        ],
      },
      {
        id: 67,
        step: 7,
        type: 'typing',
        kind: 'one_line',
        prompt_ko: '[한 줄 완성] 버튼 클릭 시 카드의 다크모드 상태를 반전시키도록 빈 줄을 완성해보세요.',
        prompt_en: '[One Line] Complete the line to switch the dark class on the card.',
        hint_ko: 'card의 클래스 목록에서 dark를 토글하는 한 줄을 작성하세요.',
        hint_en: 'Toggle dark on card.classList.',
        starterCode: '<div id="card" class="card"><p id="label">Light</p><button id="modeBtn" class="btn">Mode</button></div>',
        templateCode: `const card = document.querySelector('#card');
const label = document.querySelector('#label');
const modeBtn = document.querySelector('#modeBtn');
modeBtn.addEventListener('click', () => {
  ${b("card.classList.toggle('dark');")}
  label.textContent = card.classList.contains('dark') ? 'Dark' : 'Light';
});`,
        targetCode: `const card = document.querySelector('#card');
const label = document.querySelector('#label');
const modeBtn = document.querySelector('#modeBtn');
modeBtn.addEventListener('click', () => {
  card.classList.toggle('dark');
  label.textContent = card.classList.contains('dark') ? 'Dark' : 'Light';
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#modeBtn', type: 'click' }],
          },
        ],
      },
      {
        id: 68,
        step: 8,
        type: 'typing',
        kind: 'one_line',
        prompt_ko: '[한 줄 완성] count 값에 20을 곱한 퍼센트를 진행 바 너비로 적용하도록 빈 줄을 완성해보세요.',
        prompt_en: '[One Line] Complete the line to set the bar width to count times 20 percent.',
        hint_ko: 'bar의 인라인 너비에 count * 20과 퍼센트 기호를 이어 대입하세요.',
        hint_en: 'Assign count * 20 + "%" to bar.style.width.',
        starterCode: '<div class="card"><div class="bar"><div id="bar" class="bar-fill"></div></div><button id="inc" class="btn">Step</button></div>',
        templateCode: `let count = 0;
const bar = document.querySelector('#bar');
const incBtn = document.querySelector('#inc');
incBtn.addEventListener('click', () => {
  count += 1;
  ${b("bar.style.width = count * 20 + '%';")}
  if (count >= 5) incBtn.disabled = true;
});`,
        targetCode: `let count = 0;
const bar = document.querySelector('#bar');
const incBtn = document.querySelector('#inc');
incBtn.addEventListener('click', () => {
  count += 1;
  bar.style.width = count * 20 + '%';
  if (count >= 5) incBtn.disabled = true;
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#inc', type: 'click' },
              { selector: '#inc', type: 'click' },
            ],
          },
        ],
      },
      {
        id: 69,
        step: 9,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko: '[출력 결과 예측] 아래 코드를 실행했을 때 출력되는 결과를 골라보세요.',
        prompt_en: '[Predict Output] Choose the output produced by running this code.',
        hint_ko: '두 번 호출한 뒤의 count와 dark 상태를 차례로 확인하세요.',
        hint_en: 'Trace both count and dark across two calls.',
        targetCode: `let count = 0;
let dark = false;
function hit() {
  count += 1;
  dark = !dark;
}
hit();
hit();
console.log(count + ' ' + dark);`,
        choices: ['1 true', '2 false', '2 true', '1 false'],
        correctChoiceIndex: 1,
      },
      {
        id: 70,
        step: 10,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko: '[출력 결과 예측] 아래 코드를 실행했을 때 출력되는 결과를 골라보세요.',
        prompt_en: '[Predict Output] Choose the output produced by running this code.',
        hint_ko: '잠금 상태가 되면 세 번째 호출은 무시됩니다.',
        hint_en: 'Once locked becomes true, the third call exits early.',
        targetCode: `let total = 0;
let locked = false;
function add(step) {
  if (locked) return;
  total += Number(step);
  if (total >= 6) locked = true;
}
add('3');
add('3');
add('3');
console.log(total);`,
        choices: ['3', '6', '9', '33'],
        correctChoiceIndex: 1,
      },
    ],
  }),
];
