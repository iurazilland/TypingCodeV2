import { PracticeRound, PracticeQuestion } from '@/lib/practiceTypes';

const b = (ans: string): string => '§'.repeat(ans.length + 1);

const HTML_UNLOCKED_BLOCKS = [
  'html_doctype',
  'html_comment',
  'html_container',
  'html_tag',
];

interface HtmlRoundSpec {
  roundNumber: number;
  title_ko: string;
  title_en: string;
  description_ko: string;
  description_en: string;
  unlockedBlocks: string[];
  questions: PracticeQuestion[];
}

function mkRound(spec: HtmlRoundSpec): PracticeRound {
  return {
    id: `web-html-r${spec.roundNumber}`,
    language: 'web',
    trackId: 'web-html',
    moduleId: 'web-html',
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

export const WEB_HTML_SECTION_4: PracticeRound[] = [
  // ==========================================================================
  // Level 16: HTML5 Document Skeleton
  // ==========================================================================
  mkRound({
    roundNumber: 16,
    title_ko: 'HTML5 전체 문서 골격(<!DOCTYPE html>, <html>, <head>, <body>)',
    title_en: 'HTML5 Document Skeleton (<!DOCTYPE html>, <head>, <body>)',
    description_ko:
      '문서 형식 선언부터 루트 요소, 문서 정보 영역, 실제 화면 본문 영역까지 완전한 HTML5 기본 골격을 익힙니다.',
    description_en:
      'Learn the complete HTML5 document skeleton from the doctype declaration and metadata head to the visible body.',
    unlockedBlocks: HTML_UNLOCKED_BLOCKS,
    questions: [
      {
        id: 1,
        step: 1,
        type: 'block',
        kind: 'standard',
        prompt_ko:
          '페이지 탭 제목이 My Site이고 본문 큰 제목이 있는 HTML5 기본 골격을 블록으로 조립해보세요.',
        prompt_en:
          'Assemble the blocks to build a basic HTML5 skeleton titled My Site with document info and visible body.',
        hint_ko:
          '문서 선언 블록 다음에 루트 컨테이너를 두고, 그 안에 머리 영역과 본문 영역을 순서대로 배치하세요.',
        hint_en:
          'Place the document declaration first, then nest the head and body containers inside the root element.',
        targetCode:
          '<!DOCTYPE html>\n<html>\n  <head>\n    <title>My Site</title>\n  </head>\n  <body>\n    <h1>Hello HTML5</h1>\n  </body>\n</html>',
        testCases: [{ id: 1, input: '', expectedOutput: 'Hello HTML5' }],
      },
      {
        id: 2,
        step: 2,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 브라우저가 최신 HTML5 표준 문서로 해석하도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the top declaration so browsers parse this as standard HTML5.',
        hint_ko:
          'HTML 문서의 가장 첫 줄에 적는 표준 문서 형식 선언을 입력하세요.',
        hint_en:
          'Enter the standard document type declaration placed on the very first line.',
        templateCode: `${b('<!DOCTYPE html>')}\n<html>\n  <head>\n    <title>Coding Notes</title>\n  </head>\n  <body>\n    <h1>Welcome</h1>\n  </body>\n</html>`,
        targetCode:
          '<!DOCTYPE html>\n<html>\n  <head>\n    <title>Coding Notes</title>\n  </head>\n  <body>\n    <h1>Welcome</h1>\n  </body>\n</html>',
        testCases: [{ id: 1, input: '', expectedOutput: 'Welcome' }],
      },
      {
        id: 3,
        step: 3,
        type: 'block',
        kind: 'standard',
        prompt_ko:
          '문서 언어, UTF-8 인코딩, 탭 제목 Tech Blog를 포함한 HTML5 기본 문서를 블록으로 조립해보세요.',
        prompt_en:
          'Assemble blocks for an HTML5 document titled Tech Blog with language and UTF-8 encoding settings.',
        hint_ko:
          '루트 요소에 언어 속성을 넣고, 머리 영역 안에 문자 인코딩 태그와 탭 제목 태그를 나란히 배치하세요.',
        hint_en:
          'Add the language attribute on the root element and place the charset tag before the title.',
        targetCode:
          '<!DOCTYPE html>\n<html lang="en">\n  <head>\n    <meta charset="UTF-8">\n    <title>Tech Blog</title>\n  </head>\n  <body>\n    <p>Clean markup starts here.</p>\n  </body>\n</html>',
        testCases: [
          { id: 1, input: '', expectedOutput: 'Clean markup starts here.' },
        ],
      },
      {
        id: 4,
        step: 4,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 인코딩과 탭 제목 등 화면에 보이지 않는 문서 정보가 올바른 영역에 담기도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the markup so metadata and the tab title sit inside the proper region.',
        hint_ko:
          '문서의 설정 정보와 탭 제목을 감싸는 머리 영역 여는 태그를 입력하세요.',
        hint_en:
          'Provide the opening container tag that holds metadata and the page title.',
        templateCode: `<!DOCTYPE html>\n<html lang="en">\n  ${b('<head>')}\n    <meta charset="UTF-8">\n    <title>Dev Journal</title>\n  </head>\n  <body>\n    <p>Daily coding log.</p>\n  </body>\n</html>`,
        targetCode:
          '<!DOCTYPE html>\n<html lang="en">\n  <head>\n    <meta charset="UTF-8">\n    <title>Dev Journal</title>\n  </head>\n  <body>\n    <p>Daily coding log.</p>\n  </body>\n</html>',
        testCases: [{ id: 1, input: '', expectedOutput: 'Daily coding log.' }],
      },
      {
        id: 5,
        step: 5,
        type: 'block',
        kind: 'standard',
        prompt_ko:
          '탭 제목이 Portfolio이고 본문에 주석, 제목, 하이퍼링크가 함께 보이도록 블록을 조립해보세요.',
        prompt_en:
          'Assemble blocks combining an HTML5 skeleton titled Portfolio with a comment, heading, and hyperlink.',
        hint_ko:
          '화면에 나타나는 요소와 주석은 모두 본문 컨테이너 내부에 순서대로 배치하세요.',
        hint_en:
          'Place the comment, heading, and link inside the visible body container.',
        targetCode:
          '<!DOCTYPE html>\n<html lang="en">\n  <head>\n    <meta charset="UTF-8">\n    <title>Portfolio</title>\n  </head>\n  <body>\n    <!-- Main intro -->\n    <h1>Alex Kim</h1>\n    <a href="#projects">Projects</a>\n  </body>\n</html>',
        testCases: [{ id: 1, input: '', expectedOutput: 'Alex Kim / Projects' }],
      },
      {
        id: 6,
        step: 6,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 제목과 링크가 웹 브라우저 화면에 표시되도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the markup so the heading and link render in the browser viewport.',
        hint_ko:
          '사용자가 화면에서 직접 보는 모든 콘텐츠를 감싸는 본문 여는 태그를 입력하세요.',
        hint_en:
          'Enter the opening tag for the container that holds all visible page content.',
        templateCode: `<!DOCTYPE html>\n<html lang="en">\n  <head>\n    <meta charset="UTF-8">\n    <title>Study Hub</title>\n  </head>\n  ${b('<body>')}\n    <!-- Intro section -->\n    <h1>Web Basics</h1>\n    <a href="/lessons">Start</a>\n  </body>\n</html>`,
        targetCode:
          '<!DOCTYPE html>\n<html lang="en">\n  <head>\n    <meta charset="UTF-8">\n    <title>Study Hub</title>\n  </head>\n  <body>\n    <!-- Intro section -->\n    <h1>Web Basics</h1>\n    <a href="/lessons">Start</a>\n  </body>\n</html>',
        testCases: [{ id: 1, input: '', expectedOutput: 'Web Basics / Start' }],
      },
      {
        id: 7,
        step: 7,
        type: 'block',
        kind: 'standard',
        prompt_ko:
          '탭 제목이 Checklist이고 본문 안에 부제목과 순서 없는 목록이 담기도록 블록을 조립해보세요.',
        prompt_en:
          'Assemble blocks placing a subheading and an unordered list inside an HTML5 document titled Checklist.',
        hint_ko:
          '본문 컨테이너 아래에 제목 태그와 목록 컨테이너를 두고 각 항목을 안쪽에 넣으세요.',
        hint_en:
          'Nest the heading and unordered list container inside the body, then add list items.',
        targetCode:
          '<!DOCTYPE html>\n<html lang="en">\n  <head>\n    <meta charset="UTF-8">\n    <title>Checklist</title>\n  </head>\n  <body>\n    <h2>Today Goals</h2>\n    <ul>\n      <li>Read docs</li>\n      <li>Write HTML</li>\n    </ul>\n  </body>\n</html>',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: 'Today Goals / Read docs, Write HTML',
          },
        ],
      },
      {
        id: 8,
        step: 8,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 이 웹 문서의 기본 언어가 영어로 지정되도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the root element so the page\'s main language is set to English.',
        hint_ko:
          '문서 언어를 알려주는 속성과 영어 코드 값을 쌍으로 작성하세요.',
        hint_en:
          'Specify the language attribute set to the two-letter English code.',
        templateCode: `<!DOCTYPE html>\n<html ${b('lang="en"')}>\n  <head>\n    <meta charset="UTF-8">\n    <title>Road Map</title>\n  </head>\n  <body>\n    <h2>Step List</h2>\n    <ul>\n      <li>Structure</li>\n      <li>Practice</li>\n    </ul>\n  </body>\n</html>`,
        targetCode:
          '<!DOCTYPE html>\n<html lang="en">\n  <head>\n    <meta charset="UTF-8">\n    <title>Road Map</title>\n  </head>\n  <body>\n    <h2>Step List</h2>\n    <ul>\n      <li>Structure</li>\n      <li>Practice</li>\n    </ul>\n  </body>\n</html>',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: 'Step List / Structure, Practice',
          },
        ],
      },
      {
        id: 9,
        step: 9,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 강의 계획 문서가 탭 정보와 본문 내용을 모두 갖추도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the course plan document so both its tab info and body content work.',
        hint_ko:
          '문서 정보 영역과 화면 본문 영역에 각각 어떤 요소가 와야 하는지 닫는 태그를 단서로 추론해보세요.',
        hint_en:
          'Use the closing tags as clues to infer which element belongs in the metadata region and which in the body.',
        templateCode: `<!DOCTYPE html>\n<html lang="en">\n  <head>\n    <meta charset="UTF-8">\n    ${b('<title>')}Course Plan</title>\n  </head>\n  <body>\n    <h1>Tracks</h1>\n    ${b('<ul>')}\n      <li>HTML5</li>\n      <li>CSS3</li>\n    </ul>\n  </body>\n</html>`,
        targetCode:
          '<!DOCTYPE html>\n<html lang="en">\n  <head>\n    <meta charset="UTF-8">\n    <title>Course Plan</title>\n  </head>\n  <body>\n    <h1>Tracks</h1>\n    <ul>\n      <li>HTML5</li>\n      <li>CSS3</li>\n    </ul>\n  </body>\n</html>',
        testCases: [
          { id: 1, input: '', expectedOutput: 'Tracks / HTML5, CSS3' },
        ],
      },
      {
        id: 10,
        step: 10,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko:
          '[틀린 곳 수정] 문서 정보 영역이 올바른 짝으로 열리고 닫히도록 틀린 곳을 수정해보세요.',
        prompt_en:
          '[Fix Bug] Fix the wrong part so the document metadata section opens with its matching tag.',
        hint_ko:
          '문서 상단 설정이 시작되는 위치의 영역 이름이 닫는 부분과 일치하는지 확인해보세요.',
        hint_en:
          'Check whether the metadata container starts with the same region name it closes with.',
        templateCode:
          '<!DOCTYPE html>\n<html>\n  <body>\n    <title>Daily Log</title>\n  </head>\n  <body>\n    <p>Ready</p>\n  </body>\n</html>',
        targetCode:
          '<!DOCTYPE html>\n<html>\n  <head>\n    <title>Daily Log</title>\n  </head>\n  <body>\n    <p>Ready</p>\n  </body>\n</html>',
        testCases: [{ id: 1, input: '', expectedOutput: 'Ready' }],
      },
      {
        id: 11,
        step: 11,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko:
          '[틀린 곳 수정] 본문 안의 입력 폼에서 각 라벨이 자기 입력창과 연결되도록 틀린 곳을 수정해보세요.',
        prompt_en:
          '[Fix Bug] Fix the wrong part so each label connects to its own input inside the document form.',
        hint_ko:
          '두 라벨 중 하나가 자기 입력창 대신 다른 입력창 식별자를 가리키고 있지 않은지 살펴보세요.',
        hint_en:
          'Check whether one of the labels references the wrong input identifier inside the form.',
        templateCode:
          '<!DOCTYPE html>\n<html lang="en">\n  <head>\n    <title>Signup</title>\n  </head>\n  <body>\n    <form>\n      <label for="name">Name</label>\n      <input id="name" type="text">\n      <label for="name">Email</label>\n      <input id="mail" type="email" required>\n      <button type="submit">Send</button>\n    </form>\n  </body>\n</html>',
        targetCode:
          '<!DOCTYPE html>\n<html lang="en">\n  <head>\n    <title>Signup</title>\n  </head>\n  <body>\n    <form>\n      <label for="name">Name</label>\n      <input id="name" type="text">\n      <label for="mail">Email</label>\n      <input id="mail" type="email" required>\n      <button type="submit">Send</button>\n    </form>\n  </body>\n</html>',
        testCases: [{ id: 1, input: '', expectedOutput: 'Name [text input] Email [email input] [Send]' }],
      },
      {
        id: 12,
        step: 12,
        type: 'typing',
        kind: 'one_line',
        prompt_ko:
          '[한 줄 완성] 문자 인코딩을 UTF-8로 설정하는 한 줄을 완성해보세요.',
        prompt_en:
          '[One Line] Complete the line that sets the document character encoding to UTF-8.',
        hint_ko:
          '닫는 태그 없이 머리 영역에서 문서의 글자 해석 방식을 알려주는 설정 요소의 형태를 떠올려보세요.',
        hint_en:
          'Recall the head setting tag with no closing tag that tells the browser how to read characters.',
        templateCode: `<!DOCTYPE html>\n<html lang="en">\n  <head>\n    ${b('<meta charset="UTF-8">')}\n    <title>Web Guide</title>\n  </head>\n  <body>\n    <h1>Start</h1>\n  </body>\n</html>`,
        targetCode:
          '<!DOCTYPE html>\n<html lang="en">\n  <head>\n    <meta charset="UTF-8">\n    <title>Web Guide</title>\n  </head>\n  <body>\n    <h1>Start</h1>\n  </body>\n</html>',
        testCases: [{ id: 1, input: '', expectedOutput: 'Start' }],
      },
      {
        id: 13,
        step: 13,
        type: 'typing',
        kind: 'one_line',
        prompt_ko:
          '[한 줄 완성] 문서 본문에서 "Learn HTML5 basics." 문장 중 HTML5를 강하게 강조한 문단 한 줄을 완성해보세요.',
        prompt_en:
          '[One Line] Complete the body paragraph "Learn HTML5 basics." with HTML5 marked as important.',
        hint_ko:
          '일반 문단 요소 내부에서 핵심 단어를 의미 있게 강조하는 인라인 요소를 함께 감싸보세요.',
        hint_en:
          'Combine a paragraph wrapper with an inline importance element around the key term.',
        templateCode: `<!DOCTYPE html>\n<html lang="en">\n  <head>\n    <meta charset="UTF-8">\n    <title>Lesson</title>\n  </head>\n  <body>\n    ${b('<p>Learn <strong>HTML5</strong> basics.</p>')}\n  </body>\n</html>`,
        targetCode:
          '<!DOCTYPE html>\n<html lang="en">\n  <head>\n    <meta charset="UTF-8">\n    <title>Lesson</title>\n  </head>\n  <body>\n    <p>Learn <strong>HTML5</strong> basics.</p>\n  </body>\n</html>',
        testCases: [
          { id: 1, input: '', expectedOutput: 'Learn HTML5 basics.' },
        ],
      },
      {
        id: 14,
        step: 14,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko:
          '[출력 결과 예측] 다음 HTML5 문서를 브라우저로 열었을 때 화면과 탭에 나타나는 결과를 골라보세요.',
        prompt_en:
          '[Predict Output] Select what appears in the browser tab and viewport for this HTML5 document.',
        hint_ko:
          '문서 설정 영역의 정보는 페이지 본문이 아니라 브라우저 상단 탭이나 내부 설정으로 처리됩니다.',
        hint_en:
          'Elements in the metadata head configure the browser tab rather than rendering in the page body.',
        targetCode:
          '<!DOCTYPE html>\n<html lang="en">\n  <head>\n    <meta charset="UTF-8">\n    <title>App Title</title>\n  </head>\n  <body>\n    <h1>Main Heading</h1>\n  </body>\n</html>',
        choices: [
          '__PREVIEW__:<div style="background:#e2e8f0;padding:3px 8px;font-size:11px;border-radius:4px 4px 0 0;margin-bottom:6px">Tab: App Title</div><h1>Main Heading</h1>',
          '__PREVIEW__:<div style="background:#e2e8f0;padding:3px 8px;font-size:11px;border-radius:4px 4px 0 0;margin-bottom:6px">Tab: Untitled</div><p>App Title <strong>Main Heading</strong></p>',
          '__PREVIEW__:<div style="background:#e2e8f0;padding:3px 8px;font-size:11px;border-radius:4px 4px 0 0;margin-bottom:6px">Tab: App Title</div><p>UTF-8</p><h1>Main Heading</h1>',
          '__PREVIEW__:<div style="background:#e2e8f0;padding:3px 8px;font-size:11px;border-radius:4px 4px 0 0;margin-bottom:6px">Tab: App Title</div><h1>&lt;!DOCTYPE html&gt;</h1><p>Main Heading</p>',
        ],
        correctChoiceIndex: 0,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput:
              '브라우저 탭에 "App Title"이 뜨고, 화면 본문에는 큰 제목 "Main Heading"만 보임',
          },
        ],
      },
      {
        id: 15,
        step: 15,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko:
          '[출력 결과 예측] 다음 HTML5 전체 문서를 실행했을 때 실제 화면 본문에 표시되는 구성을 골라보세요.',
        prompt_en:
          '[Predict Output] Select what visibly renders in the page body for this full HTML5 document.',
        hint_ko:
          '주석과 문서 머리 정보는 화면 본문에서 숨겨지고, 본문 안의 목록과 링크만 그려집니다.',
        hint_en:
          'Comments and head metadata stay invisible while list items and links inside body render.',
        targetCode:
          '<!DOCTYPE html>\n<html lang="en">\n  <head>\n    <title>Portal</title>\n  </head>\n  <body>\n    <!-- Navigation -->\n    <ul>\n      <li>Home</li>\n    </ul>\n    <a href="#help">Help</a>\n  </body>\n</html>',
        choices: [
          '__PREVIEW__:<div style="background:#e2e8f0;padding:3px 8px;font-size:11px;border-radius:4px 4px 0 0;margin-bottom:6px">Tab: Portal</div><ul><li>Home</li></ul><a href="#help">Help</a>',
          '__PREVIEW__:<div style="background:#e2e8f0;padding:3px 8px;font-size:11px;border-radius:4px 4px 0 0;margin-bottom:6px">Tab: Portal</div><p>Navigation</p><ul><li>Home</li></ul><a href="#help">Help</a>',
          '__PREVIEW__:<div style="background:#e2e8f0;padding:3px 8px;font-size:11px;border-radius:4px 4px 0 0;margin-bottom:6px">Tab: Untitled</div><h2>Portal</h2><ol><li>Home</li></ol><a href="#help">Help</a>',
          '__PREVIEW__:<div style="background:#e2e8f0;padding:3px 8px;font-size:11px;border-radius:4px 4px 0 0;margin-bottom:6px">Tab: Portal</div><ul><li>Home</li></ul><a href="#help">#help</a>',
        ],
        correctChoiceIndex: 0,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput:
              '탭 제목은 "Portal"이고, 본문에는 점 목록 "Home"과 "Help" 링크만 표시됨',
          },
        ],
      },
    ],
  }),

  // ==========================================================================
  // Level 17: Page Layout Semantics (<header>, <nav>, <main>, <footer>)
  // ==========================================================================
  mkRound({
    roundNumber: 17,
    title_ko: '페이지 레이아웃 시맨틱(<header>, <nav>, <main>, <footer>)',
    title_en: 'Layout Semantics (<header>, <nav>, <main>, <footer>)',
    description_ko:
      '의미 없는 구역 대신 페이지 상단, 내비게이션, 핵심 본문, 하단 바닥글을 나타내는 시맨틱 태그로 웹 구조를 설계합니다.',
    description_en:
      'Structure web pages clearly using semantic header, navigation, main content, and footer landmarks.',
    unlockedBlocks: HTML_UNLOCKED_BLOCKS,
    questions: [
      {
        id: 1,
        step: 1,
        type: 'block',
        kind: 'standard',
        prompt_ko:
          '페이지 상단 소개 구역과 중심 본문 구역이 구분되도록 블록을 조립해보세요.',
        prompt_en:
          'Assemble blocks separating a top page header region and a main content region.',
        hint_ko:
          '상단 구역 컨테이너 안에 제목을 넣고, 중심 본문 컨테이너 안에 설명 문단을 배치하세요.',
        hint_en:
          'Place the heading inside the top header block and the paragraph inside the main block.',
        targetCode:
          '<header>\n  <h1>Code Lab</h1>\n</header>\n<main>\n  <p>Start learning today.</p>\n</main>',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: 'Code Lab / Start learning today.',
          },
        ],
      },
      {
        id: 2,
        step: 2,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 상단 영역 아래의 문단이 페이지 핵심 콘텐츠 구역으로 지정되도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the markup so the paragraph below the top region sits in the primary content region.',
        hint_ko:
          '문서에서 가장 중심이 되는 주 콘텐츠 영역을 감싸는 여는 태그를 입력하세요.',
        hint_en:
          'Enter the opening semantic tag representing the primary body content of the page.',
        templateCode: `<header>\n  <h1>Dev Studio</h1>\n</header>\n${b('<main>')}\n  <p>Build real pages.</p>\n</main>`,
        targetCode:
          '<header>\n  <h1>Dev Studio</h1>\n</header>\n<main>\n  <p>Build real pages.</p>\n</main>',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: 'Dev Studio / Build real pages.',
          },
        ],
      },
      {
        id: 3,
        step: 3,
        type: 'block',
        kind: 'standard',
        prompt_ko:
          '상단 구역 안의 메뉴 이동 링크 묶음과 페이지 하단 바닥글을 블록으로 조립해보세요.',
        prompt_en:
          'Assemble blocks for a navigation link group inside the header and a bottom footer.',
        hint_ko:
          '상단 컨테이너 안에 메뉴 이동 컨테이너를 넣고 링크 두 개를 넣은 뒤, 아래에 바닥글 컨테이너를 두세요.',
        hint_en:
          'Nest the navigation container with two links inside header, followed by a footer container.',
        targetCode:
          '<header>\n  <nav>\n    <a href="#home">Home</a>\n    <a href="#docs">Docs</a>\n  </nav>\n</header>\n<footer>\n  <p>TypingCode 2026</p>\n</footer>',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: 'Home Docs / TypingCode 2026',
          },
        ],
      },
      {
        id: 4,
        step: 4,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 상단 안의 링크들이 사이트 이동 메뉴 구역으로 묶이도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the markup so the links inside the header are grouped as the site menu region.',
        hint_ko:
          '다른 페이지나 문서 내 섹션으로 이동하는 탐색 링크 모음을 감싸는 여는 태그를 입력하세요.',
        hint_en:
          'Provide the opening semantic tag used for major navigation links.',
        templateCode: `<header>\n  ${b('<nav>')}\n    <a href="#about">About</a>\n    <a href="#help">Help</a>\n  </nav>\n</header>\n<footer>\n  <p>All rights reserved.</p>\n</footer>`,
        targetCode:
          '<header>\n  <nav>\n    <a href="#about">About</a>\n    <a href="#help">Help</a>\n  </nav>\n</header>\n<footer>\n  <p>All rights reserved.</p>\n</footer>',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: 'About Help / All rights reserved.',
          },
        ],
      },
      {
        id: 5,
        step: 5,
        type: 'block',
        kind: 'standard',
        prompt_ko:
          '탭 제목이 Layout Demo인 HTML5 문서 본문 안에 상단, 핵심 내용, 하단 구역이 놓이도록 블록을 조립해보세요.',
        prompt_en:
          'Assemble blocks placing header, main, and footer landmarks inside an HTML5 document titled Layout Demo.',
        hint_ko:
          'HTML5 문서 선언과 머리 영역, 본문 영역을 만든 뒤 본문 내부에 세 시맨틱 컨테이너를 차례로 끼워 넣으세요.',
        hint_en:
          'Wrap the three layout landmarks sequentially inside the body of the HTML5 document.',
        targetCode:
          '<!DOCTYPE html>\n<html lang="en">\n  <head>\n    <title>Layout Demo</title>\n  </head>\n  <body>\n    <header>\n      <h1>News</h1>\n    </header>\n    <main>\n      <p>Latest updates.</p>\n    </main>\n    <footer>\n      <p>Contact us</p>\n    </footer>\n  </body>\n</html>',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: 'News / Latest updates. / Contact us',
          },
        ],
      },
      {
        id: 6,
        step: 6,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] HTML5 문서의 맨 아래 구역이 바닥글 시맨틱으로 완성되도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the markup so the closing section represents the bottom page region.',
        hint_ko:
          '저작권이나 문의 안내 등이 들어가는 페이지 하단 영역의 여는 태그를 입력하세요.',
        hint_en:
          'Enter the opening semantic tag for the bottom footer area of the document.',
        templateCode: `<!DOCTYPE html>\n<html lang="en">\n  <head>\n    <title>Portal</title>\n  </head>\n  <body>\n    <header>\n      <h1>Portal</h1>\n    </header>\n    <main>\n      <p>Welcome back.</p>\n    </main>\n    ${b('<footer>')}\n      <p>Help desk</p>\n    </footer>\n  </body>\n</html>`,
        targetCode:
          '<!DOCTYPE html>\n<html lang="en">\n  <head>\n    <title>Portal</title>\n  </head>\n  <body>\n    <header>\n      <h1>Portal</h1>\n    </header>\n    <main>\n      <p>Welcome back.</p>\n    </main>\n    <footer>\n      <p>Help desk</p>\n    </footer>\n  </body>\n</html>',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: 'Portal / Welcome back. / Help desk',
          },
        ],
      },
      {
        id: 7,
        step: 7,
        type: 'block',
        kind: 'standard',
        prompt_ko:
          '메뉴 구역 안에 순서 없는 목록으로 이동 링크 두 개를 배치하고 그 아래에 본문을 두도록 블록을 조립해보세요.',
        prompt_en:
          'Assemble blocks placing an unordered list of links inside navigation above the main area.',
        hint_ko:
          '탐색 컨테이너 안에 목록 컨테이너를 넣고, 각 항목 컨테이너 안에 링크 태그를 한 줄씩 넣으세요.',
        hint_en:
          'Nest an unordered list inside nav, with each list item container holding one anchor block.',
        targetCode:
          '<header>\n  <nav>\n    <ul>\n      <li>\n        <a href="#feed">Feed</a>\n      </li>\n      <li>\n        <a href="#profile">Profile</a>\n      </li>\n    </ul>\n  </nav>\n</header>\n<main>\n  <p>Select a menu item.</p>\n</main>',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: 'Feed, Profile / Select a menu item.',
          },
        ],
      },
      {
        id: 8,
        step: 8,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 메뉴 목록을 감싸는 페이지 상단 영역이 온전히 열리도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the opening semantic landmark wrapping the top navigation list.',
        hint_ko:
          '페이지나 구역의 도입부·머리말 역할을 하는 여는 태그를 입력하세요.',
        hint_en:
          'Provide the opening semantic tag for the introductory top landmark.',
        templateCode: `${b('<header>')}\n  <nav>\n    <ul>\n      <li><a href="#home">Home</a></li>\n      <li><a href="#blog">Blog</a></li>\n    </ul>\n  </nav>\n</header>\n<main>\n  <p>Choose a page.</p>\n</main>`,
        targetCode:
          '<header>\n  <nav>\n    <ul>\n      <li><a href="#home">Home</a></li>\n      <li><a href="#blog">Blog</a></li>\n    </ul>\n  </nav>\n</header>\n<main>\n  <p>Choose a page.</p>\n</main>',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: 'Home, Blog / Choose a page.',
          },
        ],
      },
      {
        id: 9,
        step: 9,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 웹 앱 문서의 전체 시맨틱 레이아웃이 완성되도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the web app document so its full semantic layout is valid.',
        hint_ko:
          '들여쓰기와 짝을 이루는 여닫는 태그를 단서로 각 레이아웃 구역의 짝을 추론해보세요.',
        hint_en:
          'Use indentation and matching closing tags as clues to complete each structural region.',
        templateCode: `<!DOCTYPE html>\n<html>\n  <head><title>Web App</title></head>\n  ${b('<body>')}\n    <header>\n      <nav><a href="#top">Top</a>${b('</nav>')}\n    </header>\n    <main><p>Main content</p></main>\n    ${b('<footer>')}<p>End</p></footer>\n  </body>\n</html>`,
        targetCode:
          '<!DOCTYPE html>\n<html>\n  <head><title>Web App</title></head>\n  <body>\n    <header>\n      <nav><a href="#top">Top</a></nav>\n    </header>\n    <main><p>Main content</p></main>\n    <footer><p>End</p></footer>\n  </body>\n</html>',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: 'Top / Main content / End',
          },
        ],
      },
      {
        id: 10,
        step: 10,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko:
          '[틀린 곳 수정] 페이지 하단 구역을 올바른 짝으로 닫아 구조가 동작하도록 틀린 곳을 수정해보세요.',
        prompt_en:
          '[Fix Bug] Fix the wrong part so the bottom page landmark closes properly.',
        hint_ko:
          '문서 맨 아래 구역이 시작한 태그 이름과 동일한 이름으로 마무리되었는지 살펴보세요.',
        hint_en:
          'Check whether the closing tag at the bottom matches the semantic landmark that opened it.',
        templateCode:
          '<header>\n  <h1>Site Title</h1>\n</header>\n<main>\n  <p>Article body</p>\n</main>\n<footer>\n  <p>Copyright</p>\n</header>',
        targetCode:
          '<header>\n  <h1>Site Title</h1>\n</header>\n<main>\n  <p>Article body</p>\n</main>\n<footer>\n  <p>Copyright</p>\n</footer>',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: 'Site Title / Article body / Copyright',
          },
        ],
      },
      {
        id: 11,
        step: 11,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko:
          '[틀린 곳 수정] 페이지 상단 구역과 하단 구역이 각각의 역할에 맞게 배치되도록 틀린 곳을 수정해보세요.',
        prompt_en:
          '[Fix Bug] Fix the wrong parts so the top region and bottom copyright region match their roles.',
        hint_ko:
          '페이지 맨 위와 맨 아래를 감싼 구역 태그 이름이 각자의 역할과 맞게 쓰였는지 살펴보세요.',
        hint_en:
          'Check whether the wrappers at the very top and very bottom use names that match their roles.',
        templateCode:
          '<footer>\n  <nav><a href="#docs">Docs</a></nav>\n</footer>\n<main>\n  <p>Read the guide.</p>\n</main>\n<header>\n  <p>Copyright 2026</p>\n</header>',
        targetCode:
          '<header>\n  <nav><a href="#docs">Docs</a></nav>\n</header>\n<main>\n  <p>Read the guide.</p>\n</main>\n<footer>\n  <p>Copyright 2026</p>\n</footer>',
        testCases: [
          { id: 1, input: '', expectedOutput: 'Docs / Read the guide. / Copyright 2026' },
        ],
      },
      {
        id: 12,
        step: 12,
        type: 'typing',
        kind: 'one_line',
        prompt_ko:
          '[한 줄 완성] 상단 구역 안에 #home으로 이동하는 Home 링크를 감싼 메뉴 영역 한 줄을 완성해보세요.',
        prompt_en:
          '[One Line] Complete the navigation line inside the header linking to #home.',
        hint_ko:
          '탐색 시맨틱 요소 내부에 목적지 주소를 가진 링크 요소를 넣어 한 줄로 작성해보세요.',
        hint_en:
          'Wrap the anchor element inside the semantic navigation landmark on one line.',
        templateCode: `<header>\n  <h1>Brand</h1>\n  ${b('<nav><a href="#home">Home</a></nav>')}\n</header>\n<main><p>Overview</p></main>`,
        targetCode:
          '<header>\n  <h1>Brand</h1>\n  <nav><a href="#home">Home</a></nav>\n</header>\n<main><p>Overview</p></main>',
        testCases: [
          { id: 1, input: '', expectedOutput: 'Brand / Home / Overview' },
        ],
      },
      {
        id: 13,
        step: 13,
        type: 'typing',
        kind: 'one_line',
        prompt_ko:
          '[한 줄 완성] 입력 폼 아래에 /privacy로 이동하는 Privacy 링크를 담은 하단 구역 한 줄을 완성해보세요.',
        prompt_en:
          '[One Line] Complete the bottom-region line below the form linking Privacy to /privacy.',
        hint_ko:
          '문서 하단 바닥글 시맨틱 요소로 개인정보 안내 링크를 감싸 한 줄을 완성해보세요.',
        hint_en:
          'Wrap the privacy hyperlink inside the semantic bottom landmark element.',
        templateCode: `<main>\n  <form><input type="email" placeholder="Email"><button type="submit">Join</button></form>\n</main>\n${b('<footer><a href="/privacy">Privacy</a></footer>')}`,
        targetCode:
          '<main>\n  <form><input type="email" placeholder="Email"><button type="submit">Join</button></form>\n</main>\n<footer><a href="/privacy">Privacy</a></footer>',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '[Email] [Join] / Privacy',
          },
        ],
      },
      {
        id: 14,
        step: 14,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko:
          '[출력 결과 예측] 다음 레이아웃 시맨틱 코드가 브라우저 화면에 그려지는 순서를 골라보세요.',
        prompt_en:
          '[Predict Output] Select the visual layout order rendered by this semantic HTML snippet.',
        hint_ko:
          '시맨틱 레이아웃 요소들은 특별한 CSS가 없을 때 HTML에 적힌 위에서 아래 순서대로 배치됩니다.',
        hint_en:
          'Without extra styling, semantic block landmarks stack vertically in document order.',
        targetCode:
          '<header>\n  <h1>Shop</h1>\n  <nav><a href="#all">All</a></nav>\n</header>\n<main>\n  <p>Sale</p>\n</main>\n<footer>\n  <p>2026</p>\n</footer>',
        choices: [
          '__PREVIEW__:<style>header,nav,main,footer{border:none;background:none;padding:0;margin:0}h1,p{margin:2px 0}</style><header><h1>Shop</h1><nav><a href="#all">All</a></nav></header><main><p>Sale</p></main><footer><p>2026</p></footer>',
          '__PREVIEW__:<style>p{margin:2px 0;font-size:12px}</style><p>&lt;header&gt; Shop All &lt;/header&gt;</p><p>&lt;main&gt; Sale &lt;/main&gt;</p><p>&lt;footer&gt; 2026 &lt;/footer&gt;</p>',
          '__PREVIEW__:<style>h1,p{margin:2px 0}</style><p>2026</p><p>Sale</p><h1>Shop</h1><a href="#all">All</a>',
          '__PREVIEW__:<style>h1,p{margin:2px 0}</style><h1>Shop</h1><p>Sale</p><p>2026</p>',
        ],
        correctChoiceIndex: 0,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput:
              '제목 "Shop"과 "All" 링크가 상단에, "Sale"이 중간에, "2026"이 맨 아래에 차례로 표시',
          },
        ],
      },
      {
        id: 15,
        step: 15,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko:
          '[출력 결과 예측] 다음 HTML5 시맨틱 문서 전체가 브라우저 탭과 본문에 보여주는 결과를 골라보세요.',
        prompt_en:
          '[Predict Output] Select what appears in the browser tab and page body for this full layout document.',
        hint_ko:
          '문서 머리 정보와 주석은 화면에 보이지 않으며, 본문 내 시맨틱 구역 안의 목록과 문구만 표시됩니다.',
        hint_en:
          'Only visible content inside the body landmarks renders, while head metadata and comments stay hidden.',
        targetCode:
          '<!DOCTYPE html>\n<html lang="en">\n  <head><title>Store</title></head>\n  <body>\n    <!-- Top layout -->\n    <header><nav><ul><li>Menu</li></ul></nav></header>\n    <main><p>Open</p></main>\n    <footer><p>Bye</p></footer>\n  </body>\n</html>',
        choices: [
          '__PREVIEW__:<style>header,nav,main,footer{border:none;background:none;padding:0;margin:0}ul,p{margin:3px 0}</style><div style="background:#e2e8f0;padding:3px 8px;font-size:11px;border-radius:4px 4px 0 0;margin-bottom:6px">Tab: Store</div><header><nav><ul><li>Menu</li></ul></nav></header><main><p>Open</p></main><footer><p>Bye</p></footer>',
          '__PREVIEW__:<style>ul,p{margin:3px 0}</style><div style="background:#e2e8f0;padding:3px 8px;font-size:11px;border-radius:4px 4px 0 0;margin-bottom:6px">Tab: Store</div><p>Top layout Store</p><ul><li>Menu</li></ul><p>Open</p>',
          '__PREVIEW__:<style>ol,p{margin:3px 0}</style><div style="background:#e2e8f0;padding:3px 8px;font-size:11px;border-radius:4px 4px 0 0;margin-bottom:6px">Tab: Store</div><ol><li>Menu</li></ol><p>Open</p><p>Bye</p>',
          '__PREVIEW__:<style>ul,p{margin:3px 0}</style><div style="background:#e2e8f0;padding:3px 8px;font-size:11px;border-radius:4px 4px 0 0;margin-bottom:6px">Tab: Store</div><ul><li>Menu</li></ul><p style="text-align:center">Open</p><p style="text-align:center">Bye</p>',
        ],
        correctChoiceIndex: 0,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput:
              '탭 제목은 "Store"이고, 본문에는 점 목록 "Menu", 문단 "Open", 바닥글 "Bye"가 순서대로 표시됨',
          },
        ],
      },
    ],
  }),

  // ==========================================================================
  // Level 18: Content Sections (<section>, <article>, <aside>, <figure>)
  // ==========================================================================
  mkRound({
    roundNumber: 18,
    title_ko: '콘텐츠 구획(<section>, <article>, <aside>, <figure>)',
    title_en: 'Content Sections (<section>, <article>, <aside>, <figure>)',
    description_ko:
      '주제별 구역, 독립된 글 카드, 보조 사이드바, 사진과 설명 캡션을 의미에 맞게 나누어 구조화합니다.',
    description_en:
      'Organize page content semantically using topic sections, standalone articles, side notes, and captioned figures.',
    unlockedBlocks: HTML_UNLOCKED_BLOCKS,
    questions: [
      {
        id: 1,
        step: 1,
        type: 'block',
        kind: 'standard',
        prompt_ko:
          '주제 구역 안에 제목과 독립된 게시물 카드 하나가 들어가도록 블록을 조립해보세요.',
        prompt_en:
          'Assemble blocks placing a heading and one standalone article card inside a topic section.',
        hint_ko:
          '바깥 주제 구역 컨테이너 안에 제목을 두고, 독립 글 컨테이너 안에 소제목과 본문을 넣으세요.',
        hint_en:
          'Nest an article container with a subheading and paragraph inside the outer section container.',
        targetCode:
          '<section>\n  <h2>Latest News</h2>\n  <article>\n    <h3>HTML5 Update</h3>\n    <p>Semantic tags improve clarity.</p>\n  </article>\n</section>',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput:
              'Latest News / HTML5 Update / Semantic tags improve clarity.',
          },
        ],
      },
      {
        id: 2,
        step: 2,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 구역 안의 소제목과 문단이 하나의 독립된 게시물로 묶이도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the markup so the news post stands as a self-contained entry.',
        hint_ko:
          '뉴스 기사나 블로그 글처럼 독립적으로 떼어내어 재사용할 수 있는 콘텐츠 여는 태그를 입력하세요.',
        hint_en:
          'Enter the opening semantic tag for a self-contained post or news item.',
        templateCode: `<section>\n  <h2>Tech Feed</h2>\n  ${b('<article>')}\n    <h3>New Release</h3>\n    <p>Faster layout engine.</p>\n  </article>\n</section>`,
        targetCode:
          '<section>\n  <h2>Tech Feed</h2>\n  <article>\n    <h3>New Release</h3>\n    <p>Faster layout engine.</p>\n  </article>\n</section>',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: 'Tech Feed / New Release / Faster layout engine.',
          },
        ],
      },
      {
        id: 3,
        step: 3,
        type: 'block',
        kind: 'standard',
        prompt_ko:
          '보조 팁 구역과 이미지·캡션 묶음 구역이 차례로 놓이도록 블록을 조립해보세요.',
        prompt_en:
          'Assemble blocks for a supplementary side note followed by an image figure with its caption.',
        hint_ko:
          '먼저 보조 구역 컨테이너를 채우고, 그 아래에 그림 컨테이너를 열어 이미지와 캡션 블록을 넣으세요.',
        hint_en:
          'Build the aside container first, then place an image and caption inside a figure container.',
        targetCode:
          '<aside>\n  <h3>Quick Tip</h3>\n  <p>Keep paragraphs short.</p>\n</aside>\n<figure>\n  <img src="chart.png" alt="Sales chart">\n  <figcaption>Monthly growth</figcaption>\n</figure>',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput:
              'Quick Tip / Keep paragraphs short. / [Sales chart] Monthly growth',
          },
        ],
      },
      {
        id: 4,
        step: 4,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 이미지 아래에 붙는 공식 설명 문구가 완성되도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the markup so the image has its official description text underneath.',
        hint_ko:
          '사진이나 도표의 설명 글(캡션)을 나타내는 여는 태그를 입력하세요.',
        hint_en:
          'Provide the opening semantic tag for a figure caption.',
        templateCode: `<figure>\n  <img src="map.png" alt="Campus map">\n  ${b('<figcaption>')}Main building</figcaption>\n</figure>`,
        targetCode:
          '<figure>\n  <img src="map.png" alt="Campus map">\n  <figcaption>Main building</figcaption>\n</figure>',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '[Campus map] Main building',
          },
        ],
      },
      {
        id: 5,
        step: 5,
        type: 'block',
        kind: 'standard',
        prompt_ko:
          '핵심 본문 구역 안에 주제 구획과 부가 안내 사이드 구역이 함께 들어가도록 블록을 조립해보세요.',
        prompt_en:
          'Assemble blocks nesting a topic section and a side note inside the main layout region.',
        hint_ko:
          '중심 본문 컨테이너 내부에 주제 구역 컨테이너와 보조 안내 컨테이너를 위아래로 배치하세요.',
        hint_en:
          'Place both the section and aside containers inside the main content container.',
        targetCode:
          '<main>\n  <section>\n    <h2>Guides</h2>\n    <p>Step by step tutorials.</p>\n  </section>\n  <aside>\n    <h3>Related</h3>\n    <p>See syntax notes.</p>\n  </aside>\n</main>',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput:
              'Guides / Step by step tutorials. / Related / See syntax notes.',
          },
        ],
      },
      {
        id: 6,
        step: 6,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 본문 주 내용과 분리된 작성자 소개 보조 영역이 표시되도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the markup for the supplementary author note beside the articles.',
        hint_ko:
          '본문과 간접적으로 관련된 부가 정보나 사이드바를 감싸는 여는 태그를 입력하세요.',
        hint_en:
          'Enter the opening semantic tag used for tangentially related side content.',
        templateCode: `<main>\n  <section>\n    <h2>Articles</h2>\n    <p>Weekly coding essay.</p>\n  </section>\n  ${b('<aside>')}\n    <h3>Author Bio</h3>\n    <p>Frontend writer.</p>\n  </aside>\n</main>`,
        targetCode:
          '<main>\n  <section>\n    <h2>Articles</h2>\n    <p>Weekly coding essay.</p>\n  </section>\n  <aside>\n    <h3>Author Bio</h3>\n    <p>Frontend writer.</p>\n  </aside>\n</main>',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput:
              'Articles / Weekly coding essay. / Author Bio / Frontend writer.',
          },
        ],
      },
      {
        id: 7,
        step: 7,
        type: 'block',
        kind: 'standard',
        prompt_ko:
          '주제 구역 안에 사진·캡션 묶음과 장비 목록이 차례로 들어가도록 블록을 조립해보세요.',
        prompt_en:
          'Assemble blocks combining a captioned figure and an unordered list inside a topic section.',
        hint_ko:
          '주제 구역 컨테이너 안에 제목, 그림 컨테이너, 순서 없는 목록 컨테이너를 순서대로 배치하세요.',
        hint_en:
          'Nest the heading, figure container, and unordered list inside the section container.',
        targetCode:
          '<section>\n  <h2>Photo Log</h2>\n  <figure>\n    <img src="desk.jpg" alt="Clean desk">\n    <figcaption>Workspace setup</figcaption>\n  </figure>\n  <ul>\n    <li>Keyboard</li>\n    <li>Monitor</li>\n  </ul>\n</section>',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput:
              'Photo Log / [Clean desk] Workspace setup / Keyboard, Monitor',
          },
        ],
      },
      {
        id: 8,
        step: 8,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 사진과 설명 글이 하나의 시각 자료 단위로 묶이도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the markup so the image and caption form one self-contained unit.',
        hint_ko:
          '이미지·도표와 그 설명 캡션을 하나로 감싸는 여는 태그를 입력하세요.',
        hint_en:
          'Provide the opening container tag that groups an image with its caption.',
        templateCode: `<section>\n  <h2>Gallery</h2>\n  ${b('<figure>')}\n    <img src="sunset.jpg" alt="Ocean sunset">\n    <figcaption>Evening coast</figcaption>\n  </figure>\n</section>`,
        targetCode:
          '<section>\n  <h2>Gallery</h2>\n  <figure>\n    <img src="sunset.jpg" alt="Ocean sunset">\n    <figcaption>Evening coast</figcaption>\n  </figure>\n</section>',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: 'Gallery / [Ocean sunset] Evening coast',
          },
        ],
      },
      {
        id: 9,
        step: 9,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 게시물 페이지의 콘텐츠 구획이 올바르게 구성되도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the post page so its content regions are structured correctly.',
        hint_ko:
          '각 영역의 쓰임새와 이미지 대체 정보의 관계를 바탕으로 비어 있는 부분들을 알맞게 채워보세요.',
        hint_en:
          'Infer each missing semantic region and accessible image detail from the nesting structure.',
        templateCode: `<main>\n  ${b('<section>')}\n    <article>\n      <h2>Post</h2>\n      <figure>\n        <img src="ui.png" ${b('alt')}="App UI">\n        <figcaption>App preview</figcaption>\n      </figure>\n    </article>\n  </section>\n  ${b('<aside>')}<p>Tags: HTML</p></aside>\n</main>`,
        targetCode:
          '<main>\n  <section>\n    <article>\n      <h2>Post</h2>\n      <figure>\n        <img src="ui.png" alt="App UI">\n        <figcaption>App preview</figcaption>\n      </figure>\n    </article>\n  </section>\n  <aside><p>Tags: HTML</p></aside>\n</main>',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: 'Post / [App UI] App preview / Tags: HTML',
          },
        ],
      },
      {
        id: 10,
        step: 10,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko:
          '[틀린 곳 수정] 주제 구역 안의 독립 글 카드를 자기 이름으로 닫아 동작하도록 틀린 곳을 수정해보세요.',
        prompt_en:
          '[Fix Bug] Fix the wrong part so the inner article card closes with its own matching tag.',
        hint_ko:
          '바깥 구역과 안쪽 게시물 중 어느 쪽이 먼저 닫혀야 하는지 이름을 대조해보세요.',
        hint_en:
          'Check whether the inner post container closes with its own name before the outer section.',
        templateCode:
          '<section>\n  <h2>Blog</h2>\n  <article>\n    <h3>First Post</h3>\n    <p>Hello world.</p>\n  </section>\n</section>',
        targetCode:
          '<section>\n  <h2>Blog</h2>\n  <article>\n    <h3>First Post</h3>\n    <p>Hello world.</p>\n  </article>\n</section>',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: 'Blog / First Post / Hello world.',
          },
        ],
      },
      {
        id: 11,
        step: 11,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko:
          '[틀린 곳 수정] 사진과 설명 캡션이 하나의 시각 자료로 묶이도록 틀린 곳을 수정해보세요.',
        prompt_en:
          '[Fix Bug] Fix the wrong part so the image and caption sit inside a valid visual figure container.',
        hint_ko:
          '설명 캡션 요소를 감쌀 수 있는 표준 시각 자료 영역 태그로 바르게 묶였는지 확인해보세요.',
        hint_en:
          'Check whether the wrapper is the standard visual container that can hold a caption.',
        templateCode:
          '<section>\n  <footer>\n    <img src="desk.jpg" alt="Desk setup">\n    <figcaption>Morning desk</figcaption>\n  </footer>\n</section>',
        targetCode:
          '<section>\n  <figure>\n    <img src="desk.jpg" alt="Desk setup">\n    <figcaption>Morning desk</figcaption>\n  </figure>\n</section>',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '[Desk setup] Morning desk',
          },
        ],
      },
      {
        id: 12,
        step: 12,
        type: 'typing',
        kind: 'one_line',
        prompt_ko:
          '[한 줄 완성] 이미지 아래에 "Morning view" 설명 캡션을 붙이는 한 줄을 완성해보세요.',
        prompt_en:
          '[One Line] Complete the caption line reading Morning view inside the figure.',
        hint_ko:
          '시각 자료 묶음 안에서 사진 설명을 전담하는 시맨틱 요소로 문구를 감싸보세요.',
        hint_en:
          'Wrap the caption text in the element dedicated to describing a visual group.',
        templateCode: `<figure>\n  <img src="hill.jpg" alt="Green hill">\n  ${b('<figcaption>Morning view</figcaption>')}\n</figure>`,
        targetCode:
          '<figure>\n  <img src="hill.jpg" alt="Green hill">\n  <figcaption>Morning view</figcaption>\n</figure>',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '[Green hill] Morning view',
          },
        ],
      },
      {
        id: 13,
        step: 13,
        type: 'typing',
        kind: 'one_line',
        prompt_ko:
          '[한 줄 완성] 보조 구역 안에 FAQ 부분만 #faq로 연결한 "See FAQ" 안내 문단 한 줄을 완성해보세요.',
        prompt_en:
          '[One Line] Complete the side-note paragraph reading "See FAQ" with only FAQ linked to #faq.',
        hint_ko:
          '부가 정보 컨테이너 안에 문단 요소와 하이퍼링크 요소를 중첩해 한 줄로 구성해보세요.',
        hint_en:
          'Nest a paragraph and an anchor link inside the supplementary aside element.',
        templateCode: `<main>\n  <article><h2>Guide</h2><p>Read carefully.</p></article>\n  ${b('<aside><p>See <a href="#faq">FAQ</a></p></aside>')}\n</main>`,
        targetCode:
          '<main>\n  <article><h2>Guide</h2><p>Read carefully.</p></article>\n  <aside><p>See <a href="#faq">FAQ</a></p></aside>\n</main>',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: 'Guide / Read carefully. / See FAQ',
          },
        ],
      },
      {
        id: 14,
        step: 14,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko:
          '[출력 결과 예측] 다음 콘텐츠 구획 코드가 브라우저 화면에 그려졌을 때의 결과를 골라보세요.',
        prompt_en:
          '[Predict Output] Select how this semantic content section renders in a browser.',
        hint_ko:
          '구획 시맨틱 요소 자체는 눈에 보이는 테두리를 만들지 않고, 안쪽의 제목과 문단 내용을 순서대로 출력합니다.',
        hint_en:
          'Semantic sectioning elements render their inner headings and text in order without adding default boxes.',
        targetCode:
          '<main>\n  <section>\n    <h2>News</h2>\n    <article>\n      <h3>Day 1</h3>\n      <p>Launch</p>\n    </article>\n  </section>\n  <aside>\n    <p>Note</p>\n  </aside>\n</main>',
        choices: [
          '__PREVIEW__:<style>main,section,article,aside{border:none;background:none;padding:0;margin:0}h2,h3,p{margin:2px 0}</style><main><section><h2>News</h2><article><h3>Day 1</h3><p>Launch</p></article></section><aside><p>Note</p></aside></main>',
          '__PREVIEW__:<style>h2,h3,p{margin:2px 0}</style><div style="display:flex;justify-content:space-between;align-items:flex-start"><div><h2>News</h2><h3>Day 1</h3><p>Launch</p></div><div style="background:#e2e8f0;padding:4px 8px;border-radius:4px;font-size:12px">Note</div></div>',
          '__PREVIEW__:<style>h3,p{margin:2px 0}</style><h3>Day 1</h3><p>Launch</p><p>Note</p>',
          '__PREVIEW__:<style>h2,h3,p{margin:2px 0}.bx{border:2px solid #334155;padding:3px 6px;margin:2px 0}</style><div class="bx"><h2>News</h2><div class="bx"><h3>Day 1</h3><p>Launch</p></div></div><div class="bx"><p>Note</p></div>',
        ],
        correctChoiceIndex: 0,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput:
              '"News", "Day 1", "Launch", "Note" 텍스트가 제목 크기와 문단 크기에 맞게 차례로 표시',
          },
        ],
      },
      {
        id: 15,
        step: 15,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko:
          '[출력 결과 예측] 다음 코드에서 이미지가 정상적으로 불러와졌을 때 화면에 표시되는 내용을 골라보세요.',
        prompt_en:
          '[Predict Output] Select what appears on screen when the image inside this figure loads normally.',
        hint_ko:
          '이미지가 정상 로드되면 대체 텍스트는 숨겨지고, 이미지 아래에 캡션 문구만 보입니다.',
        hint_en:
          'When an image loads successfully, the image and caption render while alt text stays hidden.',
        targetCode:
          '<section>\n  <figure>\n    <img src="logo.png" alt="Brand logo">\n    <figcaption>Official mark</figcaption>\n  </figure>\n</section>',
        choices: [
          '__PREVIEW__:<style>section,figure{border:none;background:none;padding:0;margin:0}</style><figure><div style="width:96px;height:48px;background:#dbeafe;border:1px solid #93c5fd;border-radius:6px;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;color:#1d4ed8">logo.png</div><figcaption>Official mark</figcaption></figure>',
          '__PREVIEW__:<style>figure{border:none;background:none;padding:0;margin:0}</style><figure><div style="width:96px;height:48px;background:#dbeafe;border:1px solid #93c5fd;border-radius:6px;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:800;color:#0f172a">Brand logo</div><figcaption>Official mark</figcaption></figure>',
          '__PREVIEW__:<style>figure{border:none;background:none;padding:0;margin:0}</style><figure><div style="width:96px;height:48px;background:#dbeafe;border:1px solid #93c5fd;border-radius:6px;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;color:#1d4ed8">logo.png</div></figure>',
          '__PREVIEW__:<p style="color:#94a3b8;font-size:12px">(Nothing rendered)</p>',
        ],
        correctChoiceIndex: 0,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput:
              'logo.png 이미지와 그 아래 설명 문구 "Official mark"가 함께 표시됨',
          },
        ],
      },
    ],
  }),

  // ==========================================================================
  // Level 19: Multimedia (<audio>, <video>) & Accessibility (alt, aria-label)
  // ==========================================================================
  mkRound({
    roundNumber: 19,
    title_ko: '멀티미디어(<audio>, <video>)와 웹 접근성(alt, aria-label)',
    title_en: 'Multimedia (<audio>, <video>) & Accessibility (alt, aria-label)',
    description_ko:
      '오디오·비디오 재생 플레이어를 삽입하고, 이미지 대체 설명과 보조기기용 라벨로 누구나 접근 가능한 웹을 만듭니다.',
    description_en:
      'Embed native audio and video players with user controls and improve accessibility using alt text and aria-label.',
    unlockedBlocks: HTML_UNLOCKED_BLOCKS,
    questions: [
      {
        id: 1,
        step: 1,
        type: 'block',
        kind: 'standard',
        prompt_ko:
          '재생 막대가 있는 오디오 플레이어와 음성 파일 경로가 함께 구성되도록 블록을 조립해보세요.',
        prompt_en:
          'Assemble blocks creating an audio player with a visible playback bar and an MP3 file.',
        hint_ko:
          '오디오 컨테이너에 조작 막대 속성을 붙이고, 그 안에 음원 경로를 지정한 단일 소스 블록을 넣으세요.',
        hint_en:
          'Place the source tag block inside the audio container that carries the controls attribute.',
        targetCode:
          '<audio controls>\n  <source src="theme.mp3">\n</audio>',
        testCases: [{ id: 1, input: '', expectedOutput: '[Audio Player]' }],
      },
      {
        id: 2,
        step: 2,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 사용자가 오디오를 직접 재생·정지할 수 있는 조작 막대가 나타나도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the audio element so a playback bar appears on screen.',
        hint_ko:
          '미디어 요소에 재생·일시정지·음량 막대를 표시하는 값 없이 이름만 쓰는 속성을 입력하세요.',
        hint_en:
          'Add the boolean attribute that enables the browser playback bar.',
        templateCode: `<audio ${b('controls')}>\n  <source src="podcast.mp3" type="audio/mpeg">\n</audio>`,
        targetCode:
          '<audio controls>\n  <source src="podcast.mp3" type="audio/mpeg">\n</audio>',
        testCases: [{ id: 1, input: '', expectedOutput: '[Audio Player]' }],
      },
      {
        id: 3,
        step: 3,
        type: 'block',
        kind: 'standard',
        prompt_ko:
          '재생 막대가 지정된 동영상 플레이어를 블록으로 조립해보세요.',
        prompt_en:
          'Assemble blocks creating a video player with a playback bar and an MP4 source.',
        hint_ko:
          '비디오 컨테이너에 조작 막대 속성을 넣고, 안쪽에 영상 파일 소스 블록을 배치하세요.',
        hint_en:
          'Enable the playback bar on the video container and nest the MP4 source block inside.',
        targetCode:
          '<video controls>\n  <source src="intro.mp4" type="video/mp4">\n</video>',
        testCases: [{ id: 1, input: '', expectedOutput: '[Video Player]' }],
      },
      {
        id: 4,
        step: 4,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 동영상 플레이어가 재생할 파일 정보를 담은 요소가 들어가도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the markup so the video player has an element describing its media file.',
        hint_ko:
          '미디어 요소 안에서 재생할 파일 경로와 형식을 지정하는 단일 태그를 입력하세요.',
        hint_en:
          'Enter the void tag that declares a media file inside the player.',
        templateCode: `<video controls>\n  ${b('<source')} src="demo.mp4" type="video/mp4">\n</video>`,
        targetCode:
          '<video controls>\n  <source src="demo.mp4" type="video/mp4">\n</video>',
        testCases: [{ id: 1, input: '', expectedOutput: '[Video Player]' }],
      },
      {
        id: 5,
        step: 5,
        type: 'block',
        kind: 'standard',
        prompt_ko:
          '대체 설명이 있는 이미지와 접근성 라벨 "Play music"이 달린 재생 버튼을 구역 안에 조립해보세요.',
        prompt_en:
          'Assemble blocks inside a section for an accessible image and a play button labeled "Play music".',
        hint_ko:
          '구역 컨테이너 안에 대체 설명 속성을 가진 이미지 블록과 접근성 라벨이 붙은 버튼 블록을 순서대로 넣으세요.',
        hint_en:
          'Nest an image block with alt text and a button block with aria-label inside a section.',
        targetCode:
          '<section>\n  <img src="cover.jpg" alt="Album cover">\n  <button type="button" aria-label="Play music">Play</button>\n</section>',
        testCases: [
          { id: 1, input: '', expectedOutput: '[Album cover] [Play]' },
        ],
      },
      {
        id: 6,
        step: 6,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 화면에 X만 보이는 닫기 버튼의 목적을 스크린 리더가 읽어주도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the button so screen readers announce "Close panel" instead of just X.',
        hint_ko:
          '시각적 텍스트 외에 보조기기용 이름을 직접 부여하는 접근성 속성을 입력하세요.',
        hint_en:
          'Provide the accessibility attribute that assigns a spoken label to the icon button.',
        templateCode: `<section>\n  <img src="banner.jpg" alt="Event banner">\n  <button type="button" ${b('aria-label')}="Close panel">X</button>\n</section>`,
        targetCode:
          '<section>\n  <img src="banner.jpg" alt="Event banner">\n  <button type="button" aria-label="Close panel">X</button>\n</section>',
        testCases: [
          { id: 1, input: '', expectedOutput: '[Event banner] [X]' },
        ],
      },
      {
        id: 7,
        step: 7,
        type: 'block',
        kind: 'standard',
        prompt_ko:
          '시각 자료 묶음 안에 동영상 플레이어와 설명 캡션이 함께 담기도록 블록을 조립해보세요.',
        prompt_en:
          'Assemble blocks combining a video player and a caption inside a figure container.',
        hint_ko:
          '그림 컨테이너 내부에 비디오 컨테이너를 먼저 넣고, 그 아래에 캡션 블록을 배치하세요.',
        hint_en:
          'Place the video player container and the figcaption block inside a figure container.',
        targetCode:
          '<figure>\n  <video controls>\n    <source src="lesson.mp4" type="video/mp4">\n  </video>\n  <figcaption>HTML5 Demo</figcaption>\n</figure>',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '[Video Player] HTML5 Demo',
          },
        ],
      },
      {
        id: 8,
        step: 8,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 이미지가 보이지 않는 환경에서도 "Audio wave" 설명을 확인할 수 있도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the image markup so the description Audio wave is available when the image cannot be seen.',
        hint_ko:
          '이미지 로드 실패 시나 스크린 리더 사용 시 읽히는 대체 설명 속성을 입력하세요.',
        hint_en:
          'Add the standard attribute providing alternative text for the image.',
        templateCode: `<figure>\n  <img src="wave.png" ${b('alt')}="Audio wave">\n  <figcaption>Sound track</figcaption>\n</figure>`,
        targetCode:
          '<figure>\n  <img src="wave.png" alt="Audio wave">\n  <figcaption>Sound track</figcaption>\n</figure>',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '[Audio wave] Sound track',
          },
        ],
      },
      {
        id: 9,
        step: 9,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 에피소드 소개 자료가 모든 사용자에게 온전히 제공되도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the episode figure so it works fully for every user.',
        hint_ko:
          '이미지를 볼 수 없는 사용자와 오디오를 직접 조작해야 하는 사용자를 함께 떠올려보세요.',
        hint_en:
          'Think about what every user needs when the image is unavailable and when the audio must be operated.',
        templateCode: `<figure>\n  <img src="cover.png" ${b('alt')}="Cover art">\n  <audio ${b('controls')}>\n    <source src="track.mp3" type="audio/mpeg">\n  </audio>\n  <figcaption>Episode 1</figcaption>\n</figure>`,
        targetCode:
          '<figure>\n  <img src="cover.png" alt="Cover art">\n  <audio controls>\n    <source src="track.mp3" type="audio/mpeg">\n  </audio>\n  <figcaption>Episode 1</figcaption>\n</figure>',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '[Cover art] [Audio Player] Episode 1',
          },
        ],
      },
      {
        id: 10,
        step: 10,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko:
          '[틀린 곳 수정] 오디오 플레이어 요소를 올바른 짝으로 닫아 동작하도록 틀린 곳을 수정해보세요.',
        prompt_en:
          '[Fix Bug] Fix the wrong part so the audio container closes with its matching element name.',
        hint_ko:
          '여는 태그와 닫는 태그가 서로 다른 미디어 종류를 가리키고 있지 않은지 살펴보세요.',
        hint_en:
          'Check whether the closing media tag matches the opening audio element.',
        templateCode:
          '<audio controls>\n  <source src="voice.mp3" type="audio/mpeg">\n</video>',
        targetCode:
          '<audio controls>\n  <source src="voice.mp3" type="audio/mpeg">\n</audio>',
        testCases: [{ id: 1, input: '', expectedOutput: '[Audio Player]' }],
      },
      {
        id: 11,
        step: 11,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko:
          '[틀린 곳 수정] 동영상 화면에 사용자가 직접 누를 수 있는 재생·일시정지 막대를 표시하도록 틀린 곳을 수정해보세요.',
        prompt_en:
          '[Fix Bug] Fix the wrong part so the video player renders a visible playback control bar.',
        hint_ko:
          '사용자가 재생을 조작할 수 있는 막대를 화면에 띄우는 속성이 지정되어 있는지 확인해보세요.',
        hint_en:
          'Check whether the attribute that shows the playback controls on screen is present.',
        templateCode:
          '<video src="guide.mp4" required></video>\n<p>Tutorial clip</p>',
        targetCode:
          '<video src="guide.mp4" controls></video>\n<p>Tutorial clip</p>',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '[Video Player] / Tutorial clip',
          },
        ],
      },
      {
        id: 12,
        step: 12,
        type: 'typing',
        kind: 'one_line',
        prompt_ko:
          '[한 줄 완성] bgm.mp3 파일을 재생 막대와 함께 표시하는 오디오 한 줄을 완성해보세요.',
        prompt_en:
          '[One Line] Complete the line that plays the sound file bgm.mp3 with a visible playback bar.',
        hint_ko:
          '오디오 태그 안에 파일 경로 속성과 조작 막대 속성을 함께 넣고 닫는 태그까지 한 줄로 작성해보세요.',
        hint_en:
          'Combine the audio element, source path attribute, playback bar flag, and closing tag on one line.',
        templateCode: `<main>\n  ${b('<audio src="bgm.mp3" controls></audio>')}\n  <p>Background track</p>\n</main>`,
        targetCode:
          '<main>\n  <audio src="bgm.mp3" controls></audio>\n  <p>Background track</p>\n</main>',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: '[Audio Player] / Background track',
          },
        ],
      },
      {
        id: 13,
        step: 13,
        type: 'typing',
        kind: 'one_line',
        prompt_ko:
          '[한 줄 완성] 화면에는 Pause가 보이고 스크린 리더에는 Pause video로 읽히는 일반 버튼 한 줄을 완성해보세요.',
        prompt_en:
          '[One Line] Complete the clickable control line showing Pause while screen readers announce Pause video.',
        hint_ko:
          '전송하지 않는 버튼 종류 속성과 보조기기용 라벨 속성을 함께 넣어 한 줄로 작성해보세요.',
        hint_en:
          'Include a non-submit button type alongside the spoken accessibility label attribute.',
        templateCode: `<section>\n  <video src="clip.mp4" controls></video>\n  ${b('<button type="button" aria-label="Pause video">Pause</button>')}\n</section>`,
        targetCode:
          '<section>\n  <video src="clip.mp4" controls></video>\n  <button type="button" aria-label="Pause video">Pause</button>\n</section>',
        testCases: [
          { id: 1, input: '', expectedOutput: '[Video Player] [Pause]' },
        ],
      },
      {
        id: 14,
        step: 14,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko:
          '[출력 결과 예측] 다음 멀티미디어와 접근성 버튼 코드의 화면 표시 및 스크린 리더 동작을 골라보세요.',
        prompt_en:
          '[Predict Output] Select how this video and accessible button behave visually and for screen readers.',
        hint_ko:
          '접근성 라벨 속성은 화면 글자를 바꾸지 않고 보조기기 음성 안내에만 활용됩니다.',
        hint_en:
          'An accessibility label provides spoken context for assistive tech without altering visible button text.',
        targetCode:
          '<video src="clip.mp4" controls></video>\n<button type="button" aria-label="Mute sound">Mute</button>',
        choices: [
          '영상·Mute 버튼, 리더 Mute sound',
          '버튼에 Mute sound까지 함께 출력',
          'aria-label 때문에 버튼 클릭 불가',
          '동영상 조작 막대가 기본으로 숨겨짐',
        ],
        correctChoiceIndex: 0,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput:
              '조작 막대가 있는 동영상과 "Mute" 버튼이 보이며, 스크린 리더는 버튼을 "Mute sound"로 읽어줌',
          },
        ],
      },
      {
        id: 15,
        step: 15,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko:
          '[출력 결과 예측] 다음 코드에서 podcast.jpg 파일을 불러오지 못했을 때 화면에 나타나는 결과를 골라보세요.',
        prompt_en:
          '[Predict Output] Select what renders on screen if podcast.jpg fails to load in this figure and audio block.',
        hint_ko:
          '이미지 파일이 깨졌을 때는 대체 텍스트가 대신 표시되며, 캡션과 오디오 플레이어는 정상 표시됩니다.',
        hint_en:
          'When an image fails to load, its alt text appears in place of the image alongside the caption and audio.',
        targetCode:
          '<figure>\n  <img src="podcast.jpg" alt="Studio mic">\n  <figcaption>Host desk</figcaption>\n</figure>\n<audio src="ep1.mp3" controls></audio>',
        choices: [
          '__PREVIEW__:<style>figure{border:none;background:none;padding:0;margin:0 0 6px}</style><figure><div style="display:inline-flex;align-items:center;gap:4px;border:1px solid #cbd5e1;padding:2px 6px;font-size:12px;color:#475569">[x] Studio mic</div><figcaption>Host desk</figcaption></figure><div style="display:inline-flex;align-items:center;gap:8px;background:#f1f5f9;border:1px solid #cbd5e1;border-radius:16px;padding:4px 10px;font-size:11px;color:#334155"><span>&#9654;</span><span>0:00</span><span style="width:60px;height:4px;background:#94a3b8;border-radius:2px;display:inline-block"></span></div>',
          '__PREVIEW__:<p style="color:#94a3b8;font-size:12px">(Nothing rendered)</p>',
          '__PREVIEW__:<style>figure{border:none;background:none;padding:0;margin:0 0 6px}</style><figure><div style="display:inline-flex;align-items:center;gap:4px;border:1px solid #cbd5e1;padding:2px 6px;font-size:12px;color:#475569">[x] podcast.jpg</div><figcaption>Host desk</figcaption></figure><div style="display:inline-flex;align-items:center;gap:8px;background:#f1f5f9;border:1px solid #cbd5e1;border-radius:16px;padding:4px 10px;font-size:11px;color:#334155"><span>&#9654;</span><span>0:00</span><span style="width:60px;height:4px;background:#94a3b8;border-radius:2px;display:inline-block"></span></div>',
          '__PREVIEW__:<div style="display:inline-flex;align-items:center;gap:4px;border:1px solid #cbd5e1;padding:2px 6px;font-size:12px;color:#475569;margin-bottom:6px">[x] Studio mic</div><br><div style="display:inline-flex;align-items:center;gap:8px;background:#f1f5f9;border:1px solid #cbd5e1;border-radius:16px;padding:4px 10px;font-size:11px;color:#334155"><span>&#9654; Host desk</span><span style="width:45px;height:4px;background:#94a3b8;border-radius:2px;display:inline-block"></span></div>',
        ],
        correctChoiceIndex: 0,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput:
              '깨진 이미지 자리에 "Studio mic" 대체 글자가 보이고, 아래에 "Host desk" 캡션과 오디오 플레이어가 표시됨',
          },
        ],
      },
    ],
  }),

  // ==========================================================================
  // Level 20: Full HTML5 Capstone Review (10-Step Finale)
  // ==========================================================================
  mkRound({
    roundNumber: 20,
    title_ko: 'HTML5 시맨틱 웹 전 과정 마스터 종합',
    title_en: 'HTML5 Semantic Web Final Master Review',
    description_ko:
      '문서 골격, 텍스트·목록·표, 사용자 입력 폼, 시맨틱 레이아웃과 멀티미디어·접근성까지 HTML5 전 과정을 최종 점검합니다.',
    description_en:
      'Final HTML5 capstone review covering document structure, lists, tables, forms, layout semantics, media, and accessibility.',
    unlockedBlocks: [],
    questions: [
      {
        id: 1,
        step: 1,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 포트폴리오 HTML5 문서의 기본 골격과 레이아웃이 완성되도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the portfolio HTML5 document skeleton and semantic page layout.',
        hint_ko:
          '문서 구조와 각 레이아웃 구역이 시작과 끝에 맞게 채워지도록 주변 태그와의 관계를 살펴보세요.',
        hint_en:
          'Use document flow and surrounding tags to fill each missing structural tag.',
        templateCode: `${b('<!DOCTYPE html>')}\n<html lang="en">\n  <head>\n    <meta charset="UTF-8">\n    <title>Portfolio</title>\n  </head>\n  <body>\n    <header><h1>Alex Studio</h1></header>\n    ${b('<main>')}\n      <p>Welcome to my site.</p>\n    </main>\n    ${b('<footer>')}<p>2026 Alex</p></footer>\n  </body>\n</html>`,
        targetCode:
          '<!DOCTYPE html>\n<html lang="en">\n  <head>\n    <meta charset="UTF-8">\n    <title>Portfolio</title>\n  </head>\n  <body>\n    <header><h1>Alex Studio</h1></header>\n    <main>\n      <p>Welcome to my site.</p>\n    </main>\n    <footer><p>2026 Alex</p></footer>\n  </body>\n</html>',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: 'Alex Studio / Welcome to my site. / 2026 Alex',
          },
        ],
      },
      {
        id: 2,
        step: 2,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 뉴스 구독 페이지가 올바르게 동작하도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the news subscription page so it works correctly.',
        hint_ko:
          '문맥에 맞는 구역 의미와 입력 양식 제약을 떠올려 비어 있는 부분을 채워보세요.',
        hint_en:
          'Infer each region\'s role and the form constraint from the surrounding context.',
        templateCode: `<header>\n  ${b('<nav>')}<a href="#news">News</a></nav>\n</header>\n<section>\n  ${b('<article>')}<h2>Launch</h2></article>\n</section>\n<form>\n  <input type="email" placeholder="Email" ${b('required')}>\n  <button type="submit">Join</button>\n</form>`,
        targetCode:
          '<header>\n  <nav><a href="#news">News</a></nav>\n</header>\n<section>\n  <article><h2>Launch</h2></article>\n</section>\n<form>\n  <input type="email" placeholder="Email" required>\n  <button type="submit">Join</button>\n</form>',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: 'News / Launch / [Email] [Join]',
          },
        ],
      },
      {
        id: 3,
        step: 3,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 학습 요약 페이지가 올바르게 표시되도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the study summary page so it displays correctly.',
        hint_ko:
          '표와 미디어 영역 주변의 닫는 태그와 구조를 단서로 비어 있는 부분을 추론해보세요.',
        hint_en:
          'Use the surrounding table structure and closing media wrapper tags to infer each missing part.',
        templateCode: `<table>\n  <thead><tr><th ${b('colspan')}="2">Plan</th></tr></thead>\n  <tbody><tr><td>HTML5</td><td>Done</td></tr></tbody>\n</table>\n${b('<figure>')}\n  <audio src="intro.mp3" ${b('controls')}></audio>\n  <figcaption>Course intro</figcaption>\n</figure>`,
        targetCode:
          '<table>\n  <thead><tr><th colspan="2">Plan</th></tr></thead>\n  <tbody><tr><td>HTML5</td><td>Done</td></tr></tbody>\n</table>\n<figure>\n  <audio src="intro.mp3" controls></audio>\n  <figcaption>Course intro</figcaption>\n</figure>',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput:
              'Plan(2 cols) / HTML5 | Done / [Audio Player] Course intro',
          },
        ],
      },
      {
        id: 4,
        step: 4,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko:
          '[틀린 곳 수정] 가로 병합 제목과 본문이 있는 전체 표를 올바른 짝으로 닫아 동작하도록 틀린 곳을 수정해보세요.',
        prompt_en:
          '[Fix Bug] Fix the wrong part so the summary table closes with its matching outer element.',
        hint_ko:
          '표 전체를 감싸는 바깥 요소가 시작한 이름과 동일한 이름으로 마무리되었는지 확인해보세요.',
        hint_en:
          'Check that the outermost container ends with the same element name that opened it.',
        templateCode:
          '<table>\n  <thead><tr><th colspan="2">Summary</th></tr></thead>\n  <tbody><tr><td>HTML5</td><td>Pass</td></tr></tbody>\n</thead>',
        targetCode:
          '<table>\n  <thead><tr><th colspan="2">Summary</th></tr></thead>\n  <tbody><tr><td>HTML5</td><td>Pass</td></tr></tbody>\n</table>',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: 'Summary(2 cols) / HTML5 | Pass',
          },
        ],
      },
      {
        id: 5,
        step: 5,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko:
          '[틀린 곳 수정] 보조 구역의 용어와 설명이 각자의 역할로 표시되도록 틀린 곳을 수정해보세요.',
        prompt_en:
          '[Fix Bug] Fix the wrong part so the term and description render in their matching definition roles.',
        hint_ko:
          '정의 목록 안에서 제목 역할을 하는 용어와 그 아래 들여쓰는 설명의 짝이 바뀌지 않았는지 살펴보세요.',
        hint_en:
          'Check whether the definition term and its description roles were swapped inside the list.',
        templateCode:
          '<aside>\n  <dl>\n    <dd>HTML5</dd>\n    <dt>Web standard</dt>\n  </dl>\n</aside>',
        targetCode:
          '<aside>\n  <dl>\n    <dt>HTML5</dt>\n    <dd>Web standard</dd>\n  </dl>\n</aside>',
        testCases: [
          { id: 1, input: '', expectedOutput: 'HTML5 - Web standard' },
        ],
      },
      {
        id: 6,
        step: 6,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko:
          '[틀린 곳 수정] MP4 영상이 화면과 함께 재생되도록 틀린 곳을 수정해보세요.',
        prompt_en:
          '[Fix Bug] Fix the wrong part so the MP4 file plays with its picture visible.',
        hint_ko:
          '영상 파일을 담고 있는 바깥 플레이어가 화면을 보여줄 수 있는 종류인지 살펴보세요.',
        hint_en:
          'Check whether the outer player element can display picture frames for an MP4 file.',
        templateCode:
          '<audio controls>\n  <source src="talk.mp4" type="video/mp4">\n</audio>',
        targetCode:
          '<video controls>\n  <source src="talk.mp4" type="video/mp4">\n</video>',
        testCases: [
          { id: 1, input: '', expectedOutput: '[Video Player]' },
        ],
      },
      {
        id: 7,
        step: 7,
        type: 'typing',
        kind: 'one_line',
        prompt_ko:
          '[한 줄 완성] 페이지 하단에 저작권 문구 TypingCode 2026을 담은 바닥글 한 줄을 완성해보세요.',
        prompt_en:
          '[One Line] Complete the bottom landmark line containing the copyright text TypingCode 2026.',
        hint_ko:
          '페이지 맨 아래의 맺음말·저작권 정보를 담는 시맨틱 컨테이너로 문구를 감싸보세요.',
        hint_en:
          'Wrap the copyright notice inside the semantic bottom landmark element.',
        templateCode: `<main>\n  <p>Course complete.</p>\n</main>\n${b('<footer>TypingCode 2026</footer>')}`,
        targetCode:
          '<main>\n  <p>Course complete.</p>\n</main>\n<footer>TypingCode 2026</footer>',
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput: 'Course complete. / TypingCode 2026',
          },
        ],
      },
      {
        id: 8,
        step: 8,
        type: 'typing',
        kind: 'one_line',
        prompt_ko:
          '[한 줄 완성] demo.mp4 파일을 재생 막대와 함께 보여주고 스크린 리더에 Demo video로 읽히는 동영상 한 줄을 완성해보세요.',
        prompt_en:
          '[One Line] Complete the video line that plays demo.mp4 with a playback bar and the assistive label Demo video.',
        hint_ko:
          '미디어 경로와 조작 막대 활성화, 보조기기 전용 라벨 속성을 한 요소에 담아보세요.',
        hint_en:
          'Combine source path, native playback bar, and accessibility label on one video line.',
        templateCode: `<section>\n  <h2>Media</h2>\n  ${b('<video src="demo.mp4" controls aria-label="Demo video"></video>')}\n</section>`,
        targetCode:
          '<section>\n  <h2>Media</h2>\n  <video src="demo.mp4" controls aria-label="Demo video"></video>\n</section>',
        testCases: [
          { id: 1, input: '', expectedOutput: 'Media / [Video Player]' },
        ],
      },
      {
        id: 9,
        step: 9,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko:
          '[출력 결과 예측] 다음 HTML5 종합 문서가 브라우저 탭과 본문 화면에 나타내는 구성을 골라보세요.',
        prompt_en:
          '[Predict Output] Select the browser tab and rendered page output of this HTML5 capstone document.',
        hint_ko:
          '문서 설정 영역의 제목은 브라우저 탭으로 가고, 본문 안의 이동 링크와 목록, 바닥글이 차례로 나타납니다.',
        hint_en:
          'The head title configures the browser tab while navigation, list, and footer content render in order.',
        targetCode:
          '<!DOCTYPE html>\n<html lang="en">\n  <head><title>Master</title></head>\n  <body>\n    <header><nav><a href="#top">Home</a></nav></header>\n    <main><ul><li>HTML5</li></ul></main>\n    <footer>Done</footer>\n  </body>\n</html>',
        choices: [
          '__PREVIEW__:<style>header,nav,main,footer{border:none;background:none;padding:0;margin:0}ul{margin:4px 0}</style><div style="background:#e2e8f0;padding:3px 8px;font-size:11px;border-radius:4px 4px 0 0;margin-bottom:6px">Tab: Master</div><header><nav><a href="#top">Home</a></nav></header><main><ul><li>HTML5</li></ul></main><footer>Done</footer>',
          '__PREVIEW__:<style>h1,ul{margin:3px 0}</style><div style="background:#e2e8f0;padding:3px 8px;font-size:11px;border-radius:4px 4px 0 0;margin-bottom:6px">Tab: Untitled</div><h1>Master</h1><a href="#top">Home</a><ul><li>HTML5</li></ul><div>Done</div>',
          '__PREVIEW__:<style>ul{margin:4px 0}</style><div style="background:#e2e8f0;padding:3px 8px;font-size:11px;border-radius:4px 4px 0 0;margin-bottom:6px">Tab: Master</div><ul><li>HTML5</li></ul>',
          '__PREVIEW__:<style>ol{margin:4px 0}</style><div style="background:#e2e8f0;padding:3px 8px;font-size:11px;border-radius:4px 4px 0 0;margin-bottom:6px">Tab: Master</div><a href="#top">Home</a><ol><li>HTML5</li></ol><div>Done</div>',
        ],
        correctChoiceIndex: 0,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput:
              '탭 제목 "Master", 본문에 "Home" 링크와 점 목록 "HTML5", 바닥글 "Done"이 차례로 표시',
          },
        ],
      },
      {
        id: 10,
        step: 10,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko:
          '[출력 결과 예측] 다음 시맨틱 구역과 접근성 폼 코드의 화면 표시 및 동작을 골라보세요.',
        prompt_en:
          '[Predict Output] Select the visual layout and form behavior of this semantic section and accessible form.',
        hint_ko:
          '필수 입력과 이메일 형식 검증이 적용되며, 접근성 라벨은 화면 텍스트를 바꾸지 않고 보조기기에만 전달됩니다.',
        hint_en:
          'Validation rules enforce email format and presence, while aria-label guides screen readers silently.',
        targetCode:
          '<section>\n  <article>\n    <h2>Quiz</h2>\n    <form>\n      <input type="email" placeholder="Email" required>\n      <button type="submit" aria-label="Send form">Send</button>\n    </form>\n  </article>\n  <aside><p>Tip</p></aside>\n</section>',
        choices: [
          '필수 검증, 리더는 Send form 읽기',
          '버튼 글자가 Send form으로 바뀜',
          'required로 입력창이 읽기 전용 잠김',
          'Tip 문단이 브라우저 상단 탭에 표시됨',
        ],
        correctChoiceIndex: 0,
        testCases: [
          {
            id: 1,
            input: '',
            expectedOutput:
              '제목 "Quiz", 이메일 입력창("Email" 안내), "Send" 버튼, 문단 "Tip"이 표시되며 빈칸 제출을 막고 스크린 리더는 버튼을 "Send form"으로 읽음',
          },
        ],
      },
    ],
  }),
];
