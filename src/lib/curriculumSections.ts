export interface LevelItem {
  levelNumber: number;
  title_ko: string;
  title_en: string;
  shortTitle?: string;
  syntaxTags: string[];
  description_ko?: string;
  description_en?: string;
}

export interface LevelSection {
  id: string;
  sectionNumber: number;
  title_ko: string;
  title_en: string;
  levels: LevelItem[];
}

// Python Basic Sections & Levels (14 Sections, 115 Levels)
const PYTHON_BASIC_SECTIONS: LevelSection[] = [
  {
    id: 'py-sec-1',
    sectionNumber: 1,
    title_ko: '기초 출력과 연산',
    title_en: 'Foundations & Output Arithmetic',
    levels: [
      {
        levelNumber: 1,
        title_ko: 'print() 함수와 정수·실수 출력, 덧셈(+)과 뺄셈(-)',
        title_en: 'print(), Int/Float Output & Addition/Subtraction (+, -)',
        shortTitle: 'print() & +/-',
        syntaxTags: ['print()', 'int, float', '+, -'],
      },
      {
        levelNumber: 2,
        title_ko: '곱셈(*), 나눗셈(/)과 소괄호(()) 연산 우선순위',
        title_en: 'Multiplication (*), Division (/) & Parentheses (())',
        shortTitle: 'Mul & Div',
        syntaxTags: ['*, /', '( )'],
      },
      {
        levelNumber: 3,
        title_ko: '몫(//), 나머지(%)와 거듭제곱(**) 연산자',
        title_en: 'Floor Division (//), Modulo (%) & Power (**)',
        shortTitle: 'Div, Mod, Pow',
        syntaxTags: ['//, %', '**'],
      },
      {
        levelNumber: 4,
        title_ko: 'print(a, b) 쉼표(,) 다중 출력과 빈 줄 출력(print())',
        title_en: 'Comma-Separated print(a, b) & Blank Line print()',
        shortTitle: 'Multi print()',
        syntaxTags: ['print(a, b)', 'print()'],
      },
      {
        levelNumber: 5,
        title_ko: '문자열(" ", \' \') 출력과 따옴표 중첩 규칙',
        title_en: 'Strings (" ", \' \') & Nested Quotes Rules',
        shortTitle: 'Strings',
        syntaxTags: ['" ", \' \'', 'Quotes'],
      },
      {
        levelNumber: 6,
        title_ko: '따옴표 수식("3 + 5")과 계산 결과(3 + 5) 나란히 출력하기',
        title_en: 'Printing Formula Strings ("3 + 5") with Computed Results',
        shortTitle: 'Label & Value',
        syntaxTags: ['"a + b ="', 'print("..", val)'],
      },
      {
        levelNumber: 7,
        title_ko: '문자열 이어붙이기(+)와 문자열 반복(*)',
        title_en: 'String Concatenation (+) & String Repetition (*)',
        shortTitle: 'String + / *',
        syntaxTags: ['"a" + "b"', '"*" * 5'],
      },
      {
        levelNumber: 8,
        title_ko: '특수문자 이스케이프 (\\n, \\t, \\", \\\\)',
        title_en: 'Escape Characters (\\n, \\t, \\", \\\\)',
        shortTitle: 'Escape Chars',
        syntaxTags: ['\\n, \\t', '\\", \\\\'],
      },
      {
        levelNumber: 9,
        title_ko: 'print()의 구분자(sep)와 줄 끝(end) 옵션',
        title_en: 'print() Separator (sep) & Line End (end) Options',
        shortTitle: 'sep & end',
        syntaxTags: ['sep="-"', 'end=" "'],
      },
      {
        levelNumber: 10,
        title_ko: '기초 출력과 연산 종합 문제풀이',
        title_en: 'Section 1 Comprehensive Review',
        shortTitle: 'Sec 1 Review',
        syntaxTags: ['Sec 1 Review', 'print() + ops'],
      },
    ],
  },
  {
    id: 'py-sec-2',
    sectionNumber: 2,
    title_ko: '주석, 변수와 사용자 입력',
    title_en: 'Comments, Variables & User Input',
    levels: [
      {
        levelNumber: 11,
        title_ko: '주석(#)으로 메모 남기기와 숫자·문자열 변수 선언(=)',
        title_en: 'Comments (#) & Variable Declaration (=)',
        shortTitle: 'Variables',
        syntaxTags: ['# comment', 'x = 10, s = "py"'],
      },
      {
        levelNumber: 12,
        title_ko: '변수 값 덮어쓰기(재할당)와 변수를 활용한 수식 계산',
        title_en: 'Variable Reassignment & Expressions with Variables',
        shortTitle: 'Reassign',
        syntaxTags: ['x = 20', 'x = x + 1'],
      },
      {
        levelNumber: 13,
        title_ko: '누적 덧셈·뺄셈·곱셈 복합 대입 연산자 (+=, -=, *=)',
        title_en: 'Compound Assignment Operators (+=, -=, *=)',
        shortTitle: 'Compound +=',
        syntaxTags: ['+=, -=', '*='],
      },
      {
        levelNumber: 14,
        title_ko: '나눗셈·몫·나머지 복합 대입 연산자 (/=, //=, %=)와 문자열 +=',
        title_en: 'Division/Modulo Compound Ops (/=, //=, %=) & String +=',
        shortTitle: 'Compound /=',
        syntaxTags: [' /=, //=, %=', 'msg += "!"'],
      },
      {
        levelNumber: 15,
        title_ko: 'input()으로 사용자 문자열 입력받기',
        title_en: 'Reading User String Input with input()',
        shortTitle: 'input()',
        syntaxTags: ['s = input()', 'str input'],
      },
      {
        levelNumber: 16,
        title_ko: 'input("안내 문구") 프롬프트 출력과 입력값 활용하기',
        title_en: 'input("Prompt") Message & Using Input Values',
        shortTitle: 'Input Prompt',
        syntaxTags: ['input("..")', 'prompt input'],
      },
      {
        levelNumber: 17,
        title_ko: '자료형 확인(type())과 정수·실수 형변환 (int(), float())',
        title_en: 'Checking Types with type() & Casting (int(), float())',
        shortTitle: 'Types & Cast',
        syntaxTags: ['type(x)', 'int(), float()'],
      },
      {
        levelNumber: 18,
        title_ko: '숫자를 문자열로 바꾸는 str()과 형변환 결합 출력',
        title_en: 'Converting Numbers to Strings with str()',
        shortTitle: 'str() Cast',
        syntaxTags: ['str(n)', '"Lv." + str(n)'],
      },
      {
        levelNumber: 19,
        title_ko: '다중 변수 할당(a, b = 1, 2), 값 교환(Swap)과 input().split()',
        title_en: 'Multiple Assignment, Swap (a, b = b, a) & input().split()',
        shortTitle: 'Swap & split()',
        syntaxTags: ['a, b = b, a', 'input().split()'],
      },
      {
        levelNumber: 20,
        title_ko: '변수·자료형·입력 종합 문제풀이',
        title_en: 'Section 2 Comprehensive Review',
        shortTitle: 'Sec 2 Review',
        syntaxTags: ['Sec 2 Review', 'var / input()'],
      },
    ],
  },
  {
    id: 'py-sec-3',
    sectionNumber: 3,
    title_ko: '불리언, 논리 연산과 조건문 기초',
    title_en: 'Booleans, Logical Ops & Conditionals Basics',
    levels: [
      {
        levelNumber: 21,
        title_ko: '불리언(True, False)과 같음·다름 비교 연산자 (==, !=)',
        title_en: 'Booleans (True, False) & Equality Operators (==, !=)',
        shortTitle: 'Booleans',
        syntaxTags: ['True, False', '==, !='],
      },
      {
        levelNumber: 22,
        title_ko: '크기 비교 연산자 (>, <, >=, <=)와 연쇄 비교 (a <= x <= b)',
        title_en: 'Relational Operators (>, <, >=, <=) & Chained Comparisons',
        shortTitle: 'Comparisons',
        syntaxTags: ['>, <, >=, <=', 'a <= x <= b'],
      },
      {
        levelNumber: 23,
        title_ko: 'bool() 형변환과 참·거짓(True, False) 판별',
        title_en: 'bool() Casting & True, False Evaluation',
        shortTitle: 'bool() Cast',
        syntaxTags: ['bool(x)', '0, "" vs 1, "py"'],
      },
      {
        levelNumber: 24,
        title_ko: '논리 연산자 and(동시 만족)와 or(하나 이상 만족)',
        title_en: 'Logical Operators and & or',
        shortTitle: 'and / or',
        syntaxTags: ['and', 'or'],
      },
      {
        levelNumber: 25,
        title_ko: '논리 반전 not과 복합 논리식 읽기',
        title_en: 'Logical Negation not & Compound Logical Expressions',
        shortTitle: 'not Logic',
        syntaxTags: ['not', 'not / and / or'],
      },
      {
        levelNumber: 26,
        title_ko: 'if 단일 조건문과 들여쓰기(4칸) 규칙',
        title_en: 'Single if Statements & 4-Space Indentation',
        shortTitle: 'if Statement',
        syntaxTags: ['if cond:', '4-space indent'],
      },
      {
        levelNumber: 27,
        title_ko: 'if - else 양방향 조건 분기',
        title_en: 'if - else Two-Way Branching',
        shortTitle: 'if / else',
        syntaxTags: ['if ... else:', 'two-way'],
      },
      {
        levelNumber: 28,
        title_ko: 'if - elif - else 다중 조건 분기',
        title_en: 'if - elif - else Multi-Way Branching',
        shortTitle: 'if / elif',
        syntaxTags: ['elif cond:', 'multi-way'],
      },
      {
        levelNumber: 29,
        title_ko: '중첩 if문(Nested if)과 pass 키워드',
        title_en: 'Nested if Statements & pass Keyword',
        shortTitle: 'Nested if',
        syntaxTags: ['nested if', 'pass'],
      },
      {
        levelNumber: 30,
        title_ko: '불리언과 조건문 기초 종합 문제풀이',
        title_en: 'Section 3 Comprehensive Review',
        shortTitle: 'Sec 3 Review',
        syntaxTags: ['Sec 3 Review', 'if / elif / else'],
      },
    ],
  },
  {
    id: 'py-sec-4',
    sectionNumber: 4,
    title_ko: '반복문과 흐름 제어 기초',
    title_en: 'Loops & Control Flow Basics',
    levels: [
      {
        levelNumber: 31,
        title_ko: 'for 반복문과 range(끝) 기본 반복 (0 ~ n-1)',
        title_en: 'for Loops & Basic range(stop) (0 to n-1)',
        shortTitle: 'for & range()',
        syntaxTags: ['for i in range(n):', '0 ~ n-1'],
      },
      {
        levelNumber: 32,
        title_ko: 'range(시작, 끝) 구간 반복과 range(시작, 끝, 간격)',
        title_en: 'range(start, stop) & range(start, stop, step)',
        shortTitle: 'range(a, b)',
        syntaxTags: ['range(a, b)', 'range(a, b, step)'],
      },
      {
        levelNumber: 33,
        title_ko: 'range() 음수 간격(-1)을 활용한 역순 카운트다운',
        title_en: 'Reverse Countdown with Negative Step range(n, 0, -1)',
        shortTitle: 'Countdown',
        syntaxTags: ['range(n, 0, -1)', 'step -1'],
      },
      {
        levelNumber: 34,
        title_ko: 'for 반복문과 누적 합계(+=)·누적 곱(*=) 패턴',
        title_en: 'for Loops with Sum (+=) & Product (*=) Accumulators',
        shortTitle: 'Loop Sum',
        syntaxTags: ['total += i', 'prod *= i'],
      },
      {
        levelNumber: 35,
        title_ko: '반복문 안의 if 조건 판별과 개수 세기(count += 1)',
        title_en: 'Conditional Filtering & Counting (count += 1) in Loops',
        shortTitle: 'for + if',
        syntaxTags: ['for + if', 'count += 1'],
      },
      {
        levelNumber: 36,
        title_ko: 'while 조건 반복문과 증감 변수 제어',
        title_en: 'while Conditional Loops & Step Variable Control',
        shortTitle: 'while Loop',
        syntaxTags: ['while cond:', 'step += 1'],
      },
      {
        levelNumber: 37,
        title_ko: 'break로 반복 즉시 종료하기와 while True: 무한 루프 패턴',
        title_en: 'Exiting Loops with break & while True: Pattern',
        shortTitle: 'break Loop',
        syntaxTags: ['break', 'while True:'],
      },
      {
        levelNumber: 38,
        title_ko: 'continue로 특정 조건 건너뛰기',
        title_en: 'Skipping Iterations with continue',
        shortTitle: 'continue',
        syntaxTags: ['continue', 'skip step'],
      },
      {
        levelNumber: 39,
        title_ko: '중첩 for 반복문과 2차원 출력',
        title_en: 'Nested for Loops & 2D Output',
        shortTitle: 'Nested for',
        syntaxTags: ['for ... for', 'end="" + print()'],
      },
      {
        levelNumber: 40,
        title_ko: '반복문과 흐름 제어 기초 종합 문제풀이',
        title_en: 'Section 4 Comprehensive Review',
        shortTitle: 'Sec 4 Review',
        syntaxTags: ['Sec 4 Review', 'for / while'],
      },
    ],
  },
  {
    id: 'py-sec-5',
    sectionNumber: 5,
    title_ko: '리스트(List) 필수 기초',
    title_en: 'Essential List Foundations',
    levels: [
      {
        levelNumber: 41,
        title_ko: '리스트 생성([ ]), 길이(len())와 양수·음수 인덱싱 (nums[0], nums[-1])',
        title_en: 'List Creation ([ ]), len() & Positive/Negative Indexing',
        shortTitle: 'List Basics',
        syntaxTags: ['[a, b, c]', 'len(), nums[0], nums[-1]'],
      },
      {
        levelNumber: 42,
        title_ko: '리스트 요소 값 변경(nums[i] = v)과 del 키워드 삭제',
        title_en: 'Updating List Elements (nums[i] = v) & Deleting with del',
        shortTitle: 'List Edit',
        syntaxTags: ['nums[i] = v', 'del nums[i]'],
      },
      {
        levelNumber: 43,
        title_ko: '리스트 슬라이싱 (nums[a:b], nums[:b], nums[a:])',
        title_en: 'List Slicing (nums[a:b], nums[:b], nums[a:])',
        shortTitle: 'List Slicing',
        syntaxTags: ['nums[a:b]', 'nums[::-1]'],
      },
      {
        levelNumber: 44,
        title_ko: '리스트 연결(+)과 반복(*)',
        title_en: 'List Concatenation (+) & Repetition (*)',
        shortTitle: 'List + / *',
        syntaxTags: ['a + b', 'a * n'],
      },
      {
        levelNumber: 45,
        title_ko: '리스트 요소 추가(.append())와 끝 요소 꺼내기(.pop())',
        title_en: 'Adding with .append() & Removing with .pop()',
        shortTitle: 'append / pop',
        syntaxTags: ['.append(x)', '.pop()'],
      },
      {
        levelNumber: 46,
        title_ko: '리스트 포함 검사(in, not in)와 for x in nums: 순회',
        title_en: 'List Membership (in, not in) & for x in nums: Iteration',
        shortTitle: 'List Loop',
        syntaxTags: ['in, not in', 'for x in nums:'],
      },
      {
        levelNumber: 47,
        title_ko: '반복문과 .append()로 조건에 맞는 새 리스트 만들기',
        title_en: 'Building Filtered Lists with Loops & .append()',
        shortTitle: 'Filter List',
        syntaxTags: ['for + .append()', 'filter'],
      },
      {
        levelNumber: 48,
        title_ko: '숫자 리스트 필수 집계(sum(), max(), min())와 기본 정렬(.sort())',
        title_en: 'List Aggregations (sum, max, min) & In-Place .sort()',
        shortTitle: 'sum / sort',
        syntaxTags: ['sum, max, min', '.sort()'],
      },
      {
        levelNumber: 49,
        title_ko: '리스트 필수 기초 종합 문제풀이',
        title_en: 'Section 5 Comprehensive Review',
        shortTitle: 'Sec 5 Review',
        syntaxTags: ['Sec 5 Review', 'list basics'],
      },
    ],
  },
  {
    id: 'py-sec-6',
    sectionNumber: 6,
    title_ko: '문자열(String) 필수 기초',
    title_en: 'Essential String Foundations',
    levels: [
      {
        levelNumber: 50,
        title_ko: '여러 줄 문자열("""...""")과 문자열 길이(len())',
        title_en: 'Multi-line Strings ("""...""") & String Length (len())',
        shortTitle: 'Multiline str',
        syntaxTags: ['"""..."""', 'len(s)'],
      },
      {
        levelNumber: 51,
        title_ko: '문자열 양수·음수 인덱싱(s[0], s[-1])과 불변성(수정 불가)',
        title_en: 'String Indexing (s[0], s[-1]) & Immutability',
        shortTitle: 'String Index',
        syntaxTags: ['s[0], s[-1]', 'immutable'],
      },
      {
        levelNumber: 52,
        title_ko: '문자열 기본 슬라이싱 (s[a:b], s[:b], s[a:])',
        title_en: 'Basic String Slicing (s[a:b], s[:b], s[a:])',
        shortTitle: 'String Slice',
        syntaxTags: ['s[a:b]', 's[:b], s[a:]'],
      },
      {
        levelNumber: 53,
        title_ko: '문자열 포함 연산자(in, not in)와 for ch in s: 한 글자씩 순회',
        title_en: 'String Membership (in, not in) & for ch in s: Iteration',
        shortTitle: 'String Loop',
        syntaxTags: ['"a" in s', 'for ch in s:'],
      },
      {
        levelNumber: 54,
        title_ko: 'f-string (f"{변수}", f"{수식}") 기본 문자열 포맷팅',
        title_en: 'Basic f-string Formatting (f"{var}", f"{expr}")',
        shortTitle: 'f-string',
        syntaxTags: ['f"{var}"', 'f"{a + b}"'],
      },
      {
        levelNumber: 55,
        title_ko: '문자열 공백 제거(.strip())와 특정 글자 치환(.replace())',
        title_en: 'String Trimming (.strip()) & Replacement (.replace())',
        shortTitle: 'strip / replace',
        syntaxTags: ['.strip()', '.replace(old, new)'],
      },
      {
        levelNumber: 56,
        title_ko: '문자열을 쪼개어 리스트로 만드는 .split()과 분리된 리스트 활용',
        title_en: 'Splitting Strings into Lists with .split()',
        shortTitle: 'split()',
        syntaxTags: ['.split()', '.split(",")'],
      },
      {
        levelNumber: 57,
        title_ko: '문자열 필수 기초 종합 문제풀이',
        title_en: 'Section 6 Comprehensive Review',
        shortTitle: 'Sec 6 Review',
        syntaxTags: ['Sec 6 Review', 'str basics'],
      },
    ],
  },
  {
    id: 'py-sec-7',
    sectionNumber: 7,
    title_ko: '튜플·None·딕셔너리·집합 필수 기초',
    title_en: 'Tuples, None, Dictionaries & Sets Foundations',
    levels: [
      {
        levelNumber: 58,
        title_ko: '튜플(tuple) 생성, 인덱싱과 튜플 언패킹',
        title_en: 'Tuple Creation, Indexing & Tuple Unpacking',
        shortTitle: 'tuple',
        syntaxTags: ['(a, b), (a,)', 'x, y = pt'],
      },
      {
        levelNumber: 59,
        title_ko: '빈 값 None 자료형과 is None, is not None 판별',
        title_en: 'The None Type & is None / is not None Checks',
        shortTitle: 'None Type',
        syntaxTags: ['None', 'is None, is not None'],
      },
      {
        levelNumber: 60,
        title_ko: '딕셔너리(dict) 생성과 키(d[key])로 값 조회하기',
        title_en: 'Dictionary Creation & Key Lookup (d[key])',
        shortTitle: 'dict Basics',
        syntaxTags: ['{"k": v}', 'd["k"]'],
      },
      {
        levelNumber: 61,
        title_ko: '딕셔너리 쌍 추가·수정(d[k] = v), 삭제(del)와 키 확인(in)',
        title_en: 'Dictionary Insert/Update (d[k] = v), del & Key Check (in)',
        shortTitle: 'dict Edit',
        syntaxTags: ['d[k] = v', 'del d[k], k in d'],
      },
      {
        levelNumber: 62,
        title_ko: '딕셔너리 키 순회와 for k, v in d.items(): 쌍 순회',
        title_en: 'Dictionary Key Loop & for k, v in d.items(): Iteration',
        shortTitle: 'dict Loop',
        syntaxTags: ['for k in d:', 'd.items()'],
      },
      {
        levelNumber: 63,
        title_ko: '집합(set) 생성, 중복 제거와 요소 추가(.add())',
        title_en: 'Sets (set), Deduplication & Adding Elements (.add())',
        shortTitle: 'set Basics',
        syntaxTags: ['set(), {1, 2}', '.add(x)'],
      },
      {
        levelNumber: 64,
        title_ko: '필수 자료구조 상호 형변환 (list(), tuple(), set())',
        title_en: 'Collection Type Casting (list(), tuple(), set())',
        shortTitle: 'Type Convert',
        syntaxTags: ['list(), tuple()', 'set()'],
      },
      {
        levelNumber: 65,
        title_ko: '튜플·None·딕셔너리·집합 기초 종합 문제풀이',
        title_en: 'Section 7 Comprehensive Review',
        shortTitle: 'Sec 7 Review',
        syntaxTags: ['Sec 7 Review', 'tuple / dict / set'],
      },
    ],
  },
  {
    id: 'py-sec-8',
    sectionNumber: 8,
    title_ko: '함수(def) 필수 기초',
    title_en: 'Essential Functions (def) Foundations',
    levels: [
      {
        levelNumber: 66,
        title_ko: '매개변수 없는 함수 정의(def)와 함수 호출 기초',
        title_en: 'Defining & Calling Parameterless Functions (def)',
        shortTitle: 'def Function',
        syntaxTags: ['def fn():', 'fn()'],
      },
      {
        levelNumber: 67,
        title_ko: '매개변수(Parameter)가 있는 함수 정의와 인자 전달',
        title_en: 'Functions with Parameters & Passing Arguments',
        shortTitle: 'Parameters',
        syntaxTags: ['def fn(a, b):', 'args'],
      },
      {
        levelNumber: 68,
        title_ko: 'return으로 결과값 반환하기 (print와 return의 차이)',
        title_en: 'Returning Values with return (print vs return)',
        shortTitle: 'return Value',
        syntaxTags: ['return val', 'print vs return'],
      },
      {
        levelNumber: 69,
        title_ko: '다중 값 반환(return a, b) 언패킹과 조건부 조기 return',
        title_en: 'Multiple Return Unpacking & Early Conditional return',
        shortTitle: 'Multi return',
        syntaxTags: ['return a, b', 'early return'],
      },
      {
        levelNumber: 70,
        title_ko: '기본값 매개변수(b=1)와 키워드 인자 호출(fn(a=1, b=2))',
        title_en: 'Default Parameters (b=1) & Keyword Arguments',
        shortTitle: 'Default Args',
        syntaxTags: ['def fn(a, b=1):', 'keyword args'],
      },
      {
        levelNumber: 71,
        title_ko: '지역변수(Local)의 유효 범위와 global 전역변수 기초',
        title_en: 'Local Variable Scope & global Keyword Basics',
        shortTitle: 'Scope / global',
        syntaxTags: ['local / global', 'scope'],
      },
      {
        levelNumber: 72,
        title_ko: '함수(def) 필수 기초 종합 문제풀이',
        title_en: 'Section 8 Comprehensive Review',
        shortTitle: 'Sec 8 Review',
        syntaxTags: ['Sec 8 Review', 'def / return'],
      },
    ],
  },
  {
    id: 'py-sec-9',
    sectionNumber: 9,
    title_ko: '클래스(class)와 객체 필수 기초',
    title_en: 'Classes (class) & Objects Foundations',
    levels: [
      {
        levelNumber: 73,
        title_ko: '클래스(class) 정의와 인스턴스 객체 생성 첫걸음',
        title_en: 'Defining Classes (class) & Creating Instances',
        shortTitle: 'class Basics',
        syntaxTags: ['class Dog:', 'd = Dog(), self'],
      },
      {
        levelNumber: 74,
        title_ko: '생성자 __init__과 self로 초기 속성 설정하기',
        title_en: 'Initializer __init__ & Setting self Attributes',
        shortTitle: '__init__ & self',
        syntaxTags: ['def __init__(self):', 'self.name = name'],
      },
      {
        levelNumber: 75,
        title_ko: '인스턴스 메서드로 self 속성값 변경하고 출력하기',
        title_en: 'Mutating & Printing self Attributes in Methods',
        shortTitle: 'Methods',
        syntaxTags: ['self.hp += 10', 'd.method()'],
      },
      {
        levelNumber: 76,
        title_ko: '값을 반환(return)하는 메서드와 다중 인스턴스 독립 상태 비교',
        title_en: 'Methods Returning Values & Independent Instances',
        shortTitle: 'Instances',
        syntaxTags: ['return self.x', 'instances'],
      },
      {
        levelNumber: 77,
        title_ko: '리스트·딕셔너리 속성을 가진 클래스 다루기',
        title_en: 'Classes with List & Dictionary Attributes',
        shortTitle: 'Class + List',
        syntaxTags: ['self.items = []', 'class + list/dict'],
      },
      {
        levelNumber: 78,
        title_ko: '클래스와 객체 필수 기초 종합 문제풀이',
        title_en: 'Section 9 Comprehensive Review',
        shortTitle: 'Sec 9 Review',
        syntaxTags: ['Sec 9 Review', 'class / __init__'],
      },
    ],
  },
  {
    id: 'py-sec-10',
    sectionNumber: 10,
    title_ko: '예외 처리(try - except) 필수 기초',
    title_en: 'Exception Handling (try - except) Foundations',
    levels: [
      {
        levelNumber: 79,
        title_ko: '런타임 에러의 이해와 try - except 기본 구조',
        title_en: 'Understanding Runtime Errors & Basic try - except',
        shortTitle: 'try / except',
        syntaxTags: ['try:', 'except:'],
      },
      {
        levelNumber: 80,
        title_ko: '수치·변환 에러 잡기 (ValueError, ZeroDivisionError)',
        title_en: 'Catching ValueError & ZeroDivisionError',
        shortTitle: 'Value Errors',
        syntaxTags: ['ValueError', 'ZeroDivisionError'],
      },
      {
        levelNumber: 81,
        title_ko: '컬렉션·타입 에러 잡기 (IndexError, KeyError, TypeError)',
        title_en: 'Catching IndexError, KeyError & TypeError',
        shortTitle: 'Index Errors',
        syntaxTags: ['IndexError, KeyError', 'TypeError'],
      },
      {
        levelNumber: 82,
        title_ko: '반복문(while)·함수(def)·클래스와 안전한 예외 처리 패턴',
        title_en: 'Safe Exception Patterns with Loops, Functions & Classes',
        shortTitle: 'Safe Try Loop',
        syntaxTags: ['for/while + try', 'safe return'],
      },
      {
        levelNumber: 83,
        title_ko: '예외 처리 기초 & 핵심 개념 기초편(Part 1) 완주 종합',
        title_en: 'Section 10 & Part 1 Core Foundations Master Review',
        shortTitle: 'Sec 10 Review',
        syntaxTags: ['Sec 10 Review', 'Part 1 Master'],
      },
    ],
  },
  {
    id: 'py-sec-11',
    sectionNumber: 11,
    title_ko: '[반복·확장 1] 컬렉션 심화, 복사와 컴프리헨션',
    title_en: '[Review & Expand 1] Extended Collections, Copying & Comprehensions',
    levels: [
      {
        levelNumber: 84,
        title_ko: '2차원 리스트(grid[r][c]) 인덱싱과 중첩 for문 행·열 집계',
        title_en: '2D Lists (grid[r][c]) & Nested Loop Row/Column Aggregations',
        shortTitle: '2D List',
        syntaxTags: ['grid[r][c]', '2D loop'],
      },
      {
        levelNumber: 85,
        title_ko: '복합 중첩 자료구조 (가변 2차원 리스트, 리스트+튜플·딕셔너리)',
        title_en: 'Nested Collections (Jagged Lists, Lists of Tuples & Dicts)',
        shortTitle: 'Nested Data',
        syntaxTags: ['nested list/dict', 'tuple + list'],
      },
      {
        levelNumber: 86,
        title_ko: '리스트 원하는 위치 삽입(.insert())과 값 찾아 삭제(.remove())',
        title_en: 'List Insertion (.insert()) & Value Removal (.remove())',
        shortTitle: 'insert / remove',
        syntaxTags: ['.insert(i, x)', '.remove(x)'],
      },
      {
        levelNumber: 87,
        title_ko: '리스트 확장(.extend()), 비우기(.clear())와 사본 복사(.copy(), [:])',
        title_en: 'List .extend(), .clear() & Shallow Copy (.copy(), [:])',
        shortTitle: 'List copy()',
        syntaxTags: ['.extend(), .clear()', '.copy(), a[:]'],
      },
      {
        levelNumber: 88,
        title_ko: '리스트 탐색(.index(), .count()), 뒤집기(.reverse())와 sorted() 사본 정렬',
        title_en: 'List .index(), .count(), .reverse() & sorted() Copy Sorting',
        shortTitle: 'sorted / index',
        syntaxTags: ['.index(), .count()', '.reverse(), sorted()'],
      },
      {
        levelNumber: 89,
        title_ko: '딕셔너리 안전 조회(.get()), 뷰 메서드(.keys(), .values())와 .pop(), .update()',
        title_en: 'Dictionary .get(), .keys(), .values(), .pop() & .update()',
        shortTitle: 'dict.get()',
        syntaxTags: ['.get(k, def)', '.keys(), .values(), .update()'],
      },
      {
        levelNumber: 90,
        title_ko: '집합 연산자(& 교집합, | 합집합, - 차집합)와 안전 삭제(.discard())',
        title_en: 'Set Operators (&, |, -) & Safe .discard()',
        shortTitle: 'Set Ops',
        syntaxTags: ['&, |, -', '.discard(x)'],
      },
      {
        levelNumber: 91,
        title_ko: '한 줄 조건 표현식 (삼항 연산자 참값 if 조건 else 거짓값)',
        title_en: 'Inline Conditional Expressions (Ternary Operator)',
        shortTitle: 'Ternary if',
        syntaxTags: ['a if cond else b', 'ternary'],
      },
      {
        levelNumber: 92,
        title_ko: '리스트 컴프리헨션 기본 ([식 for 변수 in 시퀀스])',
        title_en: 'Basic List Comprehensions ([expr for x in seq])',
        shortTitle: 'List Comp',
        syntaxTags: ['[x*2 for x in seq]', 'comprehension'],
      },
      {
        levelNumber: 93,
        title_ko: '조건부 리스트 컴프리헨션([식 for 변수 in 시퀀스 if 조건])과 딕셔너리 컴프리헨션 기초',
        title_en: 'Conditional List Comprehensions & Dict Comprehensions Basics',
        shortTitle: 'Cond Comp',
        syntaxTags: ['[x for x in s if c]', '{k: v for ...}'],
      },
      {
        levelNumber: 94,
        title_ko: '컬렉션 심화 & 컴프리헨션 누적 복습 종합',
        title_en: 'Section 11 Comprehensive Spiral Review',
        shortTitle: 'Sec 11 Review',
        syntaxTags: ['Sec 11 Review', 'Spiral Review'],
      },
    ],
  },
  {
    id: 'py-sec-12',
    sectionNumber: 12,
    title_ko: '[반복·확장 2] 문자열 심화 메서드와 서식',
    title_en: '[Review & Expand 2] Extended String Methods & Formatting',
    levels: [
      {
        levelNumber: 95,
        title_ko: '대소문자 변환 메서드 (.upper(), .lower(), .capitalize())',
        title_en: 'Case Conversion Methods (.upper(), .lower(), .capitalize())',
        shortTitle: 'Case Methods',
        syntaxTags: ['.upper(), .lower()', '.capitalize(), .title()'],
      },
      {
        levelNumber: 96,
        title_ko: '문자열 리스트를 하나로 묶는 "구분자".join()과 .split() 결합',
        title_en: 'Joining String Lists with "sep".join() & .split()',
        shortTitle: 'join & split',
        syntaxTags: ['"-".join(list)', 'split & join'],
      },
      {
        levelNumber: 97,
        title_ko: '문자열 위치·개수 탐색(.find(), .count())과 방향별 공백 제거(.lstrip(), .rstrip())',
        title_en: 'String .find(), .count() & Directional Stripping (.lstrip(), .rstrip())',
        shortTitle: 'find & strip',
        syntaxTags: ['.find(), .count()', '.lstrip(), .rstrip()'],
      },
      {
        levelNumber: 98,
        title_ko: '접두·접미사 검사(.startswith(), .endswith())와 문자 종류 판별(.isdigit(), .isalpha())',
        title_en: 'Prefix/Suffix (.startswith, .endswith) & Character Checks (.isdigit, .isalpha)',
        shortTitle: 'String Checks',
        syntaxTags: ['.startswith(), .endswith()', '.isdigit(), .isalpha()'],
      },
      {
        levelNumber: 99,
        title_ko: 'f-string 세부 서식 지정자 (:.2f 소수점, :, 천 단위 콤마)',
        title_en: 'f-string Format Specifiers (:.2f, :, & :03d)',
        shortTitle: 'Format Spec',
        syntaxTags: ['f"{x:.2f}"', 'f"{n:,}", f"{n:03d}"'],
      },
      {
        levelNumber: 100,
        title_ko: '간격·역순 슬라이싱(s[::2], s[::-1])과 아스키 문자 코드(ord(), chr())',
        title_en: 'Step/Reverse Slicing (s[::2], s[::-1]) & Character Codes (ord, chr)',
        shortTitle: 'Step Slice',
        syntaxTags: ['s[::2], s[::-1]', 'ord(), chr()'],
      },
      {
        levelNumber: 101,
        title_ko: '문자열 심화 기능 & 누적 복습 종합 문제풀이',
        title_en: 'Section 12 Comprehensive Spiral Review',
        shortTitle: 'Sec 12 Review',
        syntaxTags: ['Sec 12 Review', 'Spiral Review'],
      },
    ],
  },
  {
    id: 'py-sec-13',
    sectionNumber: 13,
    title_ko: '[반복·확장 3] 실용 내장 함수, lambda와 표준 모듈',
    title_en: '[Review & Expand 3] Practical Built-ins, lambda & Standard Modules',
    levels: [
      {
        levelNumber: 102,
        title_ko: '수치 내장 함수 (abs(), round(), divmod())',
        title_en: 'Numeric Built-in Functions (abs(), round(), divmod())',
        shortTitle: 'Math Builtins',
        syntaxTags: ['abs(), round()', 'divmod(a, b)'],
      },
      {
        levelNumber: 103,
        title_ko: 'map() 일괄 변환과 map(int, input().split()) 실전 패턴',
        title_en: 'Batch Mapping with map() & map(int, input().split())',
        shortTitle: 'map()',
        syntaxTags: ['map(int, ...)', 'list(map(...))'],
      },
      {
        levelNumber: 104,
        title_ko: '인덱스와 값을 함께 꺼내는 enumerate() 순회',
        title_en: 'Indexed Iteration with enumerate()',
        shortTitle: 'enumerate()',
        syntaxTags: ['enumerate(seq)', 'enumerate(seq, 1)'],
      },
      {
        levelNumber: 105,
        title_ko: '병렬 묶기 zip(), dict(zip())과 역순 순회 reversed()',
        title_en: 'Parallel Pairing zip(), dict(zip()) & reversed()',
        shortTitle: 'zip()',
        syntaxTags: ['zip(), dict(zip())', 'reversed()'],
      },
      {
        levelNumber: 106,
        title_ko: '논리 일괄 검사(all(), any())와 자료형 확인(isinstance())',
        title_en: 'Logical Quantifiers (all(), any()) & isinstance()',
        shortTitle: 'all / any',
        syntaxTags: ['all(), any()', 'isinstance(x, T)'],
      },
      {
        levelNumber: 107,
        title_ko: '가변 인자(*args, **kwargs)와 익명 함수 lambda 정렬(key=lambda)',
        title_en: 'Variadic (*args, **kwargs) & lambda Key Sorting',
        shortTitle: '*args & lambda',
        syntaxTags: ['*args, **kwargs', 'sorted(..., key=lambda)'],
      },
      {
        levelNumber: 108,
        title_ko: '표준 수학 모듈 import math 기초 (math.sqrt(), math.ceil(), math.floor())',
        title_en: 'Standard math Module Basics (sqrt, ceil, floor, gcd)',
        shortTitle: 'import math',
        syntaxTags: ['import math', 'sqrt, ceil, floor'],
      },
      {
        levelNumber: 109,
        title_ko: '실용 내장 함수·모듈 & 함수 확장 누적 복습 종합',
        title_en: 'Section 13 Comprehensive Spiral Review',
        shortTitle: 'Sec 13 Review',
        syntaxTags: ['Sec 13 Review', 'Spiral Review'],
      },
    ],
  },
  {
    id: 'py-sec-14',
    sectionNumber: 14,
    title_ko: '[반복·확장 4] 클래스 상속·예외 확장과 파이널 마스터',
    title_en: '[Review & Expand 4] Class Inheritance, Exception Extensions & Final Master',
    levels: [
      {
        levelNumber: 110,
        title_ko: '객체 문자열 표현(__str__)과 매직 메서드 기초',
        title_en: 'Object String Representation (__str__) & Magic Methods',
        shortTitle: '__str__',
        syntaxTags: ['def __str__(self):', 'print(obj)'],
      },
      {
        levelNumber: 111,
        title_ko: '클래스 상속(class Child(Parent):), 메서드 오버라이딩과 super().__init__()',
        title_en: 'Class Inheritance, Method Overriding & super().__init__()',
        shortTitle: 'Inheritance',
        syntaxTags: ['class Child(Parent):', 'super().__init__()'],
      },
      {
        levelNumber: 112,
        title_ko: 'try - except - else - finally 완전한 흐름과 에러 객체(as e)',
        title_en: 'Full try-except-else-finally Flow & Exception Object (as e)',
        shortTitle: 'else / finally',
        syntaxTags: ['else:, finally:', 'except ... as e:'],
      },
      {
        levelNumber: 113,
        title_ko: 'raise로 직접 예외 발생시키기와 클래스·함수 입력 검증',
        title_en: 'Raising Exceptions with raise & Input Validation',
        shortTitle: 'raise Error',
        syntaxTags: ['raise ValueError()', 'validation'],
      },
      {
        levelNumber: 114,
        title_ko: '객체 리스트와 컴프리헨션·lambda 정렬·예외 통합 실습',
        title_en: 'Object Lists with Comprehensions, lambda Sort & Exceptions',
        shortTitle: 'OOP + lambda',
        syntaxTags: ['sorted(objs, key)', 'all-in-one'],
      },
      {
        levelNumber: 115,
        title_ko: '파이썬 베이직 전 과정(Part 1 + Part 2) 마스터 종합',
        title_en: 'Python Basic Complete (Part 1 + Part 2) Final Master Review',
        shortTitle: 'Final Master',
        syntaxTags: ['Final Master', 'Part 1 + Part 2'],
      },
    ],
  },
];

