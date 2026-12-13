# 🧠 파이썬 딥러닝 심화 (`py-deeplearning`) 마스터 커리큘럼 로드맵

- **트랙 ID**: `py-deeplearning` (`python` 언어 트랙)
- **실습 UI 티어**: **Tier 2-A — VS Code 스타일 IDE + 상시 DATA(2D 행렬 히트맵)·TERMINAL** ([`VsCodePracticeStudio.tsx`](file:///d:/Projects/TypingCode_V2/src/components/practice/VsCodePracticeStudio.tsx))
- **총 규모**: **3개 섹션 · 15레벨 · 210문항** (일반 12Lv × 15문항 + 섹션 종합 3Lv × 10문항, `unlockedBlocks: []`)
- **선행 가정 지식**: Python 기초(`def`, `for`, `list`, `round`, `int`, `float`) + `py-bigdata` NumPy 기초 + `py-ai` 선형 결합(`X @ W + b`), MSE/BCE 손실, 경사 하강법(`w = w - lr * dw`), 시그모이드, ReLU, Softmax, 2층 MLP 순전파, `100% 영문(ASCII) 코드`

---

## 레벨별 문항 구성 규격 (Tier 2-A — 15-Step 정규 / 10-Step 종합)

- **일반 레벨 (`Lv 1~4, 6~9, 11~14`) — 15문항**:
  - `S1, S3, S5, S7` (`typing/standard`): 핵심 수식·연산 패턴 1개씩 직접 작성 (3~6줄 압축)
  - `S2, S4, S6, S8` (`typing/fill_blank`): 직전 홀수 스텝과 짝을 이루는 **단일 빈칸 1곳** (`+1` 여유 칸)
  - `S9` (`typing/fill_blank`): **복합 빈칸 2~3곳** (이전 누적 개념 + 현재 개념 결합)
  - `S10~S11` (`typing/fix_bug`): 서로 다른 실존 버그 2문항 (줄별 1:1 동일 길이, 실행 시 에러/오답 발생)
  - `S12~S13` (`typing/one_line`): 한 줄 완성 2문항 (`+1` 여유 칸)
  - `S14~S15` (`quiz/predict_output`): `input()` 없는 순수 코드 독해 4지선다 2문항 (암산 배제)
- **섹션 종합 레벨 (`Lv 5, 10, 15`) — 10문항**:
  - `S1~S3` (`typing/fill_blank`, 복합 빈칸 2~3곳) + `S4~S6` (`typing/fix_bug`, 3종 버그) + `S7~S8` (`typing/one_line`) + `S9~S10` (`quiz/predict_output`)

### 0ms 로컬 런타임 결정론 및 출력 규칙 (공통 준수)
- **완전 결정론적 수치 데이터**: `np.random` 미사용. 가중치·특징 행렬·드롭아웃 마스크(명시적 0/1 배열)는 모두 소규모 2D 리터럴 배열(`2x2`~`4x4`)로 작성해 출력과 `DATA` 2D 히트맵이 100% 결정적으로 동작하게 합니다.
- **소수점 반올림 출력**: NumPy 실수 출력은 `np.round(..., 3)`(또는 `2`, `4`) + `.tolist()` / `round(float(...), 3)`을 사용해 부동소수점 반올림 및 공백 차이를 원천 차단합니다.
- **외부 프레임워크 미사용**: `torch` / `tensorflow` / `keras` / `jax` import를 절대 사용하지 않고 순수 `numpy` (`pyDataModules.ts`)로 모든 역전파·옵티마이저·CNN·Attention 원리를 구현합니다. (`pyDataModules.ts`에 `np.zeros_like`, `np.ones_like`, `np.pad`, `np.tanh`, `np.sign`, `np.power`, `axis=-1` 정규화가 구현되어 있습니다.)
- **인과 마스크·초기화 규칙**: Lv 13의 인과 마스크는 리터럴 `0/1` 배열 + `np.where(mask == 1, scores, -1e9)`로만 작성합니다 (`np.tril`/`np.triu` 미지원).
- **퀴즈 암산 배제 (규칙 6)**: Lv 9·13·14 `predict_output`은 `.shape`, `argmax`, 부호/대소 비교, 마스크 위치 등 구조·흐름 독해만 묻고 `sqrt`/`exp` 수치 결과 암산을 요구하지 않습니다.

---

## Section 1. 계산 그래프와 역전파 (Backpropagation) (`Lv 1 ~ Lv 5`)

### Level 1. 계산 그래프와 국소 기울기 (Computational Graph & Local Gradient) ⭐[개념 예정]
- **학습 목표**: 덧셈(`+`) 노드의 기울기 분배(`dx = dout, dy = dout`)와 곱셈(`*`) 노드의 교차 기울기(`dx = dout * y, dy = dout * x`)를 통해 역전파의 가장 작은 단위인 국소 기울기(Local Gradient) 흐름을 이해합니다.
- **신규 도입 개념**: 순전파 캐시, 상류 기울기 `dout`, 덧셈 노드 역전파, 곱셈 노드 역전파, 연쇄 노드(`z = (x + y) * w`) 2단계 역전파
- **누적 복습 개념**: Python 함수(`def`, 다중 `return`), 1차원 `np.array`, 기본 산술·스칼라 곱
- **금지 개념 (미학습)**: 선형 계층 행렬 역전파(`X.T @ dout`), ReLU/Sigmoid 미분, Softmax-CE 통합 기울기(`p - y`), L2 정규화, Dropout, Momentum/Adam, Conv2D, Attention

### Level 2. 선형 계층 역전파 (Linear Layer Backprop: `dW, db, dX`)
- **학습 목표**: 배치 선형 계층 `Z = X @ W + b`에 대해 상류 기울기 `dZ`가 주어졌을 때 가중치 기울기 `dW = X.T @ dZ`, 편향 기울기 `db = np.sum(dZ, axis=0)`, 입력 기울기 `dX = dZ @ W.T`의 차원을 맞춰 계산합니다.
- **신규 도입 개념**: `dW = X.T @ dZ`, `db = np.sum(dZ, axis=0)`, `dX = dZ @ W.T`, 차원 전치 정렬 규칙
- **누적 복습 개념**: `X @ W + b`, `.T`, `np.sum(..., axis=0)`, 국소 기울기 `dout` 개념 (`Lv 1`)
- **금지 개념 (미학습)**: ReLU/Sigmoid 활성화 미분, Softmax-CE 기울기, L2 정규화, Dropout, Momentum/Adam, Conv2D, Attention

### Level 3. 활성화 함수 역전파 (ReLU & Sigmoid Derivative)
- **학습 목표**: 순전파 값을 저장해 둔 뒤 역전파 시 ReLU 마스크(`dout * (z > 0)`)로 음수 영역 기울기를 차단하고, 시그모이드 미분(`dout * s * (1 - s)`)으로 확률 출력을 역전파하는 방법을 구현합니다.
- **신규 도입 개념**: ReLU 역전파 `d_relu = dout * (z > 0)`, `np.where(z > 0, dout, 0.0)`, 시그모이드 도함수 `s * (1 - s)`
- **누적 복습 개념**: `relu(z) = np.maximum(0, z)`, `sigmoid(z)`, `dW = X.T @ dZ` (`Lv 2`), 국소 기울기 곱셈(`Lv 1`)
- **금지 개념 (미학습)**: Softmax + Cross-Entropy 통합 기울기(`p - y`), 2층 MLP 전체 역전파 학습 루프, L2/Dropout, Momentum/Adam, Conv2D, Attention

### Level 4. Softmax 교차 엔트로피(`ce`)·기울기(`p - y`)와 2층 MLP 역전파 학습
- **학습 목표**: 다중 분류 교차 엔트로피 손실(`ce = -np.mean(np.sum(y_onehot * np.log(np.clip(probs, 1e-7, 1.0)), axis=1))`)과 Softmax+CE 통합 기울기 `(probs - y_onehot) / n`을 활용해 2층 MLP의 순전파 → 손실 기울기 → 은닉층 ReLU 역전파 → 가중치 업데이트 전체 학습 루프를 완성합니다.
- **신규 도입 개념**: 다중 분류 교차 엔트로피 `ce = -np.mean(np.sum(y_onehot * np.log(np.clip(probs, 1e-7, 1.0)), axis=1))`, 통합 기울기 `dZ2 = (probs - y_onehot) / n`, 은닉층 오차 역전파 `dH = dZ2 @ W2.T`, `dZ1 = dH * (Z1 > 0)`, 2층 MLP 에포크 학습 루프
- **누적 복습 개념**: `Lv 1~3` 역전파 전 개념 + `py-ai` Softmax & `np.eye` 원-핫
- **금지 개념 (미학습)**: L2 가중치 감쇠, Dropout, Momentum/RMSProp/Adam, Conv2D, Max Pooling, Self-Attention, LayerNorm

### Level 5. [섹션 1 종합] 계산 그래프와 2층 신경망 역전파 파이프라인 (`10문항`)
- **학습 목표**: 덧셈/곱셈 국소 기울기부터 선형 계층 `dW/db/dX`, ReLU/Sigmoid 미분, Softmax-CE 역전파 기반 2층 MLP 학습까지 섹션 1 전체를 종합 검증합니다.
- **신규 도입 개념**: 없음 (섹션 1 누적 종합)
- **누적 복습 개념**: `Lv 1~4` 전 개념
- **금지 개념 (미학습)**: L2 정규화, Dropout, Momentum/RMSProp/Adam, CNN, Self-Attention, LayerNorm

---

## Section 2. 정규화와 옵티마이저 (Regularization & Optimizers) (`Lv 6 ~ Lv 10`)

### Level 6. L2 정규화와 가중치 감쇠 (L2 Regularization & Weight Decay)
- **학습 목표**: 과적합을 막기 위해 가중치 제곱합 페널티(`0.5 * lam * np.sum(W ** 2)`)를 손실에 더하고, 역전파 기울기에 감쇠 항(`dW + lam * W`)을 반영하는 원리를 익힙니다.
- **신규 도입 개념**: L2 페널티 `0.5 * lam * np.sum(W ** 2)`, 정규화 총 손실 `total_loss = data_loss + l2_loss`, 정규화 기울기 `dW_reg = dW + lam * W`
- **누적 복습 개념**: `py-ai` MSE + Softmax-CE 손실 (`Lv 4`), 선형 역전파 `dW` (`Lv 2`), `w = w - lr * dw`
- **금지 개념 (미학습)**: Inverted Dropout, Momentum/RMSProp/Adam, Conv2D, Max Pooling, Attention, LayerNorm

### Level 7. Inverted Dropout 마스킹과 추론 모드
- **학습 목표**: 학습 시 지정된 뉴런 마스크(`mask`)와 보존 확률 `keep_prob`를 이용해 `h * mask / keep_prob`로 스케일을 보정하고, 역전파 시 같은 마스크를 적용하며, 평가 시에는 마스크를 끄는 Inverted Dropout을 구현합니다.
- **신규 도입 개념**: 명시적 이진 마스크 `mask`, Inverted Dropout 순전파 `out = h * mask / keep_prob`, 역전파 `din = dout * mask / keep_prob`, `is_train` 분기
- **누적 복습 개념**: ReLU 출력 `h` (`Lv 3`), L2 감쇠 (`Lv 6`), `np.where`, 조건문 `if/else`
- **금지 개념 (미학습)**: Momentum/RMSProp/Adam, Conv2D, Max Pooling, Attention, LayerNorm

### Level 8. 모멘텀(Momentum) 옵티마이저
- **학습 목표**: 이전 이동 속도(`v`)를 관성 계수 `beta`로 누적(`v = beta * v + dw`)해 진동을 줄이고 골짜기를 빠르게 내려가는 Momentum 옵티마이저의 순수 이동과 역전파 연동을 구현합니다.
- **신규 도입 개념**: 속도 버퍼 `v = np.zeros_like(w)` (신규 도입), 속도 갱신 `v = beta * v + dw`, 가중치 갱신 `w = w - lr * v`, 일반 SGD와 수렴 비교
- **누적 복습 개념**: `np.zeros`, L2 기울기 `dw + lam * w` (`Lv 6`), 에포크 학습 루프 (`Lv 4`)
- **금지 개념 (미학습)**: RMSProp, Adam(`m, v`, 편향 보정), Conv2D, Max Pooling, Attention, LayerNorm

### Level 9. RMSProp과 Adam 옵티마이저 (`m, v` 및 편향 보정) ⭐[개념 예정]
- **학습 목표**: 기울기 제곱의 이동 평균(`v`)으로 학습 보폭을 조절하는 RMSProp과, 1차 모멘트(`m`)·2차 모멘트(`v`)·스텝 편향 보정(`m_hat`, `v_hat`)을 결합한 Adam 옵티마이저를 구현합니다.
- **신규 도입 개념**: RMSProp `v = beta2 * v + (1 - beta2) * (dw ** 2)`, `w - lr * dw / (np.sqrt(v) + eps)`, Adam 1차·2차 모멘트 `m, v`, 편향 보정 `m / (1 - beta1 ** t)`, `v / (1 - beta2 ** t)`
- **누적 복습 개념**: Momentum 속도 `v` (`Lv 8`), `np.zeros_like`, `np.sqrt`, `L2 + Dropout` (`Lv 6~7`)
- **금지 개념 (미학습)**: Conv2D, Zero-Padding, Max Pooling, Self-Attention, Residual/LayerNorm

### Level 10. [섹션 2 종합] 정규화·Dropout·Adam 학습 최적화 파이프라인 (`10문항`)
- **학습 목표**: L2 가중치 감쇠, Inverted Dropout 마스크, Momentum/RMSProp/Adam 옵티마이저를 2층 신경망 역전파에 통합하는 실전 최적화 파이프라인을 완성합니다.
- **신규 도입 개념**: 없음 (섹션 1~2 누적 종합)
- **누적 복습 개념**: `Lv 1~9` 전 개념
- **금지 개념 (미학습)**: Conv2D, Max Pooling, Self-Attention, Residual/LayerNorm

---

## Section 3. 합성곱 신경망(CNN)과 어텐션 기초 (`Lv 11 ~ Lv 15`)

### Level 11. 2D 합성곱(Convolution)과 제로 패딩 (`np.pad`) ⭐[개념 예정]
- **학습 목표**: 2D 이미지 행렬 위를 작은 커널 필터(`2x2` / `3x3`)가 슬라이딩하며 원소곱 합계를 구하는 2D 합성곱 연산과, 출력 크기를 보존하는 제로 패딩(`np.pad`)·출력 크기 공식 `(H + 2*P - K) // S + 1`을 구현합니다.
- **신규 도입 개념**: 출력 크기 공식, `np.pad(img, pad_w)`, 2중 반복문 슬라이딩 윈도우 `patch = img[i:i+kh, j:j+kw]`, `np.sum(patch * kernel) + bias`, stride 적용
- **누적 복습 개념**: 2D `ndarray` 슬라이싱, `np.zeros`, `np.sum`, 중첩 `for` 루프, ReLU 활성화 (`Lv 3`)
- **금지 개념 (미학습)**: Max Pooling, Flatten/Linear 브리지, Self-Attention `Q/K/V`, Residual/LayerNorm

### Level 12. 2D Max Pooling과 Flatten → Linear 브리지
- **학습 목표**: 특징 맵의 크기를 절반으로 줄이며 핵심 특징만 남기는 2D Max Pooling(`np.max(patch)`)을 구현하고, `.flatten()`/`.reshape(1, -1)`로 1D 벡터로 펼쳐 선형 분류층(`@ W + b`)과 연결합니다.
- **신규 도입 개념**: 2D Max Pooling 윈도우 슬라이딩(`stride = pool_size`), `feat.flatten()`, `feat.reshape(1, -1)` → 선형 계층 전달, CNN+ReLU+Pool 미니 순전파 블록
- **누적 복습 개념**: 2D Convolution (`Lv 11`), ReLU (`Lv 3`), 2D 선형 결합 `X @ W + b` (`Lv 2`), `np.max`
- **금지 개념 (미학습)**: Self-Attention `Q/K/V`, Scaled Dot-Product, Residual 연결, LayerNorm

### Level 13. Scaled Dot-Product Self-Attention (`Q · K · V`) ⭐[개념 예정]
- **학습 목표**: 입력 시퀀스 행렬 `X`로부터 `Q, K, V`를 투영하고, 유사도 점수 `Q @ K.T / np.sqrt(d_k)`에 행별 Softmax(`axis=1`)를 적용한 가중합 `attn_weights @ V`로 문맥 벡터를 계산합니다.
- **신규 도입 개념**: `Q = X @ W_q`, `K = X @ W_k`, `V = X @ W_v`, 스케일링 유사도 `scores = (Q @ K.T) / np.sqrt(d_k)`, 행 단위 안정적 Softmax, `context = attn @ V`, 마스크(`np.where`) 인과 마스킹 맛보기
- **누적 복습 개념**: 행렬곱 `@`, `.T`, `np.sqrt`, `np.exp`, `axis=1, keepdims=True` Softmax (`Lv 4`), `np.round(..., 3)`
- **금지 개념 (미학습)**: Residual + LayerNorm 블록 결합

### Level 14. Residual Connection과 Layer Normalization
- **학습 목표**: 깊은 신경망의 기울기 소실을 막는 잔차 연결(`x + sublayer_out`)과, 각 토큰/샘플의 특징 축(`axis=-1` / `axis=1`) 평균과 분산을 정규화하는 `LayerNorm` 수식을 구현합니다.
- **신규 도입 개념**: 잔차 연결 `out = x + fx`, `LayerNorm`: `mean = np.mean(x, axis=1, keepdims=True)`, `var = np.var(x, axis=1, keepdims=True)`, `x_norm = (x - mean) / np.sqrt(var + eps)`, 학습 파라미터 `gamma * x_norm + beta`
- **누적 복습 개념**: Self-Attention 출력 (`Lv 13`), ReLU/MLP 순전파 (`Lv 4`), Z-Score(`axis` 비교), `keepdims=True`, `np.sqrt`
- **금지 개념 (미학습)**: 외부 딥러닝 프레임워크(`torch`, `tensorflow`, `jax`, `keras`) import (단, 순수 NumPy 전 개념은 모두 해금됨)

### Level 15. [파이널 마스터 종합] 딥러닝 심화 전 과정 종합 문제풀이 (`10문항`)
- **학습 목표**: 역전파(`dW/db/dX`, ReLU/Softmax-CE), L2 정규화·Dropout, Momentum/Adam 옵티마이저, 2D CNN(패딩·합성곱·풀링), Self-Attention·Residual·LayerNorm까지 딥러닝 핵심 아키텍처를 하나의 파이프라인으로 종합 검증합니다.
- **신규 도입 개념**: 없음 (전 섹션 누적 종합)
- **누적 복습 개념**: `Lv 1~14` 전 개념
- **금지 개념 (미학습)**: 외부 딥러닝 프레임워크(`torch`, `tensorflow` 등) import
