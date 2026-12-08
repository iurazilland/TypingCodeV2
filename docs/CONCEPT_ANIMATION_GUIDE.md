# 🎬 문법 개념 애니메이션 제작 가이드 (Concept Animation Guide)

TypingCode V2의 핵심 문법 섹션(변수, 자료형, 조건문, 반복문, 자료구조, 함수 등)에 진입할 때, 입문자가 **10~12초 만에 개념의 본질을 직관적으로 이해**할 수 있도록 만드는 **웹 키네틱 모션그래픽 제작 표준 문서**입니다.

---

## 1. 방식 선정 배경 (왜 웹 키네틱 모션그래픽인가?)

동영상(MP4 / AI 영상 생성), Rive(`.riv`), 정적 슬라이드, 웹 키네틱 모션그래픽을 비교 검증한 결과, TypingCode V2의 공식 제작 표준으로 **순수 웹 키네틱 모션그래픽(React + CSS/SVG + Web Audio SFX + 3D 마스코트 3표정)**을 채택합니다.

| 비교 항목 | AI 영상 (Veo·Kling MP4) | Rive (`.riv`) | 정적 슬라이드 | **웹 키네틱 모션그래픽 (채택)** |
| :--- | :---: | :---: | :---: | :---: |
| **논리 전달 정확도** | 낮음 (인과관계 깨짐 잦음) | 높음 | 보통 | **최상 (코드로 100% 정밀 제어)** |
| **제작·수정 속도** | 낮음 (재생성 반복 필요) | 낮음 (별도 툴·리깅 필요) | 빠름 | **빠름 (공통 엔진 위 씬만 작성)** |
| **학생 주목도** | 높음 | 높음 | 낮음 (스킵 잦음) | **높음 (자동 재생 + 원색 전환 + SFX)** |
| **서버/트래픽 부담** | 편당 300KB~수 MB | 편당 30~80KB | 낮음 | **사실상 0 (공통 마스코트 3장 ~31KB)** |
| **한/영 다국어 대응** | 영상 내 텍스트 처리 난해 | 별도 바인딩 필요 | 쉬움 | **완벽 (문자열 객체로 즉시 전환)** |

---

## 2. 핵심 연출 5대 규칙 (Motion Design Grammar)

TypingClub 스타일의 고밀도 flat 모션그래픽 연출을 웹 표준으로 재구성한 5가지 필수 요소입니다.

### ① 풀스크린 원색 배경 + 강렬한 전환 (Color-Block Stage)
어두운 카드 박스 안에 가두지 않고 **16:9 스테이지 전체 배경색을 장면마다 과감히 전환**합니다.

| 장면 역할 | 권장 배경색 (HEX) | 전환 효과 |
| :--- | :---: | :--- |
| **오프닝 타이틀 / 피날레** | `#FFF7E0` (Warm Cream) | 방사형 버스트(`burst-anim`) |
| **배경 / 원리 제시** | `#2F74D0` (Cobalt Blue) | 대각선 컬러 바 와이프(`diag-wipe`) |
| **가능 / 긍정 예시 (`✓`)** | `#88C136` (Fresh Lime) | 배경 즉시 스냅 + 돋보기 줌인(`zoom-ring`) |
| **문제 / 막힘 대비 (`?`)** | `#F59352` (Warm Orange) | 배경 즉시 스냅 + 흔들림(`confused-shake`) |
| **핵심 해법 / 결론** | `#5EC2F2` (Sky Blue) | 중앙 원형 아이리스 확장(`iris-anim`) |

