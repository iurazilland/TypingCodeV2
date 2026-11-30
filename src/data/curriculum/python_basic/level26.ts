import { PracticeRound } from '@/lib/practiceTypes';

export const PYTHON_LEVEL_26: PracticeRound = {
  "id": "py-basic-r26",
  "language": "python",
  "trackId": "python",
  "moduleId": "py-basic",
  "roundNumber": 26,
  "title_ko": "if 단일 조건문과 들여쓰기(4칸) 규칙",
  "title_en": "Single if Statements & 4-Space Indentation",
  "description_ko": "if 조건문 헤더의 콜론(:)과 4칸 들여쓰기 규칙, 블록 안팎의 실행 흐름 차이를 익힙니다.",
  "description_en": "Master single if statements, trailing colons (:), 4-space indentation, and block execution flow.",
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
      "prompt_ko": "[블록 조립] 변수 score가 80 이상일 때만 합격 안내를 출력하는 단일 조건문을 조립해보세요.",
      "prompt_en": "[Block] Assemble a single conditional statement that runs only when score is at least 80.",
      "hint_ko": "조건식 score >= 80이 참이므로 if 블록 안쪽에 들여쓰기된 print(\"Pass\")가 실행됩니다.",
      "hint_en": "Because score >= 80 is True, the indented print(\"Pass\") inside the if block runs.",
      "targetCode": "score = 90\nif score >= 80:\n    print(\"Pass\")",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "Pass"
        }
      ]
    },
    {
      "id": 2,
      "step": 2,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 체력(hp)이 20 이하일 때만 경고 문구를 출력하도록 조건문 빈칸을 채워보세요.",
      "prompt_en": "[Fill Blank] Fill in the conditional keyword to run the warning block when hp is at most 20.",
      "hint_ko": "영어로 만약을 뜻하는 소문자 키워드로 조건문 헤더를 시작합니다.",
      "hint_en": "Begin the conditional header with the lowercase English word for \"supposing\".",
      "templateCode": "hp = 10\n§§§ hp <= 20:\n    print(\"Danger\")",
      "targetCode": "hp = 10\nif hp <= 20:\n    print(\"Danger\")",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "Danger"
        }
      ]
    },
    {
      "id": 3,
      "step": 3,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 점수(pt)가 100 이상일 때만 보너스 20점과 안내 문구를 처리하고 마지막에 항상 점수를 출력해보세요.",
      "prompt_en": "[Block] Add 20 bonus points and print the notice only when pt is at least 100, then always print pt.",
      "hint_ko": "4칸 들여쓰기된 두 줄은 if 블록에 속해 건너뛰어지고, 들여쓰기가 없는 마지막 줄은 항상 실행됩니다.",
      "hint_en": "The two 4-space indented lines belong to the if block and are skipped, while the unindented final line always runs.",
      "targetCode": "pt = 50\nif pt >= 100:\n    pt += 20\n    print(\"Bonus\")\nprint(pt)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "50"
        }
      ]
    },
    {
      "id": 4,
      "step": 4,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 레벨(lv)이 10 이상일 때 gold에 100을 누적해 더하도록 빈칸을 채워보세요.",
      "prompt_en": "[Fill Blank] Fill in the compound operator to add 100 to gold inside the conditional block.",
      "hint_ko": "기존 변수 값에 오른쪽 숫자를 더해 저장하는 복합 대입 연산자를 입력합니다.",
      "hint_en": "Use the plus-equals compound assignment operator to add 100 in place.",
      "templateCode": "lv = 12\ngold = 200\nif lv >= 10:\n    gold §§§ 100\n    print(\"Up\")\nprint(gold)",
      "targetCode": "lv = 12\ngold = 200\nif lv >= 10:\n    gold += 100\n    print(\"Up\")\nprint(gold)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "Up\n300"
        }
      ]
    },
    {
      "id": 5,
      "step": 5,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 입력받은 가격이 5000 이상일 때만 1000원을 차감한 뒤 최종 가격을 출력해보세요.",
      "prompt_en": "[Block] Read an integer price, deduct 1000 if it is at least 5000, and print the final price.",
      "hint_ko": "할인 차감(price -= 1000)은 if 블록 안에 넣고, 최종 출력 print(price)는 if 블록 바깥에 둡니다.",
      "hint_en": "Place price -= 1000 inside the if block and the final print(price) outside.",
      "targetCode": "price = int(input(\"Price:\"))\nif price >= 5000:\n    price -= 1000\nprint(price)",
      "testCases": [
        {
          "id": 1,
          "input": "6000",
          "expectedOutput": "Price:5000"
        }
      ]
    },
    {
      "id": 6,
      "step": 6,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 결제 금액(pay)이 10000원 이상일 때만 2000원을 차감하도록 연산자 빈칸을 채워보세요.",
      "prompt_en": "[Fill Blank] Fill in the compound operator to discount pay by 2000 when pay is at least 10000.",
      "hint_ko": "빼기 기호와 등호를 나란히 붙인 복합 대입 연산자를 사용합니다.",
      "hint_en": "Combine the minus sign and equals sign to subtract 2000 in place.",
      "templateCode": "pay = int(input(\"Pay:\"))\nif pay >= 10000:\n    pay §§§ 2000\nprint(pay)",
      "targetCode": "pay = int(input(\"Pay:\"))\nif pay >= 10000:\n    pay -= 2000\nprint(pay)",
      "testCases": [
        {
          "id": 1,
          "input": "12000",
          "expectedOutput": "Pay:10000"
        }
      ]
    },
    {
      "id": 7,
      "step": 7,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 입력 정수 n이 양수이면서 짝수일 때만 조건 블록을 실행하고 마지막에 항상 종료 문구를 출력해보세요.",
      "prompt_en": "[Block] Run the conditional print block only when n is both positive and even, then always print the final message.",
      "hint_ko": "두 조건을 and로 연결해 if 헤더에 넣고, \"Done\"은 if 블록 바깥에서 출력합니다.",
      "hint_en": "Join both conditions with and in the if header, and print \"Done\" outside the block.",
      "targetCode": "n = int(input())\nif n > 0 and n % 2 == 0:\n    print(\"PosEven\")\nprint(\"Done\")",
      "testCases": [
        {
          "id": 1,
          "input": "8",
          "expectedOutput": "PosEven\nDone"
        }
      ]
    },
    {
      "id": 8,
      "step": 8,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 정수 n이 3의 배수이거나 5의 배수인지 판별하도록 논리 연산자 빈칸을 채워보세요.",
      "prompt_en": "[Fill Blank] Fill in the logical keyword to check whether n is divisible by 3 or 5.",
      "hint_ko": "둘 중 하나만 참이어도 조건문이 실행되도록 논리 키워드를 채웁니다.",
      "hint_en": "Join the two divisibility checks with the disjunction keyword.",
      "templateCode": "n = int(input())\nif n % 3 == 0 §§§ n % 5 == 0:\n    print(\"Hit\")\nprint(\"End\")",
      "targetCode": "n = int(input())\nif n % 3 == 0 or n % 5 == 0:\n    print(\"Hit\")\nprint(\"End\")",
      "testCases": [
        {
          "id": 1,
          "input": "10",
          "expectedOutput": "Hit\nEnd"
        }
      ]
    },
    {
      "id": 9,
      "step": 9,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 입력 정수 n이 짝수이면서 20 이상일 때만 5를 차감하도록 조건문 빈칸을 채워보세요.",
      "prompt_en": "[Fill Blank] Fill in the blank so that 5 is subtracted from n when n is even and at least 20.",
      "hint_ko": "조건이 참일 때만 들여쓰기 블록을 실행하는 조건문 키워드(if)를 입력합니다.",
      "hint_en": "Enter the conditional keyword (if) that runs the indented block only when the condition is true.",
      "templateCode": "n = int(input())\n§§§ n % 2 == 0 and n >= 20:\n    n -= 5\nprint(\"Result\", n, sep=\":\")",
      "targetCode": "n = int(input())\nif n % 2 == 0 and n >= 20:\n    n -= 5\nprint(\"Result\", n, sep=\":\")",
      "testCases": [
        {
          "id": 1,
          "input": "24",
          "expectedOutput": "Result:19"
        }
      ]
    },
    {
      "id": 10,
      "step": 10,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] n이 10 이상일 때 조건 블록이 실행되도록 조건문 헤더 줄 끝의 문법 오류를 수정해보세요.",
      "prompt_en": "[Fix Bug] Fix the punctuation at the end of the conditional header line to resolve the syntax error.",
      "hint_ko": "파이썬의 모든 제어문 헤더 줄 맨 끝에는 세미콜론(;)이 아니라 콜론(:)이 와야 합니다.",
      "hint_en": "Every control-flow header line in Python must end with a colon.",
      "templateCode": "n = int(input())\nif n >= 10;\n    print(\"Big\")\nprint(\"End\")",
      "targetCode": "n = int(input())\nif n >= 10:\n    print(\"Big\")\nprint(\"End\")",
      "testCases": [
        {
          "id": 1,
          "input": "15",
          "expectedOutput": "Big\nEnd"
        }
      ]
    },
    {
      "id": 11,
      "step": 11,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 입력 정수 n이 짝수일 때만 10을 더하도록 조건식의 비교 연산자를 수정해보세요.",
      "prompt_en": "[Fix Bug] Fix the comparison operator in the condition so that 10 is added when n is even.",
      "hint_ko": "나머지가 0과 같은지 확인할 때는 다름(!=)이 아니라 같음 비교 연산자(==)를 써야 합니다.",
      "hint_en": "Use two equals signs instead of one when testing equality inside an if condition.",
      "templateCode": "n = int(input())\nif n % 2 != 0:\n    n += 10\nprint(n)",
      "targetCode": "n = int(input())\nif n % 2 == 0:\n    n += 10\nprint(n)",
      "testCases": [
        {
          "id": 1,
          "input": "12",
          "expectedOutput": "22"
        }
      ]
    },
    {
      "id": 12,
      "step": 12,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 변수 n이 60 이상인지 검사하는 조건문 헤더 한 줄을 작성해보세요.",
      "prompt_en": "[Complete Line] Write the conditional header checking whether n is at least 60.",
      "hint_ko": "조건 키워드, 이상 비교식, 그리고 줄 끝의 콜론까지 한 줄로 작성해보세요.",
      "hint_en": "Write the if keyword, comparison n >= 60, and the trailing colon.",
      "templateCode": "n = int(input())\n§§§§§§§§§§§§\n    print(\"Clear\")",
      "targetCode": "n = int(input())\nif n >= 60:\n    print(\"Clear\")",
      "testCases": [
        {
          "id": 1,
          "input": "75",
          "expectedOutput": "Clear"
        }
      ]
    },
    {
      "id": 13,
      "step": 13,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 조건문 블록 안에서 복합 대입 연산을 사용해 변수 price에서 1000을 차감하는 한 줄을 작성해보세요.",
      "prompt_en": "[Complete Line] Write the 4-space indented line that deducts 1000 from price in place.",
      "hint_ko": "4칸 들여쓰기 뒤에 price 변수에서 1000을 빼는 복합 대입문을 작성해보세요.",
      "hint_en": "After the 4-space indentation, write the compound subtraction statement on price.",
      "templateCode": "price = int(input())\nif price >= 5000:\n    §§§§§§§§§§§§§§\nprint(price)",
      "targetCode": "price = int(input())\nif price >= 5000:\n    price -= 1000\nprint(price)",
      "testCases": [
        {
          "id": 1,
          "input": "6000",
          "expectedOutput": "5000"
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
      "hint_ko": "조건이 거짓일 때 4칸 들여쓰기된 줄들은 모두 건너뛰어지고 들여쓰기가 없는 바깥 줄만 실행됩니다.",
      "hint_en": "When the condition is False, all 4-space indented lines are skipped and only the unindented outer line runs.",
      "targetCode": "x = 10\nif x > 20:\n    x += 5\n    print(\"In\", end=\" \")\nprint(\"Out\", x, sep=\":\")",
      "choices": [
        "Out:10",
        "In Out:15",
        "Out:15",
        "In Out:10"
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "Out:10"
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
      "hint_ko": "첫 번째 독립 조건문(짝수 판별)에서 n이 어떻게 바뀌는지 구한 뒤, 바뀐 n으로 두 번째 조건문(20 이상)을 검사해보세요.",
      "hint_en": "Update n in the first if statement, then test the updated n in the second independent if statement.",
      "targetCode": "n = 14\nif n % 2 == 0:\n    n += 8\nif n >= 20:\n    n -= 5\nprint(n)",
      "choices": [
        "17",
        "22",
        "9",
        "14"
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "17"
        }
      ]
    }
  ]
};
