import { PracticeRound } from '@/lib/practiceTypes';

export const PYTHON_LEVEL_31: PracticeRound = {
  "id": "py-basic-r31",
  "language": "python",
  "trackId": "python",
  "moduleId": "py-basic",
  "roundNumber": 31,
  "title_ko": "for 반복문과 range(끝) 기본 반복 (0 ~ n-1)",
  "title_en": "for Loops & Basic range(stop) (0 to n-1)",
  "description_ko": "for i in range(n): 구조로 정해진 횟수만큼 반복하고 반복 변수 i가 0부터 n-1까지 변하는 원리를 익힙니다.",
  "description_en": "Learn to repeat n times using for i in range(n): as loop variable i steps from 0 through n-1.",
  "totalQuestions": 15,
  "unlockedBlocks": [
    "comment",
    "print",
    "variable",
    "input",
    "type",
    "if",
    "for_range",
    "range"
  ],
  "questions": [
    {
      "id": 1,
      "step": 1,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 횟수 반복문을 사용해 문자열 \"Hi\"를 3번 반복 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Repeat printing \"Hi\" 3 times using a counted loop.",
      "hint_ko": "for 헤더 아래에 4칸 들여쓰기된 print(\"Hi\")가 총 3번 반복 실행됩니다.",
      "hint_en": "The 4-space indented print(\"Hi\") under the for header runs 3 times.",
      "targetCode": "for i in range(3):\n    print(\"Hi\")",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "Hi\nHi\nHi"
        }
      ]
    },
    {
      "id": 2,
      "step": 2,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 문자열 \"Go\"가 4번 반복 출력되도록 반복 범위 생성 빈칸을 채워보세요.",
      "prompt_en": "[Fill Blank] Fill in the sequence-generating function name to print \"Go\" 4 times.",
      "hint_ko": "영어로 범위·구간을 뜻하는 내장 함수를 사용합니다.",
      "hint_en": "Use the built-in function meaning a numeric span or range.",
      "templateCode": "for i in §§§§§§(4):\n    print(\"Go\")",
      "targetCode": "for i in range(4):\n    print(\"Go\")",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "Go\nGo\nGo\nGo"
        }
      ]
    },
    {
      "id": 3,
      "step": 3,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 5회 반복하는 루프 안에서 반복 변수 i를 그대로 출력해보세요.",
      "prompt_en": "[Block] Print loop variable i inside a 5-iteration loop.",
      "hint_ko": "range(5)는 0에서 시작하여 끝값 5 직전인 4까지만 숫자를 차례로 만들어 냅니다.",
      "hint_en": "range(5) starts at 0 and stops at 4, right before the stop value 5.",
      "targetCode": "for i in range(5):\n    print(i)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "0\n1\n2\n3\n4"
        }
      ]
    },
    {
      "id": 4,
      "step": 4,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 0부터 2까지의 정수를 순서대로 순회하도록 반복문 헤더의 빈칸을 채워보세요.",
      "prompt_en": "[Fill Blank] Fill in the counted-loop keyword to iterate from 0 through 2.",
      "hint_ko": "영어로 ~마다를 뜻하는 반복 키워드로 루프를 시작합니다.",
      "hint_en": "Begin the counted loop with the keyword.",
      "templateCode": "§§§§ i in range(3):\n    print(i)",
      "targetCode": "for i in range(3):\n    print(i)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "0\n1\n2"
        }
      ]
    },
    {
      "id": 5,
      "step": 5,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 0부터 시작하는 반복 변수 i에 1을 더해 1부터 입력 정수 n까지의 자연수를 순서대로 출력해보세요.",
      "prompt_en": "[Block] Add 1 to loop variable i inside the loop to output 1 through n.",
      "hint_ko": "i가 0부터 n-1까지 변할 때 i + 1은 1부터 n까지가 되어 출력됩니다.",
      "hint_en": "As i steps from 0 to n-1, the expression i + 1 produces 1 through n.",
      "targetCode": "n = int(input())\nfor i in range(n):\n    print(i + 1)",
      "testCases": [
        {
          "id": 1,
          "input": "3",
          "expectedOutput": "1\n2\n3"
        }
      ]
    },
    {
      "id": 6,
      "step": 6,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 매 반복마다 반복 변수 i의 2배수를 계산해 출력하도록 산술 연산자 빈칸을 채워보세요.",
      "prompt_en": "[Fill Blank] Fill in the arithmetic operator to print double the value of i on each turn.",
      "hint_ko": "반복 변수 i에 2를 곱하는 별표 기호를 빈칸에 넣습니다.",
      "hint_en": "Use the asterisk symbol to multiply i by 2.",
      "templateCode": "n = int(input())\nfor i in range(n):\n    print(i §§ 2)",
      "targetCode": "n = int(input())\nfor i in range(n):\n    print(i * 2)",
      "testCases": [
        {
          "id": 1,
          "input": "3",
          "expectedOutput": "0\n2\n4"
        }
      ]
    },
    {
      "id": 7,
      "step": 7,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 정수 n을 입력받아 0부터 n-1까지의 정수를 줄바꿈 없이 공백으로 구분해 한 줄에 출력해보세요.",
      "prompt_en": "[Block] Read integer n and print 0 through n-1 separated by spaces on a single line.",
      "hint_ko": "print(i, end=\" \")를 사용하면 줄바꿈 대신 공백을 사이에 두고 한 줄로 이어 출력됩니다.",
      "hint_en": "Using end=\" \" replaces the default newline with a space after each number.",
      "targetCode": "n = int(input())\nfor i in range(n):\n    print(i, end=\" \")",
      "testCases": [
        {
          "id": 1,
          "input": "4",
          "expectedOutput": "0 1 2 3"
        }
      ]
    },
    {
      "id": 8,
      "step": 8,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 1개부터 n개까지 별 계단을 출력하도록 반복문 헤더의 빈칸을 채워보세요.",
      "prompt_en": "[Fill Blank] Fill in the loop header blank to print a staircase of stars from 1 to n.",
      "hint_ko": "반복 변수 뒤에 ~안에서를 뜻하는 키워드를 적어 range(n)과 연결합니다.",
      "hint_en": "Place the keyword meaning \"inside\" between loop variable i and range(n).",
      "templateCode": "n = int(input())\nfor i §§§ range(n):\n    print(\"*\" * (i + 1))",
      "targetCode": "n = int(input())\nfor i in range(n):\n    print(\"*\" * (i + 1))",
      "testCases": [
        {
          "id": 1,
          "input": "3",
          "expectedOutput": "*\n**\n***"
        }
      ]
    },
    {
      "id": 9,
      "step": 9,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 1부터 n까지의 자연수를 공백으로 구분해 한 줄에 출력하도록 반복 범위 빈칸을 채워보세요.",
      "prompt_en": "[Fill Blank] Fill in the sequence function blank to print 1 through n separated by spaces.",
      "hint_ko": "0부터 n-1까지 숫자 시퀀스를 생성하는 내장 함수 이름(range)을 채웁니다.",
      "hint_en": "Enter the built-in sequence function name (range) that generates numbers from 0 through n-1.",
      "templateCode": "n = int(input())\nfor i in §§§§§§(n):\n    print(i + 1, end=\" \")",
      "targetCode": "n = int(input())\nfor i in range(n):\n    print(i + 1, end=\" \")",
      "testCases": [
        {
          "id": 1,
          "input": "4",
          "expectedOutput": "1 2 3 4"
        }
      ]
    },
    {
      "id": 10,
      "step": 10,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 0부터 n-1까지 순서대로 반복되도록 반복문 헤더 줄 끝의 문법 오류를 수정해보세요.",
      "prompt_en": "[Fix Bug] Fix the punctuation at the end of the loop header line.",
      "hint_ko": "if문과 마찬가지로 for 반복문 헤더 줄 끝에도 세미콜론(;)이 아니라 콜론(:)이 있어야 합니다.",
      "hint_en": "Just like if statements, a for loop header must end with a colon.",
      "templateCode": "n = int(input())\nfor i in range(n);\n    print(i)",
      "targetCode": "n = int(input())\nfor i in range(n):\n    print(i)",
      "testCases": [
        {
          "id": 1,
          "input": "3",
          "expectedOutput": "0\n1\n2"
        }
      ]
    },
    {
      "id": 11,
      "step": 11,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 1부터 n까지의 자연수를 순서대로 출력하도록 산술 연산자를 수정해보세요.",
      "prompt_en": "[Fix Bug] Fix the arithmetic operator inside print() to output 1 through n.",
      "hint_ko": "0부터 시작하는 i를 1부터 시작하게 만들려면 1을 빼는 대신 1을 더해야 합니다.",
      "hint_en": "Add 1 to i instead of subtracting 1 so 0..n-1 shifts up to 1..n.",
      "templateCode": "n = int(input())\nfor i in range(n):\n    print(i - 1)",
      "targetCode": "n = int(input())\nfor i in range(n):\n    print(i + 1)",
      "testCases": [
        {
          "id": 1,
          "input": "4",
          "expectedOutput": "1\n2\n3\n4"
        }
      ]
    },
    {
      "id": 12,
      "step": 12,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 0부터 n-1까지 변수 i로 총 n번 순회하는 반복문 헤더 한 줄을 작성해보세요.",
      "prompt_en": "[Complete Line] Write the loop header iterating variable i from 0 through n-1.",
      "hint_ko": "for i in range(n): 형태로 헤더와 끝 콜론을 작성해보세요.",
      "hint_en": "Write for i in range(n): including the trailing colon.",
      "templateCode": "n = int(input())\n§§§§§§§§§§§§§§§§§§§\n    print(i * 2, end=\" \")",
      "targetCode": "n = int(input())\nfor i in range(n):\n    print(i * 2, end=\" \")",
      "testCases": [
        {
          "id": 1,
          "input": "4",
          "expectedOutput": "0 2 4 6"
        }
      ]
    },
    {
      "id": 13,
      "step": 13,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 반복문 안에서 별 문자(\"*\")를 i보다 1개 더 많은 횟수만큼 반복한 문자열을 변수 line에 저장하는 한 줄을 작성해보세요.",
      "prompt_en": "[Complete Line] Write the 4-space indented line storing \"*\" repeated i plus 1 times in variable line.",
      "hint_ko": "4칸 들여쓰기 뒤에 line = \"*\" * (i + 1)을 작성해보세요.",
      "hint_en": "Keep the 4-space indentation and write line = \"*\" * (i + 1).",
      "templateCode": "n = int(input())\nfor i in range(n):\n    §§§§§§§§§§§§§§§§§§§§§\n    print(line)",
      "targetCode": "n = int(input())\nfor i in range(n):\n    line = \"*\" * (i + 1)\n    print(line)",
      "testCases": [
        {
          "id": 1,
          "input": "3",
          "expectedOutput": "*\n**\n***"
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
      "hint_ko": "range(4)는 0부터 3까지만 반복하며 끝값 4는 포함되지 않는다는 점을 기억해보세요.",
      "hint_en": "Remember that range(4) produces 0, 1, 2, 3 and excludes 4.",
      "targetCode": "for i in range(4):\n    print(i, end=\"-\")\nprint(\"End\")",
      "choices": [
        "0-1-2-3-End",
        "1-2-3-4-End",
        "0-1-2-3-4-End",
        "0-1-2-End"
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "0-1-2-3-End"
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
      "hint_ko": "i가 0, 1, 2, 3으로 변할 때 i == 0인 첫 번째 턴과 나머지 턴에서 각각 무엇이 출력되는지 확인해보세요.",
      "hint_en": "Trace i across 0, 1, 2, 3 and check the i == 0 branch versus the star repetition branch.",
      "targetCode": "for i in range(4):\n    if i == 0:\n        print(\"Go\")\n    else:\n        print(\"*\" * i)",
      "choices": [
        "Go\n*\n**\n***",
        "Go\n*\n**\n***\n****",
        "*\n**\n***\n****",
        "Go\n**\n***\n****"
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "Go\n*\n**\n***"
        }
      ]
    }
  ]
};