### ② 최상단 고정 말풍선 + 우측 상단 3D 마스코트 (5시 방향 꼬리)
캐릭터는 **우측 상단 원래 위치(`top: 54px, right: 20px`)와 원래 크기(`92×92px`, 흰색 테두리 4px)**를 유지하고, 최상단(`top: 12px`) 좌측 개념 배지와 우측 `효과음 ON` 버튼 사이 간격 전체를 채우는 **고정 크기 대형 말풍선(`height: 74px`, 텍스트 중앙 정렬, 5시 방향 꼬리)**을 `ConceptMotionModal`이 공통 렌더링합니다.
- 말풍선은 시선이 가장 먼저 닿는 최상단(`top: 12px`)에 배치되고, 본문 시각 카드 영역은 스테이지 세로 중앙 부근(`padding: 68px 36px 28px 36px`, 최대 폭 `480~538px`)에 배치해 말풍선과 애니메이션이 한눈에 들어오며 우측 상단 마스코트와 겹치지 않게 유지합니다.
- `tired` 표정일 때는 말풍선에 연한 붉은 경고 테두리가 자동 적용되며, 핵심 파이썬 키워드(`True`, `False`, `print()`, `if`, `for`, `while` 등)는 자동 색상 강조됩니다.
- 위성 배지(`?`, `✓`, `∞`, `★`, `while` 등)는 마스코트 우측 상단 외곽에 배치해 말풍선 꼬리와 겹치지 않게 합니다.

### ③ 극단적 텍스트 절제 원칙 (Minimal Copy Rule)
학생이 "글을 읽는다"고 느끼는 순간 이탈합니다. **문장이 아니라 시각 대비와 기호로 이해**시킵니다.
- **전체 텍스트 분량**: 10~12초 전체 영상 통틀어 **핵심 카피 최대 2줄(줄당 3~5단어)** 이내.
- **하단 자막 바 금지**: 긴 설명 문장이나 하단 자막 알약(caption pill)을 두지 않습니다.
- **코드 문법 벽 금지**: `print(type(int("10")))` 같은 복합 구문 대신 `10`, `3.14`, `"A"`, `int`, `float`, `str`처럼 핵심 토큰만 노출합니다.
- **기호 우선**: 설명 문장 대신 `→`, `✓`, `?`, `×5` 기호와 색 대비로 의미를 전달합니다.

### ④ 10~12초 · 4장면 자동 재생 공식 (4-Scene Story Arc)
사용자가 버튼을 누르지 않아도 **열리자마자 영상처럼 자동으로 이어서 재생**됩니다.

| 구간 | 시간 (권장) | 역할 | 연출 핵심 |
| :---: | :---: | :--- | :--- |
| **Scene 1** | `~2.0s` | **키네틱 타이틀** | 핵심 영문 키워드 타일(`T Y P E`, `F O R` 등) 스프링 낙하 + 버스트 (글자 0줄) |
| **Scene 2** | `~2.6s` | **전제 / 상황 제시** | 대각선 와이프 후 핵심 원리 1컷 시각화 + **핵심 카피 1줄** |
| **Scene 3** | `~3.2s` | **대비 (`✓` vs `?`)** | 전반부(라임): 기존 방식/단순 사례 `✓` → 후반부(오렌지): 막히는 지점 `?` + 땀방울 마스코트 (글자 0줄) |
| **Scene 4** | `~3.6s` | **해법 / 결론** | 원형 아이리스 전환 후 핵심 문법 2~3개 카드 순차 팝업 + **결론 카피 1줄** |

### ⑤ Web Audio API 제로용량 효과음 (Zero-KB SFX)
외부 MP3 파일 없이 브라우저 표준 `AudioContext`로 4가지 기본 효과음을 합성합니다.
- `playPop(freq)`: 타일·비트·카드 등장 시 경쾌한 피치 상승 팝음
- `playWhoosh()`: 대각선 와이프·아이리스 전환 시 밴드패스 노이즈 스윕
- `playDing(notes)`: 긍정(`✓`)·완료 시 맑은 2~3화음 차임
- `playBoing()`: 막힘(`?`)·에러 시 귀여운 하강 사인파

> **Autoplay 및 교실 환경 규칙**: 최초 로드 시에는 **음소거(`sfxEnabled = false`)**로 시작하고, 우측 상단 `🔇 소리 켜기` 버튼 또는 스테이지 클릭 시 `AudioContext`를 활성화합니다.

---

## 3. 공식 3D 컴퓨터 마스코트 에셋 규격

전 커리큘럼에서 일관된 브랜드 정체성을 유지하기 위해 **3D 매트 클레이 레트로-모던 컴퓨터 마스코트** 1종을 공용 에셋으로 사용합니다.

