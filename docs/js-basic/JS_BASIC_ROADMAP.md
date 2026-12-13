# 🟨 자바스크립트 베이직 (`js-basic`) 마스터 커리큘럼 로드맵

- **트랙 ID**: `js-basic` (`javascript` 언어 트랙)
- **실습 UI 티어**: **Tier 1 — JS 블록 + 타이핑 하이브리드 스튜디오** (마지막 DOM 섹션 `Lv.37~41`은 상단 `index.html` 읽기 전용 참조 패널 `HtmlReferencePanel` 연동)
- **총 규모 (유기적 8개 섹션 · 41레벨 · 575문항)**:
  - 일반 **33레벨 × 15문항** = 495문항 (`S1/S3/S5/S7` `block/standard` ↔ `S2/S4/S6/S8` `typing/fill_blank` + `S9` 복합 빈칸 + `S10~11` `fix_bug` + `S12~13` `one_line` + `S14~15` `predict_output`)
  - 섹션 종합 **8레벨 × 10문항** = 80문항 (`unlockedBlocks: []` — `S1~3` 복합 빈칸 + `S4~6` `fix_bug` + `S7~8` `one_line` + `S9~10` `predict_output`)
- **설계 원칙**: 1레벨당 핵심 개념 1~2개만 다루어 인지 과부하를 방지하고, 누락되었던 기초(형변환, 중첩 반복, 문자열·배열 필수 메서드, `Math`, 클로저 기초, 객체 순회)를 보강하며, 기존 과밀 구간(`? :`/`switch`, `function`/`=>`, `map`/`filter`/`reduce`, 구조분해/`...`)을 독립 레벨로 분리했습니다.

---

## 해금 블록 키 규격
`'js_comment'`, `'js_log'`, `'js_var'`, `'js_assign'`, `'js_if'`, `'js_for'`, `'js_while'`, `'js_func'`, `'js_return'`, `'js_stmt'` (`unlockedBlocks`에는 해당 레벨 블록 문항 S1/S3/S5/S7에 실제 사용되는 키만 선언, 종합 레벨은 항상 `[]`).

---

## Section 1. 출력·변수·자료형과 연산 (`Lv 1 ~ Lv 6`, 6레벨)

### Lv 1. `console.log()` 출력과 한 줄 주석 (`//`) *(기존 Lv.1 보존)*
- **학습 목표**: 콘솔에 문자열과 숫자를 출력하고 한 줄 주석으로 설명을 남깁니다.
- **신규 도입**: `console.log(...)`, 문자열 리터럴 `"..."`, 한 줄 주석 `//`, `;`
- **누적 복습**: 첫 레벨(이전 문항 출력 형식 누적)
- **엄격 금지**: 변수(`let`/`const`), 템플릿 리터럴, 산술·비교 연산자, 조건문, 반복문
- **해금 블록 키**: `['js_comment', 'js_log']`

### Lv 2. 변수 선언(`let`, `const`)과 재할당·복합 대입 *(기존 Lv.2 보존)*
- **학습 목표**: 재할당 가능한 `let`과 상수 `const`를 구분하고 복합 대입으로 값을 갱신합니다.
- **신규 도입**: `let`, `const`, 변수 재할당 `=`, `+=`, `-=`, `*=`
- **누적 복습**: Lv 1 `console.log`, `//`
- **엄격 금지**: `typeof`, `Number()`, 템플릿 리터럴, 비교/논리 연산자, 조건문, 반복문
- **해금 블록 키**: `['js_comment', 'js_log', 'js_var', 'js_assign']`

### Lv 3. 산술 연산과 템플릿 리터럴 (`` `${}` ``) *(기존 Lv.3 보존)*
- **학습 목표**: 사칙·나머지 연산을 계산하고 백틱 템플릿 리터럴로 문장에 삽입합니다.
- **신규 도입**: `+`, `-`, `*`, `/`, `%`, 괄호 우선순위, `` `...${expr}...` ``
- **누적 복습**: Lv 1~2 `let`, `const`, `+=`, `console.log`
- **엄격 금지**: `typeof`, `Number()`/`String()`, 비교 연산자, `Math`, 조건문, 반복문
- **해금 블록 키**: `['js_comment', 'js_log', 'js_var', 'js_assign']`