// Visual Basic Sections & Levels
const VB_BASIC_SECTIONS: LevelSection[] = [
  {
    id: 'vb-sec-1',
    sectionNumber: 1,
    title_ko: '기초 문법과 변수 선언',
    title_en: 'Syntax & Variable Declaration',
    levels: [
      {
        levelNumber: 1,
        title_ko: 'Console.WriteLine()과 기본 출력',
        title_en: 'Console.WriteLine() Basics',
        syntaxTags: ['Console.WriteLine()', 'basic output'],
      },
      {
        levelNumber: 2,
        title_ko: 'Dim 키워드와 정수형(Integer) 변수',
        title_en: 'Dim & Integer Variables',
        syntaxTags: ['Dim', 'As Integer', 'init'],
      },
      {
        levelNumber: 3,
        title_ko: '문자열(String)과 문자열 결합(&)',
        title_en: 'String & Ampersand (&) Operator',
        syntaxTags: ['As String', 'concat &'],
      },
      {
        levelNumber: 4,
        title_ko: '실수형(Double)과 사칙연산',
        title_en: 'Double & Arithmetic Operators',
        syntaxTags: ['As Double', '+', '-', '*', '/'],
      },
      {
        levelNumber: 5,
        title_ko: '기본 변수 제어 종합 실습',
        title_en: 'Variables Comprehensive Practice',
        syntaxTags: ['Dim', 'Console.ReadLine()'],
      },
    ],
  },
  {
    id: 'vb-sec-2',
    sectionNumber: 2,
    title_ko: '조건 분기와 반복 루프',
    title_en: 'Conditionals & Loop Structures',
    levels: [
      {
        levelNumber: 6,
        title_ko: 'If...Then...Else 조건 분기',
        title_en: 'If...Then...Else Control',
        syntaxTags: ['If...Then', 'Else', 'End If'],
      },
      {
        levelNumber: 7,
        title_ko: 'Select Case 다중 분기문',
        title_en: 'Select Case Statements',
        syntaxTags: ['Select Case', 'Case Else'],
      },
      {
        levelNumber: 8,
        title_ko: 'For...Next 반복문 카운팅',
        title_en: 'For...Next Loop Counting',
        syntaxTags: ['For i = 1 To n', 'Next'],
      },
      {
        levelNumber: 9,
        title_ko: 'Do While...Loop 조건 반복',
        title_en: 'Do While...Loop Condition',
        syntaxTags: ['Do While', 'Loop'],
      },
      {
        levelNumber: 10,
        title_ko: '제어 흐름 종합 실전 실습',
        title_en: 'Control Flow Master Challenge',
        syntaxTags: ['Exit For', 'flow challenge'],
      },
    ],
  },
  {
    id: 'vb-sec-3',
    sectionNumber: 3,
    title_ko: '프로시저와 함수 모듈화',
    title_en: 'Sub & Function Procedures',
    levels: [
      {
        levelNumber: 11,
        title_ko: 'Sub 프로시저 선언과 호출',
        title_en: 'Sub Procedures & Call',
        syntaxTags: ['Sub ... End Sub', 'Call'],
      },
      {
        levelNumber: 12,
        title_ko: '매개변수 전달 (ByVal vs ByRef)',
        title_en: 'Parameter Passing (ByVal / ByRef)',
        syntaxTags: ['ByVal', 'ByRef'],
      },
      {
        levelNumber: 13,
        title_ko: 'Function 반환값 함수 작성',
        title_en: 'Function Return Values',
        syntaxTags: ['Function ... As', 'Return'],
      },
      {
        levelNumber: 14,
        title_ko: '1차원 배열 선언과 순회',
        title_en: 'Array Declarations & Iteration',
        syntaxTags: ['Dim arr()', 'UBound()'],
      },
      {
        levelNumber: 15,
        title_ko: 'Visual Basic & VBA 기초 완성 챌린지',
        title_en: 'Visual Basic & VBA Master',
        syntaxTags: ['VB & VBA Master', 'Sub / Function'],
      },
    ],
  },
];