### 캐릭터 아트 바이블
- **외형**: 둥근 매트 크림색(`off-white`) 모니터 머리·몸통 + 파스텔 하늘색 라운드 테두리·허리 트림 + 슬레이트 블루 벙어리장갑 팔·다리 + 머리 위 빛나는 시안 전구 안테나.
- **얼굴(네이비 화면)**: 글자나 코드를 띄우지 않고 **빛나는 시안 LED 눈·입과 핑크 픽셀 볼터치**로만 감정 표현.
- **필수 표정 3종**:
  1. `neutral`: 동그란 호기심 눈(`O O`) — 전제/상황 설명
  2. `tired`: 반쯤 감긴 피곤한 눈 + 파란 땀방울 — 반복 노가다·막힘·에러 상황
  3. `happy`: 활짝 웃는 아치형 눈(`^ ^`) + 손 흔들기 — 문법 해결·완료 순간

### 에셋 파일 위치
- **원본 레퍼런스 시트**:
  - [typingcode_pc_mascot_sheet.jpg](file:///d:/Projects/TypingCode_V2/mascot/typingcode_pc_mascot_sheet.jpg)
  - [typingcode_pc_mascot_sheet.pdf](file:///d:/Projects/TypingCode_V2/mascot/typingcode_pc_mascot_sheet.pdf)
- **앱 실전 도입 시 권장 경로**:
  - `public/mascot/pc-happy.webp` (또는 `.jpg`, `260×260px`, ~10KB)
  - `public/mascot/pc-neutral.webp` (`260×260px`, ~10KB)
  - `public/mascot/pc-tired.webp` (`260×260px`, ~10KB)

---

## 4. 표준 레퍼런스 스토리보드: `type` (자료형) 편

확정된 11.4초 초압축 레퍼런스 예시입니다.

| 장면 | 시간 | 배경색 | 마스코트 & 배지 | 화면 연출 | 표시 텍스트 |
| :---: | :---: | :---: | :---: | :--- | :--- |
| **1** | `0.0–2.0s` | `#FFF7E0` | 숨김 | `T` `Y` `P` `E` 컬러 타일 순차 낙하 + 방사형 버스트 | *(없음)* |
| **2** | `2.0–4.6s` | `#2F74D0` | `neutral` + `01` | 대각선 와이프 → 8칸 메모리 스트립에 `01000001` 순차 점등 | `컴퓨터 = 오직 0과 1` |
| **3a** | `4.6–6.2s` | `#88C136` | `happy` + `✓` | 점선 원형 스포트라이트 `10` → `1010 ✓` | *(없음)* |
| **3b** | `6.2–7.8s` | `#F59352` | `tired` + `?` | `3.14 ?` · `"A" ?` 카드 흔들림 | *(없음)* |
| **4** | `7.8–11.4s` | `#5EC2F2` | `happy` + `★` | 아이리스 확장 → `10 (int)` · `3.14 (float)` · `"A" (str)` 3카드 순차 등장 | `타입 = 0과 1의 저장 규칙!` |

---

## 5. 파이썬 기본과정 확장 후보 (8대 핵심 개념 콘셉트)

추후 실제 앱에 도입할 때 우선 제작을 권장하는 8개 핵심 개념의 4장면 콘셉트 요약입니다.

| 개념 ID | 대상 섹션/주제 | Scene 2 (전제) | Scene 3 (`✓` vs `?`) | Scene 4 (핵심 결론) |
| :--- | :--- | :--- | :--- | :--- |
| `var` | 변수 (`=`) | 값들이 허공에 흩어짐 | 하나는 기억 `✓` vs 10개는 까먹음 `?` | 이름표 붙은 상자 (`score = 10`) · **`변수 = 이름 붙인 상자`** |
| `type` | 자료형 (`type`) | 메모리 `01000001` | `10→1010 ✓` vs `3.14? "A"?` | `int / float / str` · **`타입 = 0과 1의 저장 규칙`** |
| `if` | 조건문 (`if/else`) | 컨베이어에 `🍎`·`🍏` 등장 | 빨간색만 통과 `✓` vs 섞이면 혼란 `?` | 갈림길 게이트 (`if` / `else`) · **`조건 = 길 나누기`** |
| `for` | 반복문 (`for`) | 같은 파란 블록 5개 쌓임 | 2번은 OK `✓` vs 100번은 땀방울 `?` | 1블록 + `for × 5` 링 · **`for = 정해진 횟수 반복`** |
| `while` | 조건 반복 (`while`) | 바구니에 사과 담기 | 횟수 알면 `for ✓` vs 언제 찰지 모름 `?` | 게이지 찰 때까지 자동 회전 · **`while = 조건 만족까지 반복`** |
| `list` | 리스트 (`list`) | 사과 5개가 제각각 흩어짐 | 변수 5개 따로 `a1~a5 ?` | 번호 칸막이 열차 `[0][1][2]` · **`리스트 = 번호 붙은 묶음`** |
| `dict` | 딕셔너리 (`dict`) | 사물함이 번호로만 나열 | 3번 칸이 뭐였지? `?` | 이름 열쇠(`"name" → 값`) 직행 · **`딕셔너리 = 이름으로 찾기`** |
| `def` | 함수 (`def`) | 4단계 작업을 매번 반복 | 복붙 3번마다 수정 지옥 `?` | 버튼 1개짜리 마법 상자 `def` · **`함수 = 나만의 버튼 만들기`** |

---

## 6. 향후 앱 연동 아키텍처 청사진 (구현 시 참고)

실제 TypingCode V2 연습 화면(`src/app/practice/[language]/[level]/page.tsx`)에 연동할 때는 아래 경량 구조를 권장합니다.

1. **공통 플레이어 컴포넌트 (`src/components/practice/ConceptMotionModal.tsx`)**:
   - 16:9 풀스크린 스테이지, 타임라인 루프(`requestAnimationFrame`), 4구간 진행바, `⏸/▶`, `↺ 처음부터`, `1~4 장면 점프`, `🔇/🔊 효과음`, `KO/EN` 언어 연동, `🚀 바로 연습 시작` 닫기 버튼을 공통 제공.
   - `prefers-reduced-motion` 미디어 쿼리 감지 시 과한 이동/흔들림 애니메이션 자동 완화.
2. **개념별 씬 레지스트리 (`src/components/practice/concepts/*.tsx`)**:
   - 각 개념(`type`, `for`, `if` 등)은 자기 4개 씬의 시각 요소와 `COPY(ko/en)`만 정의.
   - 공통 모션 유틸(대각선 와이프, 아이리스 확장, 마스코트 버블, Web Audio SFX 훅 `useMotionSfx`)을 재사용.
3. **노출 트리거 정책**:
   - 커리큘럼 메타(`conceptId?: string`)가 지정된 레벨에 최초 진입 시 1회 자동 오픈 (`localStorage`에 `tc_seen_concept_<id>` 저장).
   - 이미 본 학습자도 연습 페이지 헤더의 `🎬 개념 보기` 버튼으로 언제든 재열람 가능.

---

## 7. 제작 검수 체크리스트 (Do / Don't)

새 문법 애니메이션을 1편 완성할 때마다 아래 7가지를 반드시 점검합니다.

- [ ] **총 재생 시간**: **10~13초** 이내로 끊어지는가?
- [ ] **텍스트 절제**: 전체 카피가 **핵심 2줄 이하(줄당 3~5단어)**이고 하단 장문 자막이 없는가?
- [ ] **직관성**: 소리 없이(무음 상태) 처음 보는 초보자가 봐도 1회 시청으로 원리가 잡히는가?
- [ ] **마스코트 일관성**: 우측 상단 원형 버블에서 공용 3D 마스코트 3표정(`neutral/tired/happy`)만 사용했는가?
- [ ] **다국어 대응**: `ko` / `en` 전환 시 레이아웃 깨짐이나 줄바꿈 넘침이 없는가?
- [ ] **효과음 정책**: 최초 로드 시 강제 발화하지 않고, 사용자 클릭 후 `Web Audio API`로만 재생되는가?
- [ ] **무외부 의존성**: 추가 npm 패키지, MP4, MP3 없이 순수 React/CSS/SVG + 공용 마스코트 이미지로 동작하는가?

---

## 8. 100% 동일 질감 재현용 레퍼런스 코드 (복사·재사용)

새 대화창이나 추후 작업 시 **지금 확정된 탄성·전환·효과음 질감을 오차 없이 재현**하기 위한 핵심 구현 스니펫입니다.

### 8-1. 핵심 CSS Keyframes (스프링 탄성·와이프·아이리스)
```css
@keyframes tileDrop {
  0%   { transform: translateY(-62px) rotate(var(--r0, -18deg)) scale(0.45); opacity: 0; }
  65%  { transform: translateY(6px) rotate(var(--r1, 4deg)) scale(1.08); opacity: 1; }
  100% { transform: translateY(0) rotate(var(--r2, 0deg)) scale(1); opacity: 1; }
}
@keyframes diagWipe {
  0%   { transform: translate(-115%, 15%) rotate(-28deg); opacity: 1; }
  55%  { transform: translate(0%, 0%) rotate(-28deg); opacity: 1; }
  100% { transform: translate(115%, -15%) rotate(-28deg); opacity: 0; }
}
@keyframes irisPop {
  0%   { transform: translate(-50%, -50%) scale(0); opacity: 0.95; }
  75%  { transform: translate(-50%, -50%) scale(1.05); opacity: 0.9; }
  100% { transform: translate(-50%, -50%) scale(1.25); opacity: 0; }
}
@keyframes burstScale {
  0%   { transform: scale(0.35) rotate(-12deg); opacity: 0; }
  35%  { opacity: 0.95; }
  100% { transform: scale(1.25) rotate(12deg); opacity: 0; }
}
@keyframes bubblePop {
  0%   { transform: scale(0.7) rotate(-8deg); opacity: 0; }
  60%  { transform: scale(1.08) rotate(3deg); opacity: 1; }
  100% { transform: scale(1) rotate(0deg); opacity: 1; }
}
@keyframes confusedShake {
  0%, 100% { transform: translateX(0) rotate(0deg); }
  22% { transform: translateX(-6px) rotate(-5deg); }
  48% { transform: translateX(6px) rotate(5deg); }
  74% { transform: translateX(-3px) rotate(-2deg); }
}
```

### 8-2. Web Audio API 효과음 합성기 (4종)
```ts
export function createMotionSfx() {
  let ctx: AudioContext | null = null;
  const ensure = () => (ctx ??= new AudioContext());
  return {
    pop(freq = 520, delay = 0) {
      const c = ensure(), t = c.currentTime + delay;
      const o = c.createOscillator(), g = c.createGain();
      o.type = 'sine'; o.frequency.setValueAtTime(freq, t);
      o.frequency.exponentialRampToValueAtTime(freq * 1.65, t + 0.08);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.14, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.11);
      o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + 0.12);
    },
    whoosh() {
      const c = ensure(), dur = 0.22;
      const b = c.createBuffer(1, c.sampleRate * dur, c.sampleRate);
      const d = b.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
      const s = c.createBufferSource(); s.buffer = b;
      const f = c.createBiquadFilter(); f.type = 'bandpass';
      f.frequency.setValueAtTime(340, c.currentTime);
      f.frequency.exponentialRampToValueAtTime(1600, c.currentTime + dur);
      const g = c.createGain(); g.gain.setValueAtTime(0.1, c.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + dur);
      s.connect(f); f.connect(g); g.connect(c.destination); s.start();
    },
    ding(notes = [523, 659]) {
      const c = ensure();
      notes.forEach((n, i) => {
        const t = c.currentTime + i * 0.09;
        const o = c.createOscillator(), g = c.createGain();
        o.type = 'triangle'; o.frequency.setValueAtTime(n, t);
        g.gain.setValueAtTime(0.001, t);
        g.gain.linearRampToValueAtTime(0.13, t + 0.015);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.26);
        o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + 0.28);
      });
    },
    boing() {
      const c = ensure(), t = c.currentTime;
      const o = c.createOscillator(), g = c.createGain();
      o.type = 'sine'; o.frequency.setValueAtTime(320, t);
      o.frequency.exponentialRampToValueAtTime(185, t + 0.2);
      g.gain.setValueAtTime(0.13, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
      o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + 0.24);
    },
  };
}
```

### 8-3. 마스코트 시트(`1376×768`) 3표정 크롭 좌표
- `happy` (좌): `x=55, y=135, w=460, h=565`
- `neutral` (중): `x=530, y=135, w=400, h=565`
- `tired` (우): `x=940, y=135, w=390, h=565`
- 원형 버블 렌더링 시 `object-cover scale-[1.22]` 적용 시 여백 없이 얼굴 중심 정렬.

