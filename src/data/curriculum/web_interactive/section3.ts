import { PracticeRound, PracticeQuestion } from '@/lib/practiceTypes';

const b = (ans: string): string => '§'.repeat(ans.length + 1);

const SECTION_3_CSS = `body {
  font-family: system-ui, sans-serif;
  padding: 16px;
  color: #1e293b;
}
.form {
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-width: 320px;
  padding: 16px;
  border: 1px solid #cbd5e1;
  border-radius: 10px;
  background: #ffffff;
}
input, select, textarea, button {
  font: inherit;
  padding: 8px 10px;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
}
button {
  background: #2563eb;
  color: #ffffff;
  border: none;
  cursor: pointer;
}
button:disabled {
  background: #94a3b8;
  cursor: not-allowed;
}
.error {
  color: #dc2626;
  font-weight: 600;
}
.ok {
  color: #16a34a;
  font-weight: 600;
}
.warn {
  color: #d97706;
  font-weight: 700;
}
.total {
  font-size: 18px;
  font-weight: 700;
  color: #0f172a;
}`;

interface WebInteractiveRoundSpec {
  roundNumber: number;
  title_ko: string;
  title_en: string;
  description_ko: string;
  description_en: string;
  questions: PracticeQuestion[];
}

function mkRound(spec: WebInteractiveRoundSpec): PracticeRound {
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
    workspaceFiles: [{ path: 'style.css', content: SECTION_3_CSS }],
    questions: spec.questions,
  };
}