// C Language Sections & Levels (8 Sections, 40 Levels — matches docs/c-basic/C_BASIC_ROADMAP.md)
const C_BASIC_SECTIONS: LevelSection[] = [
  {
    id: 'c-sec-1',
    sectionNumber: 1,
    title_ko: 'C 첫걸음과 표준 출력',
    title_en: 'C First Steps & Standard Output',
    levels: [
      { levelNumber: 1, title_ko: '첫 프로그램', title_en: 'First C Program', shortTitle: 'Hello C', syntaxTags: ['#include <stdio.h>', 'main(void)', 'printf()'] },
      { levelNumber: 2, title_ko: '이스케이프와 주석', title_en: 'Escapes & Comments', shortTitle: 'Escape & Note', syntaxTags: ['\\n, \\t', '//, /* */'] },
      { levelNumber: 3, title_ko: '정수 출력과 산술', title_en: 'Integer Output & Arithmetic', shortTitle: 'Int & Math', syntaxTags: ['%d', '+, -, *, /, %'] },
      { levelNumber: 4, title_ko: '정수 변수', title_en: 'Integer Variables', shortTitle: 'int Variable', syntaxTags: ['int x = 10;', 'multi %d'] },
      { levelNumber: 5, title_ko: '섹션 1 종합 문제풀이', title_en: 'Section 1 Review', shortTitle: 'Sec 1 Review', syntaxTags: ['Sec 1 Review', 'printf / int'] },
    ],
  },
  {
    id: 'c-sec-2',
    sectionNumber: 2,
    title_ko: '자료형, 복합 연산과 표준 입력',
    title_en: 'Data Types, Compound Ops & Input',
    levels: [
      { levelNumber: 6, title_ko: '실수와 출력 자릿수', title_en: 'Floating-Point Numbers & Decimal Precision', shortTitle: 'double Float', syntaxTags: ['double', '%f, %.2f', '(double)'] },
      { levelNumber: 7, title_ko: '문자와 상수', title_en: 'Characters & Constants', shortTitle: 'char & const', syntaxTags: ['char, %c', 'const, #define'] },
      { levelNumber: 8, title_ko: '복합 대입과 증감', title_en: 'Compound Assignment & Increment/Decrement', shortTitle: 'Compound Ops', syntaxTags: ['+=, -=, *=, /=', '++, --'] },
      { levelNumber: 9, title_ko: '표준 입력', title_en: 'Standard Input (scanf)', shortTitle: 'scanf() Input', syntaxTags: ['scanf()', '&x', '%d, %lf, " %c"'] },
      { levelNumber: 10, title_ko: '섹션 2 종합 문제풀이', title_en: 'Section 2 Comprehensive Review', shortTitle: 'Sec 2 Review', syntaxTags: ['Sec 2 Review', 'types / scanf'] },
    ],
  },
  {
    id: 'c-sec-3',
    sectionNumber: 3,
    title_ko: '비교·논리 연산과 조건 분기',
    title_en: 'Comparisons, Logic & Conditionals',
    levels: [
      { levelNumber: 11, title_ko: '비교와 참·거짓', title_en: 'Comparisons & Truth Values', shortTitle: 'Comparisons', syntaxTags: ['==, !=, <, >', '<=, >= (1/0)'] },
      { levelNumber: 12, title_ko: '두 갈래 조건 분기', title_en: 'Two-Way Conditionals', shortTitle: 'if / else', syntaxTags: ['if () {}', 'else {}'] },
      { levelNumber: 13, title_ko: '다중 분기와 논리', title_en: 'Multi-Way Branches & Logic', shortTitle: 'else if & Logic', syntaxTags: ['else if', '&&, ||, !'] },
      { levelNumber: 14, title_ko: '삼항 연산자로 두 값 선택', title_en: 'Ternary Selection (? :)', shortTitle: 'Ternary ? :', syntaxTags: ['cond ? a : b', '? :'] },
      { levelNumber: 15, title_ko: 'switch 고정 메뉴 분기', title_en: 'switch Menu Branching', shortTitle: 'switch / case', syntaxTags: ['switch / case', 'break / default'] },
      { levelNumber: 16, title_ko: '섹션 3 종합 문제풀이', title_en: 'Section 3 Master Review', shortTitle: 'Sec 3 Review', syntaxTags: ['Sec 3 Review', 'if / ? : / switch'] },
    ],
  },
  {
    id: 'c-sec-4',
    sectionNumber: 4,
    title_ko: '반복문과 루프 제어',
    title_en: 'Loops & Iteration Control',
    levels: [
      { levelNumber: 17, title_ko: 'for 반복문의 시작', title_en: 'Starting with for Loops', shortTitle: 'for Loop', syntaxTags: ['for (int i=0; ...)', 'count up/down'] },
      { levelNumber: 18, title_ko: '반복 누적과 배수', title_en: 'Loop Accumulation & Multiples', shortTitle: 'Loop Sum', syntaxTags: ['sum += i', 'i % k == 0'] },
      { levelNumber: 19, title_ko: 'while 조건 반복문', title_en: 'while Loops', shortTitle: 'while Loop', syntaxTags: ['while (cond)', 'step update'] },
      { levelNumber: 20, title_ko: 'do-while 후조건 반복문', title_en: 'do-while Loops', shortTitle: 'do-while', syntaxTags: ['do { ... }', 'while (cond);'] },
      { levelNumber: 21, title_ko: 'break와 continue로 반복 제어', title_en: 'Loop Control: break & continue', shortTitle: 'break / cont', syntaxTags: ['break', 'continue'] },
      { levelNumber: 22, title_ko: '중첩 for 반복문과 2차원 출력', title_en: 'Nested for Loops & 2D Output', shortTitle: 'Nested for', syntaxTags: ['nested for', 'rows & cols'] },
      { levelNumber: 23, title_ko: '섹션 4 종합 문제풀이', title_en: 'Section 4 Review Challenge', shortTitle: 'Sec 4 Review', syntaxTags: ['Sec 4 Review', 'for / while / do'] },
    ],
  },
  {
    id: 'c-sec-5',
    sectionNumber: 5,
    title_ko: '배열과 문자열',
    title_en: 'Arrays & Strings',
    levels: [
      { levelNumber: 24, title_ko: '1차원 정수 배열', title_en: '1D Integer Arrays', shortTitle: '1D Array', syntaxTags: ['int arr[N]', 'arr[i] = v'] },
      { levelNumber: 25, title_ko: '배열 순회와 집계', title_en: 'Array Traversal & Aggregation', shortTitle: 'Array Stats', syntaxTags: ['sizeof(arr)/...', 'sum / max'] },
      { levelNumber: 26, title_ko: '2차원 정수 배열과 행·열 순회', title_en: '2D Integer Arrays & Matrix Traversal', shortTitle: '2D Array', syntaxTags: ['int m[R][C]', 'm[r][c]'] },
      { levelNumber: 27, title_ko: '문자 배열과 문자열', title_en: 'Char Arrays & Null-Terminated Strings', shortTitle: 'C Strings', syntaxTags: ['char str[]', '%s, \\0'] },
      { levelNumber: 28, title_ko: '문자열 라이브러리', title_en: 'String Library (<string.h>)', shortTitle: 'string.h', syntaxTags: ['<string.h>', 'strlen, strcpy, strcmp'] },
      { levelNumber: 29, title_ko: '섹션 5 종합 문제풀이', title_en: 'Section 5 Comprehensive Review', shortTitle: 'Sec 5 Review', syntaxTags: ['Sec 5 Review', '2D / string'] },
    ],
  },
  {
    id: 'c-sec-6',
    sectionNumber: 6,
    title_ko: '사용자 정의 함수, 변수 범위와 재귀',
    title_en: 'User Functions, Scope & Recursion',
    levels: [
      { levelNumber: 30, title_ko: '반환값 없는 함수', title_en: 'Void Functions & Prototypes', shortTitle: 'void Function', syntaxTags: ['void show(void)', 'prototype'] },
      { levelNumber: 31, title_ko: '매개변수와 반환값', title_en: 'Parameters & Return Values', shortTitle: 'Params & Return', syntaxTags: ['params, return', 'int fn(int a)'] },
      { levelNumber: 32, title_ko: '지역 변수와 값 전달', title_en: 'Local Scope & Call by Value', shortTitle: 'Call by Value', syntaxTags: ['local / global', 'call by value'] },
      { levelNumber: 33, title_ko: '1차원 배열 매개변수와 함수 집계', title_en: '1D Array Parameters & Function Aggregation', shortTitle: 'Array Param', syntaxTags: ['int values[]', 'int len'] },
      { levelNumber: 34, title_ko: '재귀 함수와 기저 조건', title_en: 'Recursion & Base Case', shortTitle: 'Recursion', syntaxTags: ['base case', 'f(n - 1)'] },
      { levelNumber: 35, title_ko: '섹션 6 종합 문제풀이', title_en: 'Section 6 Comprehensive Review', shortTitle: 'Sec 6 Review', syntaxTags: ['Sec 6 Review', 'func / recursion'] },
    ],
  },
  {
    id: 'c-sec-7',
    sectionNumber: 7,
    title_ko: '포인터와 메모리 주소',
    title_en: 'Pointers & Memory Addresses',
    levels: [
      { levelNumber: 36, title_ko: '포인터의 시작', title_en: 'Pointers & Dereferencing', shortTitle: 'Pointer Basics', syntaxTags: ['int *p = &x;', 'deref *p'] },
      { levelNumber: 37, title_ko: '포인터 매개변수와 교환', title_en: 'Pointer Parameters & swap', shortTitle: 'Pointer Swap', syntaxTags: ['swap(&a, &b)', 'int *a, int *b'] },
      { levelNumber: 38, title_ko: '배열과 포인터 산술', title_en: 'Arrays & Pointer Arithmetic', shortTitle: 'Pointer Math', syntaxTags: ['*(arr + i)', 'p++'] },
      { levelNumber: 39, title_ko: 'NULL 포인터와 안전한 역참조 방어', title_en: 'NULL Pointers & Safe Dereferencing', shortTitle: 'NULL Guard', syntaxTags: ['NULL (<stdio.h>)', 'if (p != NULL)'] },
      { levelNumber: 40, title_ko: '읽기 전용 문자열 포인터', title_en: 'Read-Only String Pointers (const char *)', shortTitle: 'String Pointer', syntaxTags: ['const char *', 'char buf[]'] },
      { levelNumber: 41, title_ko: '섹션 7 종합 문제풀이', title_en: 'Section 7 Comprehensive Review', shortTitle: 'Sec 7 Review', syntaxTags: ['Sec 7 Review', 'pointers / NULL'] },
    ],
  },
  {
    id: 'c-sec-8',
    sectionNumber: 8,
    title_ko: '구조체와 동적 메모리',
    title_en: 'Structs & Dynamic Memory',
    levels: [
      { levelNumber: 42, title_ko: '구조체와 멤버', title_en: 'Structs & Member Access', shortTitle: 'struct Basics', syntaxTags: ['struct', 'member .'] },
      { levelNumber: 43, title_ko: '타입 별칭과 구조체 배열', title_en: 'typedef struct & Struct Arrays', shortTitle: 'typedef struct', syntaxTags: ['typedef struct', 'struct arr[]'] },
      { levelNumber: 44, title_ko: '구조체 포인터', title_en: 'Struct Pointers (->)', shortTitle: 'Struct Pointer', syntaxTags: ['p->member', 'NULL check'] },
      { levelNumber: 45, title_ko: '동적 메모리 할당(malloc)과 해제(free) 기초', title_en: 'Dynamic Memory (malloc / free)', shortTitle: 'malloc / free', syntaxTags: ['<stdlib.h>', 'malloc, free'] },
      { levelNumber: 46, title_ko: '동적 배열(calloc)과 동적 구조체 수명 관리', title_en: 'Dynamic Arrays (calloc) & Dynamic Structs', shortTitle: 'calloc & Heap', syntaxTags: ['calloc(n, sz)', 'Node * / free'] },
      { levelNumber: 47, title_ko: 'C언어 베이직 파이널 마스터 종합', title_en: 'C Language Basics Final Master Review', shortTitle: 'C Master', syntaxTags: ['C Final Master', '2D / struct / heap'] },
    ],
  },
];

