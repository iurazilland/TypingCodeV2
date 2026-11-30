import { PracticeRound } from '@/lib/practiceTypes';

export const PYTHON_LEVEL_28: PracticeRound = {
  "id": "py-basic-r28",
  "language": "python",
  "trackId": "python",
  "moduleId": "py-basic",
  "roundNumber": 28,
  "title_ko": "if - elif - else 다중 조건 분기",
  "title_en": "if - elif - else Multi-Way Branching",
  "description_ko": "세 가지 이상의 조건을 위에서부터 차례로 검사해 분기하는 if - elif - else 다중 분기를 익힙니다.",
  "description_en": "Chain multiple conditions from top to bottom using if - elif - else multi-way branching.",
  "totalQuestions": 15,
  "unlockedBlocks": [
    "comment",
    "print",
    "variable",
    "input",
    "type",
    "if"
  ],
  "questions": [
    {
      "id": 1,
      "step": 1,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 다중 조건 분기를 사용해 정수 n을 양수, 0, 음수 세 구간으로 구분해 출력해보세요.",
      "prompt_en": "[Block] Classify integer n as positive, zero, or negative using multi-way branching.",
      "hint_ko": "위에서부터 차례로 검사해 처음으로 참이 되는 한 갈래만 실행하고 전체 조건문을 빠져나갑니다.",
      "hint_en": "Conditions are tested top to bottom; only the first True branch runs before exiting the chain.",
      "targetCode": "n = int(input())\nif n > 0:\n    print(\"Plus\")\nelif n == 0:\n    print(\"Zero\")\nelse:\n    print(\"Minus\")",
      "testCases": [
        {
          "id": 1,
          "input": "7",
          "expectedOutput": "Plus"
        }
      ]
    },
    {
      "id": 2,
      "step": 2,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 입력된 명령어(cmd)의 종류에 따라 세 갈래로 분기하도록 다중 분기 빈칸을 채워보세요.",
      "prompt_en": "[Fill Blank] Fill in the additional branch keyword on line 4 to handle the second command.",
      "hint_ko": "앞선 조건이 거짓일 때 새로운 조건을 이어서 검사하는 분기 키워드를 입력합니다.",
      "hint_en": "Use the contraction of \"else if\" to test a second condition.",
      "templateCode": "cmd = input()\nif cmd == \"start\":\n    print(\"Run\")\n§§§§§ cmd == \"stop\":\n    print(\"Halt\")\nelse:\n    print(\"Wait\")",
      "targetCode": "cmd = input()\nif cmd == \"start\":\n    print(\"Run\")\nelif cmd == \"stop\":\n    print(\"Halt\")\nelse:\n    print(\"Wait\")",
      "testCases": [
        {
          "id": 1,
          "input": "stop",
          "expectedOutput": "Halt"
        }
      ]
    },
    {
      "id": 3,
      "step": 3,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 점수(score)를 90점 이상, 80점 이상, 그 외 구간으로 나누어 등급을 출력하는 다중 조건문을 조립해보세요.",
      "prompt_en": "[Block] Classify score into three grade tiers (90+, 80+, and below 80) using multi-way branching.",
      "hint_ko": "90 이상이 아닐 때만 elif score >= 80:으로 내려오므로 80 이상 90 미만 구간이 자동으로 걸러집니다.",
      "hint_en": "Because elif score >= 80: is only reached when score < 90, the upper bound does not need to be re-tested.",
      "targetCode": "score = int(input())\nif score >= 90:\n    print(\"A\")\nelif score >= 80:\n    print(\"B\")\nelse:\n    print(\"C\")",
      "testCases": [
        {
          "id": 1,
          "input": "95",
          "expectedOutput": "A"
        }
      ]
    },
    {
      "id": 4,
      "step": 4,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 레벨(lv)이 50 이상, 20 이상, 그 외 구간 중 어디에 속하는지 판별하도록 비교 연산자 빈칸을 채워보세요.",
      "prompt_en": "[Fill Blank] Fill in the relational operator on line 4 to check whether lv is at least 20.",
      "hint_ko": "20보다 크거나 같음을 뜻하는 부등호+등호 비교 기호를 빈칸에 넣습니다.",
      "hint_en": "Place the greater-than angle bracket followed by the equals sign.",
      "templateCode": "lv = int(input())\nif lv >= 50:\n    rank = \"Master\"\nelif lv §§§ 20:\n    rank = \"Pro\"\nelse:\n    rank = \"Rookie\"\nprint(rank)",
      "targetCode": "lv = int(input())\nif lv >= 50:\n    rank = \"Master\"\nelif lv >= 20:\n    rank = \"Pro\"\nelse:\n    rank = \"Rookie\"\nprint(rank)",
      "testCases": [
        {
          "id": 1,
          "input": "25",
          "expectedOutput": "Pro"
        }
      ]
    },
    {
      "id": 5,
      "step": 5,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 가격(price)이 30000 이상이면 5000원 차감, 15000 이상이면 2000원 차감, 그 외엔 배송비 2500원을 더해 최종 금액을 출력해보세요.",
      "prompt_en": "[Block] Deduct 5000 for prices of at least 30000, deduct 2000 for at least 15000, or add 2500 otherwise, then print price.",
      "hint_ko": "세 갈래 중 딱 한 곳의 복합 대입 연산만 실행된 뒤 마지막 줄에서 최종 price가 출력됩니다.",
      "hint_en": "Exactly one branch updates price before the final print(price) statement runs.",
      "targetCode": "price = int(input())\nif price >= 30000:\n    price -= 5000\nelif price >= 15000:\n    price -= 2000\nelse:\n    price += 2500\nprint(price)",
      "testCases": [
        {
          "id": 1,
          "input": "35000",
          "expectedOutput": "30000"
        }
      ]
    },
    {
      "id": 6,
      "step": 6,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 나이(age)에 따라 4단계 구간별 요금(fee)을 계산하도록 다중 분기 빈칸을 채워보세요.",
      "prompt_en": "[Fill Blank] Fill in the multi-way branch keyword on line 6 to add a third age tier.",
      "hint_ko": "elif는 개수 제한 없이 여러 개를 연달아 이어 붙일 수 있습니다.",
      "hint_en": "You can chain multiple else-if keywords in sequence.",
      "templateCode": "age = int(input())\nif age < 8:\n    fee = 0\nelif age < 14:\n    fee = 500\n§§§§§ age < 20:\n    fee = 1000\nelse:\n    fee = 2000\nprint(fee)",
      "targetCode": "age = int(input())\nif age < 8:\n    fee = 0\nelif age < 14:\n    fee = 500\nelif age < 20:\n    fee = 1000\nelse:\n    fee = 2000\nprint(fee)",
      "testCases": [
        {
          "id": 1,
          "input": "16",
          "expectedOutput": "1000"
        }
      ]
    },
    {
      "id": 7,
      "step": 7,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 이용 시간(t) 구간별 추가 요금을 반영한 뒤, 3시간 이상일 때는 별도의 조건문으로 300원을 추가 할인해 최종 요금을 출력해보세요.",
      "prompt_en": "[Block] Add a tiered fee based on time t, then apply an independent check to deduct 300 when t is at least 3.",
      "hint_ko": "위쪽 if - elif 묶음과 별개로, 아래쪽 새로운 if문은 조건이 참이면 추가로 실행됩니다.",
      "hint_en": "Unlike elif, a separate if statement below the chain is evaluated independently.",
      "targetCode": "t = int(input())\nfee = 1000\nif t >= 2:\n    fee += 1500\nelif t >= 1:\n    fee += 500\nif t >= 3:\n    fee -= 300\nprint(fee)",
      "testCases": [
        {
          "id": 1,
          "input": "4",
          "expectedOutput": "2200"
        }
      ]
    },
    {
      "id": 8,
      "step": 8,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 6의 배수일 때 아래쪽 2의 배수 분기가 중복 실행되지 않도록 다중 분기 빈칸을 채워보세요.",
      "prompt_en": "[Fill Blank] Fill in the chained branch keyword so multiples of 6 do not also trigger the 2x branch.",
      "hint_ko": "독립된 if 대신 앞 조건이 거짓일 때만 검사하는 분기 키워드를 써야 중복 실행을 막을 수 있습니다.",
      "hint_en": "Use the chained condition keyword so the second branch is skipped when the first is True.",
      "templateCode": "n = int(input())\nif n % 6 == 0:\n    print(\"6x\")\n§§§§§ n % 2 == 0:\n    print(\"2x\")\nelse:\n    print(\"Other\")",
      "targetCode": "n = int(input())\nif n % 6 == 0:\n    print(\"6x\")\nelif n % 2 == 0:\n    print(\"2x\")\nelse:\n    print(\"Other\")",
      "testCases": [
        {
          "id": 1,
          "input": "12",
          "expectedOutput": "6x"
        }
      ]
    },
    {
      "id": 9,
      "step": 9,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 점수(s) 구간에 따라 포인트(pt)를 차등 가감하도록 다중 분기 빈칸을 채워보세요.",
      "prompt_en": "[Fill Blank] Fill in the branch keyword to update pt across the three score tiers.",
      "hint_ko": "앞선 if 조건이 거짓일 때 새로운 조건을 이어서 검사하는 다중 분기 키워드(elif)를 채웁니다.",
      "hint_en": "Enter the multi-way branch keyword (elif) that tests the next condition when the preceding if is false.",
      "templateCode": "s = int(input())\npt = 100\nif s >= 90:\n    pt += 20\n§§§§§ s >= 70:\n    pt += 10\nelse:\n    pt -= 5\nprint(\"Pt:\" + str(pt))",
      "targetCode": "s = int(input())\npt = 100\nif s >= 90:\n    pt += 20\nelif s >= 70:\n    pt += 10\nelse:\n    pt -= 5\nprint(\"Pt:\" + str(pt))",
      "testCases": [
        {
          "id": 1,
          "input": "80",
          "expectedOutput": "Pt:110"
        }
      ]
    },
    {
      "id": 10,
      "step": 10,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 50 이상 구간과 10 이상 구간이 올바르게 구분되도록 다중 조건문의 검사 순서를 수정해보세요.",
      "prompt_en": "[Fix Bug] Fix the condition order so the 50+ tier is tested before the 10+ tier.",
      "hint_ko": "낮은 기준(10 이상)을 위에 두면 60도 첫 번째 분기에서 걸러집니다. 높은 기준부터 먼저 검사하도록 두 분기의 숫자와 출력문을 맞바꾸세요.",
      "hint_en": "Test the higher threshold (50, \"Top\") in the if branch before the lower threshold (10, \"Mid\") in elif.",
      "templateCode": "w = int(input())\nif w >= 10:\n    print(\"Mid\")\nelif w >= 50:\n    print(\"Top\")\nelse:\n    print(\"Low\")",
      "targetCode": "w = int(input())\nif w >= 50:\n    print(\"Top\")\nelif w >= 10:\n    print(\"Mid\")\nelse:\n    print(\"Low\")",
      "testCases": [
        {
          "id": 1,
          "input": "60",
          "expectedOutput": "Top"
        }
      ]
    },
    {
      "id": 11,
      "step": 11,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 정수 n을 부호에 따라 세 갈래로 나누어 처리하도록 잘못된 조건 분기 키워드를 수정해보세요.",
      "prompt_en": "[Fix Bug] Fix the branch keyword on line 4 so it properly checks the second condition.",
      "hint_ko": "else 뒤에는 조건식을 적을 수 없으므로 추가 조건을 검사할 때는 elif 키워드를 사용합니다.",
      "hint_en": "Python uses a single keyword instead of two separate words.",
      "templateCode": "n = int(input())\nif n > 0:\n    print(\"Plus\")\nelse n == 0:\n    print(\"Zero\")\nelse:\n    print(\"Minus\")",
      "targetCode": "n = int(input())\nif n > 0:\n    print(\"Plus\")\nelif n == 0:\n    print(\"Zero\")\nelse:\n    print(\"Minus\")",
      "testCases": [
        {
          "id": 1,
          "input": "0",
          "expectedOutput": "Zero"
        }
      ]
    },
    {
      "id": 12,
      "step": 12,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 앞선 조건이 거짓일 때 변수 s가 70 이상인지 추가로 검사하는 다중 분기 헤더 한 줄을 작성해보세요.",
      "prompt_en": "[Complete Line] Write the additional branch header testing whether s is at least 70.",
      "hint_ko": "elif 키워드와 s >= 70 조건식, 그리고 끝 콜론을 작성해보세요.",
      "hint_en": "Write elif s >= 70: including the trailing colon.",
      "templateCode": "s = int(input())\npts = 10\nif s >= 90:\n    pts += 5\n§§§§§§§§§§§§§§\n    pts += 2\nprint(pts)",
      "targetCode": "s = int(input())\npts = 10\nif s >= 90:\n    pts += 5\nelif s >= 70:\n    pts += 2\nprint(pts)",
      "testCases": [
        {
          "id": 1,
          "input": "75",
          "expectedOutput": "12"
        }
      ]
    },
    {
      "id": 13,
      "step": 13,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 레벨(lv)이 20 이상인 분기 블록 안에서 변수 rank에 \"Pro\"를 저장하는 한 줄을 작성해보세요.",
      "prompt_en": "[Complete Line] Write the 4-space indented line assigning \"Pro\" to rank inside the second branch.",
      "hint_ko": "4칸 들여쓰기 뒤에 rank = \"Pro\"를 작성해보세요.",
      "hint_en": "Keep the 4-space indentation and write rank = \"Pro\".",
      "templateCode": "lv = int(input())\nif lv >= 50:\n    rank = \"Master\"\nelif lv >= 20:\n    §§§§§§§§§§§§§\nelse:\n    rank = \"Rookie\"\nprint(rank)",
      "targetCode": "lv = int(input())\nif lv >= 50:\n    rank = \"Master\"\nelif lv >= 20:\n    rank = \"Pro\"\nelse:\n    rank = \"Rookie\"\nprint(rank)",
      "testCases": [
        {
          "id": 1,
          "input": "25",
          "expectedOutput": "Pro"
        }
      ]
    },
    {
      "id": 14,
      "step": 14,
      "type": "quiz",
      "kind": "predict_output",
      "prompt_ko": "[출력 결과 예측] 다음 파이썬 코드의 실행 결과를 선택해보세요.",
      "prompt_en": "[Predict Output] Select the exact output of the following Python code.",
      "hint_ko": "n = 12일 때 첫 번째 if 조건이 참이 되면 아래쪽 elif 분기들은 모두 건너뛰어진다는 점에 주목하세요.",
      "hint_en": "Once the first if condition matches for n = 12, all subsequent elif branches in the chain are skipped.",
      "targetCode": "n = 12\nif n % 3 == 0:\n    ans = \"A\"\nelif n % 4 == 0:\n    ans = \"B\"\nelse:\n    ans = \"C\"\nprint(ans)",
      "choices": [
        "A",
        "B",
        "AB",
        "C"
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "A"
        }
      ]
    },
    {
      "id": 15,
      "step": 15,
      "type": "quiz",
      "kind": "predict_output",
      "prompt_ko": "[출력 결과 예측] 다음 파이썬 코드의 실행 결과를 선택해보세요.",
      "prompt_en": "[Predict Output] Select the exact output of the following Python code.",
      "hint_ko": "위쪽 if-elif 체인에서 더해지는 값과 아래쪽 독립된 if문에서 차감되는 값을 차례로 계산해보세요.",
      "hint_en": "Track the addition from the if-elif chain first, then apply the separate independent if statement below it.",
      "targetCode": "t = 4\nfee = 1000\nif t >= 2:\n    fee += 1500\nelif t >= 1:\n    fee += 500\nif t >= 3:\n    fee -= 300\nprint(fee)",
      "choices": [
        "2500",
        "2700",
        "2200",
        "1200"
      ],
      "correctChoiceIndex": 2,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "2200"
        }
      ]
    }
  ]
};