export const WEB_INTERACTIVE_SECTION_3: PracticeRound[] = [
  // ==========================================================================
  // Level 11 (15 Q): input Event & Live Character Counter
  // ==========================================================================
  mkRound({
    roundNumber: 11,
    title_ko: 'input 이벤트와 실시간 글자 수 카운터',
    title_en: 'Input Events and Live Character Counter',
    description_ko: '입력창 값이 바뀔 때마다 실시간으로 미리보기와 글자 수를 계산하고 제한 상태를 표시합니다.',
    description_en: 'Update live previews, count trimmed characters, and toggle warnings whenever input values change.',
    questions: [
      {
        id: 1,
        step: 1,
        type: 'typing',
        kind: 'standard',
        prompt_ko: '닉네임 입력창에 글자를 입력할 때마다 미리보기 영역에 그대로 반영하는 코드를 작성해보세요.',
        prompt_en: 'Write code that mirrors text from the nickname input into the preview element as the user types.',
        hint_ko: '입력창의 실시간 입력 이벤트에서 현재 입력값을 미리보기 텍스트에 대입합니다.',
        hint_en: 'Listen for real-time input changes and copy the field value to the preview text.',
        starterCode: '<div class="form"><input id="nick" type="text" placeholder="Nickname"><p id="preview"></p></div>',
        targetCode: `const nick = document.querySelector('#nick');
const preview = document.querySelector('#preview');
nick.addEventListener('input', () => {
  preview.textContent = nick.value;
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#nick', type: 'input', value: 'Alex' }],
          },
        ],
      },
      {
        id: 2,
        step: 2,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 제목을 입력할 때마다 미리보기 문구가 즉시 갱신되도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the blank so the preview updates immediately as the title is typed.',
        hint_ko: '입력창의 내용이 바뀔 때마다 발생하는 이벤트 이름을 문자열로 적습니다.',
        hint_en: 'Use the event name that fires whenever an input field value changes.',
        starterCode: '<div class="form"><input id="title" type="text"><p id="out"></p></div>',
        templateCode: `const title = document.querySelector('#title');
const out = document.querySelector('#out');
title.addEventListener(${b("'input'")}, () => {
  out.textContent = title.value;
});`,
        targetCode: `const title = document.querySelector('#title');
const out = document.querySelector('#out');
title.addEventListener('input', () => {
  out.textContent = title.value;
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#title', type: 'input', value: 'Hello' }],
          },
        ],
      },
      {
        id: 3,
        step: 3,
        type: 'typing',
        kind: 'standard',
        prompt_ko: '소개글 입력창에 입력된 현재 글자 수를 실시간으로 표시하는 코드를 작성해보세요.',
        prompt_en: 'Write code that displays the current character count of the bio input in real time.',
        hint_ko: '입력값의 길이를 구해 카운터 요소의 텍스트에 반영합니다.',
        hint_en: 'Read the character count from the input value and assign it to the counter text.',
        starterCode: '<div class="form"><input id="bio" type="text"><span id="count">0</span></div>',
        targetCode: `const bio = document.querySelector('#bio');
const count = document.querySelector('#count');
bio.addEventListener('input', () => {
  count.textContent = bio.value.length;
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#bio', type: 'input', value: 'Coder' }],
          },
        ],
      },
      {
        id: 4,
        step: 4,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 메모 입력창의 글자 수가 실시간으로 표시되도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the blank so the memo character count updates in real time.',
        hint_ko: '문자열의 글자 수를 알려주는 속성을 사용합니다.',
        hint_en: 'Use the string property that returns the number of characters.',
        starterCode: '<div class="form"><textarea id="memo"></textarea><span id="len">0</span></div>',
        templateCode: `const memo = document.querySelector('#memo');
const len = document.querySelector('#len');
memo.addEventListener('input', () => {
  len.textContent = memo.value.${b('length')};
});`,
        targetCode: `const memo = document.querySelector('#memo');
const len = document.querySelector('#len');
memo.addEventListener('input', () => {
  len.textContent = memo.value.length;
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#memo', type: 'input', value: 'Hi there' }],
          },
        ],
      },
      {
        id: 5,
        step: 5,
        type: 'typing',
        kind: 'standard',
        prompt_ko: '사용자 이름의 앞뒤 공백을 제거해 미리보기에 보여주고 비어 있으면 기본 이름을 표시하는 코드를 작성해보세요.',
        prompt_en: 'Write code that trims the username input for the preview and falls back to Guest when empty.',
        hint_ko: '앞뒤 공백을 없앤 문자열이 비어 있을 때 대체 문자열을 사용합니다.',
        hint_en: 'Remove surrounding whitespace first, then fall back to Guest if the result is empty.',
        starterCode: '<div class="form"><input id="user" type="text"><p id="preview">Guest</p></div>',
        targetCode: `const user = document.querySelector('#user');
const preview = document.querySelector('#preview');
user.addEventListener('input', () => {
  const clean = user.value.trim();
  preview.textContent = clean || 'Guest';
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#user', type: 'input', value: '  Mina  ' }],
          },
          {
            id: 2,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#user', type: 'input', value: '   ' }],
          },
        ],
      },
      {
        id: 6,
        step: 6,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 메시지 입력값이 공백만 있으면 전송 버튼을 비활성화하도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the blank so the send button stays disabled when the message is blank.',
        hint_ko: '문자열 앞뒤 공백을 제거한 뒤 길이가 0인지 확인합니다.',
        hint_en: 'Strip leading and trailing spaces before checking whether the message is empty.',
        starterCode: '<div class="form"><input id="msg" type="text"><button id="send" disabled>Send</button></div>',
        templateCode: `const msg = document.querySelector('#msg');
const send = document.querySelector('#send');
msg.addEventListener('input', () => {
  const clean = msg.value.${b('trim()')};
  send.disabled = clean.length === 0;
});`,
        targetCode: `const msg = document.querySelector('#msg');
const send = document.querySelector('#send');
msg.addEventListener('input', () => {
  const clean = msg.value.trim();
  send.disabled = clean.length === 0;
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#msg', type: 'input', value: '   ' }],
          },
          {
            id: 2,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#msg', type: 'input', value: 'Ready' }],
          },
        ],
      },
      {
        id: 7,
        step: 7,
        type: 'typing',
        kind: 'standard',
        prompt_ko: '노트 글자 수를 표시하고 10자를 넘으면 경고 스타일 클래스를 적용하는 코드를 작성해보세요.',
        prompt_en: 'Write code that shows the note length and toggles the warning class when it exceeds 10 characters.',
        hint_ko: '글자 수가 10을 초과하는 조건을 클래스 토글의 두 번째 인자로 전달합니다.',
        hint_en: 'Pass the over-limit boolean condition as the second argument to toggle the class.',
        starterCode: '<div class="form"><input id="note" type="text"><span id="count">0</span></div>',
        targetCode: `const note = document.querySelector('#note');
const count = document.querySelector('#count');
note.addEventListener('input', () => {
  const n = note.value.length;
  count.textContent = n;
  count.classList.toggle('warn', n > 10);
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#note', type: 'input', value: 'Short' }],
          },
          {
            id: 2,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#note', type: 'input', value: 'Too long text' }],
          },
        ],
      },
      {
        id: 8,
        step: 8,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 남은 글자 수가 음수가 되면 경고 스타일이 켜지도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the blank so the warning class turns on when remaining characters drop below zero.',
        hint_ko: '남은 글자 수가 0보다 작은지 비교하는 조건식을 넣습니다.',
        hint_en: 'Provide the comparison that checks whether the remaining count is negative.',
        starterCode: '<div class="form"><input id="bio" type="text"><span id="remain">10</span></div>',
        templateCode: `const bio = document.querySelector('#bio');
const remain = document.querySelector('#remain');
bio.addEventListener('input', () => {
  const left = 10 - bio.value.length;
  remain.textContent = left;
  remain.classList.toggle('warn', ${b('left < 0')});
});`,
        targetCode: `const bio = document.querySelector('#bio');
const remain = document.querySelector('#remain');
bio.addEventListener('input', () => {
  const left = 10 - bio.value.length;
  remain.textContent = left;
  remain.classList.toggle('warn', left < 0);
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#bio', type: 'input', value: 'Hello world!' }],
          },
        ],
      },
      {
        id: 9,
        step: 9,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 공백을 제거한 글자 수를 세어 제한 초과 시 경고를 표시하고 빈 입력이면 버튼을 잠그도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the blanks to count trimmed text, warn when over limit, and disable the button when empty.',
        hint_ko: '공백 제거 후 길이를 구하고 조건에 따라 경고 클래스를 전환합니다.',
        hint_en: 'Measure the trimmed text length and toggle the warning class based on the limit.',
        starterCode: '<div class="form"><input id="post" type="text"><span id="count">0</span><button id="btn" disabled>Post</button></div>',
        templateCode: `const post = document.querySelector('#post');
const count = document.querySelector('#count');
const btn = document.querySelector('#btn');
post.addEventListener('input', () => {
  const n = post.${b('value.trim()')}.length;
  count.textContent = n;
  count.classList.${b('toggle')}('warn', n > 12);
  btn.disabled = n === 0;
});`,
        targetCode: `const post = document.querySelector('#post');
const count = document.querySelector('#count');
const btn = document.querySelector('#btn');
post.addEventListener('input', () => {
  const n = post.value.trim().length;
  count.textContent = n;
  count.classList.toggle('warn', n > 12);
  btn.disabled = n === 0;
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#post', type: 'input', value: '  Hello Web Dev  ' }],
          },
          {
            id: 2,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#post', type: 'input', value: '   ' }],
          },
        ],
      },
      {
        id: 10,
        step: 10,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko: '[틀린 곳 수정] 닉네임을 입력할 때마다 미리보기가 즉시 바뀌도록 틀린 곳을 수정해보세요.',
        prompt_en: '[Fix Bug] Fix the code so the preview updates immediately as the user types.',
        hint_ko: '입력창의 텍스트 변화를 실시간으로 감지하는 이벤트 이름을 확인해보세요.',
        hint_en: 'Check whether the registered event fires on every keystroke in the input.',
        starterCode: '<div class="form"><input id="nick" type="text"><p id="preview"></p></div>',
        templateCode: `const nick = document.querySelector('#nick');
const preview = document.querySelector('#preview');
nick.addEventListener('click', () => {
  preview.textContent = nick.value.trim();
});`,
        targetCode: `const nick = document.querySelector('#nick');
const preview = document.querySelector('#preview');
nick.addEventListener('input', () => {
  preview.textContent = nick.value.trim();
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#nick', type: 'input', value: '  Kai  ' }],
          },
        ],
      },
      {
        id: 11,
        step: 11,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko: '[틀린 곳 수정] 입력 글자 수가 10자를 넘었을 때만 경고 스타일이 켜지도록 틀린 곳을 수정해보세요.',
        prompt_en: '[Fix Bug] Fix the code so the warning class is applied only when the text exceeds 10 characters.',
        hint_ko: '제한 글자 수를 초과했는지 판별하는 크기 비교 방향을 살펴보세요.',
        hint_en: 'Check the direction of the comparison against the character limit.',
        starterCode: '<div class="form"><input id="note" type="text"><span id="count">0</span></div>',
        templateCode: `const note = document.querySelector('#note');
const count = document.querySelector('#count');
note.addEventListener('input', () => {
  const n = note.value.length;
  count.textContent = n;
  count.classList.toggle('warn', n < 10);
});`,
        targetCode: `const note = document.querySelector('#note');
const count = document.querySelector('#count');
note.addEventListener('input', () => {
  const n = note.value.length;
  count.textContent = n;
  count.classList.toggle('warn', n > 10);
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#note', type: 'input', value: 'Short' }],
          },
          {
            id: 2,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#note', type: 'input', value: 'More than ten' }],
          },
        ],
      },
      {
        id: 12,
        step: 12,
        type: 'typing',
        kind: 'one_line',
        prompt_ko: '[한 줄 완성] 공백을 제거한 입력값이 비어 있을 때 기본 문구가 표시되도록 빈 줄을 완성해보세요.',
        prompt_en: '[One Line] Complete the line to display the trimmed input value or the default label when blank.',
        hint_ko: '입력값의 앞뒤 공백을 제거한 뒤 논리합으로 기본 문구를 연결합니다.',
        hint_en: 'Trim the input value and use a fallback string when it is empty.',
        starterCode: '<div class="form"><input id="name" type="text"><p id="out">Empty</p></div>',
        templateCode: `const input = document.querySelector('#name');
const out = document.querySelector('#out');
input.addEventListener('input', () => {
  ${b("out.textContent = input.value.trim() || 'Empty';")}
});`,
        targetCode: `const input = document.querySelector('#name');
const out = document.querySelector('#out');
input.addEventListener('input', () => {
  out.textContent = input.value.trim() || 'Empty';
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#name', type: 'input', value: '   ' }],
          },
          {
            id: 2,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#name', type: 'input', value: '  Jina ' }],
          },
        ],
      },
      {
        id: 13,
        step: 13,
        type: 'typing',
        kind: 'one_line',
        prompt_ko: '[한 줄 완성] 글자 수가 10자를 넘으면 배지에 경고 스타일을 켜고 이하이면 끄도록 빈 줄을 완성해보세요.',
        prompt_en: '[One Line] Complete the line to toggle the warning style on the badge when the length exceeds 10.',
        hint_ko: '배지 요소의 클래스 목록에서 조건부 토글을 호출합니다.',
        hint_en: 'Call the conditional class toggle method on the badge element.',
        starterCode: '<div class="form"><input id="bio" type="text"><span id="badge">0</span></div>',
        templateCode: `const bio = document.querySelector('#bio');
const badge = document.querySelector('#badge');
bio.addEventListener('input', () => {
  const len = bio.value.length;
  badge.textContent = len;
  ${b("badge.classList.toggle('warn', len > 10);")}
});`,
        targetCode: `const bio = document.querySelector('#bio');
const badge = document.querySelector('#badge');
bio.addEventListener('input', () => {
  const len = bio.value.length;
  badge.textContent = len;
  badge.classList.toggle('warn', len > 10);
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#bio', type: 'input', value: 'Hello World!' }],
          },
        ],
      },
      {
        id: 14,
        step: 14,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko: '[출력 결과 예측] 다음 코드를 실행했을 때 출력되는 결과를 고르세요.',
        prompt_en: '[Predict Output] Choose the output produced when this code runs.',
        hint_ko: '앞뒤 공백이 제거된 뒤 남은 글자 수를 세어보세요.',
        hint_en: 'Count the characters remaining after leading and trailing spaces are removed.',
        targetCode: `const raw = '  hi  ';
const clean = raw.trim();
console.log(clean.length);`,
        choices: ['4', '2', '6', '0'],
        correctChoiceIndex: 1,
        testCases: [{ id: 1, input: '', expectedOutput: '2' }],
      },
      {
        id: 15,
        step: 15,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko: '[출력 결과 예측] 다음 코드를 실행했을 때 출력되는 결과를 고르세요.',
        prompt_en: '[Predict Output] Choose the output produced when this code runs.',
        hint_ko: '공백만 있는 문자열을 정리하면 빈 문자열이 되어 대체값이 선택됩니다.',
        hint_en: 'Trimming a whitespace-only string yields an empty string, triggering the fallback.',
        targetCode: `const raw = '   ';
const name = raw.trim() || 'Guest';
console.log(name, name.length);`,
        choices: ['Guest 3', '3', 'Guest 5', 'Guest 0'],
        correctChoiceIndex: 2,
        testCases: [{ id: 1, input: '', expectedOutput: 'Guest 5' }],
      },
    ],
  }),

  // ==========================================================================
  // Level 12 (15 Q): submit Control & Form Validation
  // ==========================================================================
  mkRound({
    roundNumber: 12,
    title_ko: 'submit 제어와 폼 유효성 검증',
    title_en: 'Submit Control and Form Validation',
    description_ko: '폼 제출 시 기본 새로고침을 막고 필수 입력과 길이 조건을 검사해 안내 메시지를 출력합니다.',
    description_en: 'Prevent default form reloads on submit and validate required fields and minimum lengths with feedback.',
    questions: [
      {
        id: 1,
        step: 1,
        type: 'typing',
        kind: 'standard',
        prompt_ko: '폼을 제출할 때 기본 동작을 막고 상태 영역에 제출 완료 문구를 표시하는 코드를 작성해보세요.',
        prompt_en: 'Write code that stops the default form submission and updates the status message.',
        hint_ko: '폼의 제출 이벤트에서 이벤트 객체의 기본 동작 차단 메서드를 호출합니다.',
        hint_en: 'Call the default-blocking method on the event object inside the form submission handler.',
        starterCode: '<form id="join-form" class="form"><input id="user" type="text"><button type="submit">Join</button><p id="status"></p></form>',
        targetCode: `const form = document.querySelector('#join-form');
const status = document.querySelector('#status');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  status.textContent = 'Submitted';
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#join-form', type: 'submit' }],
          },
        ],
      },
      {
        id: 2,
        step: 2,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 로그인 폼이 제출될 때 안내 문구가 표시되도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the blank so the message updates when the login form is submitted.',
        hint_ko: '폼 전송 시 발생하는 표준 이벤트 이름을 적습니다.',
        hint_en: 'Use the standard event name fired when a form is submitted.',
        starterCode: '<form id="login-form" class="form"><input id="id" type="text"><button type="submit">Login</button><p id="msg"></p></form>',
        templateCode: `const form = document.querySelector('#login-form');
const msg = document.querySelector('#msg');
form.addEventListener(${b("'submit'")}, (e) => {
  e.preventDefault();
  msg.textContent = 'Sent';
});`,
        targetCode: `const form = document.querySelector('#login-form');
const msg = document.querySelector('#msg');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  msg.textContent = 'Sent';
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#login-form', type: 'submit' }],
          },
        ],
      },
      {
        id: 3,
        step: 3,
        type: 'typing',
        kind: 'standard',
        prompt_ko: '폼 제출 시 이름이 비어 있으면 필수 입력 안내를, 입력되어 있으면 환영 문구를 표시하는 코드를 작성해보세요.',
        prompt_en: 'Write code that validates the name field on form submission and shows a required or welcome message.',
        hint_ko: '공백을 제거한 입력값이 비어 있는지 조건문으로 확인합니다.',
        hint_en: 'Check whether the trimmed input value is empty to choose between the two messages.',
        starterCode: '<form id="form" class="form"><input id="name" type="text"><button type="submit">Go</button><p id="msg"></p></form>',
        targetCode: `const form = document.querySelector('#form');
const nameInput = document.querySelector('#name');
const msg = document.querySelector('#msg');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (nameInput.value.trim() === '') {
    msg.textContent = 'Required';
  } else {
    msg.textContent = 'Welcome';
  }
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#name', type: 'input', value: '   ' },
              { selector: '#form', type: 'submit' },
            ],
          },
          {
            id: 2,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#name', type: 'input', value: 'Sora' },
              { selector: '#form', type: 'submit' },
            ],
          },
        ],
      },
      {
        id: 4,
        step: 4,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 이메일 폼 제출 시 페이지가 새로고침되지 않도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the blank so submitting the email form does not reload the page.',
        hint_ko: '이벤트 객체에서 브라우저 기본 동작을 취소하는 메서드를 호출합니다.',
        hint_en: 'Call the event method that cancels the browser default action.',
        starterCode: '<form id="form" class="form"><input id="email" type="text"><button type="submit">Check</button><p id="msg"></p></form>',
        templateCode: `const form = document.querySelector('#form');
const email = document.querySelector('#email');
const msg = document.querySelector('#msg');
form.addEventListener('submit', (e) => {
  e.${b('preventDefault()')};
  msg.textContent = email.value.trim() ? 'OK' : 'Required';
});`,
        targetCode: `const form = document.querySelector('#form');
const email = document.querySelector('#email');
const msg = document.querySelector('#msg');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  msg.textContent = email.value.trim() ? 'OK' : 'Required';
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#email', type: 'input', value: 'a@b.com' },
              { selector: '#form', type: 'submit' },
            ],
          },
        ],
      },
      {
        id: 5,
        step: 5,
        type: 'typing',
        kind: 'standard',
        prompt_ko: '비밀번호가 6자 미만이면 오류 메시지와 오류 스타일을, 6자 이상이면 통과 메시지와 정상 스타일을 적용하는 코드를 작성해보세요.',
        prompt_en: 'Write code that checks if the password is under 6 characters and switches between error and valid states.',
        hint_ko: '비밀번호 길이 조건에 따라 문구와 상태 클래스를 함께 전환합니다.',
        hint_en: 'Switch both the message text and the status class based on the password length.',
        starterCode: '<form id="pw-form" class="form"><input id="pw" type="password"><button type="submit">Save</button><p id="msg"></p></form>',
        targetCode: `const form = document.querySelector('#pw-form');
const pw = document.querySelector('#pw');
const msg = document.querySelector('#msg');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (pw.value.length < 6) {
    msg.textContent = 'Too short';
    msg.className = 'error';
  } else {
    msg.textContent = 'Valid';
    msg.className = 'ok';
  }
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#pw', type: 'input', value: '123' },
              { selector: '#pw-form', type: 'submit' },
            ],
          },
          {
            id: 2,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#pw', type: 'input', value: '123456' },
              { selector: '#pw-form', type: 'submit' },
            ],
          },
        ],
      },
      {
        id: 6,
        step: 6,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 비밀번호가 8자 미만일 때 안내 문구가 표시되도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the blank so a warning appears when the password has fewer than 8 characters.',
        hint_ko: '비밀번호 입력값의 길이가 8보다 작은지 비교합니다.',
        hint_en: 'Compare the password value length against 8.',
        starterCode: '<form id="pw-form" class="form"><input id="pw" type="password"><button type="submit">Check</button><p id="msg"></p></form>',
        templateCode: `const form = document.querySelector('#pw-form');
const pw = document.querySelector('#pw');
const msg = document.querySelector('#msg');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (${b('pw.value.length < 8')}) {
    msg.textContent = 'Min 8 chars';
  } else {
    msg.textContent = 'Strong';
  }
});`,
        targetCode: `const form = document.querySelector('#pw-form');
const pw = document.querySelector('#pw');
const msg = document.querySelector('#msg');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (pw.value.length < 8) {
    msg.textContent = 'Min 8 chars';
  } else {
    msg.textContent = 'Strong';
  }
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#pw', type: 'input', value: 'pass' },
              { selector: '#pw-form', type: 'submit' },
            ],
          },
          {
            id: 2,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#pw', type: 'input', value: 'longpass' },
              { selector: '#pw-form', type: 'submit' },
            ],
          },
        ],
      },
      {
        id: 7,
        step: 7,
        type: 'typing',
        kind: 'standard',
        prompt_ko: '이메일에 @가 없으면 오류를 표시하고 올바르면 구독 완료 표시 후 입력창을 비우는 코드를 작성해보세요.',
        prompt_en: 'Write code that checks for @ in the email, shows an error if missing, or confirms and clears the input.',
        hint_ko: '문자열 포함 여부를 검사하고 성공 시 입력창 값을 빈 문자열로 초기화합니다.',
        hint_en: 'Check if the trimmed email contains @, and reset the input value to empty on success.',
        starterCode: '<form id="sub-form" class="form"><input id="email" type="text"><button type="submit">Subscribe</button><p id="msg"></p></form>',
        targetCode: `const form = document.querySelector('#sub-form');
const email = document.querySelector('#email');
const msg = document.querySelector('#msg');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const mail = email.value.trim();
  if (!mail.includes('@')) {
    msg.textContent = 'Invalid email';
  } else {
    msg.textContent = 'Subscribed';
    email.value = '';
  }
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#email', type: 'input', value: 'badmail' },
              { selector: '#sub-form', type: 'submit' },
            ],
          },
          {
            id: 2,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#email', type: 'input', value: 'me@dev.io' },
              { selector: '#sub-form', type: 'submit' },
            ],
          },
        ],
      },
      {
        id: 8,
        step: 8,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 두 비밀번호 입력값이 서로 다를 때 불일치 안내가 표시되도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the blank so a mismatch message appears when the two password fields differ.',
        hint_ko: '두 값이 서로 다른지 엄격하게 비교하는 기호를 넣습니다.',
        hint_en: 'Use the strict inequality comparison between the two values.',
        starterCode: '<form id="reg-form" class="form"><input id="pw" type="password"><input id="confirm" type="password"><button type="submit">Join</button><p id="msg"></p></form>',
        templateCode: `const form = document.querySelector('#reg-form');
const pw = document.querySelector('#pw');
const confirm = document.querySelector('#confirm');
const msg = document.querySelector('#msg');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (pw.value ${b('!==')} confirm.value) {
    msg.textContent = 'Mismatch';
  } else {
    msg.textContent = 'Matched';
  }
});`,
        targetCode: `const form = document.querySelector('#reg-form');
const pw = document.querySelector('#pw');
const confirm = document.querySelector('#confirm');
const msg = document.querySelector('#msg');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (pw.value !== confirm.value) {
    msg.textContent = 'Mismatch';
  } else {
    msg.textContent = 'Matched';
  }
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#pw', type: 'input', value: 'secret' },
              { selector: '#confirm', type: 'input', value: 'other' },
              { selector: '#reg-form', type: 'submit' },
            ],
          },
          {
            id: 2,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#pw', type: 'input', value: 'secret' },
              { selector: '#confirm', type: 'input', value: 'secret' },
              { selector: '#reg-form', type: 'submit' },
            ],
          },
        ],
      },
      {
        id: 9,
        step: 9,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 폼 제출 시 공백을 제거한 아이디가 비어 있으면 오류 클래스를 추가하도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the blanks to validate a trimmed username on form submit and add the error class when empty.',
        hint_ko: '제출 이벤트에서 공백 제거 후 비어 있으면 오류 스타일 클래스를 붙입니다.',
        hint_en: 'On submit, trim the input and add the error class if the field is empty.',
        starterCode: '<form id="login" class="form"><input id="user" type="text"><button type="submit">Go</button><p id="msg"></p></form>',
        templateCode: `const form = document.querySelector('#login');
const user = document.querySelector('#user');
const msg = document.querySelector('#msg');
form.addEventListener(${b("'submit'")}, (e) => {
  e.preventDefault();
  if (!user.value.${b('trim()')}) {
    msg.textContent = 'Enter ID';
    msg.classList.${b('add')}('error');
  } else {
    msg.textContent = 'Welcome';
    msg.classList.remove('error');
  }
});`,
        targetCode: `const form = document.querySelector('#login');
const user = document.querySelector('#user');
const msg = document.querySelector('#msg');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!user.value.trim()) {
    msg.textContent = 'Enter ID';
    msg.classList.add('error');
  } else {
    msg.textContent = 'Welcome';
    msg.classList.remove('error');
  }
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#user', type: 'input', value: '  ' },
              { selector: '#login', type: 'submit' },
            ],
          },
          {
            id: 2,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#user', type: 'input', value: 'Neo' },
              { selector: '#login', type: 'submit' },
            ],
          },
        ],
      },
      {
        id: 10,
        step: 10,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko: '[틀린 곳 수정] 폼을 제출할 때 검증 로직이 실행되도록 틀린 곳을 수정해보세요.',
        prompt_en: '[Fix Bug] Fix the code so the validation logic runs when the form is submitted.',
        hint_ko: '폼 요소에 등록된 이벤트 이름이 제출 이벤트와 맞는지 확인해보세요.',
        hint_en: 'Check whether the event name registered on the form matches form submission.',
        starterCode: '<form id="login-form" class="form"><input id="user" type="text"><button type="submit">Login</button><p id="msg"></p></form>',
        templateCode: `const form = document.querySelector('#login-form');
const user = document.querySelector('#user');
const msg = document.querySelector('#msg');
form.addEventListener('change', (e) => {
  e.preventDefault();
  msg.textContent = user.value.trim() ? 'OK' : 'Required';
});`,
        targetCode: `const form = document.querySelector('#login-form');
const user = document.querySelector('#user');
const msg = document.querySelector('#msg');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  msg.textContent = user.value.trim() ? 'OK' : 'Required';
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#user', type: 'input', value: 'Jin' },
              { selector: '#login-form', type: 'submit' },
            ],
          },
        ],
      },
      {
        id: 11,
        step: 11,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko: '[틀린 곳 수정] 비밀번호가 6자 미만일 때만 짧다는 안내가 나오도록 틀린 곳을 수정해보세요.',
        prompt_en: '[Fix Bug] Fix the code so the short-password warning appears only when under 6 characters.',
        hint_ko: '비밀번호 최소 길이를 검사하는 부등호 방향을 확인해보세요.',
        hint_en: 'Check the comparison direction used to test the minimum password length.',
        starterCode: '<form id="pw-form" class="form"><input id="pw" type="password"><button type="submit">Save</button><p id="msg"></p></form>',
        templateCode: `const form = document.querySelector('#pw-form');
const pw = document.querySelector('#pw');
const msg = document.querySelector('#msg');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (pw.value.length > 6) {
    msg.textContent = 'Too short';
  } else {
    msg.textContent = 'Valid';
  }
});`,
        targetCode: `const form = document.querySelector('#pw-form');