// Web HTML5 Sections & Levels (4 Sections, 20 Levels)
const WEB_HTML_SECTIONS: LevelSection[] = [
  {
    id: 'web-html-sec-1',
    sectionNumber: 1,
    title_ko: 'HTML 기본 구조와 텍스트 마크업',
    title_en: 'HTML Text, Links & Media Basics',
    levels: [
      {
        levelNumber: 1,
        title_ko: '제목(<h1>~<h6>)과 문단(<p>) 태그 작성하기',
        title_en: 'Headings (<h1>~<h6>) & Paragraphs (<p>)',
        shortTitle: 'Heading & Text',
        syntaxTags: ['<h1> ~ <h6>', '<p>'],
      },
      {
        levelNumber: 2,
        title_ko: '강조(<strong>, <em>)와 줄바꿈(<br>, <hr>)',
        title_en: 'Emphasis (<strong>, <em>) & Line Breaks (<br>, <hr>)',
        shortTitle: 'Emphasis & br',
        syntaxTags: ['<strong>, <em>', '<br>, <hr>'],
      },
      {
        levelNumber: 3,
        title_ko: '하이퍼링크(<a href>)와 이미지(<img src alt>)',
        title_en: 'Hyperlinks (<a href>) & Images (<img src alt>)',
        shortTitle: 'Link & Image',
        syntaxTags: ['<a href="...">', '<img src alt>'],
      },
      {
        levelNumber: 4,
        title_ko: '영역 묶기(<div>, <span>)와 HTML 주석(<!-- -->)',
        title_en: 'Containers (<div>, <span>) & HTML Comments',
        shortTitle: 'div & span',
        syntaxTags: ['<div>, <span>', '<!-- -->'],
      },
      {
        levelNumber: 5,
        title_ko: '텍스트·링크·이미지 마크업 종합 문제풀이',
        title_en: 'Section 1 HTML Text & Media Review',
        shortTitle: 'Sec 1 Review',
        syntaxTags: ['Sec 1 Review', 'a / img / div'],
      },
    ],
  },
  {
    id: 'web-html-sec-2',
    sectionNumber: 2,
    title_ko: '목록과 표 마크업',
    title_en: 'Lists & Tables Markup',
    levels: [
      {
        levelNumber: 6,
        title_ko: '순서 없는 목록(<ul>)과 순서 있는 목록(<ol>, <li>)',
        title_en: 'Unordered (<ul>) & Ordered (<ol>, <li>) Lists',
        shortTitle: 'Lists (ul/ol)',
        syntaxTags: ['<ul>, <ol>', '<li>'],
      },
      {
        levelNumber: 7,
        title_ko: '중첩 목록과 정의 목록(<dl>, <dt>, <dd>)',
        title_en: 'Nested Lists & Description Lists (<dl>, <dt>, <dd>)',
        shortTitle: 'Nested Lists',
        syntaxTags: ['nested ul/ol', '<dl><dt><dd>'],
      },
      {
        levelNumber: 8,
        title_ko: '표 기본 구조(<table>, <tr>, <td>, <th>)',
        title_en: 'Basic Tables (<table>, <tr>, <td>, <th>)',
        shortTitle: 'Table Basics',
        syntaxTags: ['<table><tr>', '<th><td>'],
      },
      {
        levelNumber: 9,
        title_ko: '표 머리·본문 분리(<thead>, <tbody>)와 셀 병합(colspan, rowspan)',
        title_en: 'Table Sections (<thead>, <tbody>) & Cell Spans',
        shortTitle: 'Table Merge',
        syntaxTags: ['<thead><tbody>', 'colspan, rowspan'],
      },
      {
        levelNumber: 10,
        title_ko: '목록과 표 마크업 종합 문제풀이',
        title_en: 'Section 2 Lists & Tables Review',
        shortTitle: 'Sec 2 Review',
        syntaxTags: ['Sec 2 Review', 'lists / tables'],
      },
    ],
  },
  {
    id: 'web-html-sec-3',
    sectionNumber: 3,
    title_ko: '사용자 입력 폼과 인터랙션',
    title_en: 'User Forms & Input Controls',
    levels: [
      {
        levelNumber: 11,
        title_ko: '입력 폼(<form>), 텍스트 입력(<input>)과 라벨(<label>)',
        title_en: 'Forms (<form>), Text Inputs (<input>) & Labels (<label>)',
        shortTitle: 'Form & Input',
        syntaxTags: ['<form><input>', '<label for>'],
      },
      {
        levelNumber: 12,
        title_ko: '선택 입력(checkbox, radio)과 드롭다운(<select>, <option>)',
        title_en: 'Checkboxes, Radios & Dropdowns (<select>, <option>)',
        shortTitle: 'Check & Select',
        syntaxTags: ['checkbox, radio', '<select><option>'],
      },
      {
        levelNumber: 13,
        title_ko: '긴 글 입력(<textarea>)과 전송 버튼(<button>)',
        title_en: 'Multi-line Text (<textarea>) & Buttons (<button>)',
        shortTitle: 'Textarea & Btn',
        syntaxTags: ['<textarea>', '<button type>'],
      },
      {
        levelNumber: 14,
        title_ko: '입력 검증 속성(required, placeholder, type="email")',
        title_en: 'Form Validation Attributes (required, placeholder, email)',
        shortTitle: 'Form Validate',
        syntaxTags: ['required', 'placeholder, type="email"'],
      },
      {
        levelNumber: 15,
        title_ko: '사용자 입력 폼 종합 문제풀이',
        title_en: 'Section 3 HTML Forms Review',
        shortTitle: 'Sec 3 Review',
        syntaxTags: ['Sec 3 Review', 'form / input'],
      },
    ],
  },
  {
    id: 'web-html-sec-4',
    sectionNumber: 4,
    title_ko: '시맨틱 웹과 실전 문서 구조',
    title_en: 'Semantic Web & Document Architecture',
    levels: [
      {
        levelNumber: 16,
        title_ko: 'HTML5 전체 문서 골격(<!DOCTYPE html>, <html>, <head>, <body>)',
        title_en: 'HTML5 Document Skeleton (<!DOCTYPE html>, <head>, <body>)',
        shortTitle: 'HTML5 Skeleton',
        syntaxTags: ['<!DOCTYPE html>', '<head><body>'],
      },
      {
        levelNumber: 17,
        title_ko: '페이지 레이아웃 시맨틱(<header>, <nav>, <main>, <footer>)',
        title_en: 'Layout Semantics (<header>, <nav>, <main>, <footer>)',
        shortTitle: 'Semantic Layout',
        syntaxTags: ['<header><nav>', '<main><footer>'],
      },
      {
        levelNumber: 18,
        title_ko: '콘텐츠 구획(<section>, <article>, <aside>, <figure>)',
        title_en: 'Content Sections (<section>, <article>, <aside>, <figure>)',
        shortTitle: 'Content Tags',
        syntaxTags: ['<section><article>', '<aside><figure>'],
      },
      {
        levelNumber: 19,
        title_ko: '멀티미디어(<audio>, <video>)와 웹 접근성(alt, aria-label)',
        title_en: 'Multimedia (<audio>, <video>) & Accessibility (alt, aria-label)',
        shortTitle: 'Media & A11y',
        syntaxTags: ['<audio><video>', 'alt, aria-label'],
      },
      {
        levelNumber: 20,
        title_ko: 'HTML5 시맨틱 웹 전 과정 마스터 종합',
        title_en: 'HTML5 Semantic Web Final Master Review',
        shortTitle: 'HTML5 Master',
        syntaxTags: ['HTML5 Master', 'semantic tags'],
      },
    ],
  },
];

