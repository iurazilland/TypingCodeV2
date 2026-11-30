import { PracticeRound } from '@/lib/practiceTypes';

export const PYTHON_LEVEL_39: PracticeRound = {
  "id": "py-basic-r39",
  "language": "python",
  "trackId": "python",
  "moduleId": "py-basic",
  "roundNumber": 39,
  "title_ko": "중첩 for 반복문과 줄 끝 제어(end=\"\", print()) 2차원 출력",
  "title_en": "Nested for Loops & 2D Output with end=\"\" and print()",
  "description_ko": "바깥 for문과 안쪽 for문을 중첩하고 end=\"\"와 빈 print()를 결합해 2차원 격자와 계단 모양을 출력합니다.",
  "description_en": "Combine nested for loops with end=\"\" and empty print() to render 2D grids, tables, and staircases.",
  "totalQuestions": 15,
  "unlockedBlocks": [
    "comment",
    "print",
    "variable",
    "input",
    "type",
    "if",
    "for_range",
    "range",
    "while",
    "break",
    "continue"
  ],
  "questions": [
    {
      "id": 1,
      "step": 1,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 바깥 행(r)을 2번, 안쪽 열(c)을 3번 순회하는 중첩 반복문으로 모든 행·열 번호 쌍을 출력해보세요.",
      "prompt_en": "[Block] Use a nested loop with 2 outer rows (r) and 3 inner columns (c) to print every r and c pair.",
      "hint_ko": "바깥 r이 1번 바뀔 때마다 안쪽 c가 0, 1, 2 세 번씩 돌아 총 2 * 3 = 6번 출력됩니다.",
      "hint_en": "For each outer r, the inner loop runs 3 times (0, 1, 2), producing 6 lines in total.",
      "targetCode": "for r in range(2):\n    for c in range(3):\n        print(r, c)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "0 0\n0 1\n0 2\n1 0\n1 1\n1 2"
        }
      ]
    },
    {
      "id": 2,
      "step": 2,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 바깥 변수 i와 안쪽 변수 j의 모든 조합을 순회하도록 안쪽 반복문 빈칸을 채워보세요.",
      "prompt_en": "[Fill Blank] Fill in the inner loop keyword on line 2 to complete the nested loop.",
      "hint_ko": "4칸 들여쓰기된 안쪽 반복문도 바깥과 같은 반복 키워드로 시작합니다.",
      "hint_en": "Start the 4-space indented inner loop with the counted-loop keyword.",
      "templateCode": "for i in range(1, 3):\n    §§§§ j in range(1, 3):\n        print(i, j)",
      "targetCode": "for i in range(1, 3):\n    for j in range(1, 3):\n        print(i, j)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "1 1\n1 2\n2 1\n2 2"
        }
      ]
    },
    {
      "id": 3,
      "step": 3,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 안쪽 루프에서는 줄바꿈 없이 별을 4개씩 가로로 찍고 각 행이 끝날 때마다 줄을 바꾸는 2줄 4칸 격자를 조립해보세요.",
      "prompt_en": "[Block] Print 4 stars horizontally without newlines in the inner loop and advance to a new line after each row.",
      "hint_ko": "빈 print()는 안쪽 for 헤더와 같은 4칸 들여쓰기 위치에 두어야 한 행이 끝날 때마다 줄이 바뀝니다.",
      "hint_en": "Align the empty print() at 4 spaces with the inner for header so a newline prints after each row.",
      "targetCode": "for r in range(2):\n    for c in range(4):\n        print(\"*\", end=\"\")\n    print()",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "****\n****"
        }
      ]
    },
    {
      "id": 4,
      "step": 4,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 안쪽 루프에서 줄바꿈 없이 가로로 문자를 이어 찍어 n x n 정사각형 격자를 출력하도록 줄 끝 옵션 빈칸을 채워보세요.",
      "prompt_en": "[Fill Blank] Fill in the trailing print option name on line 4 to output characters horizontally across each row.",
      "hint_ko": "줄바꿈 대신 빈 문자열(\"\")로 끝나도록 옵션 이름을 적습니다.",
      "hint_en": "Specify the parameter name that controls the ending string of print().",
      "templateCode": "n = int(input())\nfor r in range(n):\n    for c in range(n):\n        print(\"#\", §§§§=\"\")\n    print()",
      "targetCode": "n = int(input())\nfor r in range(n):\n    for c in range(n):\n        print(\"#\", end=\"\")\n    print()",
      "testCases": [
        {
          "id": 1,
          "input": "3",
          "expectedOutput": "###\n###\n###"
        }
      ]
    },
    {
      "id": 5,
      "step": 5,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 중첩 반복문을 사용해 구구단 2단과 3단의 1부터 3까지의 단, 곱하는 수, 곱셈 결과를 출력해보세요.",
      "prompt_en": "[Block] Use nested loops for tables 2 and 3 across multipliers 1 to 3 to print dan, i, and their product.",
      "hint_ko": "바깥 변수 dan이 2일 때 안쪽 i가 1~3을 돌고, 이어서 dan이 3일 때 다시 i가 1~3을 돕니다.",
      "hint_en": "When dan is 2, i runs 1..3; then when dan is 3, i runs 1..3 again.",
      "targetCode": "for dan in range(2, 4):\n    for i in range(1, 4):\n        print(dan, i, dan * i)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "2 1 2\n2 2 4\n2 3 6\n3 1 3\n3 2 6\n3 3 9"
        }
      ]
    },
    {
      "id": 6,
      "step": 6,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 행 번호(r)와 열 번호(c)를 곱한 3x3 곱셈표 격자를 출력하도록 산술 연산자 빈칸을 채워보세요.",
      "prompt_en": "[Fill Blank] Fill in the arithmetic operator to print the product of r and c across each row.",
      "hint_ko": "행 번호 r과 열 번호 c를 곱하는 별표 기호를 넣습니다.",
      "hint_en": "Use the asterisk symbol to multiply r and c.",
      "templateCode": "for r in range(1, 4):\n    for c in range(1, 4):\n        print(r §§ c, end=\" \")\n    print()",
      "targetCode": "for r in range(1, 4):\n    for c in range(1, 4):\n        print(r * c, end=\" \")\n    print()",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "1 2 3 \n2 4 6 \n3 6 9 "
        }
      ]
    },
    {
      "id": 7,
      "step": 7,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 안쪽 반복 횟수를 바깥 행 변수 r에 연동하여 1개부터 n개까지 늘어나는 별 계단을 출력해보세요.",
      "prompt_en": "[Block] Link the inner loop count to outer row variable r to print a 1-to-n star staircase.",
      "hint_ko": "r이 1부터 n까지 커질 때 안쪽 루프가 r번씩 반복되어 별 개수가 한 줄마다 1개씩 늘어납니다.",
      "hint_en": "As r grows from 1 to n, the inner loop repeats r times per row.",
      "targetCode": "n = int(input())\nfor r in range(1, n + 1):\n    for c in range(r):\n        print(\"*\", end=\"\")\n    print()",
      "testCases": [
        {
          "id": 1,
          "input": "3",
          "expectedOutput": "*\n**\n***"
        }
      ]
    },
    {
      "id": 8,
      "step": 8,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 첫 줄 n개부터 마지막 줄 1개까지 별 개수가 줄어드는 역삼각형을 출력하도록 안쪽 반복 범위 빈칸을 채워보세요.",
      "prompt_en": "[Fill Blank] Fill in the outer row variable inside the inner range() to print an inverted star triangle.",
      "hint_ko": "바깥 루프에서 n부터 1까지 줄어드는 행 변수 이름을 그대로 안쪽 range()에 전달합니다.",
      "hint_en": "Pass the outer loop variable r into the inner range().",
      "templateCode": "n = int(input())\nfor r in range(n, 0, -1):\n    for c in range(§§):\n        print(\"*\", end=\"\")\n    print()",
      "targetCode": "n = int(input())\nfor r in range(n, 0, -1):\n    for c in range(r):\n        print(\"*\", end=\"\")\n    print()",
      "testCases": [
        {
          "id": 1,
          "input": "3",
          "expectedOutput": "***\n**\n*"
        }
      ]
    },
    {
      "id": 9,
      "step": 9,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 행과 열 번호가 같은 대각선 위치와 나머지 위치를 구분해 n x n 격자를 출력하도록 중첩 반복문을 완성해보세요.",
      "prompt_en": "[Fill Blank] Fill in the blanks to print an n-by-n grid distinguishing the main diagonal from other cells.",
      "hint_ko": "안쪽 반복문을 시작하는 키워드(for)와 줄바꿈 없이 이어 출력하는 줄 끝 옵션 이름(end)을 채웁니다.",
      "hint_en": "Enter the inner loop keyword (for) and the line-ending option name (end) in order.",
      "templateCode": "n = int(input())\nfor r in range(n):\n    §§§§ c in range(n):\n        if r == c:\n            print(\"1\", §§§§=\"\")\n        else:\n            print(\"0\", end=\"\")\n    print()",
      "targetCode": "n = int(input())\nfor r in range(n):\n    for c in range(n):\n        if r == c:\n            print(\"1\", end=\"\")\n        else:\n            print(\"0\", end=\"\")\n    print()",
      "testCases": [
        {
          "id": 1,
          "input": "3",
          "expectedOutput": "100\n010\n001"
        }
      ]
    },
    {
      "id": 10,
      "step": 10,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 1층에 1개부터 n층에 n개까지 별 계단을 출력하도록 안쪽 반복 범위의 변수를 수정해보세요.",
      "prompt_en": "[Fix Bug] Fix the variable inside the inner range() so a 1-to-n star staircase is printed.",
      "hint_ko": "안쪽 반복 횟수가 전체 층수 n으로 고정되어 있어 정사각형이 출력됩니다. 현재 층 번호 변수로 고쳐보세요.",
      "hint_en": "Change range(n) to range(r) on line 3 so each row prints r stars.",
      "templateCode": "n = int(input())\nfor r in range(1, n + 1):\n    for c in range(n):\n        print(\"*\", end=\"\")\n    print()",
      "targetCode": "n = int(input())\nfor r in range(1, n + 1):\n    for c in range(r):\n        print(\"*\", end=\"\")\n    print()",
      "testCases": [
        {
          "id": 1,
          "input": "3",
          "expectedOutput": "*\n**\n***"
        }
      ]
    },
    {
      "id": 11,
      "step": 11,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 열 번호 c가 행 번호 r보다 커질 때 안쪽 루프를 탈출해 숫자 계단을 출력하도록 부등호를 수정해보세요.",
      "prompt_en": "[Fix Bug] Fix the comparison operator in the inner if check so it breaks when c exceeds r.",
      "hint_ko": "현재 c < r일 때 탈출하도록 되어 있습니다. c가 r보다 클 때 탈출하도록 부등호 방향을 반대로 고치세요.",
      "hint_en": "Change c < r to c > r so columns 1 through r print before breaking.",
      "templateCode": "n = int(input())\nfor r in range(1, n + 1):\n    for c in range(1, n + 1):\n        if c < r:\n            break\n        print(c, end=\"\")\n    print()",
      "targetCode": "n = int(input())\nfor r in range(1, n + 1):\n    for c in range(1, n + 1):\n        if c > r:\n            break\n        print(c, end=\"\")\n    print()",
      "testCases": [
        {
          "id": 1,
          "input": "3",
          "expectedOutput": "1\n12\n123"
        }
      ]
    },
    {
      "id": 12,
      "step": 12,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 바깥 행 변수 r만큼 변수 c로 순회하는 안쪽 반복문 헤더 한 줄을 작성해보세요.",
      "prompt_en": "[Complete Line] Write the 4-space indented inner loop header that iterates variable c for r times.",
      "hint_ko": "4칸 들여쓰기 뒤에 for c in range(r):을 작성해보세요.",
      "hint_en": "Keep the 4-space indentation and write for c in range(r):.",
      "templateCode": "n = int(input())\nfor r in range(1, n + 1):\n    §§§§§§§§§§§§§§§§§§§\n        print(r, end=\"\")\n    print()",
      "targetCode": "n = int(input())\nfor r in range(1, n + 1):\n    for c in range(r):\n        print(r, end=\"\")\n    print()",
      "testCases": [
        {
          "id": 1,
          "input": "3",
          "expectedOutput": "1\n22\n333"
        }
      ]
    },
    {
      "id": 13,
      "step": 13,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 안쪽 가로 출력이 끝난 뒤 줄을 바꾸기 위해 4칸 들여쓰기된 빈 출력문 한 줄을 다섯째 줄에 작성해보세요.",
      "prompt_en": "[Complete Line] Write the 4-space indented empty output call on line 5 to advance to a new line.",
      "hint_ko": "4칸 들여쓰기 뒤에 괄호 안을 비운 print()를 작성해보세요.",
      "hint_en": "Keep the 4-space indentation and write print().",
      "templateCode": "n = int(input())\nfor r in range(n):\n    for c in range(n):\n        print(\"*\", end=\"\")\n    §§§§§§§§",
      "targetCode": "n = int(input())\nfor r in range(n):\n    for c in range(n):\n        print(\"*\", end=\"\")\n    print()",
      "testCases": [
        {
          "id": 1,
          "input": "2",
          "expectedOutput": "**\n**"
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
      "hint_ko": "바깥 루프가 2번(r = 0, 1) 돌고 각 행마다 안쪽 루프가 3번(c = 0, 1, 2) 돌 때 cnt가 총 몇 번 증가하는지 계산해보세요.",
      "hint_en": "Count how many times cnt += 1 runs across 2 outer rows and 3 inner columns.",
      "targetCode": "cnt = 0\nfor r in range(2):\n    for c in range(3):\n        cnt += 1\nprint(cnt)",
      "choices": [
        "6",
        "5",
        "3",
        "2"
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "6"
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
      "hint_ko": "r이 1, 2, 3으로 변할 때 안쪽 루프에서 c > r이면 탈출하므로 각 행에서 cnt가 몇 번씩 증가하는지 더해보세요.",
      "hint_en": "Count how many inner turns increment cnt for r = 1, 2, 3 before breaking, and check the final r.",
      "targetCode": "r = 1\ncnt = 0\nwhile r <= 3:\n    for c in range(1, 5):\n        if c > r:\n            break\n        cnt += 1\n    r += 1\nprint(r, cnt)",
      "choices": [
        "4 6",
        "3 6",
        "4 12",
        "3 9"
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "4 6"
        }
      ]
    }
  ]
};