const pw = document.querySelector('#pw');
const msg = document.querySelector('#msg');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (pw.value.length < 6) {
    msg.textContent = 'Too short';
  } else {
    msg.textContent = 'Valid';
  }
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#pw', type: 'input', value: '1234' },
              { selector: '#pw-form', type: 'submit' },
            ],
          },
          {
            id: 2,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#pw', type: 'input', value: '1234567' },
              { selector: '#pw-form', type: 'submit' },
            ],
          },
        ],
      },
      {
        id: 12,
        step: 12,
        type: 'typing',
        kind: 'one_line',
        prompt_ko: '[한 줄 완성] 폼 제출 시 브라우저의 기본 새로고침 동작을 막도록 빈 줄을 완성해보세요.',
        prompt_en: '[One Line] Complete the line to block the browser default reload when the form submits.',
        hint_ko: '이벤트 매개변수에서 기본 동작을 차단하는 메서드를 호출합니다.',
        hint_en: 'Invoke the method on the event parameter that prevents default browser behavior.',
        starterCode: '<form id="form" class="form"><input id="title" type="text"><button type="submit">Save</button><p id="msg"></p></form>',
        templateCode: `const form = document.querySelector('#form');
const msg = document.querySelector('#msg');
form.addEventListener('submit', (e) => {
  ${b('e.preventDefault();')}
  msg.textContent = 'Saved';
});`,
        targetCode: `const form = document.querySelector('#form');
const msg = document.querySelector('#msg');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  msg.textContent = 'Saved';
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#form', type: 'submit' }],
          },
        ],
      },
      {
        id: 13,
        step: 13,
        type: 'typing',
        kind: 'one_line',
        prompt_ko: '[한 줄 완성] 앞뒤 공백을 제거한 이름이 3자 미만인지 검사하는 조건문 첫 줄을 완성해보세요.',
        prompt_en: '[One Line] Complete the condition line that checks whether the trimmed name is shorter than 3 characters.',
        hint_ko: '이름 입력값의 공백을 제거한 길이가 3보다 작은지 조건문으로 작성합니다.',
        hint_en: 'Write an if header checking that the trimmed input length is less than 3.',
        starterCode: '<form id="form" class="form"><input id="name" type="text"><button type="submit">Join</button><p id="msg"></p></form>',
        templateCode: `const form = document.querySelector('#form');
const nameInput = document.querySelector('#name');
const msg = document.querySelector('#msg');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  ${b('if (nameInput.value.trim().length < 3) {')}
    msg.textContent = 'Too short';
  } else {
    msg.textContent = 'Valid';
  }
});`,
        targetCode: `const form = document.querySelector('#form');