// Web CSS3 Sections & Levels (5 Sections, 25 Levels)
const WEB_CSS_SECTIONS: LevelSection[] = [
  {
    id: 'web-css-sec-1',
    sectionNumber: 1,
    title_ko: '선택자·색상·타이포그래피 기초',
    title_en: 'Selectors, Colors & Typography',
    levels: [
      { levelNumber: 1, title_ko: 'CSS 기본 선택자(태그, .class, #id)', title_en: 'Basic Selectors (Tag, .class, #id)', shortTitle: 'Selectors', syntaxTags: ['tag', '.class', '#id'] },
      { levelNumber: 2, title_ko: '글자 색상(color)과 배경(background-color)', title_en: 'Text Color & Background Colors', shortTitle: 'Colors & BG', syntaxTags: ['color', 'background-color'] },
      { levelNumber: 3, title_ko: '글꼴 크기(font-size)·두께(font-weight)·글꼴', title_en: 'Font Size, Weight & Family', shortTitle: 'Typography', syntaxTags: ['font-size', 'font-weight'] },
      { levelNumber: 4, title_ko: '줄 간격(line-height)과 글자 정렬·장식', title_en: 'Line Height, Alignment & Decoration', shortTitle: 'Text Align', syntaxTags: ['text-align', 'line-height'] },
      { levelNumber: 5, title_ko: '선택자·색상·텍스트 스타일 종합', title_en: 'Section 1 CSS Basics Review', shortTitle: 'Sec 1 Review', syntaxTags: ['Sec 1 Review', 'selectors / color'] },
    ],
  },
  {
    id: 'web-css-sec-2',
    sectionNumber: 2,
    title_ko: '박스 모델과 시각 효과',
    title_en: 'Box Model & Visual Effects',
    levels: [
      { levelNumber: 6, title_ko: '안쪽 여백(padding)과 바깥 여백(margin)', title_en: 'Padding & Margin Spacing', shortTitle: 'Box Spacing', syntaxTags: ['padding', 'margin'] },
      { levelNumber: 7, title_ko: '테두리(border)와 모서리 둥글기(border-radius)', title_en: 'Borders & Border Radius', shortTitle: 'Border & Radius', syntaxTags: ['border', 'border-radius'] },
      { levelNumber: 8, title_ko: '크기 지정(width, height)과 box-sizing', title_en: 'Width, Height & Box Sizing', shortTitle: 'box-sizing', syntaxTags: ['width/height', 'box-sizing'] },
      { levelNumber: 9, title_ko: '그림자(box-shadow)와 투명도(opacity)', title_en: 'Box Shadow & Opacity', shortTitle: 'Shadow & Alpha', syntaxTags: ['box-shadow', 'opacity'] },
      { levelNumber: 10, title_ko: '박스 모델·여백·시각 효과 종합', title_en: 'Section 2 Box Model Review', shortTitle: 'Sec 2 Review', syntaxTags: ['Sec 2 Review', 'box model'] },
    ],
  },
  {
    id: 'web-css-sec-3',
    sectionNumber: 3,
    title_ko: '배치(display/position)와 상태 선택자',
    title_en: 'Display, Position & Pseudo-Classes',
    levels: [
      { levelNumber: 11, title_ko: '화면 표시 방식(block, inline, inline-block)', title_en: 'Display Modes', shortTitle: 'display Mode', syntaxTags: ['display', 'inline-block'] },
      { levelNumber: 12, title_ko: '상대·절대 위치 배치(relative, absolute)', title_en: 'Relative & Absolute Positioning', shortTitle: 'Positioning', syntaxTags: ['position', 'top/left'] },
      { levelNumber: 13, title_ko: '고정 위치(fixed, sticky)와 쌓임 순서(z-index)', title_en: 'Fixed, Sticky & Z-Index', shortTitle: 'fixed & z-index', syntaxTags: ['fixed/sticky', 'z-index'] },
      { levelNumber: 14, title_ko: '넘침 제어(overflow)와 가상 클래스(:hover, :focus)', title_en: 'Overflow & Pseudo-Classes', shortTitle: 'overflow & State', syntaxTags: ['overflow', ':hover/:focus'] },
      { levelNumber: 15, title_ko: '배치·포지션·상태 선택자 종합', title_en: 'Section 3 Positioning Review', shortTitle: 'Sec 3 Review', syntaxTags: ['Sec 3 Review', 'position / :hover'] },
    ],
  },
  {
    id: 'web-css-sec-4',
    sectionNumber: 4,
    title_ko: 'Flexbox 1차원 레이아웃',
    title_en: 'Flexbox 1D Layouts',
    levels: [
      { levelNumber: 16, title_ko: 'Flex 컨테이너와 주축 방향(flex-direction)', title_en: 'Flex Container & Direction', shortTitle: 'Flex Container', syntaxTags: ['display: flex', 'flex-direction'] },
      { levelNumber: 17, title_ko: '주축 정렬(justify-content)과 교차축 정렬(align-items)', title_en: 'Justify Content & Align Items', shortTitle: 'Flex Align', syntaxTags: ['justify-content', 'align-items'] },
      { levelNumber: 18, title_ko: '줄바꿈(flex-wrap)과 요소 간격(gap)', title_en: 'Flex Wrap & Gap Spacing', shortTitle: 'Flex Wrap & Gap', syntaxTags: ['flex-wrap', 'gap'] },
      { levelNumber: 19, title_ko: '비율 확장(flex-grow)과 개별 정렬(align-self)', title_en: 'Flex Grow & Align Self', shortTitle: 'Flex Grow', syntaxTags: ['flex-grow', 'align-self'] },
      { levelNumber: 20, title_ko: 'Flexbox 레이아웃 종합', title_en: 'Section 4 Flexbox Review', shortTitle: 'Sec 4 Review', syntaxTags: ['Sec 4 Review', 'flexbox'] },
    ],
  },
  {
    id: 'web-css-sec-5',
    sectionNumber: 5,
    title_ko: 'CSS Grid 2차원 레이아웃',
    title_en: 'CSS Grid 2D Layouts',
    levels: [
      { levelNumber: 21, title_ko: 'Grid 컨테이너와 열 정의(grid-template-columns)', title_en: 'Grid Container & Columns', shortTitle: 'Grid Columns', syntaxTags: ['display: grid', '1fr / repeat()'] },
      { levelNumber: 22, title_ko: '격자 간격(gap)과 행 크기(grid-template-rows)', title_en: 'Grid Gap & Row Tracks', shortTitle: 'Grid Rows & Gap', syntaxTags: ['grid-template-rows', 'gap'] },
      { levelNumber: 23, title_ko: '셀 칸 합치기(grid-column, grid-row)', title_en: 'Grid Span Placement', shortTitle: 'Grid Span', syntaxTags: ['grid-column', 'grid-row'] },
      { levelNumber: 24, title_ko: '자동 채우기(auto-fit)와 유연 크기(minmax)', title_en: 'Responsive auto-fit & minmax', shortTitle: 'Auto-fit Grid', syntaxTags: ['repeat()', 'minmax()'] },
      { levelNumber: 25, title_ko: 'CSS3 모던 스타일링 파이널 종합', title_en: 'CSS3 Styling Final Master Review', shortTitle: 'CSS3 Master', syntaxTags: ['CSS3 Master', 'Flex & Grid'] },
    ],
  },
];

// Web Responsive UI & Animations Sections & Levels (3 Sections, 15 Levels)
const WEB_RESPONSIVE_SECTIONS: LevelSection[] = [
  {
    id: 'web-responsive-sec-1',
    sectionNumber: 1,
    title_ko: '유연한 단위와 미디어 쿼리',
    title_en: 'Fluid Units & Media Queries',
    levels: [
      { levelNumber: 1, title_ko: '유연한 크기 단위(%, rem, vw, vh)', title_en: 'Fluid Viewport & Relative Units', shortTitle: 'Fluid Units', syntaxTags: ['%', 'rem', 'vw/vh'] },
      { levelNumber: 2, title_ko: '최대 너비 제한(max-width)과 clamp() 함수', title_en: 'Max-Width Containers & clamp()', shortTitle: 'clamp() Size', syntaxTags: ['max-width', 'clamp()'] },
      { levelNumber: 3, title_ko: '모바일 우선 미디어 쿼리(@media min-width)', title_en: 'Mobile-First Media Queries', shortTitle: '@media Query', syntaxTags: ['@media', 'min-width'] },
      { levelNumber: 4, title_ko: '화면 크기별 Flex·Grid 열 전환 설계', title_en: 'Responsive Flex & Grid Breakpoints', shortTitle: 'Responsive Grid', syntaxTags: ['@media + grid', 'grid / flex'] },
      { levelNumber: 5, title_ko: '반응형 단위·브레이크포인트 종합', title_en: 'Section 1 Responsive Layout Review', shortTitle: 'Sec 1 Review', syntaxTags: ['Sec 1 Review', '@media / clamp()'] },
    ],
  },
  {
    id: 'web-responsive-sec-2',
    sectionNumber: 2,
    title_ko: 'CSS 변수와 다크 모드 테마',
    title_en: 'CSS Variables & Dark Theme',
    levels: [
      { levelNumber: 6, title_ko: 'CSS 사용자 정의 변수(:root, var()) 선언', title_en: 'CSS Custom Properties (:root & var())', shortTitle: 'CSS Variables', syntaxTags: [':root', 'var(--*)'] },
      { levelNumber: 7, title_ko: '변수 기본값과 영역별 테마 재정의', title_en: 'Fallback Values & Scoped Overrides', shortTitle: 'Theme Tokens', syntaxTags: ['var(x, fallback)', 'theme tokens'] },
      { levelNumber: 8, title_ko: '시스템 다크 모드 감지(prefers-color-scheme)', title_en: 'System Dark Mode Media Query', shortTitle: 'Dark Mode', syntaxTags: ['prefers-color-scheme', 'dark'] },
      { levelNumber: 9, title_ko: '비율 고정 카드(aspect-ratio)와 반응형 여백', title_en: 'Aspect Ratio & Fluid Spacing', shortTitle: 'Aspect Ratio', syntaxTags: ['aspect-ratio', 'object-fit'] },
      { levelNumber: 10, title_ko: '테마 변수·다크모드 시스템 종합', title_en: 'Section 2 Theme System Review', shortTitle: 'Sec 2 Review', syntaxTags: ['Sec 2 Review', 'var() / dark mode'] },
    ],
  },
  {
    id: 'web-responsive-sec-3',
    sectionNumber: 3,
    title_ko: 'CSS 전환(transition)과 키프레임 애니메이션',
    title_en: 'Transitions, Transforms & Keyframes',
    levels: [
      { levelNumber: 11, title_ko: '부드러운 상태 전환(transition)과 타이밍', title_en: 'Smooth CSS Transitions', shortTitle: 'Transitions', syntaxTags: ['transition', 'ease-in-out'] },
      { levelNumber: 12, title_ko: '요소 변형(translate, scale, rotate)', title_en: '2D CSS Transforms', shortTitle: 'Transforms', syntaxTags: ['transform', 'scale/translate'] },
      { levelNumber: 13, title_ko: '단계별 애니메이션(@keyframes, animation)', title_en: 'Keyframe Animations', shortTitle: '@keyframes', syntaxTags: ['@keyframes', 'animation'] },
      { levelNumber: 14, title_ko: '호버 카드 모션과 접근성(reduced-motion)', title_en: 'Interactive Card Motion & Accessibility', shortTitle: 'Hover & Motion', syntaxTags: [':hover motion', 'reduced-motion'] },
      { levelNumber: 15, title_ko: '반응형 웹·애니메이션 파이널 종합', title_en: 'Responsive UI Final Master Review', shortTitle: 'Resp Master', syntaxTags: ['Responsive Master', '@keyframes'] },
    ],
  },
];