### Lv 4. 자료형 확인(`typeof`)과 형변환 (`Number`, `String`, `Boolean`) *(신규 보강)*
- **학습 목표**: 값의 자료형을 `typeof`로 판별하고 문자열·숫자·불리언 간 명시적 변환과 `+` 연결 차이를 이해합니다.
- **신규 도입**: `typeof x`, `Number(s)`, `String(n)`, `Boolean(v)`, 문자열 `+` vs 숫자 덧셈 구분
- **누적 복습**: Lv 1~3 `let`, `const`, 산술 연산, 템플릿 리터럴
- **엄격 금지**: 엄격 비교 `===`/`!==`, `if/else`, 반복문, `Math`, 배열
- **해금 블록 키**: `['js_comment', 'js_log', 'js_var', 'js_assign']`

### Lv 5. 불리언과 엄격 비교 (`===`, `!==`, `<`, `>`, `<=`, `>=`) *(기존 Lv.4 보존)*
- **학습 목표**: 불리언 `true`/`false`와 형변환 없는 엄격 일치 비교 및 대소 비교를 사용합니다.
- **신규 도입**: `true`, `false`, `===`, `!==`, `<`, `>`, `<=`, `>=`
- **누적 복습**: Lv 1~4 변수, 산술, `typeof`, `Number`/`String`
- **엄격 금지**: `==`/`!=`(느슨한 비교), `if/else`, 논리 연산자(`&&`, `||`), 삼항, 반복문
- **해금 블록 키**: `['js_comment', 'js_log', 'js_var', 'js_assign']`

### Lv 6. [섹션 1 종합] 출력·변수·형변환·연산 마스터 (`10문항`)
- **학습 목표**: 출력, 변수 갱신, 산술·템플릿 리터럴, 자료형 판별·변환, 엄격 비교를 종합 점검합니다.
- **신규 도입**: 없음 (섹션 1 종합)
- **누적 복습**: Lv 1~5 전 개념
- **엄격 금지**: `if/else`, 논리 연산자, 삼항, `switch`, 반복문, 배열, 함수
- **해금 블록 키**: `[]`

---

## Section 2. 조건 분기와 논리 제어 (`Lv 7 ~ Lv 12`, 6레벨)

### Lv 7. `if` / `else` 양방향 조건 분기 *(기존 Lv.6 보존)*
- **학습 목표**: 조건식의 참·거짓에 따라 두 갈래 흐름 중 하나를 실행합니다.
- **신규 도입**: `if (...) { ... }`, `else { ... }`
- **누적 복습**: Lv 1~5 엄격 비교, 변수 갱신, 템플릿 리터럴
- **엄격 금지**: `else if`, `&&`/`||`/`!`, 삼항 `? :`, `switch`, 반복문, 배열
- **해금 블록 키**: `['js_comment', 'js_log', 'js_var', 'js_assign', 'js_if']`

### Lv 8. `else if` 다중 조건 분기 *(기존 Lv.7 보존)*
- **학습 목표**: 세 갈래 이상의 조건 구간을 위에서 아래 우선순위로 분기하고 중첩 조건을 다룹니다.
- **신규 도입**: `else if (...) { ... }`, 중첩 `if`
- **누적 복습**: Lv 7 `if/else`, Lv 5 비교 경계, Lv 4 형변환
- **엄격 금지**: `&&`/`||`/`!`, 삼항 `? :`, `switch`, 반복문, 배열
- **해금 블록 키**: `['js_comment', 'js_log', 'js_var', 'js_assign', 'js_if']`

### Lv 9. 논리 연산자 (`&&`, `||`, `!`) *(기존 Lv.8 보존)*
- **학습 목표**: 여러 조건을 논리곱·논리합·부정으로 조합해 복합 조건을 판별합니다.
- **신규 도입**: `&&`, `||`, `!`
- **누적 복습**: Lv 7~8 `if`/`else if`/`else`, Lv 5 엄격 비교
- **엄격 금지**: 삼항 `? :`, `switch`, 반복문, 배열
- **해금 블록 키**: `['js_comment', 'js_log', 'js_var', 'js_assign', 'js_if']`