const nameInput = document.querySelector('#name');
const msg = document.querySelector('#msg');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (nameInput.value.trim().length < 3) {
    msg.textContent = 'Too short';
  } else {
    msg.textContent = 'Valid';
  }
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#name', type: 'input', value: ' Al ' },
              { selector: '#form', type: 'submit' },
            ],
          },
          {
            id: 2,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#name', type: 'input', value: 'Alex' },
              { selector: '#form', type: 'submit' },
            ],
          },
        ],
      },
      {
        id: 14,
        step: 14,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko: '[출력 결과 예측] 다음 코드를 실행했을 때 출력되는 결과를 고르세요.',
        prompt_en: '[Predict Output] Choose the output produced when this code runs.',
        hint_ko: '앞뒤 공백을 제거한 문자열의 길이를 조건과 비교해보세요.',
        hint_en: 'Compare the trimmed string length against the threshold in the condition.',
        targetCode: `const pw = '  abc  ';
const status = pw.trim().length < 6 ? 'Too short' : 'OK';
console.log(status);`,
        choices: ['OK', 'abc', '3', 'Too short'],
        correctChoiceIndex: 3,
        testCases: [{ id: 1, input: '', expectedOutput: 'Too short' }],
      },
      {
        id: 15,
        step: 15,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko: '[출력 결과 예측] 다음 코드를 실행했을 때 출력되는 결과를 고르세요.',
        prompt_en: '[Predict Output] Choose the output produced when this code runs.',
        hint_ko: '이메일 포함 검사와 비밀번호 일치 조건이 모두 참인지 확인해보세요.',
        hint_en: 'Check whether both the email check and the password match succeed.',
        targetCode: `const mail = 'dev@site.com';
const pw = '123456';
const valid = mail.includes('@') && pw.length >= 6;
console.log(valid ? 'OK' : 'Error');`,
        choices: ['Error', 'OK', 'true', 'false'],
        correctChoiceIndex: 1,
        testCases: [{ id: 1, input: '', expectedOutput: 'OK' }],
      },
    ],
  }),

  // ==========================================================================
  // Level 13 (15 Q): Checkbox & Select Dynamic Calculation
  // ==========================================================================
  mkRound({
    roundNumber: 13,
    title_ko: '체크박스와 셀렉트 기반 동적 계산',
    title_en: 'Dynamic Calculation with Checkboxes and Selects',
    description_ko: '체크박스 선택 여부와 셀렉트 옵션 값을 숫자로 변환해 실시간 총액과 상태를 계산합니다.',
    description_en: 'Read checkbox states and numeric select values on change events to compute live totals.',
    questions: [
      {
        id: 1,
        step: 1,
        type: 'typing',
        kind: 'standard',
        prompt_ko: '약관 동의 체크박스를 선택할 때만 제출 버튼이 활성화되도록 코드를 작성해보세요.',
        prompt_en: 'Write code that enables the submit button only when the agreement checkbox is checked.',
        hint_ko: '체크박스 상태 변경 이벤트에서 체크 여부의 반대 값을 버튼 비활성화 속성에 대입합니다.',
        hint_en: 'On change, set the button disabled state to the opposite of the checkbox checked state.',
        starterCode: '<div class="form"><label><input id="agree" type="checkbox"> Agree</label><button id="btn" disabled>Next</button></div>',
        targetCode: `const agree = document.querySelector('#agree');
const btn = document.querySelector('#btn');
agree.addEventListener('change', () => {
  btn.disabled = !agree.checked;
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#agree', type: 'change', checked: true }],
          },
          {
            id: 2,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#agree', type: 'change', checked: false }],
          },
        ],
      },
      {
        id: 2,
        step: 2,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 선물 포장 체크박스 선택 여부에 따라 상태 문구가 바뀌도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the blank so the status text reflects whether the gift wrap box is checked.',
        hint_ko: '체크박스가 선택되었는지 참·거짓으로 알려주는 속성을 사용합니다.',
        hint_en: 'Use the boolean property that indicates whether a checkbox is selected.',
        starterCode: '<div class="form"><label><input id="gift" type="checkbox"> Gift wrap</label><p id="status">None</p></div>',
        templateCode: `const gift = document.querySelector('#gift');
const status = document.querySelector('#status');
gift.addEventListener('change', () => {
  status.textContent = gift.${b('checked')} ? 'Included' : 'None';
});`,
        targetCode: `const gift = document.querySelector('#gift');
const status = document.querySelector('#status');
gift.addEventListener('change', () => {
  status.textContent = gift.checked ? 'Included' : 'None';
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#gift', type: 'change', checked: true }],
          },
        ],
      },
      {
        id: 3,
        step: 3,
        type: 'typing',
        kind: 'standard',
        prompt_ko: '수량 셀렉트 값이 바뀔 때마다 단가 10을 곱해 총액을 표시하는 코드를 작성해보세요.',
        prompt_en: 'Write code that multiplies the selected quantity by 10 and updates the total on change.',
        hint_ko: '셀렉트 값은 문자열이므로 숫자로 변환한 뒤 10을 곱합니다.',
        hint_en: 'Convert the select value to a number before multiplying by 10.',
        starterCode: '<div class="form"><select id="qty"><option value="1">1</option><option value="2">2</option><option value="3">3</option></select><p id="total" class="total">10</p></div>',
        targetCode: `const qty = document.querySelector('#qty');
const total = document.querySelector('#total');
qty.addEventListener('change', () => {
  total.textContent = Number(qty.value) * 10;
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#qty', type: 'change', value: '3' }],
          },
        ],
      },
      {
        id: 4,
        step: 4,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 요금제 셀렉트 값을 숫자로 변환해 세금 5를 더한 금액이 표시되도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the blank to convert the selected plan value to a number before adding 5.',
        hint_ko: '문자열 형태의 셀렉트 값을 숫자로 바꾸어 변수에 저장합니다.',
        hint_en: 'Convert the string value from the select element into a numeric value.',
        starterCode: '<div class="form"><select id="plan"><option value="10">Basic</option><option value="20">Pro</option></select><p id="out" class="total">15</p></div>',
        templateCode: `const plan = document.querySelector('#plan');
const out = document.querySelector('#out');
plan.addEventListener('change', () => {
  const base = ${b('Number(plan.value)')};
  out.textContent = base + 5;
});`,
        targetCode: `const plan = document.querySelector('#plan');
const out = document.querySelector('#out');
plan.addEventListener('change', () => {
  const base = Number(plan.value);
  out.textContent = base + 5;
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#plan', type: 'change', value: '20' }],
          },
        ],
      },
      {
        id: 5,
        step: 5,
        type: 'typing',
        kind: 'standard',
        prompt_ko: '수량 선택과 빠른 배송 체크박스 상태가 바뀔 때마다 배송비 5를 포함해 총액을 다시 계산하는 코드를 작성해보세요.',
        prompt_en: 'Write code that recalculates the total with a 5 express fee whenever quantity or the express checkbox changes.',
        hint_ko: '공통 계산 함수를 만들고 셀렉트와 체크박스의 변경 이벤트에 모두 연결합니다.',
        hint_en: 'Define one update function and attach it to both controls on change.',
        starterCode: '<div class="form"><select id="qty"><option value="1">1</option><option value="2">2</option></select><label><input id="express" type="checkbox"> Express (+5)</label><p id="total" class="total">10</p></div>',
        targetCode: `const qty = document.querySelector('#qty');
const express = document.querySelector('#express');
const total = document.querySelector('#total');
function update() {
  const fee = express.checked ? 5 : 0;
  total.textContent = Number(qty.value) * 10 + fee;
}
qty.addEventListener('change', update);
express.addEventListener('change', update);`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#qty', type: 'change', value: '2' },
              { selector: '#express', type: 'change', checked: true },
            ],
          },
        ],
      },
      {
        id: 6,
        step: 6,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 할인 쿠폰 체크박스가 바뀔 때 최종 금액이 다시 계산되도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the blank so the final price recalculates whenever the coupon checkbox changes.',
        hint_ko: '체크박스 선택 상태가 바뀔 때 발생하는 이벤트 이름을 적습니다.',
        hint_en: 'Use the event name that fires when a checkbox selection changes.',
        starterCode: '<div class="form"><select id="plan"><option value="20">Basic</option><option value="30">Pro</option></select><label><input id="coupon" type="checkbox"> Coupon (-5)</label><p id="out" class="total">20</p></div>',
        templateCode: `const plan = document.querySelector('#plan');
const coupon = document.querySelector('#coupon');
const out = document.querySelector('#out');
function calc() {
  const base = Number(plan.value);
  out.textContent = coupon.checked ? base - 5 : base;
}
plan.addEventListener('change', calc);
coupon.addEventListener(${b("'change'")}, calc);`,
        targetCode: `const plan = document.querySelector('#plan');
const coupon = document.querySelector('#coupon');
const out = document.querySelector('#out');
function calc() {
  const base = Number(plan.value);
  out.textContent = coupon.checked ? base - 5 : base;
}
plan.addEventListener('change', calc);
coupon.addEventListener('change', calc);`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#plan', type: 'change', value: '30' },
              { selector: '#coupon', type: 'change', checked: true },
            ],
          },
        ],
      },
      {
        id: 7,
        step: 7,
        type: 'typing',
        kind: 'standard',
        prompt_ko: '여러 추가 옵션 체크박스 중 선택된 항목의 가격 합계를 계산해 표시하는 코드를 작성해보세요.',
        prompt_en: 'Write code that sums the numeric values of all checked add-on checkboxes whenever any of them changes.',
        hint_ko: '모든 옵션 체크박스를 순회하며 선택된 항목의 숫자 값만 합산합니다.',
        hint_en: 'Loop over all add-on checkboxes and add the numeric value of each checked box.',
        starterCode: '<div class="form"><label><input class="addon" type="checkbox" value="5"> Sauce</label><label><input class="addon" type="checkbox" value="10"> Drink</label><p id="total" class="total">0</p></div>',
        targetCode: `const boxes = document.querySelectorAll('.addon');
const total = document.querySelector('#total');
function update() {
  let sum = 0;
  boxes.forEach((box) => {
    if (box.checked) sum += Number(box.value);
  });
  total.textContent = sum;
}
boxes.forEach((box) => box.addEventListener('change', update));`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '.addon', type: 'change', checked: true }],
          },
        ],
      },
      {
        id: 8,
        step: 8,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 선택된 옵션의 데이터 가격만 합산되도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the blank so only checked items contribute their data price to the sum.',
        hint_ko: '현재 순회 중인 체크박스 요소가 선택된 상태인지 확인합니다.',
        hint_en: 'Check the boolean state of the current checkbox element.',
        starterCode: '<div class="form"><label><input class="item" type="checkbox" data-price="10"> Bag</label><label><input class="item" type="checkbox" data-price="20"> Cap</label><p id="total" class="total">0</p></div>',
        templateCode: `const items = document.querySelectorAll('.item');
const total = document.querySelector('#total');
function update() {
  let sum = 0;
  items.forEach((el) => {
    if (${b('el.checked')}) sum += Number(el.dataset.price);
  });
  total.textContent = sum;
}
items.forEach((el) => el.addEventListener('change', update));`,
        targetCode: `const items = document.querySelectorAll('.item');
const total = document.querySelector('#total');
function update() {
  let sum = 0;
  items.forEach((el) => {
    if (el.checked) sum += Number(el.dataset.price);
  });
  total.textContent = sum;
}
items.forEach((el) => el.addEventListener('change', update));`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '.item', type: 'change', checked: true }],
          },
        ],
      },
      {
        id: 9,
        step: 9,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 수량과 포장 옵션을 숫자로 계산해 총액이 실시간으로 갱신되도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the blanks so quantity and gift wrap options recalculate the live total.',
        hint_ko: '셀렉트 값을 숫자로 바꾸고 체크박스 선택 여부에 따라 추가 비용을 더합니다.',
        hint_en: 'Convert the quantity to a number, check the wrap option, and listen for changes.',
        starterCode: '<div class="form"><select id="qty"><option value="1">1</option><option value="3">3</option></select><label><input id="wrap" type="checkbox"> Wrap (+2)</label><p id="total" class="total">10</p></div>',
        templateCode: `const qty = document.querySelector('#qty');
const wrap = document.querySelector('#wrap');
const total = document.querySelector('#total');
function update() {
  const extra = ${b('wrap.checked')} ? 2 : 0;
  total.textContent = ${b('Number(qty.value)')} * 10 + extra;
}
qty.addEventListener(${b("'change'")}, update);
wrap.addEventListener('change', update);`,
        targetCode: `const qty = document.querySelector('#qty');
const wrap = document.querySelector('#wrap');
const total = document.querySelector('#total');
function update() {
  const extra = wrap.checked ? 2 : 0;
  total.textContent = Number(qty.value) * 10 + extra;
}
qty.addEventListener('change', update);
wrap.addEventListener('change', update);`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#qty', type: 'change', value: '3' },
              { selector: '#wrap', type: 'change', checked: true },
            ],
          },
        ],
      },
      {
        id: 10,
        step: 10,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko: '[틀린 곳 수정] 수량 셀렉트 선택이 바뀔 때 총액이 갱신되도록 틀린 곳을 수정해보세요.',
        prompt_en: '[Fix Bug] Fix the code so changing the quantity select updates the total.',
        hint_ko: '셀렉트 요소의 값 변화를 감지하는 이벤트 이름을 확인해보세요.',
        hint_en: 'Check whether the event name registered on the select element is appropriate.',
        starterCode: '<div class="form"><select id="qty"><option value="1">1</option><option value="4">4</option></select><p id="total" class="total">10</p></div>',
        templateCode: `const qty = document.querySelector('#qty');
const total = document.querySelector('#total');
qty.addEventListener('submit', () => {
  total.textContent = Number(qty.value) * 10;
});`,
        targetCode: `const qty = document.querySelector('#qty');
const total = document.querySelector('#total');
qty.addEventListener('change', () => {
  total.textContent = Number(qty.value) * 10;
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#qty', type: 'change', value: '4' }],
          },
        ],
      },
      {
        id: 11,
        step: 11,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko: '[틀린 곳 수정] 선택한 수량에 단가 10을 곱한 금액이 계산되도록 틀린 곳을 수정해보세요.',
        prompt_en: '[Fix Bug] Fix the calculation so the total multiplies the selected quantity by 10.',
        hint_ko: '수량과 단가를 결합하는 사칙 계산 기호를 확인해보세요.',
        hint_en: 'Check the arithmetic calculation between quantity and unit price.',
        starterCode: '<div class="form"><select id="qty"><option value="1">1</option><option value="3">3</option></select><p id="total" class="total">10</p></div>',
        templateCode: `const qty = document.querySelector('#qty');
const total = document.querySelector('#total');
qty.addEventListener('change', () => {
  total.textContent = Number(qty.value) + 10;
});`,
        targetCode: `const qty = document.querySelector('#qty');
const total = document.querySelector('#total');
qty.addEventListener('change', () => {
  total.textContent = Number(qty.value) * 10;
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#qty', type: 'change', value: '3' }],
          },
        ],
      },
      {
        id: 12,
        step: 12,
        type: 'typing',
        kind: 'one_line',
        prompt_ko: '[한 줄 완성] 셀렉트 수량을 숫자로 바꿔 10을 곱한 결과를 변수에 저장하도록 빈 줄을 완성해보세요.',
        prompt_en: '[One Line] Complete the line to convert the select quantity to a number and multiply by 10.',
        hint_ko: '셀렉트 값을 숫자형으로 변환한 뒤 단가를 곱해 변수에 대입합니다.',
        hint_en: 'Convert the select value to a number, multiply by 10, and assign it to total.',
        starterCode: '<div class="form"><select id="qty"><option value="1">1</option><option value="5">5</option></select><p id="out" class="total">10</p></div>',
        templateCode: `const qty = document.querySelector('#qty');
const out = document.querySelector('#out');
qty.addEventListener('change', () => {
  ${b('const total = Number(qty.value) * 10;')}
  out.textContent = total;
});`,
        targetCode: `const qty = document.querySelector('#qty');
const out = document.querySelector('#out');
qty.addEventListener('change', () => {
  const total = Number(qty.value) * 10;
  out.textContent = total;
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#qty', type: 'change', value: '5' }],
          },
        ],
      },
      {
        id: 13,
        step: 13,
        type: 'typing',
        kind: 'one_line',
        prompt_ko: '[한 줄 완성] 체크박스가 선택된 경우에만 해당 값의 숫자 금액을 합계에 더하도록 빈 줄을 완성해보세요.',
        prompt_en: '[One Line] Complete the line to add the numeric checkbox value to the running sum only when selected.',
        hint_ko: '체크박스 선택 여부를 검사한 뒤 숫자 변환 값을 누적 합산합니다.',
        hint_en: 'Check if the box is selected, then add its numeric value to sum.',
        starterCode: '<div class="form"><label><input class="opt" type="checkbox" value="10"> Case</label><p id="out" class="total">0</p></div>',
        templateCode: `const boxes = document.querySelectorAll('.opt');
const out = document.querySelector('#out');
function update() {
  let sum = 0;
  boxes.forEach((box) => {
    ${b('if (box.checked) sum += Number(box.value);')}
  });
  out.textContent = sum;
}
boxes.forEach((box) => box.addEventListener('change', update));`,
        targetCode: `const boxes = document.querySelectorAll('.opt');
const out = document.querySelector('#out');
function update() {
  let sum = 0;
  boxes.forEach((box) => {
    if (box.checked) sum += Number(box.value);
  });
  out.textContent = sum;
}
boxes.forEach((box) => box.addEventListener('change', update));`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '.opt', type: 'change', checked: true }],
          },
        ],
      },
      {
        id: 14,
        step: 14,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko: '[출력 결과 예측] 다음 코드를 실행했을 때 출력되는 결과를 고르세요.',
        prompt_en: '[Predict Output] Choose the output produced when this code runs.',
        hint_ko: '문자열 덧셈과 숫자 변환 후 덧셈의 차이를 비교해보세요.',
        hint_en: 'Compare string concatenation with numeric addition after conversion.',
        targetCode: `const qty = '2';
console.log(qty + 5, Number(qty) + 5);`,
        choices: ['7 7', '25 25', '25 7', '7 25'],
        correctChoiceIndex: 2,
        testCases: [{ id: 1, input: '', expectedOutput: '25 7' }],
      },
      {
        id: 15,
        step: 15,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko: '[출력 결과 예측] 다음 코드를 실행했을 때 출력되는 결과를 고르세요.',
        prompt_en: '[Predict Output] Choose the output produced when this code runs.',
        hint_ko: '체크된 상태일 때만 추가 요금이 더해집니다.',
        hint_en: 'Add the extra fee only when the boolean flag is true.',
        targetCode: `const qty = Number('3');
const express = true;
const total = qty * 10 + (express ? 5 : 0);
console.log(total);`,
        choices: ['30', '35', '18', '305'],
        correctChoiceIndex: 1,
        testCases: [{ id: 1, input: '', expectedOutput: '35' }],
      },
    ],
  }),

  // ==========================================================================
  // Level 14 (10 Q Finale): Section 3 Mastery Challenge
  // ==========================================================================
  mkRound({
    roundNumber: 14,
    title_ko: '섹션 3 종합 문제풀이',
    title_en: 'Section 3 Mastery Challenge',
    description_ko: '실시간 입력 카운터와 폼 유효성 검증, 체크박스·셀렉트 가격 계산을 종합적으로 완성합니다.',
    description_en: 'Combine live input counters, form submit validation, and checkbox or select price calculations.',
    questions: [
      {
        id: 1,
        step: 1,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 공백을 제거한 글자 수를 세어 15자 초과 시 경고를 켜고 비어 있으면 버튼을 잠그도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the blanks to count trimmed characters, warn over 15, and disable the button when empty.',
        hint_ko: '실시간 입력 이벤트에서 공백 제거 길이를 구하고 경고 클래스를 조건부 전환합니다.',
        hint_en: 'Measure trimmed length on real-time input and toggle the warning class conditionally.',
        starterCode: '<div class="form"><input id="bio" type="text"><span id="count">0</span><button id="save" disabled>Save</button></div>',
        templateCode: `const bio = document.querySelector('#bio');
const count = document.querySelector('#count');
const save = document.querySelector('#save');
bio.addEventListener(${b("'input'")}, () => {
  const n = bio.value.${b('trim()')}.length;
  count.textContent = n;
  count.classList.toggle('warn', n > 15);
  save.disabled = n === 0;
});`,
        targetCode: `const bio = document.querySelector('#bio');
const count = document.querySelector('#count');
const save = document.querySelector('#save');
bio.addEventListener('input', () => {
  const n = bio.value.trim().length;
  count.textContent = n;
  count.classList.toggle('warn', n > 15);
  save.disabled = n === 0;
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#bio', type: 'input', value: '  Frontend Developer  ' }],
          },
          {
            id: 2,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#bio', type: 'input', value: '   ' }],
          },
        ],
      },
      {
        id: 2,
        step: 2,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 회원가입 폼 제출 시 기본 동작을 막고 비밀번호가 6자 미만이면 오류를 표시하도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the blanks to prevent reload on submit and show an error if the password is under 6 chars.',
        hint_ko: '제출 이벤트에서 기본 동작을 차단한 뒤 비밀번호 길이를 검사합니다.',
        hint_en: 'Cancel default submission, then test the password length.',
        starterCode: '<form id="signup" class="form"><input id="pw" type="password"><button type="submit">Join</button><p id="msg"></p></form>',
        templateCode: `const form = document.querySelector('#signup');
const pw = document.querySelector('#pw');
const msg = document.querySelector('#msg');
form.addEventListener(${b("'submit'")}, (e) => {
  e.${b('preventDefault()')};
  if (${b('pw.value.length < 6')}) {
    msg.textContent = 'Too short';
    msg.className = 'error';
  } else {
    msg.textContent = 'Valid';
    msg.className = 'ok';
  }
});`,
        targetCode: `const form = document.querySelector('#signup');
const pw = document.querySelector('#pw');
const msg = document.querySelector('#msg');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (pw.value.length < 6) {
    msg.textContent = 'Too short';
    msg.className = 'error';
  } else {
    msg.textContent = 'Valid';
    msg.className = 'ok';
  }
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#pw', type: 'input', value: '123' },
              { selector: '#signup', type: 'submit' },
            ],
          },
          {
            id: 2,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#pw', type: 'input', value: '123456' },
              { selector: '#signup', type: 'submit' },
            ],
          },
        ],
      },
      {
        id: 3,
        step: 3,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko: '[빈칸 채우기] 수량 선택과 VIP 할인 체크박스에 따라 주문 총액이 계산되도록 빈칸을 채워보세요.',
        prompt_en: '[Fill Blank] Complete the blanks so the order total updates from the quantity select and VIP discount checkbox.',
        hint_ko: '셀렉트 값을 숫자로 변환하고 VIP 선택 시 5를 할인합니다.',
        hint_en: 'Convert the select value to a number and subtract 5 when the VIP box is checked.',
        starterCode: '<div class="form"><select id="qty"><option value="1">1</option><option value="3">3</option></select><label><input id="vip" type="checkbox"> VIP (-5)</label><p id="total" class="total">10</p></div>',
        templateCode: `const qty = document.querySelector('#qty');
const vip = document.querySelector('#vip');
const total = document.querySelector('#total');
function update() {
  const base = ${b('Number(qty.value)')} * 10;
  total.textContent = ${b('vip.checked')} ? base - 5 : base;
}
qty.addEventListener('change', update);
vip.addEventListener('change', update);`,
        targetCode: `const qty = document.querySelector('#qty');
const vip = document.querySelector('#vip');
const total = document.querySelector('#total');
function update() {
  const base = Number(qty.value) * 10;
  total.textContent = vip.checked ? base - 5 : base;
}
qty.addEventListener('change', update);
vip.addEventListener('change', update);`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#qty', type: 'change', value: '3' },
              { selector: '#vip', type: 'change', checked: true },
            ],
          },
        ],
      },
      {
        id: 4,
        step: 4,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko: '[틀린 곳 수정] 검색어를 입력할 때마다 실시간으로 글자 수가 갱신되도록 틀린 곳을 수정해보세요.',
        prompt_en: '[Fix Bug] Fix the code so the character counter updates immediately as the user types.',
        hint_ko: '입력창에 등록된 이벤트 이름이 실시간 입력과 맞는지 살펴보세요.',
        hint_en: 'Check whether the event name registered on the input fires while typing.',
        starterCode: '<div class="form"><input id="query" type="text"><span id="count">0</span></div>',
        templateCode: `const query = document.querySelector('#query');
const count = document.querySelector('#count');
query.addEventListener('click', () => {
  count.textContent = query.value.trim().length;
});`,
        targetCode: `const query = document.querySelector('#query');
const count = document.querySelector('#count');
query.addEventListener('input', () => {
  count.textContent = query.value.trim().length;
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [{ selector: '#query', type: 'input', value: '  CSS  ' }],
          },
        ],
      },
      {
        id: 5,
        step: 5,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko: '[틀린 곳 수정] 비밀번호가 6자 미만일 때 오류가 표시되도록 틀린 곳을 수정해보세요.',
        prompt_en: '[Fix Bug] Fix the code so the form reports an error when the password is shorter than 6 characters.',
        hint_ko: '최소 길이를 검사하는 조건의 비교 방향을 확인해보세요.',
        hint_en: 'Check the direction of the length comparison in the validation condition.',
        starterCode: '<form id="form" class="form"><input id="pw" type="password"><button type="submit">OK</button><p id="msg"></p></form>',
        templateCode: `const form = document.querySelector('#form');
const pw = document.querySelector('#pw');
const msg = document.querySelector('#msg');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (pw.value.length > 6) {
    msg.textContent = 'Error';
    msg.className = 'error';
  } else {
    msg.textContent = 'Valid';
    msg.className = 'ok';
  }
});`,
        targetCode: `const form = document.querySelector('#form');
const pw = document.querySelector('#pw');
const msg = document.querySelector('#msg');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (pw.value.length < 6) {
    msg.textContent = 'Error';
    msg.className = 'error';
  } else {
    msg.textContent = 'Valid';
    msg.className = 'ok';
  }
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#pw', type: 'input', value: '123' },
              { selector: '#form', type: 'submit' },
            ],
          },
          {
            id: 2,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#pw', type: 'input', value: '1234567' },
              { selector: '#form', type: 'submit' },
            ],
          },
        ],
      },
      {
        id: 6,
        step: 6,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko: '[틀린 곳 수정] 빠른 배송을 체크했을 때만 배송비 5가 더해지도록 틀린 곳을 수정해보세요.',
        prompt_en: '[Fix Bug] Fix the code so the express fee of 5 is added only when the checkbox is checked.',
        hint_ko: '체크박스 선택 시 적용되는 금액과 미선택 시 금액이 바뀌어 있는지 확인해보세요.',
        hint_en: 'Check whether the checked and unchecked fee values are swapped.',
        starterCode: '<div class="form"><select id="qty"><option value="1">1</option><option value="2">2</option></select><label><input id="fast" type="checkbox"> Fast (+5)</label><p id="total" class="total">10</p></div>',
        templateCode: `const qty = document.querySelector('#qty');
const fast = document.querySelector('#fast');
const total = document.querySelector('#total');
function update() {
  const fee = fast.checked ? 0 : 5;
  total.textContent = Number(qty.value) * 10 + fee;
}
qty.addEventListener('change', update);
fast.addEventListener('change', update);`,
        targetCode: `const qty = document.querySelector('#qty');
const fast = document.querySelector('#fast');
const total = document.querySelector('#total');
function update() {
  const fee = fast.checked ? 5 : 0;
  total.textContent = Number(qty.value) * 10 + fee;
}
qty.addEventListener('change', update);
fast.addEventListener('change', update);`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#qty', type: 'change', value: '2' },
              { selector: '#fast', type: 'change', checked: true },
            ],
          },
          {
            id: 2,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#qty', type: 'change', value: '2' },
              { selector: '#fast', type: 'change', checked: false },
            ],
          },
        ],
      },
      {
        id: 7,
        step: 7,
        type: 'typing',
        kind: 'one_line',
        prompt_ko: '[한 줄 완성] 폼 제출 시 기본 새로고침 동작을 차단하도록 빈 줄을 완성해보세요.',
        prompt_en: '[One Line] Complete the line to block the default reload when the form submits.',
        hint_ko: '제출 이벤트 객체에서 기본 동작 차단 메서드를 호출합니다.',
        hint_en: 'Call the method on the submit event object to cancel the default reload.',
        starterCode: '<form id="order-form" class="form"><input id="user" type="text"><button type="submit">Order</button><p id="msg"></p></form>',
        templateCode: `const form = document.querySelector('#order-form');
const user = document.querySelector('#user');
const msg = document.querySelector('#msg');
form.addEventListener('submit', (e) => {
  ${b('e.preventDefault();')}
  const ok = user.value.trim().length > 0;
  msg.textContent = ok ? 'Ordered' : 'Required';
  msg.className = ok ? 'ok' : 'error';
});`,
        targetCode: `const form = document.querySelector('#order-form');
const user = document.querySelector('#user');
const msg = document.querySelector('#msg');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const ok = user.value.trim().length > 0;
  msg.textContent = ok ? 'Ordered' : 'Required';
  msg.className = ok ? 'ok' : 'error';
});`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#user', type: 'input', value: 'Hana' },
              { selector: '#order-form', type: 'submit' },
            ],
          },
        ],
      },
      {
        id: 8,
        step: 8,
        type: 'typing',
        kind: 'one_line',
        prompt_ko: '[한 줄 완성] 수량에 단가 20을 곱하고 추가 비용을 더해 총액 변수에 저장하도록 빈 줄을 완성해보세요.',
        prompt_en: '[One Line] Complete the line to multiply the numeric quantity by 20 and add the option fee.',
        hint_ko: '셀렉트 값을 숫자로 변환해 20을 곱하고 추가 요금 변수를 더합니다.',
        hint_en: 'Convert the select value to a number, multiply by 20, and add extra.',
        starterCode: '<div class="form"><select id="qty"><option value="1">1</option><option value="2">2</option></select><label><input id="gift" type="checkbox"> Gift (+5)</label><p id="out" class="total">20</p></div>',
        templateCode: `const qty = document.querySelector('#qty');
