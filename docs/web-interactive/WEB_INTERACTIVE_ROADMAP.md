# ⚡ HTML · CSS · JS 웹 인터랙션 (`web-interactive`) 커리큘럼 로드맵

이 문서는 **TypingCode V2**의 Tier 2-B 중급 웹 인터랙션 과정(`web-interactive`) 공식 커리큘럼 설계안입니다.
**"1레벨 = 학습자가 한 번에 체득 가능한 1~2개 핵심 인터랙션 개념"** 원칙에 따라, 총 레벨 수나 섹션당 레벨 수를 임의로 고정하지 않고 **4개 섹션 · 19개 레벨 · 265문항**으로 유기적으로 구성했습니다.

- **실습 UI 티어**: Tier 2-B VS Code 스타일 웹 스튜디오 ([`WebPracticeStudio.tsx`](file:///d:/Projects/TypingCode_V2/src/components/practice/WebPracticeStudio.tsx))
  - 좌측 `Activity Bar` + `EXPLORER`(`index.html 🔒`, `style.css 🔒`, `script.js ✏️`) + `Lv.N 학습 설명` + `핵심 문법` 칩 / 누적 치트시트
  - 중앙 멀티 탭 코드 에디터 (`script.js` 기본 활성, `index.html`·`style.css` 읽기 전용 탭 1클릭 전환, `TypingStage` 언마운트 없음)
  - 우측 상·하단 미리보기 (`실행 화면` 위 / `목표 화면` 아래, `allowScripts: true`로 실제 클릭·입력 인터랙션 체험 + 드롭다운 뷰포트 전환)
- **문항 규격**: Tier 2-A/2-B 15-Step(일반 레벨 15개 × 15문항 = 225문항) / 10-Step(섹션 종합 4개 × 10문항 = 40문항) = **총 265문항**
- **선행 과정**: `web-html` + `web-css` + `js-basic` (특히 `js-basic` Lv.37~41 DOM 기초)

---

## 1. 전체 섹션 및 레벨 구성표 (4섹션 · 19레벨 · 265문항)

| 섹션 | 레벨 범위 | 레벨 수 | 종합 레벨 | 문항 수 | 핵심 학습 목표 |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Sec 1. DOM 상태 제어와 이벤트 기초** | Lv 1 ~ 5 | 5 | Lv 5 | 70 Q | 클릭 이벤트·상태 변수, 클래스 토글·다크모드, 스타일·속성 잠금, `dataset`·`event.target` |
| **Sec 2. 인터랙티브 UI 컴포넌트 패턴** | Lv 6 ~ 10 | 5 | Lv 10 | 70 Q | 탭 메뉴, 아코디언·`aria-expanded`, 모달·`Escape` 키보드, 드롭다운·배너 토글 |
| **Sec 3. 입력 폼 검증과 실시간 피드백** | Lv 11 ~ 14 | 4 | Lv 14 | 55 Q | `input` 실시간 글자 수·미리보기, `submit` `preventDefault` 검증, 체크박스·셀렉트 옵션 계산 |
| **Sec 4. 동적 리스트, 검색 필터와 상태 저장** | Lv 15 ~ 19 | 5 | Lv 19 | 70 Q | `createElement`·`appendChild`, 이벤트 위임 완료·삭제, 실시간 검색 필터, `localStorage`+JSON |
| **합계** | **Lv 1 ~ 19** | **19 Lv** | **4개** | **265 Q** | **HTML · CSS · JS 3파일 통합 실전 UI 완성** |

---

## 2. 레벨별 상세 커리큘럼 설계

### Section 1. DOM 상태 제어와 이벤트 기초 (`Lv 1 ~ 5`, 70문항)
| Lv | 제목 | 핵심 문법 / API | 대표 인터랙션 UI (HTML + CSS + JS) | 문항 |
| :---: | :--- | :--- | :--- | :---: |
| **1** | 클릭 이벤트와 카운터 상태 제어 | `addEventListener('click')`, `let count`, `textContent` | `+` / `-` / `Reset` 카운터 카드 | 15 |
| **2** | 클래스 토글과 다크모드 전환 | `classList.toggle`, `add`, `remove`, `contains` | 다크모드 토글 카드 · 좋아요 버튼 활성 전환 | 15 |
| **3** | 스타일·속성 제어와 버튼 잠금 | `element.style`, `setAttribute`, `disabled` | 진행 바 너비 변경 · 1회 클릭 후 버튼 비활성화 | 15 |
| **4** | 데이터 속성(`dataset`)과 이벤트 대상 | `event.target`, `dataset` | 색상 테마 선택 팔레트 · 별점 버튼 그룹 | 15 |
| **5** | **섹션 1 종합 문제풀이** | Sec 1 누적 통합 | 카운터 + 다크모드 + 비활성화 + `dataset` 종합 | 10 |

### Section 2. 인터랙티브 UI 컴포넌트 패턴 (`Lv 6 ~ 10`, 70문항)
| Lv | 제목 | 핵심 문법 / API | 대표 인터랙션 UI (HTML + CSS + JS) | 문항 |
| :---: | :--- | :--- | :--- | :---: |
| **6** | 탭(Tab) 메뉴 전환 패턴 | `querySelectorAll`, `forEach`, `.active` 일괄 전환 | 3개 탭 버튼 + 대응 콘텐츠 패널 전환 | 15 |
| **7** | 아코디언(Accordion)과 접근성 속성 | `nextElementSibling`, `aria-expanded`, `.open` | FAQ 질문 클릭 시 답변 펼치기/접기 | 15 |
| **8** | 모달(Modal) 열기·닫기와 키보드 이벤트 | `keydown`, `e.key === 'Escape'`, 배경 클릭 | 팝업 모달 열기/닫기 및 `Escape` 키 닫기 | 15 |
| **9** | 드롭다운 메뉴와 외부 클릭 닫기 | `stopPropagation`, `Node.contains`, `.hidden` | 프로필 드롭다운 열기·외부 클릭 닫기 | 15 |
| **10** | **섹션 2 종합 문제풀이** | Sec 1~2 누적 통합 | 탭·아코디언·모달·드롭다운·알림 배너 종합 | 10 |

### Section 3. 입력 폼 검증과 실시간 피드백 (`Lv 11 ~ 14`, 55문항)
| Lv | 제목 | 핵심 문법 / API | 대표 인터랙션 UI (HTML + CSS + JS) | 문항 |
| :---: | :--- | :--- | :--- | :---: |
| **11** | `input` 이벤트와 실시간 글자 수 카운터 | `addEventListener('input')`, `value`, `trim`, `length` | 닉네임 실시간 미리보기 · 최대 글자 수 경고 | 15 |
| **12** | `submit` 제어와 폼 유효성 검증 | `addEventListener('submit')`, `e.preventDefault()` | 로그인/회원가입 필수 입력·비밀번호 길이 검증 | 15 |
| **13** | 체크박스와 셀렉트 기반 동적 계산 | `change`, `checked`, `Number(select.value)` | 옵션 체크·수량 선택에 따른 총액 계산기 | 15 |
| **14** | **섹션 3 종합 문제풀이** | Sec 1~3 누적 통합 | 실시간 카운터 + 폼 검증 + 옵션 가격 계산 종합 | 10 |

### Section 4. 동적 리스트, 검색 필터와 상태 저장 (`Lv 15 ~ 19`, 70문항)
| Lv | 제목 | 핵심 문법 / API | 대표 인터랙션 UI (HTML + CSS + JS) | 문항 |
| :---: | :--- | :--- | :--- | :---: |
| **15** | 동적 요소 생성과 리스트 추가 | `createElement`, `appendChild`, `input.value = ''` | 할 일(Todo) · 태그 항목 동적 추가 | 15 |
| **16** | 이벤트 위임으로 동적 항목 완료·삭제 | `closest`, `classList.toggle('done')`, `remove()` | 추가된 할 일 클릭 완료 표시 및 삭제 버튼 | 15 |
| **17** | 실시간 검색 필터링과 빈 결과 안내 | `toLowerCase`, `includes`, `.hidden`, 카운트 표시 | 카드/리스트 실시간 키워드 검색 & "결과 없음" 안내 | 15 |
| **18** | `localStorage`와 JSON 상태 저장·복원 | `localStorage.setItem/getItem`, `JSON.stringify/parse` | 새로고침 후에도 유지되는 다크모드·할 일 저장 | 15 |
| **19** | **웹 인터랙션 파이널 마스터 종합** | Sec 1~4 전 과정 통합 | HTML·CSS·JS 종합 인터랙티브 앱 패턴 검증 | 10 |

---

## 3. 3파일 연동 및 채점 설계 (`WebPracticeStudio` + `WebPreview` + `jsEvaluator`)

*(아래 4개 연동 항목은 로드맵 승인 직후 2단계 구현에서 반영합니다.)*

1. **파일 저장 및 3파일 프리뷰 연동**:
   - `index.html` (`🔒 읽기 전용`): `question.starterCode`에 저장 → `WebPracticeStudio` 읽기 전용 탭 표시 + `WebPreview` `htmlCode` 전달
   - `style.css` (`🔒 읽기 전용`): `question.workspaceFiles` / `round.workspaceFiles`의 `{ path: 'style.css', content: '...' }`로 주입 → `WebPracticeStudio` 읽기 전용 탭 표시 + `WebPreview` `cssCode` 전달
   - `script.js` (`✏️ 편집`): `question.targetCode` / `templateCode` → `WebPreview` `jsCode` (`allowScripts: true`) 전달
2. **이벤트 시뮬레이션 기반 자동 채점 (`TestCase.domEvents`)**:
   - `script.js` 내부에 인위적인 `.click()`이나 `console.log()`를 넣지 않고 실제 웹 코드 그대로 작성합니다 (`실행 화면`·`목표 화면` 모두 초기 상태로 렌더링되며 클릭/입력 시 실시간 반응).
   - `TestCase`에 선택 필드 `domEvents?: Array<{ selector?: string; type: 'click' | 'input' | 'change' | 'submit' | 'keydown'; value?: string; key?: string; checked?: boolean }>`를 추가(Supabase `test_cases` JSONB에 무중단 저장)하고, `evaluateJsSubmission`이 `userCode`와 `targetCode`에 동일한 `domEvents` 시퀀스를 재생한 뒤 최종 **DOM 상태 스냅샷 + `localStorage` 상태 + `stdout`**을 비교해 0ms 로컬 채점합니다.
3. **`localStorage` 샌드박스 지원 (Lv 18)**:
   - `jsEvaluator.ts`: 인메모리 `MockStorage`(`getItem`/`setItem`/`removeItem`/`clear`)를 샌드박스 `localStorage`에 바인딩하고 실행 결과 스냅샷에 포함합니다.
   - `WebPreview.tsx`: `sandbox="allow-scripts"`(`allow-same-origin` 미추가) 보안을 유지한 채, iframe 내부 `localStorage` 접근 시 SecurityError가 나지 않도록 경량 인메모리 `Storage` 심(shim)을 `<script>` 앞에 주입합니다.
4. **라우팅 편입 (`page.tsx`)**:
   - `isWebInteractive` 플래그를 추가해 `isWebStudioTrack` 및 JS 제출 채점(`evaluateJsSubmission`) 경로에 연결합니다.
5. **개념 애니메이션 예정 마크 (`PLANNED_CONCEPT_LEVELS`)**:
   - 핵심 분기점 4개 레벨: `Lv 1` (DOM 이벤트 리스너 흐름), `Lv 6` (다중 탭 상태 전환), `Lv 12` (폼 `submit` `preventDefault` 흐름), `Lv 16` (이벤트 위임 버블링).
