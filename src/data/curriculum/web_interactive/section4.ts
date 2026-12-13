import { PracticeRound, PracticeQuestion } from '@/lib/practiceTypes';

const b = (ans: string): string => '§'.repeat(ans.length + 1);

const SECTION4_CSS = `body {
  font-family: system-ui, sans-serif;
  background: #f8fafc;
  color: #0f172a;
  padding: 16px;
}
.app {
  max-width: 420px;
  padding: 16px;
  border-radius: 12px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
}
.app.dark {
  background: #0f172a;
  color: #f8fafc;
  border-color: #334155;
}
.todo-list {
  list-style: none;
  padding: 0;
  margin: 12px 0 0;
  display: grid;
  gap: 8px;
}
.todo-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 12px;
  border-radius: 8px;
  background: #f1f5f9;
  cursor: pointer;
}
.done {
  text-decoration: line-through;
  opacity: 0.55;
}
.hidden {
  display: none;
}
.empty {
  color: #64748b;
  font-size: 14px;
  margin-top: 8px;
}
.tag {
  display: inline-block;
  padding: 4px 10px;
  margin: 4px 4px 0 0;
  border-radius: 999px;
  background: #dbeafe;
  color: #1e40af;
  font-size: 13px;
}
.card {
  padding: 10px 12px;
  border-radius: 8px;
  border: 1px solid #cbd5e1;
  margin-top: 8px;
}
.del-btn {
  padding: 2px 8px;
  border-radius: 6px;
  border: 1px solid #fca5a5;
  background: #fee2e2;
  color: #b91c1c;
  cursor: pointer;
}`;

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
    workspaceFiles: [{ path: 'style.css', content: SECTION4_CSS }],
    questions: spec.questions,
  };
}