// Tailwind CSS Sections & Levels (3 Sections, 15 Levels)
const WEB_TAILWIND_SECTIONS: LevelSection[] = [
  {
    id: 'web-tailwind-sec-1',
    sectionNumber: 1,
    title_ko: '간격·타이포·색상 유틸리티 기초',
    title_en: 'Spacing, Typography & Color Utilities',
    levels: [
      { levelNumber: 1, title_ko: '여백 유틸리티(p-*, m-*, px/py, space-y)', title_en: 'Padding, Margin & Space Utilities', shortTitle: 'Spacing', syntaxTags: ['p-4 / m-2', 'space-y-3'] },
      { levelNumber: 2, title_ko: '글자 크기·굵기·정렬(text-*, font-*)', title_en: 'Typography Utilities', shortTitle: 'Typography', syntaxTags: ['text-xl', 'font-bold'] },
      { levelNumber: 3, title_ko: '배경·글자 색상 팔레트(bg-*, text-*)', title_en: 'Color Palette Classes', shortTitle: 'Color Palette', syntaxTags: ['bg-sky-500', 'text-white'] },
      { levelNumber: 4, title_ko: '테두리·모서리·그림자(border, rounded, shadow)', title_en: 'Borders, Radius & Shadows', shortTitle: 'Border & Shadow', syntaxTags: ['rounded-xl', 'shadow-md'] },
      { levelNumber: 5, title_ko: '유틸리티 기초 스타일 종합', title_en: 'Section 1 Tailwind Basics Review', shortTitle: 'Sec 1 Review', syntaxTags: ['Sec 1 Review', 'spacing / color'] },
    ],
  },
  {
    id: 'web-tailwind-sec-2',
    sectionNumber: 2,
    title_ko: 'Flex·Grid·크기 레이아웃 조립',
    title_en: 'Flexbox, Grid & Sizing Utilities',
    levels: [
      { levelNumber: 6, title_ko: 'Flex 정렬 유틸리티(flex, items-*, justify-*, gap-*)', title_en: 'Flexbox Utility Classes', shortTitle: 'Flex Utility', syntaxTags: ['flex', 'items-center'] },
      { levelNumber: 7, title_ko: 'Grid 열·간격 유틸리티(grid, grid-cols-*, col-span-*)', title_en: 'Grid Utility Classes', shortTitle: 'Grid Utility', syntaxTags: ['grid-cols-3', 'col-span-2'] },
      { levelNumber: 8, title_ko: '너비·높이·중앙 컨테이너(w-*, max-w-*, mx-auto)', title_en: 'Sizing & Center Containers', shortTitle: 'Container Box', syntaxTags: ['max-w-md', 'mx-auto'] },
      { levelNumber: 9, title_ko: '프로필 카드와 내비게이션 바 조합하기', title_en: 'Composing Cards & Navbars', shortTitle: 'Card & Navbar', syntaxTags: ['card / navbar', 'flex / grid'] },
      { levelNumber: 10, title_ko: 'Flex·Grid 유틸리티 레이아웃 종합', title_en: 'Section 2 Layout Utilities Review', shortTitle: 'Sec 2 Review', syntaxTags: ['Sec 2 Review', 'Flex / Grid'] },
    ],
  },
  {
    id: 'web-tailwind-sec-3',
    sectionNumber: 3,
    title_ko: '반응형 접두사·상태·다크모드',
    title_en: 'Responsive Prefixes, States & Dark Mode',
    levels: [
      { levelNumber: 11, title_ko: '반응형 브레이크포인트(sm:, md:, lg:)', title_en: 'Responsive Breakpoint Prefixes', shortTitle: 'Breakpoints', syntaxTags: ['md:grid-cols-2', 'lg:flex'] },
      { levelNumber: 12, title_ko: '상호작용 상태(hover:, focus:, active:)', title_en: 'Interactive State Variants', shortTitle: 'Hover & Focus', syntaxTags: ['hover:bg-*', 'focus:ring-2'] },
      { levelNumber: 13, title_ko: '다크모드(dark:)와 전환 모션(transition, duration-*)', title_en: 'Dark Variants & Transitions', shortTitle: 'Dark & Motion', syntaxTags: ['dark:bg-*', 'transition'] },
      { levelNumber: 14, title_ko: '반응형 대시보드 카드 완성하기', title_en: 'Complete Responsive Component', shortTitle: 'Dashboard Card', syntaxTags: ['responsive card', 'md: / hover:'] },
      { levelNumber: 15, title_ko: 'Tailwind CSS 파이널 마스터 종합', title_en: 'Tailwind CSS Final Master Review', shortTitle: 'Tailwind Master', syntaxTags: ['Tailwind Master', 'full component'] },
    ],
  },
];

// Web Interactive Sections & Levels (4 Sections, 19 Levels)
const WEB_INTERACTIVE_SECTIONS: LevelSection[] = [
  {
    id: 'web-interactive-sec-1',
    sectionNumber: 1,
    title_ko: 'DOM 상태 제어와 이벤트 기초',
    title_en: 'DOM State & Event Basics',
    levels: [
      { levelNumber: 1, title_ko: '클릭 이벤트와 카운터 상태 제어', title_en: 'Click Events & Counter State', shortTitle: 'Click Counter', syntaxTags: ['addEventListener', 'textContent'] },
      { levelNumber: 2, title_ko: '클래스 토글과 다크모드 전환', title_en: 'Class Toggle & Dark Mode', shortTitle: 'Class Toggle', syntaxTags: ['classList.toggle', '.dark / .active'] },
      { levelNumber: 3, title_ko: '스타일·속성 제어와 버튼 잠금', title_en: 'Style, Attributes & Button Lock', shortTitle: 'Style & Lock', syntaxTags: ['style', 'disabled'] },
      { levelNumber: 4, title_ko: '데이터 속성(dataset)과 이벤트 대상', title_en: 'dataset & event.target', shortTitle: 'Dataset & Event', syntaxTags: ['event.target', 'dataset'] },
      { levelNumber: 5, title_ko: '섹션 1 종합 문제풀이', title_en: 'Section 1 Comprehensive Review', shortTitle: 'Sec 1 Review', syntaxTags: ['Sec 1 Review', 'DOM events'] },
    ],
  },
  {
    id: 'web-interactive-sec-2',
    sectionNumber: 2,
    title_ko: '인터랙티브 UI 컴포넌트 패턴',
    title_en: 'Interactive UI Component Patterns',
    levels: [
      { levelNumber: 6, title_ko: '탭(Tab) 메뉴 전환 패턴', title_en: 'Tab Menu Switching Pattern', shortTitle: 'Tab Menu', syntaxTags: ['querySelectorAll', 'forEach'] },
      { levelNumber: 7, title_ko: '아코디언(Accordion)과 접근성 속성', title_en: 'Accordion & aria-expanded', shortTitle: 'Accordion', syntaxTags: ['nextElementSibling', 'aria-expanded'] },
      { levelNumber: 8, title_ko: '모달(Modal) 열기·닫기와 키보드 이벤트', title_en: 'Modal & Escape Keydown', shortTitle: 'Modal & Key', syntaxTags: ['keydown', 'Escape'] },
      { levelNumber: 9, title_ko: '드롭다운 메뉴와 외부 클릭 닫기', title_en: 'Dropdown & Outside Click Close', shortTitle: 'Dropdown Menu', syntaxTags: ['stopPropagation', 'contains()'] },
      { levelNumber: 10, title_ko: '섹션 2 종합 문제풀이', title_en: 'Section 2 Comprehensive Review', shortTitle: 'Sec 2 Review', syntaxTags: ['Sec 2 Review', 'UI patterns'] },
    ],
  },
  {
    id: 'web-interactive-sec-3',
    sectionNumber: 3,
    title_ko: '입력 폼 검증과 실시간 피드백',
    title_en: 'Form Validation & Live Feedback',
    levels: [
      { levelNumber: 11, title_ko: 'input 이벤트와 실시간 글자 수 카운터', title_en: 'Live Input & Character Counter', shortTitle: 'Input Counter', syntaxTags: ['input event', 'value.trim()'] },
      { levelNumber: 12, title_ko: 'submit 제어와 폼 유효성 검증', title_en: 'Form Submit & Validation', shortTitle: 'Form Submit', syntaxTags: ['submit', 'preventDefault()'] },
      { levelNumber: 13, title_ko: '체크박스와 셀렉트 기반 동적 계산', title_en: 'Checkbox & Select Calculation', shortTitle: 'Dynamic Calc', syntaxTags: ['change', 'checked'] },
      { levelNumber: 14, title_ko: '섹션 3 종합 문제풀이', title_en: 'Section 3 Comprehensive Review', shortTitle: 'Sec 3 Review', syntaxTags: ['Sec 3 Review', 'form UI'] },
    ],
  },
  {
    id: 'web-interactive-sec-4',
    sectionNumber: 4,
    title_ko: '동적 리스트, 검색 필터와 상태 저장',
    title_en: 'Dynamic Lists, Search & Storage',
    levels: [
      { levelNumber: 15, title_ko: '동적 요소 생성과 리스트 추가', title_en: 'Dynamic Element Creation', shortTitle: 'Dynamic List', syntaxTags: ['createElement', 'appendChild'] },
      { levelNumber: 16, title_ko: '이벤트 위임으로 동적 항목 완료·삭제', title_en: 'Event Delegation & Remove', shortTitle: 'Event Delegate', syntaxTags: ['closest()', 'remove()'] },
      { levelNumber: 17, title_ko: '실시간 검색 필터링과 빈 결과 안내', title_en: 'Live Search Filter & Empty State', shortTitle: 'Live Search', syntaxTags: ['toLowerCase()', 'includes()'] },
      { levelNumber: 18, title_ko: 'localStorage와 JSON 상태 저장·복원', title_en: 'localStorage & JSON Persistence', shortTitle: 'localStorage', syntaxTags: ['localStorage', 'JSON.parse'] },
      { levelNumber: 19, title_ko: '웹 인터랙션 파이널 마스터 종합', title_en: 'Web Interactive Final Master Review', shortTitle: 'Web Master', syntaxTags: ['Final Master', 'HTML+CSS+JS'] },
    ],
  },
];

