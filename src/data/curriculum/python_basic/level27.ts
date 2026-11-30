import { PracticeRound } from '@/lib/practiceTypes';

export const PYTHON_LEVEL_27: PracticeRound = {
  "id": "py-basic-r27",
  "language": "python",
  "trackId": "python",
  "moduleId": "py-basic",
  "roundNumber": 27,
  "title_ko": "if - else 양방향 조건 분기",
  "title_en": "if - else Two-Way Branching",
  "description_ko": "조건이 참일 때와 거짓일 때 두 갈래 중 하나를 선택해 실행하는 if - else 양방향 분기를 익힙니다.",
  "description_en": "Use if - else two-way branching to execute one of two mutually exclusive paths.",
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
      "prompt_ko": "[블록 조립] 점수(score)가 60 이상인지 여부에 따라 합격과 불합격을 나누어 출력하는 양방향 조건문을 조립해보세요.",
      "prompt_en": "[Block] Assemble a two-way conditional statement based on whether score is at least 60.",
      "hint_ko": "else 뒤에는 조건식을 적지 않고 바로 콜론(:)을 붙여 조건이 거짓인 모든 경우를 처리합니다.",
      "hint_en": "Follow else directly with a colon (:) without any condition to handle all remaining cases.",
      "targetCode": "score = int(input())\nif score >= 60:\n    print(\"Pass\")\nelse:\n    print(\"Fail\")",
      "testCases": [
        {
          "id": 1,
          "input": "75",
          "expectedOutput": "Pass"
        }
      ]
    },
    {
      "id": 2,
      "step": 2,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 나이가 19세 이상인지 여부에 따라 성인과 미성년자를 구분하도록 분기 빈칸을 채워보세요.",
      "prompt_en": "[Fill Blank] Fill in the fallback keyword on line 4 to handle ages under 19.",
      "hint_ko": "앞선 if 조건이 거짓일 때 실행할 분기는 영어로 그밖에를 뜻하는 키워드로 시작합니다.",
      "hint_en": "Start the fallback branch with the English word meaning \"otherwise\".",
      "templateCode": "age = int(input())\nif age >= 19:\n    print(\"Adult\")\n§§§§§:\n    print(\"Minor\")",
      "targetCode": "age = int(input())\nif age >= 19:\n    print(\"Adult\")\nelse:\n    print(\"Minor\")",
      "testCases": [
        {
          "id": 1,
          "input": "22",
          "expectedOutput": "Adult"
        }
      ]
    },
    {
      "id": 3,
      "step": 3,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 입력 정수 n을 2로 나눈 나머지에 따라 짝수와 홀수를 구분해 출력하는 조건문을 조립해보세요.",
      "prompt_en": "[Block] Branch between the even and odd cases based on whether integer n is divisible by 2.",
      "hint_ko": "2로 나눈 나머지가 0이면 if 블록이 실행되고, 그렇지 않으면(나머지가 1이면) else 블록이 실행됩니다.",
      "hint_en": "When the remainder divided by 2 is 0, the if branch runs; otherwise the else branch runs.",
      "targetCode": "n = int(input())\nif n % 2 == 0:\n    print(\"Even\")\nelse:\n    print(\"Odd\")",
      "testCases": [
        {
          "id": 1,
          "input": "14",
          "expectedOutput": "Even"
        }
      ]
    },
    {
      "id": 4,
      "step": 4,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 정수 n이 5의 배수인지 판별하여 양방향으로 분기하도록 비교 연산자 빈칸을 채워보세요.",
      "prompt_en": "[Fill Blank] Fill in the comparison operator to branch on whether n is a multiple of 5.",
      "hint_ko": "5로 나눈 나머지가 0과 일치하는지 확인하는 등호 두 개짜리 비교 기호를 넣습니다.",
      "hint_en": "Use the double-equals operator to check if the remainder equals 0.",
      "templateCode": "n = int(input())\nif n % 5 §§§ 0:\n    print(\"5x\")\nelse:\n    print(\"No\")",
      "targetCode": "n = int(input())\nif n % 5 == 0:\n    print(\"5x\")\nelse:\n    print(\"No\")",
      "testCases": [
        {
          "id": 1,
          "input": "20",
          "expectedOutput": "5x"
        }
      ]
    },
    {
      "id": 5,
      "step": 5,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 가격(price)이 10000 이상이면 2000원을 차감하고, 그렇지 않으면 배송비 2500원을 더한 뒤 최종 가격을 출력해보세요.",
      "prompt_en": "[Block] Deduct 2000 from price if it is at least 10000, or add 2500 otherwise, and print price at the end.",
      "hint_ko": "각 분기 안에서 price를 갱신한 뒤 마지막 바깥 줄에서 print(price)를 한 번만 실행합니다.",
      "hint_en": "Update price inside each branch, then print price once after the if-else statement.",
      "targetCode": "price = int(input())\nif price >= 10000:\n    price -= 2000\nelse:\n    price += 2500\nprint(price)",
      "testCases": [
        {
          "id": 1,
          "input": "12000",
          "expectedOutput": "10000"
        }
      ]
    },
    {
      "id": 6,
      "step": 6,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 정답 여부(ans)에 따라 점수를 10점 더하거나 5점 차감하도록 연산자 빈칸을 채워보세요.",
      "prompt_en": "[Fill Blank] Fill in the compound operator so a wrong answer deducts 5 points from pt.",
      "hint_ko": "else 블록 안에서 기존 점수에서 5를 빼서 저장하는 복합 대입 기호를 입력합니다.",
      "hint_en": "Use the minus-equals operator inside the else branch to deduct 5 points.",
      "templateCode": "ans = input()\npt = 50\nif ans == \"O\":\n    pt += 10\nelse:\n    pt §§§ 5\nprint(pt)",
      "targetCode": "ans = input()\npt = 50\nif ans == \"O\":\n    pt += 10\nelse:\n    pt -= 5\nprint(pt)",
      "testCases": [
        {
          "id": 1,
          "input": "O",
          "expectedOutput": "60"
        }
      ]
    },
    {
      "id": 7,
      "step": 7,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 두 정수 x, y를 비교하여 더 크거나 같은 값을 출력하도록 양방향 조건문을 조립해보세요.",
      "prompt_en": "[Block] Compare x and y and print the larger or equal value using two-way branching.",
      "hint_ko": "x >= y이면 if 블록에서 x를 출력하고, 그렇지 않으면 else 블록에서 y를 출력합니다.",
      "hint_en": "Print x in the if branch when x >= y, and print y in the else branch otherwise.",
      "targetCode": "x = int(input())\ny = int(input())\nif x >= y:\n    print(\"Max\", x, sep=\"=\")\nelse:\n    print(\"Max\", y, sep=\"=\")",
      "testCases": [
        {
          "id": 1,
          "input": "25\n18",
          "expectedOutput": "Max=25"
        }
      ]
    },
    {
      "id": 8,
      "step": 8,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 두 과목 점수가 모두 60점 이상일 때만 합격으로 분기하도록 논리 연산자 빈칸을 채워보세요.",
      "prompt_en": "[Fill Blank] Fill in the logical keyword so the pass branch runs only when both scores are at least 60.",
      "hint_ko": "print(\"Result\", end=\":\") 뒤에 이어서 찍히도록 두 점수 조건을 동시 만족 키워드로 묶습니다.",
      "hint_en": "Join the two score checks with the conjunction keyword.",
      "templateCode": "a, b = input().split()\nprint(\"Result\", end=\":\")\nif int(a) >= 60 §§§§ int(b) >= 60:\n    print(\"PASS\")\nelse:\n    print(\"FAIL\")",
      "targetCode": "a, b = input().split()\nprint(\"Result\", end=\":\")\nif int(a) >= 60 and int(b) >= 60:\n    print(\"PASS\")\nelse:\n    print(\"FAIL\")",
      "testCases": [
        {
          "id": 1,
          "input": "70 80",
          "expectedOutput": "Result:PASS"
        }
      ]
    },
    {
      "id": 9,
      "step": 9,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 정수 n이 짝수이면 절반으로 나누고 홀수이면 1을 더하는 양방향 조건문을 완성해보세요.",
      "prompt_en": "[Fill Blank] Fill in the blanks so n is halved when even or incremented by 1 when odd.",
      "hint_ko": "짝수 판별용 나머지 연산자(%)와 조건이 거짓일 때 실행되는 분기 키워드(else)를 차례로 채웁니다.",
      "hint_en": "Enter the modulo operator (%) for the even check and the fallback branch keyword (else) in order.",
      "templateCode": "n = int(input())\nif n §§ 2 == 0:\n    n //= 2\n§§§§§:\n    n += 1\nprint(n)",
      "targetCode": "n = int(input())\nif n % 2 == 0:\n    n //= 2\nelse:\n    n += 1\nprint(n)",
      "testCases": [
        {
          "id": 1,
          "input": "14",
          "expectedOutput": "7"
        }
      ]
    },
    {
      "id": 10,
      "step": 10,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] n이 60 이상인 경우와 그렇지 않은 경우로 양방향 분기하도록 잘못된 분기 키워드를 수정해보세요.",
      "prompt_en": "[Fix Bug] Fix the fallback branch keyword on line 4 to handle scores under 60.",
      "hint_ko": "조건식 없이 바로 콜론(:)만 붙여 나머지 모든 경우를 처리할 때는 else:를 사용합니다.",
      "hint_en": "The fallback branch keyword cannot take a condition; follow it immediately with a colon.",
      "templateCode": "n = int(input())\nif n >= 60:\n    print(\"Pass\")\nelif:\n    print(\"Fail\")",
      "targetCode": "n = int(input())\nif n >= 60:\n    print(\"Pass\")\nelse:\n    print(\"Fail\")",
      "testCases": [
        {
          "id": 1,
          "input": "70",
          "expectedOutput": "Pass"
        }
      ]
    },
    {
      "id": 11,
      "step": 11,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 입력 정수 n이 짝수일 때 첫 번째 분기가 실행되도록 조건식의 나머지 값을 수정해보세요.",
      "prompt_en": "[Fix Bug] Fix the remainder check in the condition so even numbers take the first branch.",
      "hint_ko": "2로 나눈 나머지가 1이면 홀수입니다. 짝수일 때 참이 되도록 비교 숫자를 고쳐보세요.",
      "hint_en": "Even numbers leave a remainder of 0 when divided by 2, not 1.",
      "templateCode": "n = int(input())\nif n % 2 == 1:\n    print(\"Even\")\nelse:\n    print(\"Odd\")",
      "targetCode": "n = int(input())\nif n % 2 == 0:\n    print(\"Even\")\nelse:\n    print(\"Odd\")",
      "testCases": [
        {
          "id": 1,
          "input": "12",
          "expectedOutput": "Even"
        }
      ]
    },
    {
      "id": 12,
      "step": 12,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 3의 배수가 아닌 분기 블록 안에서 변수 ans에 문자열 \"No\"를 저장하는 한 줄을 작성해보세요.",
      "prompt_en": "[Complete Line] Write the 4-space indented line in the fallback branch that assigns \"No\" to ans.",
      "hint_ko": "4칸 들여쓰기를 유지하며 ans 변수에 문자열 \"No\"를 저장해보세요.",
      "hint_en": "Keep the 4-space indentation under else: and assign \"No\" to ans.",
      "templateCode": "n = int(input())\nif n % 3 == 0:\n    ans = \"3x\"\nelse:\n    §§§§§§§§§§§\nprint(ans)",
      "targetCode": "n = int(input())\nif n % 3 == 0:\n    ans = \"3x\"\nelse:\n    ans = \"No\"\nprint(ans)",
      "testCases": [
        {
          "id": 1,
          "input": "10",
          "expectedOutput": "No"
        }
      ]
    },
    {
      "id": 13,
      "step": 13,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 앞선 조건이 거짓일 때 나머지 모든 경우를 처리하는 분기 헤더 한 줄을 넷째 줄에 작성해보세요.",
      "prompt_en": "[Complete Line] Write the fallback branch header line on line 4.",
      "hint_ko": "들여쓰기 없이 나머지 분기 키워드와 콜론을 작성합니다.",
      "hint_en": "Write the unindented fallback keyword followed by a colon.",
      "templateCode": "pw = input()\nif pw == \"1234\":\n    print(\"Open\")\n§§§§§§\n    print(\"Lock\")",
      "targetCode": "pw = input()\nif pw == \"1234\":\n    print(\"Open\")\nelse:\n    print(\"Lock\")",
      "testCases": [
        {
          "id": 1,
          "input": "1234",
          "expectedOutput": "Open"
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
      "hint_ko": "문자열 반복(\"*\")과 end=\" \"로 줄바꿈 없이 출력된 뒤, 7이 홀수 분기로 가서 sep=\"-\"로 출력되는 결과를 이어보세요.",
      "hint_en": "Check the repeated asterisk string with end=\" \", then see how 7 formats in the odd branch with sep=\"-\".",
      "targetCode": "n = 7\nprint(\"*\" * 2, end=\" \")\nif n % 2 == 0:\n    print(\"E\", n, sep=\"-\")\nelse:\n    print(\"O\", n, sep=\"-\")",
      "choices": [
        "** E-7",
        "** O-7",
        "* O-7",
        "**\nO-7"
      ],
      "correctChoiceIndex": 1,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "** O-7"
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
      "hint_ko": "a와 b를 교환(Swap)한 뒤 a > b 조건이 참인지 거짓인지 판별하고, 선택된 분기의 연산 결과를 확인해보세요.",
      "hint_en": "Swap a and b first, evaluate a > b, and compute the arithmetic update in the chosen branch.",
      "targetCode": "a, b = 3, 8\na, b = b, a\nif a > b:\n    a -= b\nelse:\n    a += b\nprint(a, b, sep=\":\")",
      "choices": [
        "5:3",
        "11:8",
        "11:3",
        "5:8"
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "5:3"
        }
      ]
    }
  ]
};