const gift = document.querySelector('#gift');
const out = document.querySelector('#out');
function update() {
  const extra = gift.checked ? 5 : 0;
  ${b('const total = Number(qty.value) * 20 + extra;')}
  out.textContent = total;
}
qty.addEventListener('change', update);
gift.addEventListener('change', update);`,
        targetCode: `const qty = document.querySelector('#qty');
const gift = document.querySelector('#gift');
const out = document.querySelector('#out');
function update() {
  const extra = gift.checked ? 5 : 0;
  const total = Number(qty.value) * 20 + extra;
  out.textContent = total;
}
qty.addEventListener('change', update);
gift.addEventListener('change', update);`,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '',
            domEvents: [
              { selector: '#qty', type: 'change', value: '2' },
              { selector: '#gift', type: 'change', checked: true },
            ],
          },
        ],
      },
      {
        id: 9,
        step: 9,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko: '[출력 결과 예측] 다음 코드를 실행했을 때 출력되는 결과를 고르세요.',
        prompt_en: '[Predict Output] Choose the output produced when this code runs.',
        hint_ko: '앞뒤 공백을 제거한 길이가 5 이하인지 확인해보세요.',
        hint_en: 'Check whether the trimmed length is within the limit of 5.',
        targetCode: `const text = '  hello  ';
const len = text.trim().length;
const cls = len > 5 ? 'warn' : 'ok';
console.log(len, cls);`,
        choices: ['5 warn', '9 warn', '9 ok', '5 ok'],
        correctChoiceIndex: 3,
        testCases: [{ id: 1, input: '', expectedOutput: '5 ok' }],
      },
      {
        id: 10,
        step: 10,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko: '[출력 결과 예측] 다음 코드를 실행했을 때 출력되는 결과를 고르세요.',
        prompt_en: '[Predict Output] Choose the output produced when this code runs.',
        hint_ko: '수량에 10을 곱한 뒤 할인 체크가 참이므로 5를 빼면 됩니다.',
        hint_en: 'Multiply the numeric quantity by 10, then subtract 5 since the discount flag is true.',
        targetCode: `const qty = Number('2');
const vip = true;
const price = qty * 10 - (vip ? 5 : 0);
console.log(price);`,
        choices: ['20', '15', '25', '5'],
        correctChoiceIndex: 1,
        testCases: [{ id: 1, input: '', expectedOutput: '15' }],
      },
    ],
  }),
];