// JavaScript Basic Sections & Levels (5 Sections, 25 Levels)
const JS_BASIC_SECTIONS: LevelSection[] = [
  {
    id: 'js-basic-sec-1',
    sectionNumber: 1,
    title_ko: '출력·변수·자료형과 연산',
    title_en: 'Console Output, Variables & Operators',
    levels: [
      { levelNumber: 1, title_ko: 'console.log() 출력과 문자열', title_en: 'console.log() & Strings', shortTitle: 'console.log()', syntaxTags: ['console.log()', 'string'] },
      { levelNumber: 2, title_ko: '변수 선언(let, const)과 재할당', title_en: 'Variables (let, const)', shortTitle: 'let & const', syntaxTags: ['const', 'let'] },
      { levelNumber: 3, title_ko: '산술 연산과 템플릿 리터럴(` `)', title_en: 'Arithmetic & Template Literals', shortTitle: 'Math & Template', syntaxTags: ['+ - * / %', '${expr}'] },
      { levelNumber: 4, title_ko: '자료형 확인(typeof)과 형변환', title_en: 'typeof & Type Conversion', shortTitle: 'typeof & Cast', syntaxTags: ['typeof', 'Number / String / Boolean'] },
      { levelNumber: 5, title_ko: '불리언과 엄격 비교(===, !==, <, >)', title_en: 'Booleans & Strict Comparisons', shortTitle: 'Strict ===', syntaxTags: ['=== / !==', 'true / false'] },
      { levelNumber: 6, title_ko: '출력·변수·형변환·연산 마스터', title_en: 'Section 1 JS Fundamentals Review', shortTitle: 'Sec 1 Review', syntaxTags: ['Sec 1 Review', 'let / typeof / ==='] },
    ],
  },
  {
    id: 'js-basic-sec-2',
    sectionNumber: 2,
    title_ko: '조건 분기와 논리 제어',
    title_en: 'Conditionals & Logical Control',
    levels: [
      { levelNumber: 7, title_ko: 'if / else 조건 분기문', title_en: 'if / else Statements', shortTitle: 'if / else', syntaxTags: ['if () {}', 'else {}'] },
      { levelNumber: 8, title_ko: '다중 조건 분기(else if)', title_en: 'Multi-branch else if', shortTitle: 'else if', syntaxTags: ['else if ()', 'multi-branch'] },
      { levelNumber: 9, title_ko: '논리 연산자(&&, ||, !)', title_en: 'Logical Operators (&&, ||, !)', shortTitle: 'Logic && / ||', syntaxTags: ['&&', '||', '!'] },
      { levelNumber: 10, title_ko: '삼항 연산자(? :) 한 줄 조건 선택', title_en: 'Ternary Operator (? :)', shortTitle: 'Ternary ? :', syntaxTags: ['cond ? a : b', '? :'] },
      { levelNumber: 11, title_ko: 'switch · case · break 고정 값 분기', title_en: 'switch / case / break Statements', shortTitle: 'switch / case', syntaxTags: ['switch / case', 'break / default'] },
      { levelNumber: 12, title_ko: '조건 분기와 논리 제어 종합', title_en: 'Section 2 Conditionals Review', shortTitle: 'Sec 2 Review', syntaxTags: ['Sec 2 Review', 'if / ? : / switch'] },
    ],
  },
  {
    id: 'js-basic-sec-3',
    sectionNumber: 3,
    title_ko: '반복문과 루프 제어',
    title_en: 'Loops & Iteration Control',
    levels: [
      { levelNumber: 13, title_ko: 'for 반복문과 카운터 변수', title_en: 'for Loops & Counters', shortTitle: 'for Loop', syntaxTags: ['for (let i=0; ...)', 'i++'] },
      { levelNumber: 14, title_ko: 'while 반복문과 break·continue', title_en: 'while Loops, break & continue', shortTitle: 'while & break', syntaxTags: ['while ()', 'break / continue'] },
      { levelNumber: 15, title_ko: '중첩 for 반복문과 2차원 격자 패턴', title_en: 'Nested for Loops & 2D Patterns', shortTitle: 'Nested for', syntaxTags: ['nested for', '2D grid'] },
      { levelNumber: 16, title_ko: '배열 순회(for...of)와 누적 합계', title_en: 'for...of Loops', shortTitle: 'for...of Loop', syntaxTags: ['for (const x of arr)', 'sum += x'] },
      { levelNumber: 17, title_ko: '반복문과 루프 제어 종합', title_en: 'Section 3 Loops & Control Review', shortTitle: 'Sec 3 Review', syntaxTags: ['Sec 3 Review', 'for / while / for...of'] },
    ],
  },
  {
    id: 'js-basic-sec-4',
    sectionNumber: 4,
    title_ko: '문자열 메서드와 Math 수학 함수',
    title_en: 'String Methods & Math Functions',
    levels: [
      { levelNumber: 18, title_ko: '문자열 길이·인덱싱과 공백·대소문자 정리', title_en: 'String Length, Indexing, trim & Case', shortTitle: 'String Basics', syntaxTags: ['str.length, str[0]', '.trim(), .toUpperCase()'] },
      { levelNumber: 19, title_ko: '문자열 탐색·자르기·나누기', title_en: 'String Search, Slice & Split', shortTitle: 'String Methods', syntaxTags: ['.includes, .indexOf', '.slice, .split'] },
      { levelNumber: 20, title_ko: 'Math 객체 숫자 처리(round, floor, ceil, max, min, abs)', title_en: 'Math Object Functions', shortTitle: 'Math Object', syntaxTags: ['Math.round / floor / ceil', 'Math.max / min / abs'] },
      { levelNumber: 21, title_ko: '문자열·Math 기초 종합', title_en: 'Section 4 Strings & Math Review', shortTitle: 'Sec 4 Review', syntaxTags: ['Sec 4 Review', 'string / Math'] },
    ],
  },
  {
    id: 'js-basic-sec-5',
    sectionNumber: 5,
    title_ko: '함수(function)와 화살표 함수',
    title_en: 'Functions, Scope & Arrow Functions',
    levels: [
      { levelNumber: 22, title_ko: 'function 함수 선언과 return 반환값', title_en: 'Function Declarations & return', shortTitle: 'Functions', syntaxTags: ['function fn()', 'return'] },
      { levelNumber: 23, title_ko: '기본 매개변수·지역 스코프와 클로저 기초', title_en: 'Default Parameters, Scope & Closures', shortTitle: 'Scope & Closure', syntaxTags: ['param = default', 'scope / closure'] },
      { levelNumber: 24, title_ko: '함수 표현식과 화살표 함수(=>)', title_en: 'Function Expressions & Arrow Functions', shortTitle: 'Arrow =>', syntaxTags: ['(x) => expr', 'arrow fn'] },
      { levelNumber: 25, title_ko: '함수 선언·스코프·화살표 함수 종합', title_en: 'Section 5 Functions, Scope & Arrow Functions Review', shortTitle: 'Sec 5 Review', syntaxTags: ['Sec 5 Review', 'function / closure / =>'] },
    ],
  },
  {
    id: 'js-basic-sec-6',
    sectionNumber: 6,
    title_ko: '배열 메서드와 고차함수',
    title_en: 'Array Methods & Higher-Order Functions',
    levels: [
      { levelNumber: 26, title_ko: '배열 인덱싱, length와 push·pop', title_en: 'Arrays, Indexing, length, push & pop', shortTitle: 'Array Basics', syntaxTags: ['arr[i], .length', '.push / .pop'] },
      { levelNumber: 27, title_ko: '배열 탐색·슬라이싱·결합(includes, indexOf, slice, join)', title_en: 'Array Search, Slicing & Joining', shortTitle: 'Array Methods', syntaxTags: ['.includes / .indexOf', '.slice / .join'] },
      { levelNumber: 28, title_ko: '배열 변환 map()과 순회 forEach()', title_en: 'Array map() & forEach()', shortTitle: 'map & forEach', syntaxTags: ['.map()', '.forEach()'] },
      { levelNumber: 29, title_ko: '조건 선별 filter()와 탐색 find()', title_en: 'Array filter() & find()', shortTitle: 'filter & find', syntaxTags: ['.filter()', '.find()'] },
      { levelNumber: 30, title_ko: '누적 집계 reduce()', title_en: 'Array reduce()', shortTitle: 'reduce()', syntaxTags: ['.reduce(acc, cur)', 'accumulator'] },
      { levelNumber: 31, title_ko: '배열 메서드와 고차함수 파이프라인 종합', title_en: 'Section 6 Array Methods & HOF Pipeline Review', shortTitle: 'Sec 6 Review', syntaxTags: ['Sec 6 Review', 'map / filter / reduce'] },
    ],
  },
  {
    id: 'js-basic-sec-7',
    sectionNumber: 7,
    title_ko: '객체(Object)와 ES6+ 문법',
    title_en: 'Objects & ES6+ Syntax',
    levels: [
      { levelNumber: 32, title_ko: '객체 리터럴({ key: value })과 속성 접근·수정', title_en: 'Object Literals & Property Access', shortTitle: 'Object Basics', syntaxTags: ['{ key: val }', 'obj.key / obj[k]'] },
      { levelNumber: 33, title_ko: '객체 순회(Object.keys, values, entries)와 객체 배열', title_en: 'Object Iteration & Object Arrays', shortTitle: 'Object Loop', syntaxTags: ['Object.keys / values', 'Object.entries'] },
      { levelNumber: 34, title_ko: '배열·객체 구조 분해 할당(Destructuring)', title_en: 'Array & Object Destructuring', shortTitle: 'Destructuring', syntaxTags: ['const [a, b]', 'const { name }'] },
      { levelNumber: 35, title_ko: '전개 연산자(...)로 복사·병합하기', title_en: 'Spread Syntax (...) for Copy & Merge', shortTitle: 'Spread ...', syntaxTags: ['[...arr]', '{ ...obj, k: v }'] },
      { levelNumber: 36, title_ko: '객체와 ES6+ 데이터 처리 종합', title_en: 'Section 7 Objects & ES6+ Data Processing Review', shortTitle: 'Sec 7 Review', syntaxTags: ['Sec 7 Review', 'object / ...spread'] },
    ],
  },
  {
    id: 'js-basic-sec-8',
    sectionNumber: 8,
    title_ko: '웹 문서(DOM) 제어와 이벤트',
    title_en: 'DOM Manipulation & Events',
    levels: [
      { levelNumber: 37, title_ko: 'DOM 요소 선택(querySelector)과 textContent', title_en: 'querySelector, querySelectorAll & textContent', shortTitle: 'querySelector', syntaxTags: ['querySelector', '.textContent'] },
      { levelNumber: 38, title_ko: '클래스 제어(classList.add/remove/toggle/contains)', title_en: 'classList Controls', shortTitle: 'classList', syntaxTags: ['classList.add', '.toggle()'] },
      { levelNumber: 39, title_ko: '인라인 스타일 수정(style)과 요소 생성(createElement)', title_en: 'Dynamic Styles & createElement', shortTitle: 'Style & Create', syntaxTags: ['el.style', 'createElement'] },
      { levelNumber: 40, title_ko: '클릭 이벤트 처리(addEventListener)', title_en: 'Click Events (addEventListener)', shortTitle: 'Click Event', syntaxTags: ['addEventListener', 'click'] },
      { levelNumber: 41, title_ko: '자바스크립트 베이직 파이널 마스터 종합', title_en: 'JavaScript Basics Final Master Review', shortTitle: 'JS Master', syntaxTags: ['JS Final Master', 'DOM & logic'] },
    ],
  },
];

// Python Big Data Sections & Levels (4 Sections, 23 Levels — matches docs/py-bigdata/PY_BIGDATA_ROADMAP.md)
const PY_BIGDATA_SECTIONS: LevelSection[] = [
  {
    id: 'py-bigdata-sec-1',
    sectionNumber: 1,
    title_ko: 'NumPy 배열 기초와 벡터 연산',
    title_en: 'NumPy Array Basics & Vectorized Math',
    levels: [
      { levelNumber: 1, title_ko: 'NumPy 시작하기와 1차원 배열', title_en: 'NumPy Intro & 1D Arrays', shortTitle: 'NumPy 1D', syntaxTags: ['np.array', '.shape, .dtype'] },
      { levelNumber: 2, title_ko: '규칙 배열 생성 (zeros, ones, arange)', title_en: 'Array Creation (zeros, ones, arange)', shortTitle: 'zeros / arange', syntaxTags: ['np.zeros, np.ones', 'arange, linspace'] },
      { levelNumber: 3, title_ko: '1차원 배열 인덱싱·슬라이싱·마스킹', title_en: '1D Indexing, Slicing & Boolean Masks', shortTitle: 'Array Masking', syntaxTags: ['arr[a:b]', 'arr[arr >= k]'] },
      { levelNumber: 4, title_ko: '벡터 사칙연산과 기본 통계 집계', title_en: 'Vector Arithmetic & Basic Stats', shortTitle: 'Vector Math', syntaxTags: ['arr * k', 'sum, mean, np.round'] },
      { levelNumber: 5, title_ko: '섹션 1 종합 문제풀이', title_en: 'Section 1 Comprehensive Review', shortTitle: 'Sec 1 Review', syntaxTags: ['Sec 1 Review', 'NumPy 1D'] },
    ],
  },
  {
    id: 'py-bigdata-sec-2',
    sectionNumber: 2,
    title_ko: 'NumPy 2차원 행렬과 고급 수치 연산',
    title_en: 'NumPy 2D Matrices & Numerical Pipelines',
    levels: [
      { levelNumber: 6, title_ko: '2차원 행렬 생성·reshape·전치(.T)', title_en: '2D Matrices, reshape & Transpose', shortTitle: 'reshape & .T', syntaxTags: ['reshape, .T', 'mat[r, c]'] },
      { levelNumber: 7, title_ko: '축(axis) 기반 집계와 분산·표준편차', title_en: 'Axis Aggregations, Variance & Std', shortTitle: 'Axis Stats', syntaxTags: ['axis=0 / axis=1', 'std, var, keepdims'] },
      { levelNumber: 8, title_ko: '행렬 곱셈(@, dot)과 조건 분기(where)', title_en: 'Matrix Multiply (@) & np.where', shortTitle: 'Matrix Dot', syntaxTags: ['A @ B, np.dot', 'np.where'] },
      { levelNumber: 9, title_ko: '극값 위치(argmax·argmin)와 1D 정렬 인덱스(np.sort·np.argsort)', title_en: 'Extrema Positions & 1D Functional Sorting', shortTitle: 'argmax / sort', syntaxTags: ['argmax, argmin', 'np.sort, np.argsort'] },
      { levelNumber: 10, title_ko: '값 제한(clip)과 배열 결합(vstack·hstack·concatenate)', title_en: 'Value Clipping & Array Stacking', shortTitle: 'clip & concat', syntaxTags: ['np.clip', 'vstack, hstack, concat'] },
      { levelNumber: 11, title_ko: '섹션 2 종합 문제풀이', title_en: 'Section 2 Comprehensive Review', shortTitle: 'Sec 2 Review', syntaxTags: ['Sec 2 Review', '2D Matrix'] },
    ],
  },
  {
    id: 'py-bigdata-sec-3',
    sectionNumber: 3,
    title_ko: 'Pandas Series와 DataFrame 탐색·필터링',
    title_en: 'Pandas Series & DataFrame Exploration',
    levels: [
      { levelNumber: 12, title_ko: 'Pandas Series 시작하기', title_en: 'Getting Started with pd.Series', shortTitle: 'Pandas Series', syntaxTags: ['pd.Series', '.index, .values'] },
      { levelNumber: 13, title_ko: 'DataFrame 생성과 구조 파악', title_en: 'DataFrame Creation & Inspection', shortTitle: 'DataFrame', syntaxTags: ['pd.DataFrame', 'head, columns, shape'] },
      { levelNumber: 14, title_ko: '라벨(loc)과 위치(iloc) 인덱싱', title_en: 'Label (.loc) & Position (.iloc) Indexing', shortTitle: 'loc & iloc', syntaxTags: ['df.loc[r, c]', 'df.iloc[i, j]'] },
      { levelNumber: 15, title_ko: '조건 필터링과 다중 조건 조합', title_en: 'Boolean Filtering (&, |, ~, isin)', shortTitle: 'DF Filtering', syntaxTags: ['(cond1) & (cond2)', '.isin([...])'] },
      { levelNumber: 16, title_ko: '섹션 3 종합 문제풀이', title_en: 'Section 3 Comprehensive Review', shortTitle: 'Sec 3 Review', syntaxTags: ['Sec 3 Review', 'Pandas filter'] },
    ],
  },
  {
    id: 'py-bigdata-sec-4',
    sectionNumber: 4,
    title_ko: 'Pandas 데이터 정제, 그룹 집계와 실전 결합',
    title_en: 'Data Cleaning, GroupBy & Table Merging',
    levels: [
      { levelNumber: 17, title_ko: '파생 열 생성과 값 정렬 (sort_values, reset_index)', title_en: 'Derived Columns, sort_values & reset_index', shortTitle: 'Sort & Columns', syntaxTags: ["df['new'] =", 'sort_values, reset_index'] },
      { levelNumber: 18, title_ko: '열 구조 정리 (drop, rename)', title_en: 'Column Cleanup (drop & rename)', shortTitle: 'drop / rename', syntaxTags: ['df.drop(columns=...)', 'df.rename(columns=...)'] },
      { levelNumber: 19, title_ko: '결측치 탐지와 정제 (isna, fillna, dropna)', title_en: 'Missing Data Cleaning (isna, fillna, dropna)', shortTitle: 'Missing Data', syntaxTags: ['np.nan, isna', 'fillna, dropna'] },
      { levelNumber: 20, title_ko: '그룹별 집계와 빈도 분석 (groupby)', title_en: 'GroupBy Aggregations & value_counts', shortTitle: 'groupby()', syntaxTags: ['.groupby()', '.agg, value_counts'] },
      { levelNumber: 21, title_ko: '다중 테이블 결합 (pd.merge, pd.concat)', title_en: 'Multi-Table Joins (pd.merge & pd.concat)', shortTitle: 'merge / concat', syntaxTags: ['pd.merge(how=...)', 'pd.concat'] },
      { levelNumber: 22, title_ko: '범주형 원-핫 인코딩과 자료형 변환 (pd.get_dummies, .astype)', title_en: 'Categorical One-Hot Encoding & Casting', shortTitle: 'One-Hot Encode', syntaxTags: ['pd.get_dummies', '.astype(int|float)'] },
      { levelNumber: 23, title_ko: '파이썬 빅데이터 파이널 마스터 종합', title_en: 'Python Big Data Final Master Review', shortTitle: 'BigData Master', syntaxTags: ['BigData Master', 'clean / merge / encode'] },
    ],
  },
];

