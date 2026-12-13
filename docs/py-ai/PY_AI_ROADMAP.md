# 🧠 파이썬 인공지능 (`py-ai`) 마스터 커리큘럼 로드맵

- **트랙 ID**: `py-ai` (`python` 언어 트랙)
- **실습 UI 티어**: **Tier 2-A — VS Code 스타일 IDE + 상시 DATA·TERMINAL** ([`VsCodePracticeStudio.tsx`](file:///d:/Projects/TypingCode_V2/src/components/practice/VsCodePracticeStudio.tsx))
- **총 규모**: **3개 섹션 · 17레벨 · 240문항** (일반 14Lv × 15문항 + 섹션 종합 3Lv × 10문항, `unlockedBlocks: []`)
- **선행 가정 지식**: Python 기초(`def`, `for`, `list`, `round`, `int`, `float`) + `py-bigdata` NumPy 기초(`np.array`, `@`, `.T`, `.mean`, `.sum`, `.min`, `.max`, `np.max`, `.std`, `np.abs`, `np.sqrt`, `np.where`, `np.argmax`, `np.clip`, `np.eye`, `np.round`, `axis`, `keepdims`) + `100% 영문(ASCII) 코드`

---

## 레벨별 문항 구성 규격 (Tier 2-A — 15-Step 정규 / 10-Step 종합)

- **일반 레벨 (`Lv 1~4, 6~9, 11~16`) — 15문항**:
  - `Steps 1, 3, 5, 7`: `typing` (`standard`) — 핵심 수식·알고리즘 패턴 가이드 타이핑 (4쌍 교차)
  - `Steps 2, 4, 6, 8`: `typing` (`fill_blank`, 단일 빈칸 1곳, `+1` 여유 칸)
  - `Step 9`: `typing` (`fill_blank`, 복합 빈칸 2~3곳, 누적+현재 결합)
  - `Steps 10~11`: `typing` (`fix_bug`, 서로 다른 실존 버그 2문항, 줄별 1:1 동일 길이)
  - `Steps 12~13`: `typing` (`one_line`, 한 줄 완성, `+1` 여유 칸, 누적 결합)
  - `Steps 14~15`: `quiz` (`predict_output`, 4지선다, `input()` 없음, 암산 배제)
- **섹션 종합 레벨 (`Lv 5, 10, 17`) — 10문항**:
  - `Steps 1~3`: `typing` (`fill_blank`, 복합 빈칸 2~3곳)
  - `Steps 4~6`: `typing` (`fix_bug`, 3가지 서로 다른 실존 버그)
  - `Steps 7~8`: `typing` (`one_line`, 누적 종합 코드 한 줄 작성)
  - `Steps 9~10`: `quiz` (`predict_output`, 2문항)

### 0ms 로컬 런타임 결정론 및 출력 규칙 (공통 준수)
- **`np.random` 미사용**: 모든 학습 루프와 가중치는 리터럴 배열·`np.zeros`/`np.ones` 등 결정론적 값으로 시작해 출력이 100% 고정되어야 합니다.
- **원시 소수 배열 공백 의존 금지**: `print()` 및 `expectedOutput`에서는 `np.round(x, 3)`, `.tolist()`, 스칼라(`float()`, `round(..., 3)`) 등 공백·정렬에 무관한 결정적 출력을 사용합니다.
- **스칼라 타입 일관성**: 리스트·튜플 안에 NumPy 스칼라를 넣을 때는 `.tolist()` 또는 `float()`/`int()`로 변환해 `np.float64(...)` 문자열 차이가 발생하지 않게 합니다.
- **외부 프레임워크 미사용**: `sklearn` / `torch` / `tensorflow` / `keras` / `scipy` import를 절대 사용하지 않습니다.

---

## Section 1. AI를 위한 특징 데이터와 텐서 전처리 (`Lv 1 ~ Lv 5`)

### Level 1. 특징 벡터(Feature Vector)와 내적 가중합 (`np.dot(x, w) + b`)
- **학습 목표**: 입력 샘플의 수치 특징을 1차원 벡터 `x`로 표현하고 가중치 `w`와 편향 `b`를 결합해 선형 점수를 계산합니다.
- **신규 도입 개념**: 특징 벡터 `x`, 가중치 `w`, 편향 `b`, 선형 점수 `np.dot(x, w) + b`
- **누적 복습 개념**: `import numpy as np`, `np.array`, `.shape`, 원소별 곱셈 `*`, `.sum()`
- **금지 개념 (미학습)**: 2D 배치 행렬 곱 `X @ W + b`, Min-Max/Z-Score 정규화, Train/Test 분할, 원-핫 인코딩, MSE, 경사 하강법, 시그모이드, ReLU, MLP

### Level 2. 배치 입력(2D Tensor)과 행렬 선형 결합 (`X @ W + b`)
- **학습 목표**: 여러 샘플이 모인 2차원 배치 행렬 `X`와 가중치 행렬 `W`의 차원 정합성(`(N, F) @ (F, C)`)을 맞춰 일괄 계산합니다.
- **신규 도입 개념**: 2D 배치 텐서 `X`, 가중치 행렬 `W`, 편향 브로드캐스팅 `X @ W + b`, `.T` 전치 정렬
- **누적 복습 개념**: `np.dot`, 특징 벡터, `.shape`, `np.array`
- **금지 개념 (미학습)**: Min-Max/Z-Score 정규화, Train/Test 분할, 원-핫 인코딩, 손실 함수, 경사 하강법, 활성화 함수

### Level 3. 특징 스케일링 — Min-Max 정규화와 Z-Score 표준화
- **학습 목표**: 특징 간 단위 차이를 없애기 위해 `0~1` 범위로 맞추는 Min-Max 정규화와 평균 `0`·표준편차 `1`로 맞추는 Z-Score 표준화를 구현합니다. (모든 예제 특징 열은 0 나눗셈 방지를 위해 `max > min`, `std > 0`을 보장)
- **신규 도입 개념**: Min-Max `(X - X.min(axis=0)) / (X.max(axis=0) - X.min(axis=0))`, Z-Score `(X - X.mean(axis=0)) / X.std(axis=0)`, 특징 열별 스케일링 파이프라인
- **누적 복습 개념**: 2D 배치 행렬 `X`, `.shape`, `np.round(..., 2)`
- **금지 개념 (미학습)**: Train/Test 분할, 원-핫 인코딩, MSE/MAE, 경사 하강법, 시그모이드, ReLU, 신경망

### Level 4. 학습/테스트 데이터 분할과 원-핫 인코딩(`np.eye`)
- **학습 목표**: 데이터를 학습용·테스트용으로 슬라이싱 분할하고 정수 클래스 라벨을 `np.eye` 정수 행렬로 원-핫 인코딩합니다.
- **신규 도입 개념**: 비율 기반 분할 `split = int(len(X) * ratio)`, `X[:split]`, `X[split:]`, 정수 배열 행 인덱싱 + 원-핫 인코딩 `np.eye(num_classes)[labels].astype(int)`
- **누적 복습 개념**: 2D 배열 슬라이싱, 정규화, `.shape`, `.tolist()`
- **금지 개념 (미학습)**: MSE/MAE 손실 함수, 경사 하강법, 시그모이드, 혼동행렬/정확도, ReLU, 다층 신경망

### Level 5. [섹션 1 종합] AI 특징 전처리와 배치 추론 기초
- **학습 목표**: 특징 정규화, 데이터 분할, 원-핫 라벨 변환, 배치 선형 결합까지 AI 전처리 단계를 종합합니다.
- **신규 도입 개념**: 없음 (섹션 1 누적 종합)
- **누적 복습 개념**: `Lv 1~4` 전 개념 (`np.dot(x, w) + b`, `X @ W + b`, Min-Max/Z-Score, Train/Test split, `np.eye(k)[labels].astype(int)`)
- **금지 개념 (미학습)**: MSE/MAE 손실 함수, 기울기·경사 하강법, 시그모이드, 정확도/정밀도/재현율, ReLU, MLP

---

## Section 2. 선형 회귀, 손실 함수와 경사 하강법 (`Lv 6 ~ Lv 10`)

### Level 6. 선형 회귀 예측 함수(`predict`)와 예측 오차
- **학습 목표**: 입력에 대해 예측값을 산출하는 `predict` 함수를 작성하고 정답과의 잔차(오차 `y_pred - y`)를 계산합니다.
- **신규 도입 개념**: 가설 함수 `def predict(x, w, b):`, 다변량 `X @ w + b`, 오차 벡터 `err = y_pred - y`
- **누적 복습 개념**: Python `def`/`return`, 1D/2D 배열 연산, `@`, `np.dot`
- **금지 개념 (미학습)**: MSE/MAE/RMSE 손실 함수, 기울기 `dw`/`db`, `lr` 파라미터 업데이트, 에포크 루프, 시그모이드, 신경망

### Level 7. 손실 함수 — MSE, MAE, RMSE
- **학습 목표**: 모델 예측이 얼마나 틀렸는지 하나의 숫자로 측정하는 평균 제곱 오차(MSE), 평균 절대 오차(MAE), RMSE 함수를 구현합니다.
- **신규 도입 개념**: `mse = np.mean((y_pred - y) ** 2)`, `np.abs()` 기반 `mae = np.mean(np.abs(y_pred - y))`, `rmse = np.sqrt(mse)`
- **누적 복습 개념**: `predict`, 오차 `y_pred - y`, `.mean()`, `** 2`, `np.sqrt()`, `np.round()`
- **금지 개념 (미학습)**: 미분 기울기 `dw`/`db`, 가중치 업데이트, 에포크 학습 루프, 시그모이드, 분류 지표, 신경망

### Level 8. 미분 기울기(Gradient)와 파라미터 1회 업데이트
- **학습 목표**: 오차를 줄이는 방향의 기울기(`dw`, `db`)를 계산하고 학습률(`lr`)을 곱해 가중치와 편향을 한 번 갱신합니다.
- **신규 도입 개념**: 기울기 계산 `dw = 2 * np.mean(err * x)`, `db = 2 * np.mean(err)`, 행렬형 `(2 / n) * (X.T @ err)`, 학습률 `lr`, `w = w - lr * dw`, `b = b - lr * db`
- **누적 복습 개념**: `y_pred`, MSE 손실, `.T`, `@`, `.mean()`, `def`
- **금지 개념 (미학습)**: 다중 에포크 `for epoch in range(...)` 반복 학습 루프, 시그모이드, 분류 평가지표, 퍼셉트론/ReLU/MLP

### Level 9. 에포크(Epoch) 기반 경사 하강법 학습 루프
- **학습 목표**: 반복문(`for epoch in range(epochs)`)으로 기울기 계산과 가중치 갱신을 반복하여 손실이 점차 감소하도록 모델을 학습시킵니다.
- **신규 도입 개념**: 에포크 학습 루프 `for epoch in range(epochs):`, 학습 전/후 손실 비교, 학습된 파라미터로 테스트 예측
- **누적 복습 개념**: `Lv 6~8` (`predict`, `mse`, `dw`/`db`, `lr` 업데이트) + `Lv 4` Train/Test 분할
- **금지 개념 (미학습)**: 시그모이드/이진 교차 엔트로피, 정확도·정밀도·재현율, 퍼셉트론/ReLU, 2층 신경망/Softmax

### Level 10. [섹션 2 종합] 선형 회귀 학습과 테스트 오차 검증
- **학습 목표**: 데이터 정규화·분할부터 선형 회귀 에포크 학습과 테스트 MSE 검증까지 완전한 회귀 학습 루프를 구현합니다.
- **신규 도입 개념**: 없음 (섹션 1~2 누적 종합)
- **누적 복습 개념**: `Lv 1~9` 전 개념 (스케일링, 분할, 예측 함수, MSE/MAE, 기울기, 에포크 경사 하강법)
- **금지 개념 (미학습)**: 시그모이드, 정확도·정밀도·재현율, 퍼셉트론, ReLU, MLP, Softmax

---

## Section 3. 분류 모델, 활성화 함수와 신경망 기초 (`Lv 11 ~ Lv 17`, 7레벨)

### Level 11. 시그모이드 함수(`sigmoid`)와 로지스틱 이진 분류 *(병목 분할)*
- **학습 목표**: 선형 출력 `z`를 `0~1` 사이 확률로 변환하는 시그모이드 함수(`1 / (1 + np.exp(-z))`)와 임계값(`0.5`) 기준 양성·음성 판정을 구현합니다.
- **신규 도입 개념**: `np.exp()`, `sigmoid(z) = 1 / (1 + np.exp(-z))`, `np.where(prob >= 0.5, 1, 0)` / `(prob >= 0.5).astype(int)`
- **누적 복습 개념**: Z-Score 표준화 (`Lv 3`), `z = X @ w + b` (`Lv 2`), `np.round(..., 3)`
- **금지 개념 (미학습)**: `np.log` 이진 교차 엔트로피(BCE), 혼동행렬(`tp`/`fp`/`tn`/`fn`), 퍼셉트론/ReLU, `Softmax`, 2층 신경망

### Level 12. 이진 교차 엔트로피 손실(BCE)과 확률 클리핑 *(병목 분할)*
- **학습 목표**: 확률 예측의 오차를 재는 이진 교차 엔트로피(BCE) 손실 공식과 `log(0)` 발산을 막는 안전 클리핑(`np.clip`)을 구현합니다.
- **신규 도입 개념**: `np.log()`, `p = np.clip(prob, eps, 1 - eps)`, `bce = -np.mean(y * np.log(p) + (1 - y) * np.log(1 - p))`
- **누적 복습 개념**: `sigmoid` (`Lv 11`), `np.clip`, 에포크/추론 점수 `z = X @ w + b`
- **금지 개념 (미학습)**: 혼동행렬(`tp`/`fp`/`tn`/`fn`), 퍼셉트론/ReLU, `Softmax`, 2층 신경망

### Level 13. 분류 성능 평가 — 정확도(Accuracy), 정밀도(Precision), 재현율(Recall)
- **학습 목표**: 혼동행렬 요소(`tp`, `fp`, `tn`, `fn`)를 불리언 연산으로 집계해 정확도·정밀도·재현율을 계산합니다. (0 나눗셈 방지를 위해 `tp + fp > 0`, `tp + fn > 0` 보장)
- **신규 도입 개념**: `tp`, `fp`, `tn`, `fn` 불리언 집계, `accuracy = np.mean(y_pred == y_true)`, `precision = tp / (tp + fp)`, `recall = tp / (tp + fn)`
- **누적 복습 개념**: 시그모이드 확률 임계값 분류 (`Lv 11`), BCE (`Lv 12`), Train/Test 분할 (`Lv 4`), `&`, `.sum()`, `.mean()`, `np.round(..., 3)`
- **금지 개념 (미학습)**: 계단 함수 퍼셉트론, ReLU, `Softmax`, 2층 신경망

### Level 14. 단층 퍼셉트론(Step Gate)과 ReLU 활성화 함수
- **학습 목표**: 계단 활성화 함수 기반 퍼셉트론 논리 게이트(AND/OR)와 심층 신경망의 핵심 활성화 함수 ReLU(`np.maximum(0, z)`)를 구현합니다.
- **신규 도입 개념**: 계단 함수 `np.where(z >= 0, 1, 0)`, 퍼셉트론 게이트, `relu(z) = np.maximum(0, z)`
- **누적 복습 개념**: `X @ W + b` 배치 선형결합 (`Lv 2`), `np.dot(x, w) + b` (`Lv 1`), 정확도 평가 (`Lv 13`)
- **금지 개념 (미학습)**: `Softmax` 다중 확률 변환, 2층 은닉층-출력층 순전파

### Level 15. 다중 클래스 `Softmax` 확률 변환과 클래스 예측 *(병목 분할)*
- **학습 목표**: 여러 클래스의 로짓 점수에서 최댓값을 빼 지수 폭발을 막는 수치 안정 `Softmax` 함수와 `np.argmax` 다중 클래스 예측을 구현합니다.
- **신규 도입 개념**: `exp_z = np.exp(z - np.max(z, axis=1, keepdims=True))`, `probs = exp_z / np.sum(exp_z, axis=1, keepdims=True)`, `np.argmax(probs, axis=1)`
- **누적 복습 개념**: `np.exp` (`Lv 11`), `axis=1, keepdims=True`, 원-핫 `np.eye` (`Lv 4`), 정확도 (`Lv 13`), `np.round(..., 3)`
- **금지 개념 (미학습)**: 2층 MLP 전체 은닉층+출력층 순전파 아키텍처, 외부 프레임워크

### Level 16. 2층 신경망(MLP) 순전파와 다중 분류 추론 *(병목 분할)*
- **학습 목표**: 은닉층 선형 결합+`ReLU`와 출력층+`Softmax`를 하나의 `forward` 파이프라인으로 연결해 2층 MLP 다중 분류 추론을 완성합니다.
- **신규 도입 개념**: 2층 MLP 순전파 `h = relu(X @ W1 + b1)` → `z2 = h @ W2 + b2` → `probs = softmax(z2)`, 차원 전파 `(N, D) -> (N, H) -> (N, C)` 및 정확도 계산
- **누적 복습 개념**: `ReLU` (`Lv 14`), `Softmax`·`argmax` (`Lv 15`), MSE (`Lv 7`), Z-Score (`Lv 3`)
- **금지 개념 (미학습)**: 외부 딥러닝 프레임워크(`torch`, `tensorflow`, `keras`, `sklearn`)

### Level 17. [섹션 3 파이널] 인공지능 추론·분류·신경망 종합 프로젝트 (`10문항`)
- **학습 목표**: 전처리, 회귀 손실·기울기, 이진/다중 분류 지표, 활성화 함수와 2층 신경망 순전파까지 AI 핵심 코드 전체를 완성합니다.
- **신규 도입 개념**: 없음 (전체 17레벨 누적 마스터)
- **누적 복습 개념**: `Lv 1~16` 전 개념
- **금지 개념 (미학습)**: 외부 딥러닝 프레임워크(`torch`, `tensorflow`, `keras`, `sklearn`)