### Lv 10. 삼항 연산자 (`? :`) 한 줄 조건 선택 *(기존 Lv.9 분할)*
- **학습 목표**: 조건에 따라 두 값 중 하나를 한 줄 식으로 선택해 변수나 템플릿에 바로 반영합니다.
- **신규 도입**: `cond ? a : b` 삼항 연산자
- **누적 복습**: Lv 7~9 조건식·논리 연산, Lv 3 템플릿 리터럴
- **엄격 금지**: 중첩 삼항, `switch`, 반복문, 배열
- **해금 블록 키**: `['js_comment', 'js_log', 'js_var', 'js_assign', 'js_if']`

### Lv 11. `switch` · `case` · `break` 고정 값 분기 *(기존 Lv.9 분할)*
- **학습 목표**: 일치하는 고정 케이스를 찾아 분기하고 `break`와 `default`로 안전하게 제어합니다.
- **신규 도입**: `switch`, `case`, `break`(switch 전용), `default`
- **누적 복습**: Lv 5~10 조건 분기와 값 비교
- **엄격 금지**: 반복문, 루프 제어(`continue`), 의도적 fallthrough, 배열
- **해금 블록 키**: `['js_comment', 'js_log', 'js_var', 'js_stmt']`

### Lv 12. [섹션 2 종합] 조건 분기와 논리 제어 (`10문항`)
- **학습 목표**: `if/else if/else`, 논리 연산자, 삼항 연산자, `switch` 분기를 종합 판단합니다.
- **신규 도입**: 없음 (섹션 2 종합)
- **누적 복습**: Lv 1~11 전 개념
- **엄격 금지**: 반복문, 배열, 함수, 객체
- **해금 블록 키**: `[]`

---

## Section 3. 반복문과 루프 제어 (`Lv 13 ~ Lv 17`, 5레벨)

### Lv 13. `for` 반복문과 카운터·누적 합계 *(기존 Lv.11 보존)*
- **학습 목표**: 정해진 횟수만큼 반복하며 카운터를 변화시키고 합계를 누적합니다.
- **신규 도입**: `for (let i = ...; ...; i++)`, `i--`, 합계 누적
- **누적 복습**: Lv 2 복합 대입, Lv 7~9 조건 분기, Lv 10 삼항
- **엄격 금지**: `while`, `break`/`continue`, 중첩 반복, 배열, `for...of`
- **해금 블록 키**: `['js_comment', 'js_log', 'js_var', 'js_assign', 'js_if', 'js_for']`

### Lv 14. `while` 조건 반복과 `break` · `continue` *(기존 Lv.12 보존)*
- **학습 목표**: 조건이 참인 동안 반복하는 `while`과 반복 흐름 제어 `break`/`continue`를 다룹니다.
- **신규 도입**: `while (cond) { ... }`, 루프 `break`, `continue`
- **누적 복습**: Lv 13 `for` 누적, Lv 9 논리 연산, Lv 11 `switch`의 `break` 대비
- **엄격 금지**: 중첩 반복, 배열, `for...of`, `do-while`
- **해금 블록 키**: `['js_comment', 'js_log', 'js_var', 'js_assign', 'js_if', 'js_while', 'js_stmt']`

### Lv 15. 중첩 `for` 반복문과 2차원 격자 패턴 *(신규 보강)*
- **학습 목표**: 바깥 반복과 안쪽 반복을 조합해 곱셈표·행열 문자열 격자를 출력합니다.
- **신규 도입**: 2중 `for` 반복문, 행 문자열 누적(`let row = ""`)
- **누적 복습**: Lv 13~14 반복·루프 제어, Lv 3 문자열 연결·템플릿 리터럴
- **엄격 금지**: 배열·인덱싱, `for...of`, `Math`, 함수
- **해금 블록 키**: `['js_comment', 'js_log', 'js_var', 'js_assign', 'js_if', 'js_for']`

### Lv 16. `for...of` 배열 순회 기초 *(기존 Lv.13 보존)*
- **학습 목표**: 배열 리터럴을 `for...of`로 한 요소씩 꺼내며 조건 카운팅과 합산을 수행합니다.
- **신규 도입**: 배열 리터럴 `[v1, v2, ...]`, `for (const item of arr)` 순회
- **누적 복습**: Lv 13~15 반복 누적 및 조건 분기
- **엄격 금지**: 배열 인덱스 접근(`arr[0]`), `.length`, `.push()`/`.pop()` (모두 Lv 26에서 학습), `.map`/`.filter`/`.reduce`, 문자열 메서드
- **해금 블록 키**: `['js_comment', 'js_log', 'js_var', 'js_assign', 'js_if', 'js_for']`