export const WEB_INTERACTIVE_SECTION_4: PracticeRound[] = [
  // ==========================================================================
  // Level 15 (15 Q): Dynamic Element Creation & List Append
  // ==========================================================================
  mkRound({
    roundNumber: 15,
    title_ko: '동적 요소 생성과 리스트 추가',
    title_en: 'Dynamic Element Creation & List Append',
    description_ko: '사용자 입력값으로 새 DOM 요소를 생성해 리스트에 추가하고 입력창을 초기화하는 동적 목록 패턴을 익힙니다.',
    description_en: 'Create new DOM elements from user input, append them to a list, and reset the input field.',
    questions: [
      {
        id: 1,
        step: 1,
        type: 'typing',
        kind: 'standard',
        prompt_ko: '추가 버튼을 누르면 새 항목을 만들어 할 일 목록 끝에 붙이는 코드를 작성해보세요.',
        prompt_en: 'Write code that creates a new list item and appends it to the list when the add button is clicked.',
        hint_ko: 'document.createElement로 li 요소를 만들고 textContent를 지정한 뒤 appendChild로 추가하세요.',
        hint_en: 'Use document.createElement to create an li, set textContent, and attach it with appendChild.',
        starterCode: '<div class="app"><button id="add-btn">Add</button><ul id="todo-list" class="todo-list"></ul></div>',
        targetCode: `const btn = document.querySelector('#add-btn');
const list = document.querySelector('#todo-list');
btn.addEventListener('click', () => {
  const li = document.createElement('li');
  li.textContent = 'New Task';
  list.appendChild(li);
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#add-btn', type: 'click' }],
          },
        ],
      },
      {
        id: 2,
        step: 2,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 버튼을 누를 때 새 목록 항목 요소가 생성되도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the code so a new list item element is created on click.',
        hint_ko: '태그 이름으로 새 DOM 요소를 만드는 document 메서드를 입력하세요.',
        hint_en: 'Use the document method that creates a new element by tag name.',
        starterCode: '<div class="app"><button id="add-btn">Add</button><ul id="todo-list" class="todo-list"></ul></div>',
        templateCode: `const btn = document.querySelector('#add-btn');
const list = document.querySelector('#todo-list');
btn.addEventListener('click', () => {
  const li = document.${b('createElement')}('li');
  li.textContent = 'Read Book';
  list.appendChild(li);
});`,
        targetCode: `const btn = document.querySelector('#add-btn');
const list = document.querySelector('#todo-list');
btn.addEventListener('click', () => {
  const li = document.createElement('li');
  li.textContent = 'Read Book';
  list.appendChild(li);
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#add-btn', type: 'click' }],
          },
        ],
      },
      {
        id: 3,
        step: 3,
        type: 'typing',
        kind: 'standard',
        prompt_ko: '입력창의 텍스트로 새 항목을 목록에 추가한 뒤 입력창을 비우는 코드를 작성해보세요.',
        prompt_en: 'Write code that adds the input text as a new list item and clears the input field afterward.',
        hint_ko: '새 li에 input.value를 넣어 추가한 다음 input.value에 빈 문자열을 대입하세요.',
        hint_en: 'Assign input.value to the new li, append it, then set input.value to an empty string.',
        starterCode: '<div class="app"><input id="todo-input" type="text"><button id="add-btn">Add</button><ul id="todo-list" class="todo-list"></ul></div>',
        targetCode: `const input = document.querySelector('#todo-input');
const btn = document.querySelector('#add-btn');
const list = document.querySelector('#todo-list');
btn.addEventListener('click', () => {
  const li = document.createElement('li');
  li.textContent = input.value;
  list.appendChild(li);
  input.value = '';
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#todo-input', type: 'input', value: 'Buy milk' },
              { selector: '#add-btn', type: 'click' },
            ],
          },
        ],
      },
      {
        id: 4,
        step: 4,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 생성한 항목이 목록의 마지막 자식으로 붙도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the code so the created item is attached to the end of the list.',
        hint_ko: '부모 요소 끝에 자식 노드를 추가하는 메서드를 입력하세요.',
        hint_en: 'Use the DOM method that appends a child node to a parent element.',
        starterCode: '<div class="app"><input id="todo-input" type="text"><button id="add-btn">Add</button><ul id="todo-list" class="todo-list"></ul></div>',
        templateCode: `const input = document.querySelector('#todo-input');
const btn = document.querySelector('#add-btn');
const list = document.querySelector('#todo-list');
btn.addEventListener('click', () => {
  const li = document.createElement('li');
  li.textContent = input.value;
  list.${b('appendChild')}(li);
  input.value = '';
});`,
        targetCode: `const input = document.querySelector('#todo-input');
const btn = document.querySelector('#add-btn');
const list = document.querySelector('#todo-list');
btn.addEventListener('click', () => {
  const li = document.createElement('li');
  li.textContent = input.value;
  list.appendChild(li);
  input.value = '';
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#todo-input', type: 'input', value: 'Walk dog' },
              { selector: '#add-btn', type: 'click' },
            ],
          },
        ],
      },
      {
        id: 5,
        step: 5,
        type: 'typing',
        kind: 'standard',
        prompt_ko: '폼 제출 시 기본 새로고침을 막고 공백이 아닌 입력값만 목록에 추가한 뒤 입력창을 비우는 코드를 작성해보세요.',
        prompt_en: 'Prevent default form submission, ignore blank input, append the trimmed text as a list item, and clear the input.',
        hint_ko: 'submit 이벤트에서 e.preventDefault()를 호출하고 input.value.trim()이 빈 문자열이면 바로 return하세요.',
        hint_en: 'Call e.preventDefault() on submit and return early if input.value.trim() is empty.',
        starterCode: '<div class="app"><form id="todo-form"><input id="todo-input" type="text"><button type="submit">Add</button></form><ul id="todo-list" class="todo-list"></ul></div>',
        targetCode: `const form = document.querySelector('#todo-form');
const input = document.querySelector('#todo-input');
const list = document.querySelector('#todo-list');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  const li = document.createElement('li');
  li.textContent = text;
  list.appendChild(li);
  input.value = '';
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#todo-input', type: 'input', value: '   ' },
              { selector: '#todo-form', type: 'submit' },
              { selector: '#todo-input', type: 'input', value: ' Study JS ' },
              { selector: '#todo-form', type: 'submit' },
            ],
          },
        ],
      },
      {
        id: 6,
        step: 6,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 입력값 앞뒤의 불필요한 공백을 제거한 뒤 목록에 추가하도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the code to strip surrounding whitespace before adding the item.',
        hint_ko: '문자열 양쪽 공백을 제거하는 메서드를 입력하세요.',
        hint_en: 'Use the string method that removes leading and trailing spaces.',
        starterCode: '<div class="app"><form id="todo-form"><input id="todo-input" type="text"><button type="submit">Add</button></form><ul id="todo-list" class="todo-list"></ul></div>',
        templateCode: `const form = document.querySelector('#todo-form');
const input = document.querySelector('#todo-input');
const list = document.querySelector('#todo-list');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = input.value.${b('trim')}();
  if (!text) return;
  const li = document.createElement('li');
  li.textContent = text;
  list.appendChild(li);
  input.value = '';
});`,
        targetCode: `const form = document.querySelector('#todo-form');
const input = document.querySelector('#todo-input');
const list = document.querySelector('#todo-list');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  const li = document.createElement('li');
  li.textContent = text;
  list.appendChild(li);
  input.value = '';
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#todo-input', type: 'input', value: '  Clean desk  ' },
              { selector: '#todo-form', type: 'submit' },
            ],
          },
        ],
      },
      {
        id: 7,
        step: 7,
        type: 'typing',
        kind: 'standard',
        prompt_ko: '추가 버튼을 누르면 tag 클래스를 가진 span 태그를 목록에 붙이고 현재 태그 개수를 표시하는 코드를 작성해보세요.',
        prompt_en: 'When clicked, create a span with class tag from the input, append it to the tag list, and update the tag count.',
        hint_ko: 'span을 생성해 classList.add("tag")를 적용하고 tagList.children.length로 개수를 갱신하세요.',
        hint_en: 'Create a span, add the tag class, append it, and display tagList.children.length.',
        starterCode: '<div class="app"><input id="tag-input" type="text"><button id="add-btn">Add Tag</button><p>Tags: <span id="count">0</span></p><div id="tag-list"></div></div>',
        targetCode: `const input = document.querySelector('#tag-input');
const btn = document.querySelector('#add-btn');
const tagList = document.querySelector('#tag-list');
const count = document.querySelector('#count');
btn.addEventListener('click', () => {
  const text = input.value.trim();
  if (!text) return;
  const span = document.createElement('span');
  span.classList.add('tag');
  span.textContent = text;
  tagList.appendChild(span);
  count.textContent = tagList.children.length;
  input.value = '';
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#tag-input', type: 'input', value: 'css' },
              { selector: '#add-btn', type: 'click' },
              { selector: '#tag-input', type: 'input', value: 'dom' },
              { selector: '#add-btn', type: 'click' },
            ],
          },
        ],
      },
      {
        id: 8,
        step: 8,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 태그를 추가할 때마다 현재 등록된 태그 개수가 표시되도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the code so the total number of added tags updates each time.',
        hint_ko: '부모 요소 안에 들어 있는 자식 요소 목록의 길이를 읽는 속성을 입력하세요.',
        hint_en: 'Read the length of the parent element child elements collection.',
        starterCode: '<div class="app"><input id="tag-input" type="text"><button id="add-btn">Add Tag</button><p>Tags: <span id="count">0</span></p><div id="tag-list"></div></div>',
        templateCode: `const input = document.querySelector('#tag-input');
const btn = document.querySelector('#add-btn');
const tagList = document.querySelector('#tag-list');
const count = document.querySelector('#count');
btn.addEventListener('click', () => {
  const text = input.value.trim();
  if (!text) return;
  const span = document.createElement('span');
  span.classList.add('tag');
  span.textContent = text;
  tagList.appendChild(span);
  count.textContent = tagList.${b('children.length')};
  input.value = '';
});`,
        targetCode: `const input = document.querySelector('#tag-input');
const btn = document.querySelector('#add-btn');
const tagList = document.querySelector('#tag-list');
const count = document.querySelector('#count');
btn.addEventListener('click', () => {
  const text = input.value.trim();
  if (!text) return;
  const span = document.createElement('span');
  span.classList.add('tag');
  span.textContent = text;
  tagList.appendChild(span);
  count.textContent = tagList.children.length;
  input.value = '';
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#tag-input', type: 'input', value: 'html' },
              { selector: '#add-btn', type: 'click' },
            ],
          },
        ],
      },
      {
        id: 9,
        step: 9,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 폼 제출 시 새 할 일 항목을 만들어 목록에 추가하도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the form handler to create and append a new todo item.',
        hint_ko: '폼 기본 동작 차단, 요소 생성, 자식 추가에 해당하는 DOM 메서드를 문맥에 맞게 채우세요.',
        hint_en: 'Fill in the methods for canceling form reload, creating an element, and appending it.',
        starterCode: '<div class="app"><form id="todo-form"><input id="todo-input" type="text"><button type="submit">Add</button></form><ul id="todo-list" class="todo-list"></ul></div>',
        templateCode: `const form = document.querySelector('#todo-form');
const input = document.querySelector('#todo-input');
const list = document.querySelector('#todo-list');
form.addEventListener('submit', (e) => {
  e.${b('preventDefault')}();
  const text = input.value.trim();
  if (!text) return;
  const li = document.${b('createElement')}('li');
  li.classList.add('todo-item');
  li.textContent = text;
  list.${b('appendChild')}(li);
  input.value = '';
});`,
        targetCode: `const form = document.querySelector('#todo-form');
const input = document.querySelector('#todo-input');
const list = document.querySelector('#todo-list');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  const li = document.createElement('li');
  li.classList.add('todo-item');
  li.textContent = text;
  list.appendChild(li);
  input.value = '';
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#todo-input', type: 'input', value: 'Write tests' },
              { selector: '#todo-form', type: 'submit' },
            ],
          },
        ],
      },
      {
        id: 10,
        step: 10,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko: '[틀린 곳 수정] 새로 만든 항목이 할 일 목록에 정상적으로 추가되도록 틀린 곳을 수정해보세요.',
        prompt_en: '[Fix Bug] Fix the wrong part so the newly created item is added to the list.',
        hint_ko: '생성한 노드를 목록에서 제거하는 것이 아니라 자식으로 덧붙여야 합니다.',
        hint_en: 'Attach the new node as a child instead of removing it.',
        starterCode: '<div class="app"><input id="todo-input" type="text"><button id="add-btn">Add</button><ul id="todo-list" class="todo-list"></ul></div>',
        templateCode: `const input = document.querySelector('#todo-input');
const btn = document.querySelector('#add-btn');
const list = document.querySelector('#todo-list');
btn.addEventListener('click', () => {
  const li = document.createElement('li');
  li.textContent = input.value.trim();
  list.removeChild(li);
  input.value = '';
});`,
        targetCode: `const input = document.querySelector('#todo-input');
const btn = document.querySelector('#add-btn');
const list = document.querySelector('#todo-list');
btn.addEventListener('click', () => {
  const li = document.createElement('li');
  li.textContent = input.value.trim();
  list.appendChild(li);
  input.value = '';
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#todo-input', type: 'input', value: 'Buy bread' },
              { selector: '#add-btn', type: 'click' },
            ],
          },
        ],
      },
      {
        id: 11,
        step: 11,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko: '[틀린 곳 수정] 빈 입력만 무시하고 정상적인 입력값은 목록에 추가되도록 틀린 곳을 수정해보세요.',
        prompt_en: '[Fix Bug] Fix the wrong part so only empty input is ignored and valid text is added.',
        hint_ko: '입력값이 비어 있을 때 함수를 종료해야 하는데 조건 방향이 반대로 되어 있습니다.',
        hint_en: 'The early-return guard condition is inverted and blocks non-empty text.',
        starterCode: '<div class="app"><input id="todo-input" type="text"><button id="add-btn">Add</button><ul id="todo-list" class="todo-list"></ul></div>',
        templateCode: `const input = document.querySelector('#todo-input');
const btn = document.querySelector('#add-btn');
const list = document.querySelector('#todo-list');
btn.addEventListener('click', () => {
  const text = input.value.trim();
  if (text !== '') return;
  const li = document.createElement('li');
  li.textContent = text;
  list.appendChild(li);
  input.value = '';
});`,
        targetCode: `const input = document.querySelector('#todo-input');
const btn = document.querySelector('#add-btn');
const list = document.querySelector('#todo-list');
btn.addEventListener('click', () => {
  const text = input.value.trim();
  if (text === '') return;
  const li = document.createElement('li');
  li.textContent = text;
  list.appendChild(li);
  input.value = '';
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#todo-input', type: 'input', value: 'Run 3km' },
              { selector: '#add-btn', type: 'click' },
            ],
          },
        ],
      },
      {
        id: 12,
        step: 12,
        type: 'typing',
        kind: 'one_line',
        prompt_ko: '[한 줄 완성] 새 목록 항목 요소를 생성하는 한 줄을 완성해보세요.',
        prompt_en: '[One Line] Complete the line that creates a new list item element.',
        hint_ko: 'li 태그를 인자로 전달해 새 요소를 만들어 변수에 저장하세요.',
        hint_en: 'Create an li element and assign it to the variable used on the next lines.',
        starterCode: '<div class="app"><input id="todo-input" type="text"><button id="add-btn">Add</button><ul id="todo-list" class="todo-list"></ul></div>',
        templateCode: `const input = document.querySelector('#todo-input');
const btn = document.querySelector('#add-btn');
const list = document.querySelector('#todo-list');
btn.addEventListener('click', () => {
  ${b("const li = document.createElement('li');")}
  li.textContent = input.value.trim();
  list.appendChild(li);
  input.value = '';
});`,
        targetCode: `const input = document.querySelector('#todo-input');
const btn = document.querySelector('#add-btn');
const list = document.querySelector('#todo-list');
btn.addEventListener('click', () => {
  const li = document.createElement('li');
  li.textContent = input.value.trim();
  list.appendChild(li);
  input.value = '';
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#todo-input', type: 'input', value: 'Pack bag' },
              { selector: '#add-btn', type: 'click' },
            ],
          },
        ],
      },
      {
        id: 13,
        step: 13,
        type: 'typing',
        kind: 'one_line',
        prompt_ko: '[한 줄 완성] 완성된 항목을 목록에 추가하는 한 줄을 완성해보세요.',
        prompt_en: '[One Line] Complete the line that appends the prepared item to the list.',
        hint_ko: '목록 변수에 새 항목 변수를 자식으로 붙이는 호출을 작성하세요.',
        hint_en: 'Append the created item variable to the list container.',
        starterCode: '<div class="app"><form id="todo-form"><input id="todo-input" type="text"><button type="submit">Add</button></form><p>Total: <span id="count">0</span></p><ul id="todo-list" class="todo-list"></ul></div>',
        templateCode: `const form = document.querySelector('#todo-form');
const input = document.querySelector('#todo-input');
const list = document.querySelector('#todo-list');
const count = document.querySelector('#count');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  const li = document.createElement('li');
  li.textContent = text;
  ${b('list.appendChild(li);')}
  count.textContent = list.children.length;
  input.value = '';
});`,
        targetCode: `const form = document.querySelector('#todo-form');
const input = document.querySelector('#todo-input');
const list = document.querySelector('#todo-list');
const count = document.querySelector('#count');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  const li = document.createElement('li');
  li.textContent = text;
  list.appendChild(li);
  count.textContent = list.children.length;
  input.value = '';
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#todo-input', type: 'input', value: 'Email team' },
              { selector: '#todo-form', type: 'submit' },
            ],
          },
        ],
      },
      {
        id: 14,
        step: 14,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko: '[출력 결과 예측] 다음 코드를 실행했을 때 콘솔에 출력되는 결과를 골라보세요.',
        prompt_en: '[Predict Output] What will be printed to the console when this code runs?',
        hint_ko: '공백만 있는 입력은 건너뛰고 유효한 항목만 배열에 추가됩니다.',
        hint_en: 'Whitespace-only inputs are skipped while valid strings are appended.',
        targetCode: `const items = [];
const inputs = ['Milk', '   ', 'Eggs'];
for (const raw of inputs) {
  const text = raw.trim();
  if (!text) continue;
  items.push(text);
}
console.log(items.length);`,
        choices: ['1', '2', '3', '0'],
        correctChoiceIndex: 1,
      },
      {
        id: 15,
        step: 15,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko: '[출력 결과 예측] 다음 코드를 실행했을 때 콘솔에 출력되는 결과를 골라보세요.',
        prompt_en: '[Predict Output] What will be printed to the console when this code runs?',
        hint_ko: '두 태그를 추가한 뒤 입력값 변수가 빈 문자열로 초기화됩니다.',
        hint_en: 'After adding the two tags, the input variable is reset to an empty string.',
        targetCode: `const tags = ['html'];
let value = '  js  ';
const text = value.trim();
if (text) {
  tags.push(text);
  value = '';
}
console.log(tags.join(',') + '|' + value.length);`,
        choices: ['html,js|0', 'html,js|2', 'html|0', 'js|0'],
        correctChoiceIndex: 0,
      },
    ],
  }),

  // ==========================================================================
  // Level 16 (15 Q): Event Delegation for Dynamic Toggle & Delete
  // ==========================================================================
  mkRound({
    roundNumber: 16,
    title_ko: '이벤트 위임으로 동적 항목 완료·삭제',
    title_en: 'Event Delegation for Dynamic Toggle & Delete',
    description_ko: '부모 리스트에 이벤트를 위임해 동적으로 추가된 항목의 완료 표시와 삭제 기능을 구현합니다.',
    description_en: 'Use event delegation on a parent list to toggle completion and delete dynamically added items.',
    questions: [
      {
        id: 1,
        step: 1,
        type: 'typing',
        kind: 'standard',
        prompt_ko: '목록을 클릭했을 때 클릭된 항목을 찾아 done 클래스를 전환하는 이벤트 위임 코드를 작성해보세요.',
        prompt_en: 'Use event delegation on the list to find the clicked li and toggle the done class.',
        hint_ko: 'list에 click 리스너를 달고 e.target.closest("li")로 항목을 찾은 뒤 classList.toggle("done")을 호출하세요.',
        hint_en: 'Listen on the list, find the item with e.target.closest("li"), and toggle its done class.',
        starterCode: '<div class="app"><ul id="todo-list" class="todo-list"><li class="todo-item">Read</li><li class="todo-item">Code</li></ul></div>',
        targetCode: `const list = document.querySelector('#todo-list');
list.addEventListener('click', (e) => {
  const item = e.target.closest('li');
  if (!item) return;
  item.classList.toggle('done');
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#todo-list li', type: 'click' }],
          },
        ],
      },
      {
        id: 2,
        step: 2,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 클릭한 지점에서 가장 가까운 할 일 항목을 찾도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the code to locate the nearest todo item ancestor from the click target.',
        hint_ko: '선택자와 일치하는 가장 가까운 조상 요소를 찾는 메서드를 입력하세요.',
        hint_en: 'Use the DOM method that finds the nearest ancestor matching a selector.',
        starterCode: '<div class="app"><ul id="todo-list" class="todo-list"><li class="todo-item"><span>Walk</span></li></ul></div>',
        templateCode: `const list = document.querySelector('#todo-list');
list.addEventListener('click', (e) => {
  const item = e.target.${b('closest')}('.todo-item');
  if (!item) return;
  item.classList.toggle('done');
});`,
        targetCode: `const list = document.querySelector('#todo-list');
list.addEventListener('click', (e) => {
  const item = e.target.closest('.todo-item');
  if (!item) return;
  item.classList.toggle('done');
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#todo-list span', type: 'click' }],
          },
        ],
      },
      {
        id: 3,
        step: 3,
        type: 'typing',
        kind: 'standard',
        prompt_ko: '목록 안의 삭제 버튼을 클릭하면 해당 할 일 항목 전체를 DOM에서 제거하는 코드를 작성해보세요.',
        prompt_en: 'When a delete button inside the list is clicked, remove its parent list item from the DOM.',
        hint_ko: 'e.target.closest(".del-btn")이 있을 때 e.target.closest("li").remove()를 실행하세요.',
        hint_en: 'Check for e.target.closest(".del-btn") and remove the enclosing li element.',
        starterCode: '<div class="app"><ul id="todo-list" class="todo-list"><li class="todo-item"><span>Task 1</span><button class="del-btn">X</button></li></ul></div>',
        targetCode: `const list = document.querySelector('#todo-list');
list.addEventListener('click', (e) => {
  const delBtn = e.target.closest('.del-btn');
  if (!delBtn) return;
  const item = delBtn.closest('li');
  if (item) item.remove();
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '.del-btn', type: 'click' }],
          },
        ],
      },
      {
        id: 4,
        step: 4,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 삭제 버튼을 누른 항목이 화면에서 완전히 제거되도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the code so the clicked item is removed from the DOM.',
        hint_ko: '요소 자신을 DOM 트리에서 삭제하는 메서드를 입력하세요.',
        hint_en: 'Use the DOM method that removes an element from the document.',
        starterCode: '<div class="app"><ul id="todo-list" class="todo-list"><li class="todo-item"><span>Task A</span><button class="del-btn">X</button></li></ul></div>',
        templateCode: `const list = document.querySelector('#todo-list');
list.addEventListener('click', (e) => {
  const delBtn = e.target.closest('.del-btn');
  if (!delBtn) return;
  const item = delBtn.closest('li');
  if (item) item.${b('remove')}();
});`,
        targetCode: `const list = document.querySelector('#todo-list');
list.addEventListener('click', (e) => {
  const delBtn = e.target.closest('.del-btn');
  if (!delBtn) return;
  const item = delBtn.closest('li');
  if (item) item.remove();
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '.del-btn', type: 'click' }],
          },
        ],
      },
      {
        id: 5,
        step: 5,
        type: 'typing',
        kind: 'standard',
        prompt_ko: '새 항목을 동적으로 추가한 뒤에도 목록 클릭으로 완료 상태를 전환할 수 있게 작성해보세요.',
        prompt_en: 'Add new items dynamically and allow toggling their done state via event delegation on the list.',
        hint_ko: '추가 버튼으로 li를 appendChild하고, 부모 list의 click 리스너에서 closest("li")로 done을 토글하세요.',
        hint_en: 'Append new li elements on button click and delegate done toggling on the parent list.',
        starterCode: '<div class="app"><input id="todo-input" type="text"><button id="add-btn">Add</button><ul id="todo-list" class="todo-list"></ul></div>',
        targetCode: `const input = document.querySelector('#todo-input');
const btn = document.querySelector('#add-btn');
const list = document.querySelector('#todo-list');
btn.addEventListener('click', () => {
  const text = input.value.trim();
  if (!text) return;
  const li = document.createElement('li');
  li.classList.add('todo-item');
  li.textContent = text;
  list.appendChild(li);
  input.value = '';
});
list.addEventListener('click', (e) => {
  const item = e.target.closest('li');
  if (item) item.classList.toggle('done');
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#todo-input', type: 'input', value: 'Buy tea' },
              { selector: '#add-btn', type: 'click' },
              { selector: '#todo-list li', type: 'click' },
            ],
          },
        ],
      },
      {
        id: 6,
        step: 6,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 동적으로 추가된 항목을 클릭할 때마다 완료 상태가 전환되도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the code so clicking a dynamically added item switches its completed state.',
        hint_ko: '클래스가 없으면 추가하고 있으면 제거하는 classList 메서드를 입력하세요.',
        hint_en: 'Use the classList method that adds a class if absent or removes it if present.',
        starterCode: '<div class="app"><input id="todo-input" type="text"><button id="add-btn">Add</button><ul id="todo-list" class="todo-list"></ul></div>',
        templateCode: `const input = document.querySelector('#todo-input');
const btn = document.querySelector('#add-btn');
const list = document.querySelector('#todo-list');
btn.addEventListener('click', () => {
  const li = document.createElement('li');
  li.textContent = input.value.trim();
  list.appendChild(li);
  input.value = '';
});
list.addEventListener('click', (e) => {
  const item = e.target.closest('li');
  if (item) item.classList.${b('toggle')}('done');
});`,
        targetCode: `const input = document.querySelector('#todo-input');
const btn = document.querySelector('#add-btn');
const list = document.querySelector('#todo-list');
btn.addEventListener('click', () => {
  const li = document.createElement('li');
  li.textContent = input.value.trim();
  list.appendChild(li);
  input.value = '';
});
list.addEventListener('click', (e) => {
  const item = e.target.closest('li');
  if (item) item.classList.toggle('done');
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#todo-input', type: 'input', value: 'Stretch' },
              { selector: '#add-btn', type: 'click' },
              { selector: '#todo-list li', type: 'click' },
            ],
          },
        ],
      },
      {
        id: 7,
        step: 7,
        type: 'typing',
        kind: 'standard',
        prompt_ko: '삭제 버튼 클릭 시 항목을 지우고 남은 개수를 갱신하며, 그 외 영역 클릭 시 완료 표시를 전환하도록 작성해보세요.',
        prompt_en: 'Delete the item and update the remaining count when the delete button is clicked, otherwise toggle done.',
        hint_ko: 'del-btn 여부를 먼저 확인해 remove() 후 children.length를 갱신하고 return하세요.',
        hint_en: 'Check for the delete button first to remove the item and update the count, then return.',
        starterCode: '<div class="app"><p>Left: <span id="left-count">2</span></p><ul id="todo-list" class="todo-list"><li class="todo-item"><span>Plan</span><button class="del-btn">X</button></li><li class="todo-item"><span>Build</span><button class="del-btn">X</button></li></ul></div>',
        targetCode: `const list = document.querySelector('#todo-list');
const leftCount = document.querySelector('#left-count');
list.addEventListener('click', (e) => {
  const item = e.target.closest('li');
  if (!item) return;
  if (e.target.classList.contains('del-btn')) {
    item.remove();
    leftCount.textContent = list.children.length;
    return;
  }
  item.classList.toggle('done');
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '.del-btn', type: 'click' },
              { selector: '#todo-list li span', type: 'click' },
            ],
          },
        ],
      },
      {
        id: 8,
        step: 8,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 클릭된 요소가 삭제 버튼인지 확인해 항목을 제거하도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the condition to check whether the clicked element is a delete button.',
        hint_ko: '특정 클래스가 포함되어 있는지 불리언으로 확인하는 classList 메서드를 입력하세요.',
        hint_en: 'Use the classList method that checks whether a class name is present.',
        starterCode: '<div class="app"><p>Left: <span id="left-count">1</span></p><ul id="todo-list" class="todo-list"><li class="todo-item"><span>Ship</span><button class="del-btn">X</button></li></ul></div>',
        templateCode: `const list = document.querySelector('#todo-list');
const leftCount = document.querySelector('#left-count');
list.addEventListener('click', (e) => {
  const item = e.target.closest('li');
  if (!item) return;
  if (e.target.classList.${b('contains')}('del-btn')) {
    item.remove();
    leftCount.textContent = list.children.length;
    return;
  }
  item.classList.toggle('done');
});`,
        targetCode: `const list = document.querySelector('#todo-list');
const leftCount = document.querySelector('#left-count');
list.addEventListener('click', (e) => {
  const item = e.target.closest('li');
  if (!item) return;
  if (e.target.classList.contains('del-btn')) {
    item.remove();
    leftCount.textContent = list.children.length;
    return;
  }
  item.classList.toggle('done');
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '.del-btn', type: 'click' }],
          },
        ],
      },
      {
        id: 9,
        step: 9,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 하나의 목록 리스너에서 항목 삭제와 완료 전환을 모두 처리하도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the delegated listener so it handles both item removal and completion toggling.',
        hint_ko: '조상 항목 탐색, 요소 삭제, 완료 클래스 전환에 해당하는 메서드를 문맥에 맞게 채우세요.',
        hint_en: 'Fill in the methods for finding the ancestor item, removing it, and toggling its done class.',
        starterCode: '<div class="app"><ul id="todo-list" class="todo-list"><li class="todo-item"><span>First</span><button class="del-btn">X</button></li><li class="todo-item"><span>Second</span><button class="del-btn">X</button></li></ul></div>',
        templateCode: `const list = document.querySelector('#todo-list');
list.addEventListener('click', (e) => {
  const item = e.target.${b('closest')}('li');
  if (!item) return;
  if (e.target.classList.contains('del-btn')) {
    item.${b('remove')}();
    return;
  }
  item.classList.${b('toggle')}('done');
});`,
        targetCode: `const list = document.querySelector('#todo-list');
list.addEventListener('click', (e) => {
  const item = e.target.closest('li');
  if (!item) return;
  if (e.target.classList.contains('del-btn')) {
    item.remove();
    return;
  }
  item.classList.toggle('done');
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '.del-btn', type: 'click' },
              { selector: '#todo-list li span', type: 'click' },
            ],
          },
        ],
      },
      {
        id: 10,
        step: 10,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko: '[틀린 곳 수정] 할 일 항목을 클릭할 때마다 완료 상태가 켜지고 꺼지도록 틀린 곳을 수정해보세요.',
        prompt_en: '[Fix Bug] Fix the wrong part so clicking a todo item switches its done state on and off.',
        hint_ko: '완료 클래스를 제거만 하면 처음 클릭할 때 완료 표시가 켜지지 않습니다.',
        hint_en: 'Only removing the done class will never turn completion on.',
        starterCode: '<div class="app"><ul id="todo-list" class="todo-list"><li class="todo-item">Practice</li></ul></div>',
        templateCode: `const list = document.querySelector('#todo-list');
list.addEventListener('click', (e) => {
  const item = e.target.closest('li');
  if (!item) return;
  item.classList.remove('done');
});`,
        targetCode: `const list = document.querySelector('#todo-list');
list.addEventListener('click', (e) => {
  const item = e.target.closest('li');
  if (!item) return;
  item.classList.toggle('done');
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#todo-list li', type: 'click' }],
          },
        ],
      },
      {
        id: 11,
        step: 11,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko: '[틀린 곳 수정] 삭제 버튼을 눌렀을 때 전체 목록이 아니라 해당 항목 하나만 삭제되도록 틀린 곳을 수정해보세요.',
        prompt_en: '[Fix Bug] Fix the wrong part so clicking delete removes only the chosen item instead of the whole list.',
        hint_ko: '삭제 메서드를 호출하는 대상 변수가 부모 목록인지 개별 항목인지 확인하세요.',
        hint_en: 'Check whether you are removing the individual item or the entire parent list.',
        starterCode: '<div class="app"><ul id="todo-list" class="todo-list"><li class="todo-item"><span>A</span><button class="del-btn">X</button></li><li class="todo-item"><span>B</span><button class="del-btn">X</button></li></ul></div>',
        templateCode: `const list = document.querySelector('#todo-list');
list.addEventListener('click', (e) => {
  const delBtn = e.target.closest('.del-btn');
  if (!delBtn) return;
  const item = delBtn.closest('li');
  if (item) list.remove();
});`,
        targetCode: `const list = document.querySelector('#todo-list');
list.addEventListener('click', (e) => {
  const delBtn = e.target.closest('.del-btn');
  if (!delBtn) return;
  const item = delBtn.closest('li');
  if (item) item.remove();
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '.del-btn', type: 'click' }],
          },
        ],
      },
      {
        id: 12,
        step: 12,
        type: 'typing',
        kind: 'one_line',
        prompt_ko: '[한 줄 완성] 클릭한 대상에서 가장 가까운 목록 항목을 찾는 한 줄을 완성해보세요.',
        prompt_en: '[One Line] Complete the line that finds the closest list item from the clicked target.',
        hint_ko: '이벤트 대상에서 li 요소를 찾아 item 변수에 저장하세요.',
        hint_en: 'Find the enclosing li from the event target and store it in item.',
        starterCode: '<div class="app"><ul id="todo-list" class="todo-list"><li class="todo-item"><span>Check</span></li></ul></div>',
        templateCode: `const list = document.querySelector('#todo-list');
list.addEventListener('click', (e) => {
  ${b("const item = e.target.closest('li');")}
  if (!item) return;
  item.classList.toggle('done');
});`,
        targetCode: `const list = document.querySelector('#todo-list');
list.addEventListener('click', (e) => {
  const item = e.target.closest('li');
  if (!item) return;
  item.classList.toggle('done');
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#todo-list span', type: 'click' }],
          },
        ],
      },
      {
        id: 13,
        step: 13,
        type: 'typing',
        kind: 'one_line',
        prompt_ko: '[한 줄 완성] 삭제 버튼이 아닐 때 항목의 완료 상태를 전환하는 한 줄을 완성해보세요.',
        prompt_en: '[One Line] Complete the line that switches the completion state when the delete button was not clicked.',
        hint_ko: 'item 요소의 done 클래스를 전환하는 코드를 작성하세요.',
        hint_en: 'Toggle the done class on the item element.',
        starterCode: '<div class="app"><ul id="todo-list" class="todo-list"><li class="todo-item"><span>Review</span><button class="del-btn">X</button></li></ul></div>',
        templateCode: `const list = document.querySelector('#todo-list');
list.addEventListener('click', (e) => {
  const item = e.target.closest('li');
  if (!item) return;
  if (e.target.classList.contains('del-btn')) {
    item.remove();
    return;
  }
  ${b("item.classList.toggle('done');")}
});`,
        targetCode: `const list = document.querySelector('#todo-list');
list.addEventListener('click', (e) => {
  const item = e.target.closest('li');
  if (!item) return;
  if (e.target.classList.contains('del-btn')) {
    item.remove();
    return;
  }
  item.classList.toggle('done');
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#todo-list span', type: 'click' }],
          },
        ],
      },
      {
        id: 14,
        step: 14,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko: '[출력 결과 예측] 다음 코드를 실행했을 때 콘솔에 출력되는 결과를 골라보세요.',
        prompt_en: '[Predict Output] What will be printed to the console when this code runs?',
        hint_ko: '첫 번째 항목의 완료 상태가 두 번 바뀌면 원래 상태로 돌아옵니다.',
        hint_en: 'Toggling the first item twice returns it to its original state.',
        targetCode: `const tasks = [
  { text: 'A', done: false },
  { text: 'B', done: true },
];
tasks[0].done = !tasks[0].done;
tasks[0].done = !tasks[0].done;
const count = tasks.filter((t) => t.done).length;
console.log(count);`,
        choices: ['0', '1', '2', '3'],
        correctChoiceIndex: 1,
      },
      {
        id: 15,
        step: 15,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko: '[출력 결과 예측] 다음 코드를 실행했을 때 콘솔에 출력되는 결과를 골라보세요.',
        prompt_en: '[Predict Output] What will be printed to the console when this code runs?',
        hint_ko: 'id가 2인 항목만 제외한 새 배열의 길이를 계산해보세요.',
        hint_en: 'Count how many items remain after removing the item with id 2.',
        targetCode: `let todos = [
  { id: 1, text: 'Buy' },
  { id: 2, text: 'Pay' },
  { id: 3, text: 'Go' },
];
todos = todos.filter((t) => t.id !== 2);
console.log(todos.length + ':' + todos[1].text);`,
        choices: ['2:Go', '2:Pay', '3:Go', '1:Buy'],
        correctChoiceIndex: 0,
      },
    ],
  }),

  // ==========================================================================
  // Level 17 (15 Q): Live Search Filtering & Empty State
  // ==========================================================================
  mkRound({
    roundNumber: 17,
    title_ko: '실시간 검색 필터링과 빈 결과 안내',
    title_en: 'Live Search Filtering & Empty State',
    description_ko: '입력 키워드에 따라 리스트 항목을 실시간으로 필터링하고 일치 개수와 빈 결과 안내를 표시합니다.',
    description_en: 'Filter list items in real time by keyword, update the match count, and toggle an empty-state message.',
    questions: [
      {
        id: 1,
        step: 1,
        type: 'typing',
        kind: 'standard',
        prompt_ko: '검색창에 입력할 때마다 대소문자 구분 없이 일치하는 카드만 보이도록 필터링 코드를 작성해보세요.',
        prompt_en: 'Filter cards case-insensitively on every input event by hiding cards that do not match.',
        hint_ko: '검색어와 각 카드의 textContent를 toLowerCase()로 변환해 includes()로 비교하고 item.hidden을 설정하세요.',
        hint_en: 'Lowercase both query and card text, check with includes(), and set item.hidden.',
        starterCode: '<div class="app"><input id="search" type="text"><div class="card">Apple Pie</div><div class="card">Banana Bread</div><div class="card">Green Apple</div></div>',
        targetCode: `const search = document.querySelector('#search');
const cards = document.querySelectorAll('.card');
search.addEventListener('input', () => {
  const query = search.value.trim().toLowerCase();
  cards.forEach((card) => {
    const text = card.textContent.toLowerCase();
    card.hidden = !text.includes(query);
  });
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#search', type: 'input', value: 'apple' }],
          },
        ],
      },
      {
        id: 2,
        step: 2,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 검색어를 대소문자 구분 없이 비교할 수 있도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the code so the search keyword is normalized for case-insensitive matching.',
        hint_ko: '문자열을 모두 소문자로 변환하는 메서드를 입력하세요.',
        hint_en: 'Use the string method that converts all letters to lowercase.',
        starterCode: '<div class="app"><input id="search" type="text"><div class="card">Coffee</div><div class="card">Green Tea</div></div>',
        templateCode: `const search = document.querySelector('#search');
const cards = document.querySelectorAll('.card');
search.addEventListener('input', () => {
  const query = search.value.trim().${b('toLowerCase')}();
  cards.forEach((card) => {
    const text = card.textContent.toLowerCase();
    card.hidden = !text.includes(query);
  });
});`,
        targetCode: `const search = document.querySelector('#search');
const cards = document.querySelectorAll('.card');
search.addEventListener('input', () => {
  const query = search.value.trim().toLowerCase();
  cards.forEach((card) => {
    const text = card.textContent.toLowerCase();
    card.hidden = !text.includes(query);
  });
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#search', type: 'input', value: 'TEA' }],
          },
        ],
      },
      {
        id: 3,
        step: 3,
        type: 'typing',
        kind: 'standard',
        prompt_ko: '실시간 검색 시 일치하는 항목만 표시하고 화면에 보이는 항목 개수를 갱신하는 코드를 작성해보세요.',
        prompt_en: 'Filter items live and display the number of visible matching items in the counter.',
        hint_ko: 'shown 변수를 0으로 두고 일치할 때마다 1씩 증가시킨 뒤 matchCount.textContent에 넣으세요.',
        hint_en: 'Increment a shown counter for each match and write it to matchCount.textContent.',
        starterCode: '<div class="app"><input id="search" type="text"><p>Matches: <span id="match-count">3</span></p><ul id="item-list" class="todo-list"><li class="todo-item">HTML Guide</li><li class="todo-item">CSS Grid</li><li class="todo-item">HTML Forms</li></ul></div>',
        targetCode: `const search = document.querySelector('#search');
const items = document.querySelectorAll('#item-list li');
const matchCount = document.querySelector('#match-count');
search.addEventListener('input', () => {
  const query = search.value.trim().toLowerCase();
  let shown = 0;
  items.forEach((item) => {
    const matched = item.textContent.toLowerCase().includes(query);
    item.hidden = !matched;
    if (matched) shown += 1;
  });
  matchCount.textContent = shown;
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#search', type: 'input', value: 'html' }],
          },
        ],
      },
      {
        id: 4,
        step: 4,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 항목 텍스트에 검색어가 포함되어 있는지 검사하도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the code to check whether the item text contains the search keyword.',
        hint_ko: '문자열 안에 특정 부분 문자열이 들어 있는지 확인하는 메서드를 입력하세요.',
        hint_en: 'Use the string method that checks for a substring match.',
        starterCode: '<div class="app"><input id="search" type="text"><p>Matches: <span id="match-count">2</span></p><ul id="item-list" class="todo-list"><li class="todo-item">React</li><li class="todo-item">Vue</li></ul></div>',
        templateCode: `const search = document.querySelector('#search');
const items = document.querySelectorAll('#item-list li');
const matchCount = document.querySelector('#match-count');
search.addEventListener('input', () => {
  const query = search.value.trim().toLowerCase();
  let shown = 0;
  items.forEach((item) => {
    const matched = item.textContent.toLowerCase().${b('includes')}(query);
    item.hidden = !matched;
    if (matched) shown += 1;
  });
  matchCount.textContent = shown;
});`,
        targetCode: `const search = document.querySelector('#search');
const items = document.querySelectorAll('#item-list li');
const matchCount = document.querySelector('#match-count');
search.addEventListener('input', () => {
  const query = search.value.trim().toLowerCase();
  let shown = 0;
  items.forEach((item) => {
    const matched = item.textContent.toLowerCase().includes(query);
    item.hidden = !matched;
    if (matched) shown += 1;
  });
  matchCount.textContent = shown;
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#search', type: 'input', value: 'rea' }],
          },
        ],
      },
      {
        id: 5,
        step: 5,
        type: 'typing',
        kind: 'standard',
        prompt_ko: '검색 결과가 하나도 없을 때만 빈 결과 안내 문구가 보이도록 실시간 필터 코드를 작성해보세요.',
        prompt_en: 'Filter the list live and show the empty message only when zero items match.',
        hint_ko: '일치 개수 shown이 0보다 크면 emptyMsg.hidden을 true로 설정하세요.',
        hint_en: 'Set emptyMsg.hidden to true whenever shown is greater than zero.',
        starterCode: '<div class="app"><input id="search" type="text"><ul id="item-list" class="todo-list"><li class="todo-item">Seoul</li><li class="todo-item">Busan</li></ul><p id="empty-msg" class="empty" hidden>No results found</p></div>',
        targetCode: `const search = document.querySelector('#search');
const items = document.querySelectorAll('#item-list li');
const emptyMsg = document.querySelector('#empty-msg');
search.addEventListener('input', () => {
  const query = search.value.trim().toLowerCase();
  let shown = 0;
  items.forEach((item) => {
    const matched = item.textContent.toLowerCase().includes(query);
    item.hidden = !matched;
    if (matched) shown += 1;
  });
  emptyMsg.hidden = shown > 0;
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#search', type: 'input', value: 'jeju' }],
          },
        ],
      },
      {
        id: 6,
        step: 6,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 일치하는 항목이 있으면 빈 결과 안내를 숨기도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the code so the empty message is hidden when matches exist.',
        hint_ko: '요소를 화면에서 숨길지 여부를 불리언으로 제어하는 속성을 입력하세요.',
        hint_en: 'Use the boolean DOM property that hides or reveals an element.',
        starterCode: '<div class="app"><input id="search" type="text"><ul id="item-list" class="todo-list"><li class="todo-item">Desk</li><li class="todo-item">Chair</li></ul><p id="empty-msg" class="empty" hidden>No results found</p></div>',
        templateCode: `const search = document.querySelector('#search');
const items = document.querySelectorAll('#item-list li');
const emptyMsg = document.querySelector('#empty-msg');
search.addEventListener('input', () => {
  const query = search.value.trim().toLowerCase();
  let shown = 0;
  items.forEach((item) => {
    const matched = item.textContent.toLowerCase().includes(query);
    item.hidden = !matched;
    if (matched) shown += 1;
  });
  emptyMsg.${b('hidden')} = shown > 0;
});`,
        targetCode: `const search = document.querySelector('#search');
const items = document.querySelectorAll('#item-list li');
const emptyMsg = document.querySelector('#empty-msg');
search.addEventListener('input', () => {
  const query = search.value.trim().toLowerCase();
  let shown = 0;
  items.forEach((item) => {
    const matched = item.textContent.toLowerCase().includes(query);
    item.hidden = !matched;
    if (matched) shown += 1;
  });
  emptyMsg.hidden = shown > 0;
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#search', type: 'input', value: 'lamp' }],
          },
        ],
      },
      {
        id: 7,
        step: 7,
        type: 'typing',
        kind: 'standard',
        prompt_ko: '카드 제목과 data-tag 속성을 함께 검색해 일치 개수와 빈 결과 안내를 갱신하는 코드를 작성해보세요.',
        prompt_en: 'Search both card text and data-tag attribute, updating the match count and empty message.',
        hint_ko: 'card.dataset.tag와 card.textContent를 합쳐 소문자로 비교하세요.',
        hint_en: 'Combine card.textContent and card.dataset.tag in lowercase before checking with includes().',
        starterCode: '<div class="app"><input id="search" type="text"><p>Count: <span id="match-count">2</span></p><div class="card" data-tag="frontend">CSS Layout</div><div class="card" data-tag="backend">SQL Query</div><p id="empty-msg" class="empty" hidden>No match</p></div>',
        targetCode: `const search = document.querySelector('#search');
const cards = document.querySelectorAll('.card');
const matchCount = document.querySelector('#match-count');
const emptyMsg = document.querySelector('#empty-msg');
search.addEventListener('input', () => {
  const query = search.value.trim().toLowerCase();
  let shown = 0;
  cards.forEach((card) => {
    const source = (card.textContent + ' ' + card.dataset.tag).toLowerCase();
    const matched = source.includes(query);
    card.hidden = !matched;
    if (matched) shown += 1;
  });
  matchCount.textContent = shown;
  emptyMsg.hidden = shown > 0;
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#search', type: 'input', value: 'backend' }],
          },
        ],
      },
      {
        id: 8,
        step: 8,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 모든 카드를 하나씩 순회하며 검색 일치 여부를 확인하도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the code to iterate over every card and check for a match.',
        hint_ko: '요소 목록의 각 항목마다 콜백 함수를 실행하는 반복 메서드를 입력하세요.',
        hint_en: 'Use the iteration method that runs a callback for each element in the list.',
        starterCode: '<div class="app"><input id="search" type="text"><div class="card" data-tag="ui">Modal</div><div class="card" data-tag="form">Input</div></div>',
        templateCode: `const search = document.querySelector('#search');
const cards = document.querySelectorAll('.card');
search.addEventListener('input', () => {
  const query = search.value.trim().toLowerCase();
  cards.${b('forEach')}((card) => {
    const text = card.textContent.toLowerCase();
    card.hidden = !text.includes(query);
  });
});`,
        targetCode: `const search = document.querySelector('#search');
const cards = document.querySelectorAll('.card');
search.addEventListener('input', () => {
  const query = search.value.trim().toLowerCase();
  cards.forEach((card) => {
    const text = card.textContent.toLowerCase();
    card.hidden = !text.includes(query);
  });
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#search', type: 'input', value: 'mod' }],
          },
        ],
      },
      {
        id: 9,
        step: 9,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 실시간 검색 필터링과 빈 결과 안내가 함께 동작하도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the live search filter so matching and empty-state visibility work together.',
        hint_ko: '소문자 변환, 문자열 포함 검사, 요소 숨김 속성을 문맥에 맞게 채우세요.',
        hint_en: 'Fill in lowercase conversion, substring checking, and the hidden property.',
        starterCode: '<div class="app"><input id="search" type="text"><ul id="item-list" class="todo-list"><li class="todo-item">Python</li><li class="todo-item">JavaScript</li></ul><p id="empty-msg" class="empty" hidden>No results</p></div>',
        templateCode: `const search = document.querySelector('#search');
const items = document.querySelectorAll('#item-list li');
const emptyMsg = document.querySelector('#empty-msg');
search.addEventListener('input', () => {
  const query = search.value.trim().${b('toLowerCase')}();
  let shown = 0;
  items.forEach((item) => {
    const matched = item.textContent.toLowerCase().${b('includes')}(query);
    item.hidden = !matched;
    if (matched) shown += 1;
  });
  emptyMsg.${b('hidden')} = shown > 0;
});`,
        targetCode: `const search = document.querySelector('#search');
const items = document.querySelectorAll('#item-list li');
const emptyMsg = document.querySelector('#empty-msg');
search.addEventListener('input', () => {
  const query = search.value.trim().toLowerCase();
  let shown = 0;
  items.forEach((item) => {
    const matched = item.textContent.toLowerCase().includes(query);
    item.hidden = !matched;
    if (matched) shown += 1;
  });
  emptyMsg.hidden = shown > 0;
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#search', type: 'input', value: 'rust' }],
          },
        ],
      },
      {
        id: 10,
        step: 10,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko: '[틀린 곳 수정] 검색 결과가 있을 때 빈 결과 안내가 숨겨지도록 틀린 곳을 수정해보세요.',
        prompt_en: '[Fix Bug] Fix the wrong part so the empty message is hidden when matches are found.',
        hint_ko: '일치 개수가 0보다 클 때 안내 문구를 숨겨야 하는데 비교 방향이 반대입니다.',
        hint_en: 'The comparison sign for hiding the empty message is reversed.',
        starterCode: '<div class="app"><input id="search" type="text"><ul id="item-list" class="todo-list"><li class="todo-item">Alpha</li><li class="todo-item">Beta</li></ul><p id="empty-msg" class="empty" hidden>No results</p></div>',
        templateCode: `const search = document.querySelector('#search');
const items = document.querySelectorAll('#item-list li');
const emptyMsg = document.querySelector('#empty-msg');
search.addEventListener('input', () => {
  const query = search.value.trim().toLowerCase();
  let shown = 0;
  items.forEach((item) => {
    const matched = item.textContent.toLowerCase().includes(query);
    item.hidden = !matched;
    if (matched) shown += 1;
  });
  emptyMsg.hidden = shown < 0;
});`,
        targetCode: `const search = document.querySelector('#search');
const items = document.querySelectorAll('#item-list li');
const emptyMsg = document.querySelector('#empty-msg');
search.addEventListener('input', () => {
  const query = search.value.trim().toLowerCase();
  let shown = 0;
  items.forEach((item) => {
    const matched = item.textContent.toLowerCase().includes(query);
    item.hidden = !matched;
    if (matched) shown += 1;
  });
  emptyMsg.hidden = shown > 0;
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#search', type: 'input', value: 'alpha' }],
          },
        ],
      },
      {
        id: 11,
        step: 11,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko: '[틀린 곳 수정] 검색어와 카드 글자의 대소문자가 달라도 정상 검색되도록 틀린 곳을 수정해보세요.',
        prompt_en: '[Fix Bug] Fix the wrong part so cards match regardless of letter casing.',
        hint_ko: '카드 텍스트는 소문자로 바꾸고 있는데 검색어는 반대로 변환되고 있습니다.',
        hint_en: 'Card text is converted to lowercase, but the query is converted to the opposite case.',
        starterCode: '<div class="app"><input id="search" type="text"><div class="card">Note App</div><div class="card">Timer App</div></div>',
        templateCode: `const search = document.querySelector('#search');
const cards = document.querySelectorAll('.card');
search.addEventListener('input', () => {
  const query = search.value.trim().toUpperCase();
  cards.forEach((card) => {
    const text = card.textContent.toLowerCase();
    card.hidden = !text.includes(query);
  });
});`,
        targetCode: `const search = document.querySelector('#search');
const cards = document.querySelectorAll('.card');
search.addEventListener('input', () => {
  const query = search.value.trim().toLowerCase();
  cards.forEach((card) => {
    const text = card.textContent.toLowerCase();
    card.hidden = !text.includes(query);
  });
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#search', type: 'input', value: 'Note' }],
          },
        ],
      },
      {
        id: 12,
        step: 12,
        type: 'typing',
        kind: 'one_line',
        prompt_ko: '[한 줄 완성] 항목 텍스트에 검색어가 포함되는지 판별해 변수에 저장하는 한 줄을 완성해보세요.',
        prompt_en: '[One Line] Complete the line that checks whether text contains query and stores the result.',
        hint_ko: 'text에 query가 들어 있는지 확인해 matched 변수에 대입하세요.',
        hint_en: 'Store the substring match result of text and query in matched.',
        starterCode: '<div class="app"><input id="search" type="text"><ul id="item-list" class="todo-list"><li class="todo-item">Docs</li><li class="todo-item">Blog</li></ul></div>',
        templateCode: `const search = document.querySelector('#search');
const items = document.querySelectorAll('#item-list li');
search.addEventListener('input', () => {
  const query = search.value.trim().toLowerCase();
  items.forEach((item) => {
    const text = item.textContent.toLowerCase();
    ${b('const matched = text.includes(query);')}
    item.hidden = !matched;
  });
});`,
        targetCode: `const search = document.querySelector('#search');
const items = document.querySelectorAll('#item-list li');
search.addEventListener('input', () => {
  const query = search.value.trim().toLowerCase();
  items.forEach((item) => {
    const text = item.textContent.toLowerCase();
    const matched = text.includes(query);
    item.hidden = !matched;
  });
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#search', type: 'input', value: 'doc' }],
          },
        ],
      },
      {
        id: 13,
        step: 13,
        type: 'typing',
        kind: 'one_line',
        prompt_ko: '[한 줄 완성] 일치하는 항목이 하나 이상이면 빈 결과 안내를 숨기는 한 줄을 완성해보세요.',
        prompt_en: '[One Line] Complete the line that hides the empty message whenever at least one item matches.',
        hint_ko: 'emptyMsg의 숨김 속성에 shown이 0보다 큰지 비교한 결과를 대입하세요.',
        hint_en: 'Assign whether shown is greater than zero to the hidden property of emptyMsg.',
        starterCode: '<div class="app"><input id="search" type="text"><p>Found: <span id="match-count">2</span></p><ul id="item-list" class="todo-list"><li class="todo-item">Red</li><li class="todo-item">Blue</li></ul><p id="empty-msg" class="empty" hidden>Empty</p></div>',
        templateCode: `const search = document.querySelector('#search');
const items = document.querySelectorAll('#item-list li');
const matchCount = document.querySelector('#match-count');
const emptyMsg = document.querySelector('#empty-msg');
search.addEventListener('input', () => {
  const query = search.value.trim().toLowerCase();
  let shown = 0;
  items.forEach((item) => {
    const matched = item.textContent.toLowerCase().includes(query);
    item.hidden = !matched;
    if (matched) shown += 1;
  });
  matchCount.textContent = shown;
  ${b('emptyMsg.hidden = shown > 0;')}
});`,
        targetCode: `const search = document.querySelector('#search');
const items = document.querySelectorAll('#item-list li');
const matchCount = document.querySelector('#match-count');
const emptyMsg = document.querySelector('#empty-msg');
search.addEventListener('input', () => {
  const query = search.value.trim().toLowerCase();
  let shown = 0;
  items.forEach((item) => {
    const matched = item.textContent.toLowerCase().includes(query);
    item.hidden = !matched;
    if (matched) shown += 1;
  });
  matchCount.textContent = shown;
  emptyMsg.hidden = shown > 0;
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#search', type: 'input', value: 'green' }],
          },
        ],
      },
      {
        id: 14,
        step: 14,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko: '[출력 결과 예측] 다음 코드를 실행했을 때 콘솔에 출력되는 결과를 골라보세요.',
        prompt_en: '[Predict Output] What will be printed to the console when this code runs?',
        hint_ko: '대소문자를 소문자로 통일해 비교하면 일치하는 항목이 몇 개인지 세어보세요.',
        hint_en: 'Count how many items contain the lowercase query string.',
        targetCode: `const list = ['Apple', 'Grape', 'Pineapple'];
const query = 'APPLE'.toLowerCase();
const found = list.filter((w) => w.toLowerCase().includes(query));
console.log(found.length);`,
        choices: ['1', '2', '3', '0'],
        correctChoiceIndex: 1,
      },
      {
        id: 15,
        step: 15,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko: '[출력 결과 예측] 다음 코드를 실행했을 때 콘솔에 출력되는 결과를 골라보세요.',
        prompt_en: '[Predict Output] What will be printed to the console when this code runs?',
        hint_ko: '일치하는 항목이 하나도 없을 때 삼항 연산자가 어느 문자열을 선택하는지 확인하세요.',
        hint_en: 'Check which branch runs when the match count is zero.',
        targetCode: `const titles = ['Grid', 'Flex'];
const query = 'modal';
const shown = titles.filter((t) => t.toLowerCase().includes(query)).length;
console.log(shown === 0 ? 'empty' : shown);`,
        choices: ['empty', '0', '1', '2'],
        correctChoiceIndex: 0,
      },
    ],
  }),

  // ==========================================================================
  // Level 18 (15 Q): State Persistence with localStorage & JSON
  // ==========================================================================
  mkRound({
    roundNumber: 18,
    title_ko: 'localStorage와 JSON 상태 저장·복원',
    title_en: 'State Persistence with localStorage & JSON',
    description_ko: '브라우저 저장소와 JSON 직렬화로 테마와 목록 상태를 새로고침 뒤에도 유지하도록 저장하고 복원합니다.',
    description_en: 'Persist and restore themes and list state across reloads using localStorage and JSON serialization.',
    questions: [
      {
        id: 1,
        step: 1,
        type: 'typing',
        kind: 'standard',
        prompt_ko: '저장 버튼을 누르면 입력한 이름을 브라우저 저장소에 username 키로 저장하고 상태 문구를 갱신하는 코드를 작성해보세요.',
        prompt_en: 'When clicked, save the trimmed input value under the username key in localStorage and update the status text.',
        hint_ko: 'localStorage.setItem("username", name)으로 저장하고 status.textContent를 갱신하세요.',
        hint_en: 'Call localStorage.setItem("username", name) and update status.textContent.',
        starterCode: '<div class="app"><input id="name-input" type="text"><button id="save-btn">Save</button><p id="status">Guest</p></div>',
        targetCode: `const input = document.querySelector('#name-input');
const btn = document.querySelector('#save-btn');
const status = document.querySelector('#status');
btn.addEventListener('click', () => {
  const name = input.value.trim();
  if (!name) return;
  localStorage.setItem('username', name);
  status.textContent = name;
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#name-input', type: 'input', value: 'Mina' },
              { selector: '#save-btn', type: 'click' },
            ],
          },
        ],
      },
      {
        id: 2,
        step: 2,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 버튼을 누를 때 선택한 테마가 브라우저 저장소에 저장되도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the code so clicking the button saves the selected theme to storage.',
        hint_ko: '브라우저 저장소에 키와 값을 저장하는 메서드를 입력하세요.',
        hint_en: 'Use the localStorage method that stores a key-value pair.',
        starterCode: '<div id="app" class="app"><button id="dark-btn">Dark</button></div>',
        templateCode: `const app = document.querySelector('#app');
const btn = document.querySelector('#dark-btn');
btn.addEventListener('click', () => {
  app.classList.add('dark');
  localStorage.${b('setItem')}('theme', 'dark');
});`,
        targetCode: `const app = document.querySelector('#app');
const btn = document.querySelector('#dark-btn');
btn.addEventListener('click', () => {
  app.classList.add('dark');
  localStorage.setItem('theme', 'dark');
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#dark-btn', type: 'click' }],
          },
        ],
      },
      {
        id: 3,
        step: 3,
        type: 'typing',
        kind: 'standard',
        prompt_ko: '페이지가 열릴 때 저장된 theme 값을 읽어 dark이면 앱 요소에 dark 클래스를 적용하는 코드를 작성해보세요.',
        prompt_en: 'On load, read the saved theme from localStorage and add the dark class to #app if it equals dark.',
        hint_ko: 'localStorage.getItem("theme")이 "dark"인지 확인해 app.classList.add("dark")를 실행하세요.',
        hint_en: 'Check if localStorage.getItem("theme") is "dark" and add the dark class to app.',
        starterCode: '<div id="app" class="app"><p id="mode-label">Mode</p></div>',
        targetCode: `const app = document.querySelector('#app');
const saved = localStorage.getItem('theme');
if (saved === 'dark') {
  app.classList.add('dark');
}`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            initialStorage: { theme: 'dark' },
          },
        ],
      },
      {
        id: 4,
        step: 4,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 저장되어 있던 사용자 이름을 불러와 화면에 표시하도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the code to read the stored username and show it on screen.',
        hint_ko: '브라우저 저장소에서 키로 값을 읽어오는 메서드를 입력하세요.',
        hint_en: 'Use the localStorage method that retrieves a value by key.',
        starterCode: '<div class="app"><p id="greeting">Guest</p></div>',
        templateCode: `const greeting = document.querySelector('#greeting');
const saved = localStorage.${b('getItem')}('username');
if (saved) {
  greeting.textContent = saved;
}`,
        targetCode: `const greeting = document.querySelector('#greeting');
const saved = localStorage.getItem('username');
if (saved) {
  greeting.textContent = saved;
}`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            initialStorage: { username: 'Jisu' },
          },
        ],
      },
      {
        id: 5,
        step: 5,
        type: 'typing',
        kind: 'standard',
        prompt_ko: '할 일을 추가할 때 배열에 항목을 넣고 JSON 문자열로 변환해 todos 키에 저장하는 코드를 작성해보세요.',
        prompt_en: 'Push each new todo into an array, render it, and save the array to localStorage as JSON.',
        hint_ko: 'todos.push(text) 후 localStorage.setItem("todos", JSON.stringify(todos))로 저장하세요.',
        hint_en: 'Push the text to todos and store JSON.stringify(todos) under the todos key.',
        starterCode: '<div class="app"><input id="todo-input" type="text"><button id="add-btn">Add</button><ul id="todo-list" class="todo-list"></ul></div>',
        targetCode: `const input = document.querySelector('#todo-input');
const btn = document.querySelector('#add-btn');
const list = document.querySelector('#todo-list');
const todos = [];
btn.addEventListener('click', () => {
  const text = input.value.trim();
  if (!text) return;
  todos.push(text);
  const li = document.createElement('li');
  li.textContent = text;
  list.appendChild(li);
  localStorage.setItem('todos', JSON.stringify(todos));
  input.value = '';
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#todo-input', type: 'input', value: 'Study' },
              { selector: '#add-btn', type: 'click' },
              { selector: '#todo-input', type: 'input', value: 'Walk' },
              { selector: '#add-btn', type: 'click' },
            ],
          },
        ],
      },
      {
        id: 6,
        step: 6,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 할 일 배열을 문자열로 변환해 저장소에 보관하도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the code to serialize the todo array before saving it.',
        hint_ko: '자바스크립트 배열이나 객체를 JSON 문자열로 바꾸는 메서드를 입력하세요.',
        hint_en: 'Use the JSON method that converts a value into a JSON string.',
        starterCode: '<div class="app"><input id="todo-input" type="text"><button id="add-btn">Add</button><ul id="todo-list" class="todo-list"></ul></div>',
        templateCode: `const input = document.querySelector('#todo-input');
const btn = document.querySelector('#add-btn');
const list = document.querySelector('#todo-list');
const todos = [];
btn.addEventListener('click', () => {
  const text = input.value.trim();
  if (!text) return;
  todos.push(text);
  const li = document.createElement('li');
  li.textContent = text;
  list.appendChild(li);
  localStorage.setItem('todos', JSON.${b('stringify')}(todos));
  input.value = '';
});`,
        targetCode: `const input = document.querySelector('#todo-input');
const btn = document.querySelector('#add-btn');
const list = document.querySelector('#todo-list');
const todos = [];
btn.addEventListener('click', () => {
  const text = input.value.trim();
  if (!text) return;
  todos.push(text);
  const li = document.createElement('li');
  li.textContent = text;
  list.appendChild(li);
  localStorage.setItem('todos', JSON.stringify(todos));
  input.value = '';
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#todo-input', type: 'input', value: 'Read' },
              { selector: '#add-btn', type: 'click' },
            ],
          },
        ],
      },
      {
        id: 7,
        step: 7,
        type: 'typing',
        kind: 'standard',
        prompt_ko: '저장된 JSON 문자열을 배열로 복원해 페이지가 열릴 때 할 일 목록을 화면에 그리는 코드를 작성해보세요.',
        prompt_en: 'Read the saved JSON string from localStorage, parse it into an array, and render each todo item.',
        hint_ko: 'localStorage.getItem("todos")를 JSON.parse로 배열로 바꾼 뒤 forEach로 li를 만들어 추가하세요.',
        hint_en: 'Parse the stored string with JSON.parse and append an li for each item.',
        starterCode: '<div class="app"><ul id="todo-list" class="todo-list"></ul></div>',
        targetCode: `const list = document.querySelector('#todo-list');
const raw = localStorage.getItem('todos');
const todos = raw ? JSON.parse(raw) : [];
todos.forEach((text) => {
  const li = document.createElement('li');
  li.textContent = text;
  list.appendChild(li);
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            initialStorage: { todos: '["Study","Walk"]' },
          },
        ],
      },
      {
        id: 8,
        step: 8,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 저장소에서 꺼낸 JSON 문자열을 배열로 복원하도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the code to turn the stored JSON string back into an array.',
        hint_ko: 'JSON 문자열을 자바스크립트 배열이나 객체로 되돌리는 메서드를 입력하세요.',
        hint_en: 'Use the JSON method that parses a JSON string into a JavaScript value.',
        starterCode: '<div class="app"><ul id="todo-list" class="todo-list"></ul></div>',
        templateCode: `const list = document.querySelector('#todo-list');
const raw = localStorage.getItem('todos');
const todos = raw ? JSON.${b('parse')}(raw) : [];
todos.forEach((text) => {
  const li = document.createElement('li');
  li.textContent = text;
  list.appendChild(li);
});`,
        targetCode: `const list = document.querySelector('#todo-list');
const raw = localStorage.getItem('todos');
const todos = raw ? JSON.parse(raw) : [];
todos.forEach((text) => {
  const li = document.createElement('li');
  li.textContent = text;
  list.appendChild(li);
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            initialStorage: { todos: '["Plan","Code"]' },
          },
        ],
      },
      {
        id: 9,
        step: 9,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 다크모드 상태를 시작 시 복원하고 버튼 클릭 시 전환하며 저장하도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the theme manager so it restores on load, toggles on click, and saves the new state.',
        hint_ko: '저장값 읽기, 클래스 전환, 새 값 저장에 해당하는 메서드를 문맥에 맞게 채우세요.',
        hint_en: 'Fill in the methods for reading storage, toggling the class, and saving to storage.',
        starterCode: '<div id="app" class="app"><button id="theme-btn">Toggle Theme</button></div>',
        templateCode: `const app = document.querySelector('#app');
const btn = document.querySelector('#theme-btn');
if (localStorage.${b('getItem')}('theme') === 'dark') {
  app.classList.add('dark');
}
btn.addEventListener('click', () => {
  const isDark = app.classList.${b('toggle')}('dark');
  localStorage.${b('setItem')}('theme', isDark ? 'dark' : 'light');
});`,
        targetCode: `const app = document.querySelector('#app');
const btn = document.querySelector('#theme-btn');
if (localStorage.getItem('theme') === 'dark') {
  app.classList.add('dark');
}
btn.addEventListener('click', () => {
  const isDark = app.classList.toggle('dark');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            initialStorage: { theme: 'light' },
            domEvents: [{ selector: '#theme-btn', type: 'click' }],
          },
        ],
      },
      {
        id: 10,
        step: 10,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko: '[틀린 곳 수정] 버튼을 눌러 전환한 테마가 저장소에 정상 기록되도록 틀린 곳을 수정해보세요.',
        prompt_en: '[Fix Bug] Fix the wrong part so the toggled theme is properly saved to storage.',
        hint_ko: '값을 기록해야 하는 자리에 값을 읽는 메서드가 쓰였습니다.',
        hint_en: 'A storage read method is used where a write method is needed.',
        starterCode: '<div id="app" class="app"><button id="theme-btn">Toggle</button></div>',
        templateCode: `const app = document.querySelector('#app');
const btn = document.querySelector('#theme-btn');
btn.addEventListener('click', () => {
  const isDark = app.classList.toggle('dark');
  const next = isDark ? 'dark' : 'light';
  localStorage.getItem('theme', next);
});`,
        targetCode: `const app = document.querySelector('#app');
const btn = document.querySelector('#theme-btn');
btn.addEventListener('click', () => {
  const isDark = app.classList.toggle('dark');
  const next = isDark ? 'dark' : 'light';
  localStorage.setItem('theme', next);
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#theme-btn', type: 'click' }],
          },
        ],
      },
      {
        id: 11,
        step: 11,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko: '[틀린 곳 수정] 저장된 테마가 다크모드일 때만 어두운 스타일이 복원되도록 틀린 곳을 수정해보세요.',
        prompt_en: '[Fix Bug] Fix the wrong part so dark styling is restored only when the saved theme is dark.',
        hint_ko: '저장된 테마를 비교하는 조건이 반대로 작성되어 있습니다.',
        hint_en: 'The equality check for restoring the dark theme is inverted.',
        starterCode: '<div id="app" class="app"><p>Dashboard</p></div>',
        templateCode: `const app = document.querySelector('#app');
const saved = localStorage.getItem('theme');
if (saved !== 'dark') {
  app.classList.add('dark');
}`,
        targetCode: `const app = document.querySelector('#app');
const saved = localStorage.getItem('theme');
if (saved === 'dark') {
  app.classList.add('dark');
}`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            initialStorage: { theme: 'dark' },
          },
        ],
      },
      {
        id: 12,
        step: 12,
        type: 'typing',
        kind: 'one_line',
        prompt_ko: '[한 줄 완성] 할 일 배열을 JSON 문자열로 저장소에 기록하는 한 줄을 완성해보세요.',
        prompt_en: '[One Line] Complete the line that saves the todos array to localStorage as JSON.',
        hint_ko: 'todos 키로 배열을 직렬화해 저장하는 호출을 작성하세요.',
        hint_en: 'Serialize todos and store it under the todos key.',
        starterCode: '<div class="app"><input id="todo-input" type="text"><button id="add-btn">Add</button><ul id="todo-list" class="todo-list"></ul></div>',
        templateCode: `const input = document.querySelector('#todo-input');
const btn = document.querySelector('#add-btn');
const list = document.querySelector('#todo-list');
const todos = [];
btn.addEventListener('click', () => {
  const text = input.value.trim();
  if (!text) return;
  todos.push(text);
  const li = document.createElement('li');
  li.textContent = text;
  list.appendChild(li);
  ${b("localStorage.setItem('todos', JSON.stringify(todos));")}
  input.value = '';
});`,
        targetCode: `const input = document.querySelector('#todo-input');
const btn = document.querySelector('#add-btn');
const list = document.querySelector('#todo-list');
const todos = [];
btn.addEventListener('click', () => {
  const text = input.value.trim();
  if (!text) return;
  todos.push(text);
  const li = document.createElement('li');
  li.textContent = text;
  list.appendChild(li);
  localStorage.setItem('todos', JSON.stringify(todos));
  input.value = '';
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#todo-input', type: 'input', value: 'Shop' },
              { selector: '#add-btn', type: 'click' },
            ],
          },
        ],
      },
      {
        id: 13,
        step: 13,
        type: 'typing',
        kind: 'one_line',
        prompt_ko: '[한 줄 완성] 저장된 값이 있으면 배열로 복원하고 없으면 빈 배열을 쓰는 한 줄을 완성해보세요.',
        prompt_en: '[One Line] Complete the line that parses raw into todos or falls back to an empty array.',
        hint_ko: '삼항 조건으로 raw가 있을 때만 JSON 복원을 실행해 todos 변수에 담으세요.',
        hint_en: 'Use a ternary expression to parse raw when present or default to an empty array.',
        starterCode: '<div class="app"><ul id="todo-list" class="todo-list"></ul></div>',
        templateCode: `const list = document.querySelector('#todo-list');
const raw = localStorage.getItem('todos');
${b('const todos = raw ? JSON.parse(raw) : [];')}
todos.forEach((text) => {
  const li = document.createElement('li');
  li.textContent = text;
  list.appendChild(li);
});`,
        targetCode: `const list = document.querySelector('#todo-list');
const raw = localStorage.getItem('todos');
const todos = raw ? JSON.parse(raw) : [];
todos.forEach((text) => {
  const li = document.createElement('li');
  li.textContent = text;
  list.appendChild(li);
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            initialStorage: { todos: '["Clean","Cook"]' },
          },
        ],
      },
      {
        id: 14,
        step: 14,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko: '[출력 결과 예측] 다음 코드를 실행했을 때 콘솔에 출력되는 결과를 골라보세요.',
        prompt_en: '[Predict Output] What will be printed to the console when this code runs?',
        hint_ko: '배열을 JSON 문자열로 바꿨다가 다시 배열로 복원하면 요소 접근이 가능합니다.',
        hint_en: 'Parsing the serialized array restores normal array indexing and length.',
        targetCode: `const saved = JSON.stringify(['A', 'B', 'C']);
const loaded = JSON.parse(saved);
console.log(loaded.length + ':' + loaded[1]);`,
        choices: ['3:B', '3:A', '2:B', '1:B'],
        correctChoiceIndex: 0,
      },
      {
        id: 15,
        step: 15,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko: '[출력 결과 예측] 다음 코드를 실행했을 때 콘솔에 출력되는 결과를 골라보세요.',
        prompt_en: '[Predict Output] What will be printed to the console when this code runs?',
        hint_ko: 'JSON 문자열을 객체로 복원한 뒤 각 속성 값을 이어 붙여 확인해보세요.',
        hint_en: 'Parse the JSON object string and read its theme and count properties.',
        targetCode: `const raw = '{"theme":"dark","count":2}';
const data = JSON.parse(raw);
console.log(data.theme + ':' + data.count);`,
        choices: ['dark:2', 'light:2', 'dark:1', 'undefined:2'],
        correctChoiceIndex: 0,
      },
    ],
  }),

  // ==========================================================================
  // Level 19 (10 Q Finale): Web Interaction Final Master Review
  // ==========================================================================
  mkRound({
    roundNumber: 19,
    title_ko: '웹 인터랙션 파이널 마스터 종합',
    title_en: 'Web Interaction Final Master Review',
    description_ko: 'DOM 상태 제어, UI 컴포넌트, 폼 검증, 동적 리스트와 저장소까지 웹 인터랙션 전 과정을 종합 검증합니다.',
    description_en: 'Master all four sections by combining DOM state, UI components, form validation, dynamic lists, and storage.',
    questions: [
      {
        id: 1,
        step: 1,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 저장된 테마를 복원하고 버튼 클릭 시 다크모드를 전환하며 저장하도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the theme persistence flow to restore on load, toggle on click, and save changes.',
        hint_ko: '저장소 조회, 클래스 전환, 저장소 기록 메서드를 문맥에 맞게 채우세요.',
        hint_en: 'Fill in the storage read, class toggle, and storage write methods.',
        starterCode: '<div id="app" class="app"><button id="theme-btn">Theme</button><span id="label">light</span></div>',
        templateCode: `const app = document.querySelector('#app');
const btn = document.querySelector('#theme-btn');
const label = document.querySelector('#label');
if (localStorage.${b('getItem')}('theme') === 'dark') {
  app.classList.add('dark');
  label.textContent = 'dark';
}
btn.addEventListener('click', () => {
  const isDark = app.classList.${b('toggle')}('dark');
  const next = isDark ? 'dark' : 'light';
  label.textContent = next;
  localStorage.${b('setItem')}('theme', next);
});`,
        targetCode: `const app = document.querySelector('#app');
const btn = document.querySelector('#theme-btn');
const label = document.querySelector('#label');
if (localStorage.getItem('theme') === 'dark') {
  app.classList.add('dark');
  label.textContent = 'dark';
}
btn.addEventListener('click', () => {
  const isDark = app.classList.toggle('dark');
  const next = isDark ? 'dark' : 'light';
  label.textContent = next;
  localStorage.setItem('theme', next);
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            initialStorage: { theme: 'dark' },
            domEvents: [{ selector: '#theme-btn', type: 'click' }],
          },
        ],
      },
      {
        id: 2,
        step: 2,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 폼 제출 시 새 할 일을 만들어 목록에 추가하고 개수를 갱신하도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the form submit handler to create, append, and count new todo items.',
        hint_ko: '폼 기본 동작 차단, 요소 생성, 자식 추가 메서드를 문맥에 맞게 채우세요.',
        hint_en: 'Fill in the methods to stop form reload, create an element, and append it.',
        starterCode: '<div class="app"><form id="todo-form"><input id="todo-input" type="text"><button type="submit">Add</button></form><p>Total: <span id="count">0</span></p><ul id="todo-list" class="todo-list"></ul></div>',
        templateCode: `const form = document.querySelector('#todo-form');
const input = document.querySelector('#todo-input');
const list = document.querySelector('#todo-list');
const count = document.querySelector('#count');
form.addEventListener('submit', (e) => {
  e.${b('preventDefault')}();
  const text = input.value.trim();
  if (!text) return;
  const li = document.${b('createElement')}('li');
  li.classList.add('todo-item');
  li.textContent = text;
  list.${b('appendChild')}(li);
  count.textContent = list.children.length;
  input.value = '';
});`,
        targetCode: `const form = document.querySelector('#todo-form');
const input = document.querySelector('#todo-input');
const list = document.querySelector('#todo-list');
const count = document.querySelector('#count');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  const li = document.createElement('li');
  li.classList.add('todo-item');
  li.textContent = text;
  list.appendChild(li);
  count.textContent = list.children.length;
  input.value = '';
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#todo-input', type: 'input', value: 'Deploy app' },
              { selector: '#todo-form', type: 'submit' },
            ],
          },
        ],
      },
      {
        id: 3,
        step: 3,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 실시간 검색 필터링과 빈 결과 안내가 함께 작동하도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the live search handler to filter cards and control the empty message.',
        hint_ko: '소문자 변환, 포함 여부 확인, 숨김 속성을 문맥에 맞게 채우세요.',
        hint_en: 'Fill in lowercase conversion, substring check, and the hidden property.',
        starterCode: '<div class="app"><input id="search" type="text"><div class="card">Tab Menu</div><div class="card">Modal Box</div><p id="empty-msg" class="empty" hidden>No match</p></div>',
        templateCode: `const search = document.querySelector('#search');
const cards = document.querySelectorAll('.card');
const emptyMsg = document.querySelector('#empty-msg');
search.addEventListener('input', () => {
  const query = search.value.trim().${b('toLowerCase')}();
  let shown = 0;
  cards.forEach((card) => {
    const matched = card.textContent.toLowerCase().${b('includes')}(query);
    card.hidden = !matched;
    if (matched) shown += 1;
  });
  emptyMsg.${b('hidden')} = shown > 0;
});`,
        targetCode: `const search = document.querySelector('#search');
const cards = document.querySelectorAll('.card');
const emptyMsg = document.querySelector('#empty-msg');
search.addEventListener('input', () => {
  const query = search.value.trim().toLowerCase();
  let shown = 0;
  cards.forEach((card) => {
    const matched = card.textContent.toLowerCase().includes(query);
    card.hidden = !matched;
    if (matched) shown += 1;
  });
  emptyMsg.hidden = shown > 0;
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#search', type: 'input', value: 'modal' }],
          },
        ],
      },
      {
        id: 4,
        step: 4,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko: '[틀린 곳 수정] 삭제 버튼을 눌렀을 때 전체 목록이 아니라 해당 항목만 제거되도록 틀린 곳을 수정해보세요.',
        prompt_en: '[Fix Bug] Fix the wrong part so clicking delete removes only the targeted item.',
        hint_ko: '제거 대상 변수가 목록 전체가 아닌 개별 항목을 가리켜야 합니다.',
        hint_en: 'Remove the individual list item rather than the parent list.',
        starterCode: '<div class="app"><p>Left: <span id="left-count">2</span></p><ul id="todo-list" class="todo-list"><li class="todo-item"><span>One</span><button class="del-btn">X</button></li><li class="todo-item"><span>Two</span><button class="del-btn">X</button></li></ul></div>',
        templateCode: `const list = document.querySelector('#todo-list');
const leftCount = document.querySelector('#left-count');
list.addEventListener('click', (e) => {
  const item = e.target.closest('li');
  if (!item) return;
  if (e.target.classList.contains('del-btn')) {
    list.remove();
    leftCount.textContent = list.children.length;
    return;
  }
  item.classList.toggle('done');
});`,
        targetCode: `const list = document.querySelector('#todo-list');
const leftCount = document.querySelector('#left-count');
list.addEventListener('click', (e) => {
  const item = e.target.closest('li');
  if (!item) return;
  if (e.target.classList.contains('del-btn')) {
    item.remove();
    leftCount.textContent = list.children.length;
    return;
  }
  item.classList.toggle('done');
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '.del-btn', type: 'click' }],
          },
        ],
      },
      {
        id: 5,
        step: 5,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko: '[틀린 곳 수정] 대소문자와 관계없이 검색어가 정상 필터링되도록 틀린 곳을 수정해보세요.',
        prompt_en: '[Fix Bug] Fix the wrong part so search matching works regardless of letter case.',
        hint_ko: '검색어와 항목 텍스트가 같은 대소문자 형식으로 비교되도록 맞추세요.',
        hint_en: 'Convert both the search query and item text to the same case.',
        starterCode: '<div class="app"><input id="search" type="text"><ul id="item-list" class="todo-list"><li class="todo-item">Button</li><li class="todo-item">Banner</li></ul></div>',
        templateCode: `const search = document.querySelector('#search');
const items = document.querySelectorAll('#item-list li');
search.addEventListener('input', () => {
  const query = search.value.trim().toUpperCase();
  items.forEach((item) => {
    const text = item.textContent.toLowerCase();
    item.hidden = !text.includes(query);
  });
});`,
        targetCode: `const search = document.querySelector('#search');
const items = document.querySelectorAll('#item-list li');
search.addEventListener('input', () => {
  const query = search.value.trim().toLowerCase();
  items.forEach((item) => {
    const text = item.textContent.toLowerCase();
    item.hidden = !text.includes(query);
  });
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#search', type: 'input', value: 'But' }],
          },
        ],
      },
      {
        id: 6,
        step: 6,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko: '[틀린 곳 수정] 메모 저장 버튼을 누를 때 입력 내용이 브라우저 저장소에 기록되도록 틀린 곳을 수정해보세요.',
        prompt_en: '[Fix Bug] Fix the wrong part so clicking save writes the note to localStorage.',
        hint_ko: '저장소에 값을 기록할 때 사용하는 메서드가 올바른지 확인하세요.',
        hint_en: 'Check whether you are calling the write method instead of the read method.',
        starterCode: '<div class="app"><input id="note-input" type="text"><button id="save-btn">Save</button><p id="status"></p></div>',
        templateCode: `const input = document.querySelector('#note-input');
const btn = document.querySelector('#save-btn');
const status = document.querySelector('#status');
btn.addEventListener('click', () => {
  const text = input.value.trim();
  if (!text) return;
  localStorage.getItem('note', text);
  status.textContent = 'Saved';
});`,
        targetCode: `const input = document.querySelector('#note-input');
const btn = document.querySelector('#save-btn');
const status = document.querySelector('#status');
btn.addEventListener('click', () => {
  const text = input.value.trim();
  if (!text) return;
  localStorage.setItem('note', text);
  status.textContent = 'Saved';
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#note-input', type: 'input', value: 'Finish project' },
              { selector: '#save-btn', type: 'click' },
            ],
          },
        ],
      },
      {
        id: 7,
        step: 7,
        type: 'typing',
        kind: 'one_line',
        prompt_ko: '[한 줄 완성] 목록 클릭 이벤트에서 가장 가까운 항목 요소를 찾아 변수에 담는 한 줄을 완성해보세요.',
        prompt_en: '[One Line] Complete the line that locates the closest list item inside the delegated click handler.',
        hint_ko: '클릭된 대상에서 가장 가까운 li 요소를 찾아 item에 저장하세요.',
        hint_en: 'Find the nearest enclosing li from e.target and assign it to item.',
        starterCode: '<div class="app"><p>Left: <span id="left-count">2</span></p><ul id="todo-list" class="todo-list"><li class="todo-item"><span>Read</span><button class="del-btn">X</button></li><li class="todo-item"><span>Write</span><button class="del-btn">X</button></li></ul></div>',
        templateCode: `const list = document.querySelector('#todo-list');
const leftCount = document.querySelector('#left-count');
list.addEventListener('click', (e) => {
  ${b("const item = e.target.closest('li');")}
  if (!item) return;
  if (e.target.classList.contains('del-btn')) {
    item.remove();
    leftCount.textContent = list.children.length;
    return;
  }
  item.classList.toggle('done');
});`,
        targetCode: `const list = document.querySelector('#todo-list');
const leftCount = document.querySelector('#left-count');
list.addEventListener('click', (e) => {
  const item = e.target.closest('li');
  if (!item) return;
  if (e.target.classList.contains('del-btn')) {
    item.remove();
    leftCount.textContent = list.children.length;
    return;
  }
  item.classList.toggle('done');
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '.del-btn', type: 'click' },
              { selector: '#todo-list li span', type: 'click' },
            ],
          },
        ],
      },
      {
        id: 8,
        step: 8,
        type: 'typing',
        kind: 'one_line',
        prompt_ko: '[한 줄 완성] 갱신된 할 일 배열을 JSON 문자열로 브라우저 저장소에 기록하는 한 줄을 완성해보세요.',
        prompt_en: '[One Line] Complete the line that saves the updated todos array to localStorage as JSON.',
        hint_ko: 'todos 키에 배열을 직렬화해 저장하는 코드를 작성하세요.',
        hint_en: 'Store the JSON-serialized todos array under the todos key.',
        starterCode: '<div class="app"><form id="todo-form"><input id="todo-input" type="text"><button type="submit">Add</button></form><ul id="todo-list" class="todo-list"></ul></div>',
        templateCode: `const form = document.querySelector('#todo-form');
const input = document.querySelector('#todo-input');
const list = document.querySelector('#todo-list');
const raw = localStorage.getItem('todos');
const todos = raw ? JSON.parse(raw) : [];
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  todos.push(text);
  const li = document.createElement('li');
  li.textContent = text;
  list.appendChild(li);
  ${b("localStorage.setItem('todos', JSON.stringify(todos));")}
  input.value = '';
});`,
        targetCode: `const form = document.querySelector('#todo-form');
const input = document.querySelector('#todo-input');
const list = document.querySelector('#todo-list');
const raw = localStorage.getItem('todos');
const todos = raw ? JSON.parse(raw) : [];
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  todos.push(text);
  const li = document.createElement('li');
  li.textContent = text;
  list.appendChild(li);
  localStorage.setItem('todos', JSON.stringify(todos));
  input.value = '';
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            initialStorage: { todos: '["Plan"]' },
            domEvents: [
              { selector: '#todo-input', type: 'input', value: 'Launch' },
              { selector: '#todo-form', type: 'submit' },
            ],
          },
        ],
      },
      {
        id: 9,
        step: 9,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko: '[출력 결과 예측] 다음 코드를 실행했을 때 콘솔에 출력되는 결과를 골라보세요.',
        prompt_en: '[Predict Output] What will be printed to the console when this code runs?',
        hint_ko: 'JSON 문자열을 배열로 복원한 뒤 소문자 검색어로 일치하는 항목 수를 세어보세요.',
        hint_en: 'Parse the JSON array and count items matching the lowercase keyword.',
        targetCode: `const raw = '["Dark Mode","Light Mode","Modal"]';
const list = JSON.parse(raw);
const found = list.filter((x) => x.toLowerCase().includes('mode'));
console.log(found.length);`,
        choices: ['1', '2', '3', '0'],
        correctChoiceIndex: 1,
      },
      {
        id: 10,
        step: 10,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko: '[출력 결과 예측] 다음 코드를 실행했을 때 콘솔에 출력되는 결과를 골라보세요.',
        prompt_en: '[Predict Output] What will be printed to the console when this code runs?',
        hint_ko: '항목 추가와 완료 전환을 거친 뒤 남은 미완료 항목 개수를 계산해보세요.',
        hint_en: 'Count how many items still have done set to false after adding and toggling.',
        targetCode: `const todos = [{ text: 'A', done: false }];
todos.push({ text: 'B', done: false });
todos[0].done = !todos[0].done;
const left = todos.filter((t) => !t.done).length;
console.log(todos.length + ':' + left);`,
        choices: ['2:1', '2:2', '2:0', '1:1'],
        correctChoiceIndex: 0,
      },
    ],
  }),
];
