# 📊 파이썬 빅데이터 (`py-bigdata`) 마스터 커리큘럼 로드맵

- **트랙 ID**: `py-bigdata` (`python` 언어 트랙)
- **실습 UI 티어**: **Tier 2-A — VS Code 스타일 IDE + 상시 DATA·TERMINAL** ([`VsCodePracticeStudio.tsx`](file:///d:/Projects/TypingCode_V2/src/components/practice/VsCodePracticeStudio.tsx))
- **총 규모**: **4개 섹션 · 20레벨 · 280문항** (일반 15-Step / 섹션 종합 10-Step, `unlockedBlocks: []`)
- **선행 가정 지식**: Python 기초 문법(변수, 자료형, 리스트/딕셔너리, 조건문, `for` 반복문, `def` 함수, `print()`), `100% 영문(ASCII) 코드`

---

## 레벨별 문항 구성 규격 (Tier 2-A — 15-Step 정규 / 10-Step 종합)

- **일반 레벨 (`Lv 1~4, 6~9, 11~14, 16~19`) — 15문항**:
  - `Steps 1, 3, 5, 7`: `typing` (`standard`) — 핵심 문법/메서드 가이드 타이핑 (4쌍 교차)
  - `Steps 2, 4, 6, 8`: `typing` (`fill_blank`, 단일 빈칸 1곳, `+1` 여유 칸)
  - `Step 9`: `typing` (`fill_blank`, 복합 빈칸 2~3곳, 누적+현재 결합)
  - `Steps 10~11`: `typing` (`fix_bug`, 서로 다른 실존 버그 2문항, 줄별 1:1 동일 길이)
  - `Steps 12~13`: `typing` (`one_line`, 한 줄 완성, `+1` 여유 칸, 이전 개념 결합)
  - `Steps 14~15`: `quiz` (`predict_output`, 4지선다, `input()` 없음, 암산 배제)
- **섹션 종합 레벨 (`Lv 5, 10, 15, 20`) — 10문항**:
  - `Steps 1~3`: `typing` (`fill_blank`, 복합 빈칸 2~3곳)
  - `Steps 4~6`: `typing` (`fix_bug`, 3가지 서로 다른 실존 버그)
  - `Steps 7~8`: `typing` (`one_line`, 누적 종합 코드 한 줄 작성)
  - `Steps 9~10`: `quiz` (`predict_output`, 2문항)

### 0ms 로컬 런타임 결정론 및 출력 규칙 (공통 준수)
- **`np.random` 미사용**: 모든 학습 루프와 데이터는 리터럴 배열·`np.zeros`/`np.ones`/`np.arange` 등 결정론적 값으로 시작해 출력이 100% 고정되어야 합니다.
- **원시 소수 배열·DataFrame 공백 의존 금지**: `print()` 및 `expectedOutput`에서는 `np.round(x, 2)`, `.tolist()`, 스칼라 추출(`float()`, `int()`), `.shape`, `.isna().sum()` 등 공백·정렬에 무관한 결정적 출력을 우선 사용합니다 (`[0.   0.25 0.5 ]` 같은 NumPy 정렬 공백 차이 방지).
- **스칼라 타입 일관성**: 리스트·튜플 안에 NumPy 스칼라를 넣을 때는 `.tolist()` 또는 `float()`/`int()`로 변환해 `np.float64(...)` 문자열 차이가 발생하지 않게 합니다.
- **외부 프레임워크 미사용**: `sklearn` / `torch` / `scipy` import를 절대 사용하지 않습니다.

---

## Section 1. NumPy 배열 기초와 벡터 연산 (`Lv 1 ~ Lv 5`)

### Level 1. NumPy 시작하기와 1차원 배열 (`np.array`, `.shape`, `.dtype`, `.tolist()`)
- **학습 목표**: `numpy` 모듈을 `np` 별칭으로 불러와 1차원 `ndarray`를 만들고 배열 메타 속성(`.shape`, `.ndim`, `.size`, `.dtype`)과 `.tolist()` 변환을 확인합니다.
- **신규 도입 개념**: `import numpy as np`, `np.array([...])`, `.shape`, `.ndim`, `.size`, `.dtype`, `.tolist()`
- **누적 복습 개념**: Python `list`, `print()`, `len()`, 변수 대입
- **금지 개념 (미학습)**: `np.zeros`/`ones`/`full`/`arange`/`linspace`, 배열 인덱싱·슬라이싱, 불리언 마스킹, 벡터 연산·집계(`.sum`/`.mean`), 2차원 행렬, `pandas`

### Level 2. 규칙 배열 생성 (`zeros`, `ones`, `full`, `arange`, `linspace`)
- **학습 목표**: 초기값이 채워진 1차원 배열과 등간격 수열 배열을 전용 생성 함수로 만듭니다. (소수 공백 방지를 위해 `zeros`/`ones`는 `.shape`/`.size` 검증 또는 정수 `full`/`arange`/정수 결과 `linspace` 중심)
- **신규 도입 개념**: `np.zeros(n)`, `np.ones(n)`, `np.full(n, val)`, `np.arange(start, stop, step)`, `np.linspace(start, stop, num)`
- **누적 복습 개념**: `import numpy as np`, `np.array`, `.shape`, `.size`, `.dtype`
- **금지 개념 (미학습)**: 2D 튜플 형태 `(rows, cols)`, 배열 인덱싱·슬라이싱, 불리언 마스킹, 벡터 연산·집계, 2차원 행렬, `pandas`

### Level 3. 1차원 배열 인덱싱·슬라이싱과 불리언 마스킹
- **학습 목표**: 위치 인덱스와 슬라이스로 1차원 배열 요소를 추출하고, 비교 조건식으로 원하는 값만 걸러냅니다.
- **신규 도입 개념**: `arr[idx]`, `arr[-1]`, `arr[start:stop]`, `mask = arr >= k`, `arr[arr >= k]`, 복합 조건 `(arr >= a) & (arr <= b)`, `(arr < a) | (arr > b)`
- **누적 복습 개념**: `np.array`, `np.arange`, `.size`, `.shape`
- **금지 개념 (미학습)**: 2차원 `[r, c]` 인덱싱, 배열 간 산술 벡터 연산(`+`, `*`), `.sum()`/`.mean()`/`.min()`/`.max()`, `reshape`, `pandas`

### Level 4. 벡터 사칙연산과 기본 통계 집계
- **학습 목표**: 반복문 없이 배열 전체에 브로드캐스팅 산술 연산을 적용하고 합계·평균·최솟값·최댓값·절댓값을 구합니다.
- **신규 도입 개념**: 벡터 사칙연산(`arr + b`, `arr * k`, `arr ** 2`), `arr.sum()`, `arr.mean()`, `arr.min()`, `arr.max()`, `np.sum()`, `np.mean()`, `np.min()`, `np.max()`, `np.sqrt()`, `np.abs()`, `np.round()`
- **누적 복습 개념**: `np.array`, `np.arange`, 불리언 필터링 후 집계(`arr[arr > k].mean()`), `.size`
- **금지 개념 (미학습)**: 2차원 행렬, `reshape`, `.T`, `axis=0/1`, `.std()`/`.var()`, `@`/`np.dot`, `np.where`, `argmax`/`argsort`, `pandas`

### Level 5. [섹션 1 종합] NumPy 1차원 데이터 처리 마스터
- **학습 목표**: 1차원 배열 생성, 구간/조건 필터링, 벡터 변환, 통계 요약을 한 파이프라인으로 종합 검증합니다.
- **신규 도입 개념**: 없음 (섹션 1 누적 종합)
- **누적 복습 개념**: `Lv 1~4` 전 개념 (`np.array`, `zeros`/`ones`/`arange`/`linspace`, `.shape`/`.size`, 슬라이싱·불리언 마스킹, 벡터 연산, `sum`/`mean`/`min`/`max`/`abs`/`round`)
- **금지 개념 (미학습)**: 2차원 행렬, `reshape`, `.T`, `axis`, `@`/`np.dot`, `np.where`, `pandas`

---

## Section 2. NumPy 2차원 행렬과 고급 수치 연산 (`Lv 6 ~ Lv 10`)

### Level 6. 2차원 행렬 생성·인덱싱·`reshape`·전치(`.T`)
- **학습 목표**: 2차원 행렬을 생성하고 `(행, 열)` 인덱싱·슬라이싱과 차원 변환(`.reshape`, `.flatten`, `.T`)을 다룹니다.
- **신규 도입 개념**: 2D `np.array([[...], [...]])`, `np.zeros((r, c))`, `np.ones((r, c))`, `np.eye(n)`, `.reshape(r, c)`, `.flatten()`, `.T`, `mat[r, c]`, `mat[r, :]`, `mat[:, c]`
- **누적 복습 개념**: `np.arange`, `np.zeros`/`ones` (`Lv 2`), 1D 슬라이싱 (`Lv 3`), `.shape`, `.ndim`, `.size`, `.tolist()` (`Lv 1`)
- **금지 개념 (미학습)**: `axis=0`/`axis=1`, `.std()`/`.var()`, `@`/`np.dot`, `np.where`, `argmax`/`argsort`/`clip`, `vstack`/`hstack`, `pandas`

### Level 7. 축(`axis`) 기반 집계와 분산·표준편차
- **학습 목표**: 2차원 행렬에서 열 방향(`axis=0`)·행 방향(`axis=1`)으로 통계를 계산하고 분산·표준편차를 구합니다.
- **신규 도입 개념**: `axis=0` / `axis=1` (`sum`, `mean`, `min`, `max`), `.std()`, `.var()`, `np.std()`, `np.var()`, `keepdims=True`
- **누적 복습 개념**: 2D 행렬 생성, `reshape`, 열 슬라이싱 `mat[:, c]`, 벡터 브로드캐스팅 연산 (`Lv 4`)
- **금지 개념 (미학습)**: `@`/`np.dot`/`np.matmul`, `np.where`, `argmax`/`argmin`/`argsort`, `clip`, `vstack`/`hstack`, `pandas`

### Level 8. 행렬 곱셈(`@`, `np.dot`)과 조건 분기(`np.where`)
- **학습 목표**: 내적·행렬 곱셈 연산(`@`, `np.dot`)으로 가중합을 계산하고 `np.where`로 조건별 배열 값을 치환합니다.
- **신규 도입 개념**: `@` 행렬곱 연산자, `np.dot(a, b)`, `np.matmul(a, b)`, `np.where(cond, x, y)`
- **누적 복습 개념**: 2D 행렬, `.T`, `.shape`, 불리언 조건식, 벡터 연산, `axis` 집계
- **금지 개념 (미학습)**: `argmax`/`argmin`, `sort`/`argsort`, `clip`, `vstack`/`hstack`/`concatenate`, `pandas`

### Level 9. 최댓값 위치(`argmax`), 정렬(`argsort`), 클리핑(`clip`)과 배열 결합
- **학습 목표**: 극값 인덱스 탐색, 정렬 인덱스 추출, 이상치 제한(`clip`), 행렬 수직/수평 결합을 익힙니다.
- **신규 도입 개념**: `np.argmax()`, `np.argmin()`, `np.argsort()`, `np.sort()`, `np.clip(arr, lo, hi)`, `np.vstack(...)`, `np.hstack(...)`, `np.concatenate(...)`
- **누적 복습 개념**: 2D 행렬, `reshape`, `axis`, `np.where`, 불리언 마스킹
- **금지 개념 (미학습)**: `pandas` (`pd`, `Series`, `DataFrame`)

### Level 10. [섹션 2 종합] NumPy 2차원 행렬 & 수치 파이프라인 종합
- **학습 목표**: 2D 행렬 변환, 축 집계, 행렬 곱, 조건 분기, 정렬·클리핑을 결합해 수치 데이터 파이프라인을 완성합니다.
- **신규 도입 개념**: 없음 (섹션 1~2 누적 종합)
- **누적 복습 개념**: `Lv 1~9` NumPy 전체 개념
- **금지 개념 (미학습)**: `pandas` (`pd`, `Series`, `DataFrame`)

---

## Section 3. Pandas Series와 DataFrame 탐색·필터링 (`Lv 11 ~ Lv 15`)

### Level 11. Pandas `Series` 시작하기 (`pd.Series`, 인덱스, 집계)
- **학습 목표**: `pandas`를 `pd`로 불러와 라벨이 붙은 1차원 `Series`를 만들고 인덱스·값 조회 및 벡터 집계를 수행합니다. (`Series` 출력은 `.values.tolist()`, `.tolist()`, `.index.tolist()`, 스칼라 추출 사용)
- **신규 도입 개념**: `import pandas as pd`, `pd.Series(data, index=...)`, `.index`, `.values`, Series 인덱싱·슬라이싱·불리언 필터링, `.sum()`/`.mean()`/`.max()`/`.min()`
- **누적 복습 개념**: `numpy` 배열 값, `.tolist()`, Python `dict`/`list`, `.dtype`, `.shape`
- **금지 개념 (미학습)**: `pd.DataFrame`, `loc`/`iloc`, `sort_values`, `isna`/`fillna`/`dropna`, `groupby`, `merge`/`concat`

### Level 12. `DataFrame` 생성과 구조 파악 (`head`, `tail`, `columns`, 열 선택)
- **학습 목표**: 표 형태 자료구조 `DataFrame`을 딕셔너리로부터 생성하고 크기·컬럼명·상하위 행과 단일/다중 열을 조회합니다. (출력 검증은 `.shape`, `.columns.tolist()`, `.values.tolist()`, 단일 열 `.tolist()`/스칼라 사용)
- **신규 도입 개념**: `pd.DataFrame({...})`, `.shape`, `.columns`, `.index`, `.dtypes`, `.head(n)`, `.tail(n)`, `df['col']`, `df[['c1', 'c2']]`
- **누적 복습 개념**: `pd.Series`, `np.arange`·`.shape` (`Lv 2`, `Lv 1`), Python `dict`
- **금지 개념 (미학습)**: `loc`/`iloc`, DataFrame 불리언 필터링, 파생 열 대입, `sort_values`, `drop`, `isna`/`fillna`/`dropna`, `groupby`, `merge`

### Level 13. 라벨 기반 `loc`와 정수 위치 기반 `iloc` 인덱싱
- **학습 목표**: 행·열의 이름(`loc`)과 정수 순서(`iloc`)를 구분해 원하는 행과 열 부분집합을 정확히 선택합니다.
- **신규 도입 개념**: `df.loc[row, col]`, `df.loc[rows, cols]`, `df.iloc[i, j]`, `df.iloc[r1:r2, c1:c2]`, `s.loc[...]`, `s.iloc[...]`
- **누적 복습 개념**: `DataFrame`, `.columns`, `.index`, `.head()`, 단일/다중 열 선택, 배열 슬라이싱 `[a:b]` (`Lv 3`)
- **금지 개념 (미학습)**: DataFrame 조건 필터링(`df[df['col'] > ...]`), 파생 열 추가, `sort_values`, `isna`/`fillna`/`dropna`, `groupby`, `merge`

### Level 14. 조건 필터링과 다중 조건 조합 (`&`, `|`, `~`, `.isin()`)
- **학습 목표**: 단일·복합 불리언 조건식과 `.isin()`으로 조건에 맞는 표 행만 필터링합니다.
- **신규 도입 개념**: `df[df['col'] >= v]`, `df[(cond1) & (cond2)]`, `df[(cond1) | (cond2)]`, `df[~cond]`, `df['col'].isin([...])`, `df.loc[cond, cols]`
- **누적 복습 개념**: `DataFrame`, `loc`, 열 선택, Series 비교 연산, `np.where` (`Lv 8`)
- **금지 개념 (미학습)**: 파생 열 추가, `sort_values`, `drop`, `rename`, `isna`/`fillna`/`dropna`, `groupby`, `merge`/`concat`, `value_counts`

### Level 15. [섹션 3 종합] Pandas Series · DataFrame 조회 & 필터링 마스터
- **학습 목표**: Series와 DataFrame 구조 탐색, `loc`/`iloc`, 다중 조건 필터링을 종합적으로 적용합니다.
- **신규 도입 개념**: 없음 (섹션 1~3 누적 종합)
- **누적 복습 개념**: `Lv 1~14` (NumPy 기초 + `Series`, `DataFrame`, `head`/`tail`, `loc`/`iloc`, `&`/`|`/`~`/`isin`)
- **금지 개념 (미학습)**: `sort_values`, `drop`, `rename`, `isna`/`fillna`/`dropna`, `groupby`, `merge`/`concat`, `value_counts`

---

## Section 4. Pandas 데이터 정제, 그룹 집계와 실전 결합 (`Lv 16 ~ Lv 20`)

### Level 16. 파생 열 생성, 정렬(`sort_values`), 열 정리(`drop`, `rename`)
- **학습 목표**: 기존 열 계산으로 파생 열을 추가하고 값 기준으로 정렬하며 불필요한 열 제거와 열 이름 변경을 수행합니다.
- **신규 도입 개념**: `df['new'] = ...`, `df.sort_values(by='col', ascending=False)`, `.reset_index(drop=True)`, `.drop(columns=[...])`, `.rename(columns={...})`, `.round(n)`
- **누적 복습 개념**: `DataFrame`, 조건 필터링, `.loc`, 벡터 산술 연산, `np.where`
- **금지 개념 (미학습)**: `isna`/`isnull`/`fillna`/`dropna`, `groupby`, `merge`/`concat`, `value_counts`/`get_dummies`

### Level 17. 결측치 탐지와 정제 (`np.nan`, `isna`, `fillna`, `dropna`)
- **학습 목표**: 데이터 속 결측치(`np.nan` / `None`)의 개수를 파악하고 평균값 대체(`fillna`) 또는 행 제거(`dropna`)로 정제합니다. (`NaN` 출력은 `.isna().sum()` 개수 확인 또는 정제 후 스칼라/리스트 출력으로 검증)
- **신규 도입 개념**: `np.nan`, `None` 결측값, `.isna()`, `.isnull()`, `.notna()`, `.isna().sum()`, `.fillna(val)`, `.dropna()`
- **누적 복습 개념**: `DataFrame`, 열 평균 `.mean()`, 조건 필터링, `sort_values`, 파생 열 생성
- **금지 개념 (미학습)**: `groupby`, `merge`/`concat`, `value_counts`/`unique`, `get_dummies`

### Level 18. 그룹별 집계와 빈도 분석 (`groupby`, `agg`, `value_counts`)
- **학습 목표**: 범주 기준으로 데이터를 묶어 그룹 통계를 계산하고 고유값과 빈도수를 요약합니다.
- **신규 도입 개념**: `df.groupby('col')['val'].mean()` / `.sum()` / `.max()` / `.min()` / `.count()`, `.agg(...)`, `.value_counts()`, `.unique()`, `.nunique()`
- **누적 복습 개념**: `DataFrame`, `sort_values`, `fillna`/`dropna`, 파생 열, `np.round`·`axis` 집계 (`Lv 4`, `Lv 7`)
- **금지 개념 (미학습)**: `pd.merge`, `pd.concat`, `pd.get_dummies`

### Level 19. 테이블 결합과 범주형 원-핫 변환 (`merge`, `concat`, `get_dummies`)
- **학습 목표**: 공통 키 열로 두 테이블을 병합(`merge`)하거나 축 방향으로 이어 붙이고(`concat`), 범주형 열을 정수 이진 열(`dtype=int`)로 변환합니다.
- **신규 도입 개념**: `pd.merge(left, right, on='id', how='inner'|'left')`, `pd.concat([df1, df2], axis=0|1, ignore_index=True)`, `pd.get_dummies(df, columns=[...], dtype=int)`
- **누적 복습 개념**: `DataFrame`, `groupby`, `fillna`, `sort_values`, `reset_index`, `drop`, `np.argsort`·`np.clip` (`Lv 9`)
- **금지 개념 (미학습)**: AI 경사 하강법·신경망 (`py-ai` 전담)

### Level 20. [섹션 4 파이널] 빅데이터 정제·집계·병합 실전 파이프라인
- **학습 목표**: 결측치 처리, 파생 지표 생성, 테이블 병합, 그룹 요약과 정렬까지 실전 데이터 분석 전체 흐름을 완주합니다.
- **신규 도입 개념**: 없음 (전체 20레벨 누적 마스터)
- **누적 복습 개념**: `Lv 1~19` 전 개념 (`np` + `pd` 전체 파이프라인)
- **금지 개념 (미학습)**: 없음