### Lv 17. [섹션 3 종합] 반복문과 루프 제어 (`10문항`)
- **학습 목표**: `for`, `while`, `break`/`continue`, 중첩 `for`, `for...of` 순회를 종합 검증합니다.
- **신규 도입**: 없음 (섹션 3 종합)
- **누적 복습**: Lv 1~16 전 개념
- **엄격 금지**: 배열 인덱싱/`arr.length`/`push`/`pop`, 문자열 메서드, `Math`, 함수, 객체
- **해금 블록 키**: `[]`

---

## Section 4. 문자열 메서드와 `Math` 수학 함수 (`Lv 18 ~ Lv 21`, 4레벨) *(신규 기초 섹션)*

### Lv 18. 문자열 길이·인덱싱과 공백·대소문자 정리 (`.trim`, `.toUpperCase`, `.toLowerCase`)
- **학습 목표**: 문자열 길이(`.length`)와 첫 글자(`str[0]`)를 읽고, 공백 제거(`.trim()`) 및 대소문자 변환이 원본을 바꾸지 않는 새 문자열을 반환함을 이해합니다.
- **신규 도입**: `str.length`, `str[0]`, `.trim()`, `.toUpperCase()`, `.toLowerCase()`
- **누적 복습**: Lv 3~4 문자열·형변환, Lv 13~16 반복문
- **엄격 금지**: `.includes`/`.slice`/`.split`/`.join`, 배열 인덱싱/`arr.length`, `Math`, 함수
- **해금 블록 키**: `['js_comment', 'js_log', 'js_var', 'js_assign', 'js_if']`

### Lv 19. 문자열 탐색·자르기·나누기 (`.includes`, `.indexOf`, `.slice`, `.split`)
- **학습 목표**: 부분 문자열 포함 여부(`.includes`)와 위치(`.indexOf`), 구간 추출(`.slice`), 구분자 분할(`.split`) 결과를 `for...of`로 순회합니다.
- **신규 도입**: `str.includes(sub)`, `str.indexOf(sub)`, `str.slice(start, end)`, `str.split(sep)` (`for (const w of str.split(...))` 순회)
- **누적 복습**: Lv 18 문자열 길이·공백·대소문자, Lv 16 `for...of` 순회
- **엄격 금지**: `.join()`(Lv 27에서 학습), 분할 배열에 인덱스(`parts[0]`) 또는 `.length` 사용(Lv 26에서 학습), `Math`, 함수
- **해금 블록 키**: `['js_comment', 'js_log', 'js_var', 'js_assign', 'js_if', 'js_for']`

### Lv 20. `Math` 객체 숫자 처리 (`round`, `floor`, `ceil`, `max`, `min`, `abs`)
- **학습 목표**: `Math` 메서드로 소수 반올림·버림·올림·절댓값 및 최댓값·최솟값을 구합니다.
- **신규 도입**: `Math.round`, `Math.floor`, `Math.ceil`, `Math.abs`, `Math.max`, `Math.min`
- **누적 복습**: Lv 3~4 산술 연산·`Number()`, Lv 10 삼항, Lv 16 `for...of`
- **엄격 금지**: `Math.random()`(결정론 출력 유지), 배열 `.length`/`push`, 함수, 객체
- **해금 블록 키**: `['js_comment', 'js_log', 'js_var', 'js_assign', 'js_if']`

### Lv 21. [섹션 4 종합] 문자열·`Math` 기초 (`10문항`)
- **학습 목표**: 문자열 정규화·탐색·분할(`for...of`)과 `Math` 수치 계산을 함께 점검합니다.
- **신규 도입**: 없음 (섹션 4 종합)
- **누적 복습**: Lv 1~20 전 개념
- **엄격 금지**: `Math.random`, 배열 인덱스·`.length`·`.join()`, 함수, 객체
- **해금 블록 키**: `[]`

---

## Section 5. 함수(`function`)와 화살표 함수 (`Lv 22 ~ Lv 25`, 4레벨)