// Python AI Sections & Levels (3 Sections, 17 Levels — matches docs/py-ai/PY_AI_ROADMAP.md)
const PY_AI_SECTIONS: LevelSection[] = [
  {
    id: 'py-ai-sec-1',
    sectionNumber: 1,
    title_ko: 'AI를 위한 특징 데이터와 텐서 전처리',
    title_en: 'Feature Tensors & AI Data Preprocessing',
    levels: [
      { levelNumber: 1, title_ko: '특징 벡터와 내적 가중합 (np.dot)', title_en: 'Feature Vectors & Dot Product', shortTitle: 'Dot Product', syntaxTags: ['np.dot(x, w) + b', 'linear score'] },
      { levelNumber: 2, title_ko: '배치 데이터(2D)와 행렬 선형 결합', title_en: 'Batch Matrix Linear Layer (X @ W + b)', shortTitle: 'Batch Matrix', syntaxTags: ['X @ W + b', 'batch tensor'] },
      { levelNumber: 3, title_ko: '특징 스케일링 (Min-Max · Z-Score)', title_en: 'Min-Max & Z-Score Feature Scaling', shortTitle: 'Scaling', syntaxTags: ['Min-Max', 'Z-Score'] },
      { levelNumber: 4, title_ko: 'Train/Test 분할과 원-핫 인코딩', title_en: 'Train/Test Split & One-Hot Encoding', shortTitle: 'Train / Test', syntaxTags: ['X[:split]', 'np.eye(k)[y]'] },
      { levelNumber: 5, title_ko: '섹션 1 종합 문제풀이', title_en: 'Section 1 Comprehensive Review', shortTitle: 'Sec 1 Review', syntaxTags: ['Sec 1 Review', 'tensor / scaling'] },
    ],
  },
  {
    id: 'py-ai-sec-2',
    sectionNumber: 2,
    title_ko: '선형 회귀, 손실 함수와 경사 하강법',
    title_en: 'Linear Regression, Loss & Gradient Descent',
    levels: [
      { levelNumber: 6, title_ko: '선형 회귀 예측 함수(predict)와 잔차', title_en: 'Linear Hypothesis & Residual Error', shortTitle: 'Linear Predict', syntaxTags: ['def predict', 'y_pred - y'] },
      { levelNumber: 7, title_ko: '손실 함수 (MSE, MAE, RMSE)', title_en: 'Loss Functions (MSE, MAE, RMSE)', shortTitle: 'Loss (MSE/MAE)', syntaxTags: ['MSE / MAE', 'np.sqrt(mse)'] },
      { levelNumber: 8, title_ko: '미분 기울기(Gradient)와 1회 업데이트', title_en: 'Gradient Computation & Single Update', shortTitle: 'Gradient Step', syntaxTags: ['dw, db', 'w - lr * dw'] },
      { levelNumber: 9, title_ko: '에포크(Epoch) 경사 하강법 학습 루프', title_en: 'Epoch-Based Gradient Descent Loop', shortTitle: 'Epoch Loop', syntaxTags: ['for epoch in range', 'loss loop'] },
      { levelNumber: 10, title_ko: '섹션 2 종합 문제풀이', title_en: 'Section 2 Comprehensive Review', shortTitle: 'Sec 2 Review', syntaxTags: ['Sec 2 Review', 'gradient descent'] },
    ],
  },
  {
    id: 'py-ai-sec-3',
    sectionNumber: 3,
    title_ko: '분류 모델, 활성화 함수와 신경망 기초',
    title_en: 'Classification, Activations & Neural Nets',
    levels: [
      { levelNumber: 11, title_ko: '시그모이드 함수와 로지스틱 이진 분류', title_en: 'Sigmoid & Logistic Binary Classification', shortTitle: 'Sigmoid', syntaxTags: ['1/(1+exp(-z))', 'prob >= 0.5'] },
      { levelNumber: 12, title_ko: '이진 교차 엔트로피 손실(BCE)과 확률 클리핑', title_en: 'Binary Cross-Entropy Loss & Clipping', shortTitle: 'BCE Loss', syntaxTags: ['np.clip(p, eps, 1-eps)', 'BCE loss'] },
      { levelNumber: 13, title_ko: '분류 평가지표 (정확도·정밀도·재현율)', title_en: 'Accuracy, Precision & Recall Metrics', shortTitle: 'Eval Metrics', syntaxTags: ['tp, fp, tn, fn', 'Precision/Recall'] },
      { levelNumber: 14, title_ko: '단층 퍼셉트론과 ReLU 활성화 함수', title_en: 'Step Perceptron & ReLU Activation', shortTitle: 'Perceptron', syntaxTags: ['np.where(z>=0)', 'np.maximum(0, z)'] },
      { levelNumber: 15, title_ko: '다중 클래스 Softmax 확률 변환과 클래스 예측', title_en: 'Multi-Class Softmax & Class Prediction', shortTitle: 'Softmax', syntaxTags: ['softmax(z)', 'np.argmax(probs, 1)'] },
      { levelNumber: 16, title_ko: '2층 신경망(MLP) 순전파와 다중 분류 추론', title_en: '2-Layer MLP Forward & Multi-Class Inference', shortTitle: '2-Layer MLP', syntaxTags: ['relu(X@W1+b1)', 'W2 + b2'] },
      { levelNumber: 17, title_ko: '파이썬 인공지능 파이널 마스터 종합', title_en: 'Python AI Final Master Review', shortTitle: 'AI Master', syntaxTags: ['AI Final Master', 'regression / MLP'] },
    ],
  },
];

// Python Deep Learning Sections & Levels (3 Sections, 18 Levels — matches docs/py-deeplearning/PY_DEEPLEARNING_ROADMAP.md)
const PY_DEEPLEARNING_SECTIONS: LevelSection[] = [
  {
    id: 'py-dl-sec-1',
    sectionNumber: 1,
    title_ko: '계산 그래프와 역전파 (Backpropagation)',
    title_en: 'Computational Graphs & Backpropagation',
    levels: [
      { levelNumber: 1, title_ko: '계산 그래프와 국소 기울기', title_en: 'Computational Graph & Local Gradients', shortTitle: 'Compute Graph', syntaxTags: ['dx = dout * y', 'add / mul grad'] },
      { levelNumber: 2, title_ko: '선형 계층 역전파 (dW, db, dX)', title_en: 'Linear Layer Backprop (dW, db, dX)', shortTitle: 'Linear Backprop', syntaxTags: ['X.T @ dZ', 'dZ @ W.T'] },
      { levelNumber: 3, title_ko: '활성화 함수 역전파 (ReLU · Sigmoid)', title_en: 'Activation Backprop (ReLU & Sigmoid)', shortTitle: 'Act Backprop', syntaxTags: ['dout * (z > 0)', 's * (1 - s)'] },
      { levelNumber: 4, title_ko: 'Softmax 교차 엔트로피(ce)와 통합 기울기(p - y)', title_en: 'Softmax Cross-Entropy & Combined Gradient', shortTitle: 'Softmax CE', syntaxTags: ['np.clip(probs)', '(probs - y_oh) / n'] },
      { levelNumber: 5, title_ko: '2층 MLP 전체 순전파·역전파 학습 루프', title_en: '2-Layer MLP Forward & Backprop Training Loop', shortTitle: 'MLP Training', syntaxTags: ['dH = dZ2 @ W2.T', 'MLP epoch loop'] },
      { levelNumber: 6, title_ko: '섹션 1 종합 문제풀이', title_en: 'Section 1 Comprehensive Review', shortTitle: 'Sec 1 Review', syntaxTags: ['Sec 1 Review', 'backpropagation'] },
    ],
  },
  {
    id: 'py-dl-sec-2',
    sectionNumber: 2,
    title_ko: '정규화와 옵티마이저 (Regularization & Optimizers)',
    title_en: 'Regularization & Optimizers',
    levels: [
      { levelNumber: 7, title_ko: 'L2 정규화와 가중치 감쇠', title_en: 'L2 Regularization & Weight Decay', shortTitle: 'L2 Reg', syntaxTags: ['lam * W', '0.5 * lam * sum'] },
      { levelNumber: 8, title_ko: 'Inverted Dropout 마스킹', title_en: 'Inverted Dropout Masking & Eval Mode', shortTitle: 'Dropout', syntaxTags: ['h * mask / p', 'is_train'] },
      { levelNumber: 9, title_ko: '모멘텀(Momentum) 옵티마이저', title_en: 'SGD with Momentum Optimizer', shortTitle: 'Momentum', syntaxTags: ['v = beta * v + dw', 'w - lr * v'] },
      { levelNumber: 10, title_ko: 'RMSProp과 적응형 학습률 (Adaptive Learning Rate)', title_en: 'RMSProp & Adaptive Learning Rate', shortTitle: 'RMSProp', syntaxTags: ['v += (1-b2)*(dw**2)', 'dw / (sqrt(v)+eps)'] },
      { levelNumber: 11, title_ko: 'Adam 옵티마이저 (m, v 및 편향 보정)', title_en: 'Adam Optimizer (m, v & Bias Correction)', shortTitle: 'Adam Optimizer', syntaxTags: ['m_hat, v_hat', 'Adam step'] },
      { levelNumber: 12, title_ko: '섹션 2 종합 문제풀이', title_en: 'Section 2 Comprehensive Review', shortTitle: 'Sec 2 Review', syntaxTags: ['Sec 2 Review', 'L2 / Dropout / Adam'] },
    ],
  },
  {
    id: 'py-dl-sec-3',
    sectionNumber: 3,
    title_ko: '합성곱 신경망(CNN)과 어텐션 기초',
    title_en: 'CNN Convolutions & Self-Attention',
    levels: [
      { levelNumber: 13, title_ko: '2D 합성곱과 제로 패딩 (np.pad)', title_en: '2D Convolution & Zero-Padding (np.pad)', shortTitle: '2D Conv & Pad', syntaxTags: ['np.pad(img, 1)', 'patch * kernel'] },
      { levelNumber: 14, title_ko: '2D Max Pooling과 Flatten → Linear', title_en: '2D Max Pooling & Flatten Bridge', shortTitle: 'Max Pooling', syntaxTags: ['np.max(patch)', '.flatten() @ W'] },
      { levelNumber: 15, title_ko: 'Scaled Dot-Product Self-Attention (Q · K · V)', title_en: 'Scaled Dot-Product Self-Attention (QKV)', shortTitle: 'Self-Attention', syntaxTags: ['Q @ K.T / sqrt', 'attn @ V'] },
      { levelNumber: 16, title_ko: '인과 마스크(Causal Mask) Self-Attention과 문맥 집계', title_en: 'Causal Mask Self-Attention & Context', shortTitle: 'Causal Mask', syntaxTags: ['np.where(mask==1)', 'causal -1e9'] },
      { levelNumber: 17, title_ko: 'Residual Connection과 LayerNorm', title_en: 'Residual Connection & Layer Normalization', shortTitle: 'Res & LayerNorm', syntaxTags: ['x + fx', 'LayerNorm'] },
      { levelNumber: 18, title_ko: '딥러닝 심화 파이널 마스터 종합', title_en: 'Deep Learning Final Master Review', shortTitle: 'DL Master', syntaxTags: ['DL Final Master', 'CNN & Attention'] },
    ],
  },
];

// Generic Section Generator for Any Track
export function getCourseSections(trackId: string, moduleId: string, totalLevels: number = 20, skills: string[] = []): LevelSection[] {
  const normTrack = trackId.toLowerCase();
  const normModule = moduleId.toLowerCase();

  if (normTrack === 'python' && (normModule === 'py-basic' || normModule === 'py_basic' || normModule === 'python-basic' || normModule === 'python_basic')) {
    return PYTHON_BASIC_SECTIONS;
  }
  if (normModule === 'py-bigdata' || normModule === 'py_bigdata' || normModule === 'python-bigdata' || normModule === 'python_bigdata') {
    return PY_BIGDATA_SECTIONS;
  }
  if (normModule === 'py-ai' || normModule === 'py_ai' || normModule === 'python-ai' || normModule === 'python_ai') {
    return PY_AI_SECTIONS;
  }
  if (
    normModule === 'py-deeplearning' ||
    normModule === 'py_deeplearning' ||
    normModule === 'python-deeplearning' ||
    normModule === 'python_deeplearning' ||
    normModule === 'deeplearning'
  ) {
    return PY_DEEPLEARNING_SECTIONS;
  }
  if (normModule === 'web-html' || normModule === 'web_html' || (normTrack === 'web' && normModule === 'html')) {
    return WEB_HTML_SECTIONS;
  }
  if (normModule === 'web-css' || normModule === 'web_css') {
    return WEB_CSS_SECTIONS;
  }
  if (normModule === 'web-responsive' || normModule === 'web_responsive') {
    return WEB_RESPONSIVE_SECTIONS;
  }
  if (normModule === 'web-tailwind' || normModule === 'web_tailwind') {
    return WEB_TAILWIND_SECTIONS;
  }
  if (normModule === 'web-interactive' || normModule === 'web_interactive' || normModule === 'interactive') {
    return WEB_INTERACTIVE_SECTIONS;
  }
  if (
    normModule === 'js-basic' ||
    normModule === 'js_basic' ||
    (normTrack === 'javascript' && (normModule === 'javascript' || normModule === 'js'))
  ) {
    return JS_BASIC_SECTIONS;
  }
  if (
    normModule === 'vb-basic' ||
    normModule === 'vb_basic' ||
    (normTrack === 'vb' && normModule === 'vb')
  ) {
    return VB_BASIC_SECTIONS;
  }
  if (
    normModule === 'c-basic' ||
    normModule === 'c_basic' ||
    (normTrack === 'c' && normModule === 'c')
  ) {
    return C_BASIC_SECTIONS;
  }

  // Generic 3-4 sections division
  const sectionCount = Math.max(2, Math.min(4, Math.ceil(totalLevels / 5)));
  const levelsPerSection = Math.ceil(totalLevels / sectionCount);

  const sections: LevelSection[] = [];
  let currentLevel = 1;

  for (let s = 1; s <= sectionCount; s++) {
    const endLevel = Math.min(totalLevels, currentLevel + levelsPerSection - 1);
    if (currentLevel > totalLevels) break;

    const skillTitle = skills[s - 1] || `핵심 프로그래밍 ${s}단계`;
    const levels: LevelItem[] = [];

    for (let l = currentLevel; l <= endLevel; l++) {
      levels.push({
        levelNumber: l,
        title_ko: `${skillTitle} (${l}레벨)`,
        title_en: `${skillTitle} (Level ${l})`,
        syntaxTags: [normTrack, `Lv.${l}`],
      });
    }

    sections.push({
      id: `${normModule}-sec-${s}`,
      sectionNumber: s,
      title_ko: skillTitle,
      title_en: skillTitle,
      levels,
    });

    currentLevel = endLevel + 1;
  }

  return sections;
}
