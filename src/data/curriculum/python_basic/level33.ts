import { PracticeRound } from '@/lib/practiceTypes';

export const PYTHON_LEVEL_33: PracticeRound = {
  "id": "py-basic-r33",
  "language": "python",
  "trackId": "python",
  "moduleId": "py-basic",
  "roundNumber": 33,
  "title_ko": "range() 음수 간격(-1)을 활용한 역순 카운트다운",
  "title_en": "Reverse Countdown with Negative Step range(n, 0, -1)",
  "description_ko": "range(시작, 끝, -1)처럼 음수 간격을 지정해 큰 수에서 작은 수로 줄어드는 역순 반복을 익힙니다.",
  "description_en": "Count downward from larger to smaller numbers using negative steps like range(n, 0, -1).",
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
      "prompt_ko": "[블록 조립] 5부터 1까지 1씩 줄어드는 역순 카운트다운을 출력하는 반복문 블록을 조립해보세요.",
      "prompt_en": "[Block] Print a countdown from 5 down to 1 using a reverse range loop.",
      "hint_ko": "음수 간격 -1을 주면 5에서 시작해 끝값 0 직전인 1까지 1씩 감소합니다.",
      "hint_en": "With step -1, the sequence starts at 5 and decreases by 1 down to 1 (stopping before 0).",
      "targetCode": "for i in range(5, 0, -1):\n    print(i)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "5\n4\n3\n2\n1"
        }
      ]
    },
    {
      "id": 2,
      "step": 2,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] n부터 1까지 1씩 줄어들며 역순으로 순회하도록 증감 간격 빈칸을 채워보세요.",
      "prompt_en": "[Fill Blank] Fill in the step value to count down from n to 1.",
      "hint_ko": "큰 수에서 1씩 줄어들도록 마이너스 부호가 붙은 단위 숫자를 입력합니다.",
      "hint_en": "Enter -1 as the third argument to step downward by 1.",
      "templateCode": "n = int(input())\nfor i in range(n, 0, §§§):\n    print(i, end=\" \")",
      "targetCode": "n = int(input())\nfor i in range(n, 0, -1):\n    print(i, end=\" \")",
      "testCases": [
        {
          "id": 1,
          "input": "4",
          "expectedOutput": "4 3 2 1"
        }
      ]
    },
    {
      "id": 3,
      "step": 3,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 3부터 0까지 1씩 줄어들며 역순으로 출력하는 반복문 블록을 조립해보세요.",
      "prompt_en": "[Block] Count down from 3 to 0 inclusive using a reverse loop.",
      "hint_ko": "역순에서 0까지 출력하려면 0보다 한 칸 더 작은 -1을 끝값으로 지정해야 합니다.",
      "hint_en": "To include 0 when counting down, set the stop bound one step below 0 at -1.",
      "targetCode": "for i in range(3, -1, -1):\n    print(i)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "3\n2\n1\n0"
        }
      ]
    },
    {
      "id": 4,
      "step": 4,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] n부터 0까지 역순으로 순회하도록 끝 경계 빈칸을 채워보세요.",
      "prompt_en": "[Fill Blank] Fill in the stop bound so the countdown from n includes 0.",
      "hint_ko": "0까지 포함하고 멈추려면 끝 경계 자리에 0보다 1 작은 음수를 적어야 합니다.",
      "hint_en": "Write -1 as the stop bound so the loop includes 0 before stopping.",
      "templateCode": "n = int(input())\nfor i in range(n, §§§, -1):\n    print(i, end=\" \")",
      "targetCode": "n = int(input())\nfor i in range(n, -1, -1):\n    print(i, end=\" \")",
      "testCases": [
        {
          "id": 1,
          "input": "3",
          "expectedOutput": "3 2 1 0"
        }
      ]
    },
    {
      "id": 5,
      "step": 5,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 10부터 2까지 2씩 줄어들며 짝수를 역순으로 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Count down from 10 to 2 by 2s and print each number.",
      "hint_ko": "10에서 시작해 -2씩 줄어들므로 10, 8, 6, 4, 2가 차례로 출력됩니다.",
      "hint_en": "Starting at 10 with step -2 prints 10, 8, 6, 4, 2.",
      "targetCode": "for i in range(10, 0, -2):\n    print(i)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "10\n8\n6\n4\n2"
        }
      ]
    },
    {
      "id": 6,
      "step": 6,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 9부터 3까지 3씩 감소하며 역순으로 출력하도록 증감 간격 빈칸을 채워보세요.",
      "prompt_en": "[Fill Blank] Fill in the step value to count down from 9 to 3 by 3.",
      "hint_ko": "3씩 감소하도록 마이너스 부호와 숫자 3을 붙여 작성합니다.",
      "hint_en": "Pass -3 as the step argument to decrease by 3 each turn.",
      "templateCode": "for i in range(9, 0, §§§):\n    print(i, end=\" \")",
      "targetCode": "for i in range(9, 0, -3):\n    print(i, end=\" \")",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "9 6 3"
        }
      ]
    },
    {
      "id": 7,
      "step": 7,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] n부터 1까지 공백으로 이어 카운트다운을 출력한 뒤 반복이 끝나면 출발 문구를 이어서 출력해보세요.",
      "prompt_en": "[Block] Count down from n to 1 separated by spaces, then print the start message after the loop.",
      "hint_ko": "print(\"Start!\")는 반복이 모두 끝난 뒤 딱 한 번만 실행되도록 들여쓰기 없이 바깥에 둡니다.",
      "hint_en": "Place print(\"Start!\") unindented outside the loop so it prints once at the end.",
      "targetCode": "n = int(input())\nfor i in range(n, 0, -1):\n    print(i, end=\" \")\nprint(\"Start!\")",
      "testCases": [
        {
          "id": 1,
          "input": "3",
          "expectedOutput": "3 2 1 Start!"
        }
      ]
    },
    {
      "id": 8,
      "step": 8,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 첫 줄 n개부터 마지막 줄 1개까지 줄어드는 역삼각형 별 모양을 출력하도록 연산자 빈칸을 채워보세요.",
      "prompt_en": "[Fill Blank] Fill in the string operator to print stars decreasing from n down to 1.",
      "hint_ko": "i가 n부터 1까지 줄어들 때 \"*\"를 i번 반복하는 곱셈 기호를 넣습니다.",
      "hint_en": "Use the asterisk operator to repeat \"*\" i times on each line.",
      "templateCode": "n = int(input())\nfor i in range(n, 0, -1):\n    print(\"*\" §§ i)",
      "targetCode": "n = int(input())\nfor i in range(n, 0, -1):\n    print(\"*\" * i)",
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
      "prompt_ko": "[빈칸 채우기] n부터 0까지 1씩 줄어들며 각 숫자와 그 불리언 변환값을 출력하도록 증감 간격 빈칸을 채워보세요.",
      "prompt_en": "[Fill Blank] Fill in the step blank to iterate from n down to 0 inclusive and print each i with its truthiness.",
      "hint_ko": "숫자가 1씩 역순으로 감소하도록 음수 간격(-1)을 채웁니다.",
      "hint_en": "Enter the negative step (-1) so the numbers count down by 1 in reverse.",
      "templateCode": "n = int(input())\nfor i in range(n, -1, §§§):\n    print(i, bool(i))",
      "targetCode": "n = int(input())\nfor i in range(n, -1, -1):\n    print(i, bool(i))",
      "testCases": [
        {
          "id": 1,
          "input": "2",
          "expectedOutput": "2 True\n1 True\n0 False"
        }
      ]
    },
    {
      "id": 10,
      "step": 10,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] n부터 1까지 역순으로 카운트다운하도록 잘못된 증감 간격을 수정해보세요.",
      "prompt_en": "[Fix Bug] Fix the step value so the loop counts down from n to 1.",
      "hint_ko": "큰 수(n)에서 작은 수(0) 방향으로 내려갈 때는 간격이 음수여야 합니다.",
      "hint_en": "Change +1 to -1 so the loop steps downward.",
      "templateCode": "n = int(input())\nfor i in range(n, 0, +1):\n    print(i)",
      "targetCode": "n = int(input())\nfor i in range(n, 0, -1):\n    print(i)",
      "testCases": [
        {
          "id": 1,
          "input": "3",
          "expectedOutput": "3\n2\n1"
        }
      ]
    },
    {
      "id": 11,
      "step": 11,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 3부터 1까지 역순으로 모두 출력하도록 잘못된 끝 경계 숫자를 수정해보세요.",
      "prompt_en": "[Fix Bug] Fix the stop argument in range() so the countdown from 3 includes 1.",
      "hint_ko": "현재 끝값이 1로 되어 있어 1 직전인 2에서 멈춥니다. 1까지 포함하려면 끝값을 0으로 고쳐보세요.",
      "hint_en": "Change the stop argument from 1 to 0 so 1 is included.",
      "templateCode": "for i in range(3, 1, -1):\n    print(i, end=\" \")",
      "targetCode": "for i in range(3, 0, -1):\n    print(i, end=\" \")",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "3 2 1"
        }
      ]
    },
    {
      "id": 12,
      "step": 12,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] n부터 1까지 1씩 감소하며 변수 i로 순회하는 반복문 헤더를 작성해보세요.",
      "prompt_en": "[Complete Line] Write the loop header counting down variable i from n to 1 by 1.",
      "hint_ko": "for i in range(n, 0, -1): 형태로 역순 반복문 헤더를 작성해보세요.",
      "hint_en": "Write for i in range(n, 0, -1): on line 2.",
      "templateCode": "n = int(input())\n§§§§§§§§§§§§§§§§§§§§§§§§§§\n    print(i, end=\" \")",
      "targetCode": "n = int(input())\nfor i in range(n, 0, -1):\n    print(i, end=\" \")",
      "testCases": [
        {
          "id": 1,
          "input": "4",
          "expectedOutput": "4 3 2 1"
        }
      ]
    },
    {
      "id": 13,
      "step": 13,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] n부터 2까지 2씩 감소하며 변수 i로 순회하는 반복문 헤더를 작성해보세요.",
      "prompt_en": "[Complete Line] Write the loop header counting down variable i from n to 2 by 2.",
      "hint_ko": "끝값을 0으로 두고 세 번째 간격 인자를 -2로 지정한 for 헤더를 작성해보세요.",
      "hint_en": "Write for i in range(n, 0, -2): on line 2.",
      "templateCode": "n = int(input())\n§§§§§§§§§§§§§§§§§§§§§§§§§§\n    print(i, end=\" \")",
      "targetCode": "n = int(input())\nfor i in range(n, 0, -2):\n    print(i, end=\" \")",
      "testCases": [
        {
          "id": 1,
          "input": "6",
          "expectedOutput": "6 4 2"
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
      "hint_ko": "range(4, 1, -1)에서 끝값 1은 포함되지 않으므로 어디까지 출력된 뒤 \"Go\"가 붙는지 확인해보세요.",
      "hint_en": "In range(4, 1, -1), the stop value 1 is excluded; check which numbers print before \"Go\".",
      "targetCode": "for i in range(4, 1, -1):\n    print(i, end=\" \")\nprint(\"Go\")",
      "choices": [
        "4 3 2 Go",
        "4 3 2 1 Go",
        "4 3 Go",
        "3 2 1 Go"
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "4 3 2 Go"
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
      "hint_ko": "6에서 -3씩 줄어들며 -1 직전까지 선택되는 값들(6, 3, 0)의 정수 몫과 불리언 결과를 확인해보세요.",
      "hint_en": "Trace i across 6, 3, 0 and evaluate i // 2 and bool(i) on each line.",
      "targetCode": "for i in range(6, -1, -3):\n    print(i // 2, bool(i))",
      "choices": [
        "3 True\n1 True\n0 False",
        "3 True\n1.5 True\n0 False",
        "3 True\n1 True",
        "3 True\n1 True\n0 True"
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "3 True\n1 True\n0 False"
        }
      ]
    }
  ]
};