### Lv 22. `function` 함수 선언과 `return` 반환값 *(기존 Lv.14 분할)*
- **학습 목표**: 매개변수를 받아 계산 결과를 `return`으로 돌려주는 함수를 선언하고 호출 결과를 활용합니다.
- **신규 도입**: `function name(a, b) { ... return ...; }`, `console.log` 출력 vs `return` 반환 구분
- **누적 복습**: Lv 1~20 조건·반복·문자열·`Math`
- **엄격 금지**: 기본 매개변수, 화살표 함수 `=>`, 클로저 상태 갱신, 배열 인덱싱/고차함수
- **해금 블록 키**: `['js_comment', 'js_log', 'js_var', 'js_assign', 'js_if', 'js_func', 'js_return', 'js_stmt']`

### Lv 23. 기본 매개변수·지역 스코프와 클로저(Closure) 기초 *(신규 보강)*
- **학습 목표**: 기본 매개변수로 누락 인자를 처리하고, 함수/블록 스코프 규칙과 **내부 함수가 외부 변수를 기억·갱신하는 클로저 기초**를 이해합니다.
- **신규 도입**: `function greet(name = "Guest")`, 블록·함수 스코프, 내부 함수가 외부 `let` 변수를 캡처해 상태를 갱신하는 클로저 카운터 기초
- **누적 복습**: Lv 22 `function`/`return`, Lv 2 `let`/`const`
- **엄격 금지**: 화살표 함수 `=>`(Lv 24에서 학습), 배열 고차함수, 객체, DOM
- **해금 블록 키**: `['js_comment', 'js_log', 'js_var', 'js_assign', 'js_func', 'js_return', 'js_stmt']`

### Lv 24. 함수 표현식과 화살표 함수 (`=>`) *(기존 Lv.14 분할)*
- **학습 목표**: 변수에 담는 함수 표현식과 간결한 화살표 함수(`(x) => expr` 및 `{ return ...; }`)를 작성합니다.
- **신규 도입**: `const fn = (a, b) => ...`, 암묵적 단일 식 반환 vs 블록 본문
- **누적 복습**: Lv 22~23 `function`, 기본 매개변수, 클로저, 문자열·`Math`
- **엄격 금지**: 배열 고차함수(`map`/`filter`/`reduce`), 배열 `.length`/`push`, 객체, DOM
- **해금 블록 키**: `['js_comment', 'js_log', 'js_var', 'js_assign', 'js_if', 'js_func', 'js_return', 'js_stmt']` (단일 식 `=>`는 `js_var`, `{ return ...; }` 블록 본문은 `js_stmt`로 조립하며 실제 사용 키만 유지)

### Lv 25. [섹션 5 종합] 함수 선언·스코프·화살표 함수 (`10문항`)
- **학습 목표**: `function` 선언, 기본 매개변수, 스코프/클로저, 화살표 함수를 종합 점검합니다.
- **신규 도입**: 없음 (섹션 5 종합)
- **누적 복습**: Lv 1~24 전 개념
- **엄격 금지**: 배열 인덱스/메서드(`push`/`map`/`filter`/`reduce`), 객체, DOM
- **해금 블록 키**: `[]`

---

## Section 6. 배열 메서드와 고차함수 (`Lv 26 ~ Lv 31`, 6레벨)

### Lv 26. 배열 인덱싱, `.length`와 `.push()` · `.pop()` *(기존 Lv.16 보존)*
- **학습 목표**: 배열의 0 기반 인덱스 읽기·수정, 길이(`.length`), 끝 요소 추가·제거(`.push`, `.pop`)를 익힙니다.
- **신규 도입**: `arr[i]`, `arr[i] = v`, `arr.length`, `arr.push(v)`, `arr.pop()`
- **누적 복습**: Lv 13 `for` 인덱스 반복, Lv 16 `for...of`, Lv 22~24 함수
- **엄격 금지**: `.slice`/`.join` on array, `.map`/`.forEach`/`.filter`/`.find`/`.reduce`, 구조분해, 객체
- **해금 블록 키**: `['js_comment', 'js_log', 'js_var', 'js_assign', 'js_for', 'js_stmt']`

### Lv 27. 배열 탐색·슬라이싱·결합 (`.includes`, `.indexOf`, `.slice`, `.join`) *(신규 보강)*
- **학습 목표**: 배열에서 값 포함 여부와 위치를 찾고, 원본을 유지한 채 부분 배열 복사(`.slice`) 및 문자열 결합(`.join`)을 수행합니다.
- **신규 도입**: `arr.includes(v)`, `arr.indexOf(v)`, `arr.slice(s, e)`, `arr.join(sep)`
- **누적 복습**: Lv 26 배열 인덱싱·`.length`·`.push`, Lv 19 문자열 `.split()` ↔ `.join()` 연결
- **엄격 금지**: `.map`/`.forEach`/`.filter`/`.find`/`.reduce`, 전개 `...`, 구조분해, 객체
- **해금 블록 키**: `['js_comment', 'js_log', 'js_var', 'js_assign', 'js_if', 'js_stmt']`

### Lv 28. 배열 변환 `map()`과 순회 `forEach()` *(기존 Lv.17 분할)*
- **학습 목표**: 화살표 콜백을 넘겨 모든 요소를 새 배열로 변환(`.map()`)하거나 각 요소마다 작업을 실행(`.forEach()`)합니다.
- **신규 도입**: `arr.map((x) => ...)`, `arr.forEach((x) => ...)`
- **누적 복습**: Lv 24 화살표 함수, Lv 26~27 배열 기초·`.join()`
- **엄격 금지**: `.filter`/`.find`/`.reduce`, 객체, 구조분해, 전개 `...`
- **해금 블록 키**: `['js_comment', 'js_log', 'js_var', 'js_assign', 'js_stmt']`

### Lv 29. 조건 선별 `filter()`와 탐색 `find()` *(기존 Lv.17 분할)*
- **학습 목표**: 조건에 맞는 요소들만 추린 새 배열(`.filter()`)과 첫 일치 요소(`.find()`)를 구합니다.
- **신규 도입**: `arr.filter((x) => ...)`, `arr.find((x) => ...)`
- **누적 복습**: Lv 28 `map`/`forEach`, Lv 24 화살표 함수, Lv 9 논리 조건
- **엄격 금지**: `.reduce()`, 객체, 구조분해, 전개 `...`
- **해금 블록 키**: `['js_comment', 'js_log', 'js_var', 'js_assign', 'js_if', 'js_stmt']`

### Lv 30. 누적 집계 `reduce()` *(기존 Lv.17 분할)*
- **학습 목표**: 누산기(`acc`)와 초기값을 이용해 배열의 합계·곱·최댓값을 하나의 값으로 집계합니다.
- **신규 도입**: `arr.reduce((acc, cur) => ..., init)`
- **누적 복습**: Lv 28~29 `map`/`filter` 체이닝, Lv 20 `Math`, Lv 24 화살표 함수
- **엄격 금지**: 객체, 구조분해, 전개 `...`, DOM
- **해금 블록 키**: `['js_comment', 'js_log', 'js_var', 'js_stmt']`

### Lv 31. [섹션 6 종합] 배열 메서드와 고차함수 파이프라인 (`10문항`)
- **학습 목표**: 배열 인덱싱·조작·탐색·결합(`join`)과 `map`/`filter`/`find`/`reduce` 파이프라인을 종합 점검합니다.
- **신규 도입**: 없음 (섹션 6 종합)
- **누적 복습**: Lv 1~30 전 개념
- **엄격 금지**: 객체, 구조분해, 전개 `...`, DOM
- **해금 블록 키**: `[]`

---

## Section 7. 객체(`Object`)와 ES6+ 문법 (`Lv 32 ~ Lv 36`, 5레벨)

### Lv 32. 객체 리터럴(`{ key: value }`)과 속성 접근·수정 *(기존 Lv.18 보존)*
- **학습 목표**: 키-값 쌍으로 객체를 만들고 점(`.`)·대괄호(`[]`) 표기로 속성을 읽고 수정·추가합니다.
- **신규 도입**: `{ key: value }`, `obj.prop`, `obj["prop"]`, 속성 수정·추가
- **누적 복습**: Lv 1~31 변수, 조건, 함수, 배열 고차함수
- **엄격 금지**: `Object.keys/values/entries`, 구조분해, 전개 `...`, DOM
- **해금 블록 키**: `['js_comment', 'js_log', 'js_var', 'js_assign', 'js_stmt']`

### Lv 33. 객체 순회 (`Object.keys`, `Object.values`, `Object.entries`)와 객체 배열 *(신규 보강)*
- **학습 목표**: `Object.keys`/`values`/`entries`로 객체의 키·값을 순회(`pair[0]`/`pair[1]`)하고, 객체 배열에 `.map`/`.filter`를 적용합니다.
- **신규 도입**: `Object.keys(obj)`, `Object.values(obj)`, `Object.entries(obj)` (반복 내 `pair[0]`, `pair[1]` 접근), 객체 배열 고차함수
- **누적 복습**: Lv 32 객체 속성, Lv 28~30 `map`/`filter`/`reduce`, Lv 16 `for...of`
- **엄격 금지**: 구조분해 할당(`[k, v]`, `{ name }` 등 Lv 34에서 학습), 전개 `...`(Lv 35에서 학습), DOM
- **해금 블록 키**: `['js_comment', 'js_log', 'js_var', 'js_assign', 'js_for', 'js_stmt']`

### Lv 34. 배열·객체 구조 분해 할당 (Destructuring) *(기존 Lv.19 분할)*
- **학습 목표**: 배열 순서나 객체 속성 이름에 맞춰 필요한 값만 간결하게 변수로 꺼냅니다.
- **신규 도입**: `const [a, b] = arr`, `const { name, age = 20 } = user`, `Object.entries`와 `[k, v]` 결합
- **누적 복습**: Lv 32~33 객체·`Object.entries`, Lv 26 배열 인덱싱
- **엄격 금지**: 전개 연산자 `...`(Lv 35에서 학습), 나머지 매개변수 `...rest`, DOM
- **해금 블록 키**: `['js_comment', 'js_log', 'js_var', 'js_stmt']`

### Lv 35. 전개 연산자 (`...`)로 복사·병합하기 *(기존 Lv.19 분할)*
- **학습 목표**: 전개 연산자(`...`)로 기존 배열과 객체를 안전하게 얕은 복사·병합·부분 덮어쓰기합니다.
- **신규 도입**: `[...a, ...b]`, `{ ...obj, key: newVal }`
- **누적 복습**: Lv 32~34 객체·구조분해, Lv 28~30 고차함수
- **엄격 금지**: DOM API (`document`, `querySelector`)
- **해금 블록 키**: `['js_comment', 'js_log', 'js_var', 'js_stmt']`

### Lv 36. [섹션 7 종합] 객체와 ES6+ 데이터 처리 (`10문항`)
- **학습 목표**: 객체 조작, `Object.keys/values/entries`, 구조 분해 할당, 전개 연산자를 종합 검증합니다.
- **신규 도입**: 없음 (섹션 7 종합)
- **누적 복습**: Lv 1~35 전 개념
- **엄격 금지**: DOM API (`document`, `querySelector`, `addEventListener`)
- **해금 블록 키**: `[]`

---

## Section 8. 웹 문서(DOM) 제어와 이벤트 (`Lv 37 ~ Lv 41`, 5레벨)

*(모든 레벨은 `starterCode` HTML 스니펫을 함께 제공해 상단 `HtmlReferencePanel`에서 구조를 확인하며 학습하며, `predict_output` 문항도 모의 DOM 상태/콘솔 출력을 통해 외부 입력 없이 자급자족 추론하도록 구성합니다.)*

### Lv 37. DOM 요소 선택(`querySelector`, `querySelectorAll`)과 `textContent` *(기존 Lv.21 보존)*
- **학습 목표**: CSS 선택자로 HTML 요소를 찾아 텍스트 내용을 읽고 수정합니다.
- **대표 `starterCode` 예시**: `'<h1 id="title">Welcome</h1>'`, `'<div><p class="row">One</p><p class="row">Two</p></div>'`, `'<span id="score">85</span><span id="badge">None</span>'`
- **신규 도입**: `document.querySelector(sel)`, `document.querySelectorAll(sel)`, `.textContent`
- **누적 복습**: Lv 16 `for...of`, Lv 7~10 조건 분기, Lv 18 문자열 `.trim()`
- **엄격 금지**: `classList`, `element.style`, `createElement`/`appendChild`, `addEventListener`
- **해금 블록 키**: `['js_comment', 'js_log', 'js_var', 'js_assign', 'js_if', 'js_for', 'js_stmt']` (실제 사용 키만 유지)

### Lv 38. 클래스 제어 (`classList.add`, `remove`, `toggle`, `contains`) *(기존 Lv.22 보존)*
- **학습 목표**: 요소의 CSS 클래스를 안전하게 추가·제거·전환해 UI 상태를 바꿉니다.
- **대표 `starterCode` 예시**: `'<button id="btn" class="base">Save</button>'`, `'<div id="modal" class="modal hidden">Alert</div>'`, `'<div><span class="tab">A</span><span class="tab active">B</span></div>'`
- **신규 도입**: `.classList.add(...)`, `.classList.remove(...)`, `.classList.toggle(...)`, `.classList.contains(...)`
- **누적 복습**: Lv 37 `querySelector`/`querySelectorAll`, Lv 7~9 조건, Lv 16 `for...of`
- **엄격 금지**: `element.style`, `createElement`/`appendChild`, `addEventListener`
- **해금 블록 키**: `['js_comment', 'js_log', 'js_var', 'js_assign', 'js_if', 'js_for', 'js_stmt']`

### Lv 39. 인라인 스타일 수정(`style`)과 요소 생성 (`createElement`, `appendChild`) *(기존 Lv.23 보존)*
- **학습 목표**: 자바스크립트로 인라인 스타일 속성을 바꾸고 새 HTML 요소를 만들어 부모에 추가합니다.
- **대표 `starterCode` 예시**: `'<h1 id="hero">Hello</h1>'`, `'<ul id="list"></ul>'`, `'<span id="temp">35</span>'`, `'<ul id="users"></ul>'`
- **신규 도입**: `el.style.color` 등 인라인 스타일, `document.createElement(tag)`, `parent.appendChild(child)`
- **누적 복습**: Lv 37 `querySelector`/`textContent`, Lv 38 `classList`, Lv 16/28 `for...of`/`forEach`, Lv 32~34 객체/배열
- **엄격 금지**: `addEventListener`, `click()` 이벤트 디스패치
- **해금 블록 키**: `['js_comment', 'js_log', 'js_var', 'js_assign', 'js_if', 'js_for', 'js_stmt']`

### Lv 40. 클릭 이벤트 처리 (`addEventListener`) *(기존 Lv.24 보존)*
- **학습 목표**: 버튼 클릭 이벤트 리스너를 등록하고, Lv 23에서 익힌 클로저 상태나 DOM 요소를 반응형으로 갱신합니다.
- **대표 `starterCode` 예시**: `'<button id="plus">+1</button><span id="num">0</span>'`, `'<button id="tog">Toggle</button><div id="box" class="box">Box</div>'`, `'<button id="add">Add</button><ul id="items"></ul>'`
- **신규 도입**: `el.addEventListener("click", () => { ... })`, 클로저 외부 변수 + DOM 갱신 연동, 테스트용 `.click()` 호출
- **누적 복습**: Lv 23 클로저 스코프, Lv 24 화살표 함수, Lv 37~39 `querySelector`/`classList`/`createElement`
- **엄격 금지**: ES6 미지원 브라우저 API (`fetch`, `localStorage`, `window.alert`)
- **해금 블록 키**: `['js_comment', 'js_log', 'js_var', 'js_assign', 'js_if', 'js_func', 'js_stmt']`

### Lv 41. [섹션 8 파이널] 자바스크립트 베이직 파이널 마스터 종합 (`10문항`) *(기존 Lv.25 보존+누적 확장)*
- **학습 목표**: 자료형 변환, 함수·화살표 함수·클로저, 배열 고차함수, 객체·구조분해·전개 연산자, DOM 선택·클래스·생성·클릭 이벤트까지 전 과정을 종합 완성합니다.
- **대표 `starterCode` 예시**: `'<h2 id="title">Profile</h2><span id="tag" class="tag">Basic</span>'`, `'<div><span class="price">10</span><span class="price">20</span><span class="price">30</span></div><p id="sum">0</p>'`, `'<button id="add">Add</button><ul id="cart"></ul>'`
- **신규 도입**: 없음 (전 섹션 종합)
- **누적 복습**: Lv 1~40 전 개념
- **엄격 금지**: `fetch`, 비동기 `async/await` (중급 과정)
- **해금 블록 키**: `[]`
