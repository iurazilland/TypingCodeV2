import { PracticeRound } from '@/lib/practiceTypes';

export const PYTHON_LEVEL_32: PracticeRound = {
  "id": "py-basic-r32",
  "language": "python",
  "trackId": "python",
  "moduleId": "py-basic",
  "roundNumber": 32,
  "title_ko": "range(시작, 끝) 구간 반복과 range(시작, 끝, 간격)",
  "title_en": "range(start, stop) & range(start, stop, step)",
  "description_ko": "range(시작, 끝)으로 원하는 구간을 반복하고 세 번째 인자(간격 step)로 일정 간격씩 건너뛰는 법을 익힙니다.",
  "description_en": "Iterate over custom intervals with range(start, stop) and skip by fixed increments with range(start, stop, step).",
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
      "prompt_ko": "[블록 조립] 구간 반복문을 사용해 1부터 4까지의 정수를 한 줄씩 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Print integers 1 through 4 using a range loop.",
      "hint_ko": "range(1, 5)에서 시작값 1은 포함되고 끝값 5는 제외되어 1, 2, 3, 4가 출력됩니다.",
      "hint_en": "In range(1, 5), start 1 is included while stop 5 is excluded, producing 1, 2, 3, 4.",
      "targetCode": "for i in range(1, 5):\n    print(i)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "1\n2\n3\n4"
        }
      ]
    },
    {
      "id": 2,
      "step": 2,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 3부터 6까지의 정수를 순서대로 출력하도록 반복 범위의 끝 경계 빈칸을 채워보세요.",
      "prompt_en": "[Fill Blank] Fill in the stop bound so the loop iterates from 3 through 6 inclusive.",
      "hint_ko": "끝값은 포함되지 않으므로 마지막에 출력할 6보다 1 큰 숫자를 적어야 합니다.",
      "hint_en": "Because the stop value is excluded, write the number that is 1 greater than 6.",
      "templateCode": "for i in range(3, §§):\n    print(i)",
      "targetCode": "for i in range(3, 7):\n    print(i)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "3\n4\n5\n6"
        }
      ]
    },
    {
      "id": 3,
      "step": 3,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 시작값과 끝 경계를 지정해 1부터 입력 정수 n까지(n 포함) 순서대로 출력해보세요.",
      "prompt_en": "[Block] Print integers 1 through n inclusive by setting the start and stop bounds.",
      "hint_ko": "n까지 빠짐없이 포함하려면 끝값 자리에 n + 1을 넣어야 합니다.",
      "hint_en": "Pass n + 1 as the stop argument so n itself is included.",
      "targetCode": "n = int(input())\nfor i in range(1, n + 1):\n    print(i)",
      "testCases": [
        {
          "id": 1,
          "input": "3",
          "expectedOutput": "1\n2\n3"
        }
      ]
    },
    {
      "id": 4,
      "step": 4,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 입력 정수 a부터 b까지 모든 정수를 한 줄에 출력하도록 끝 경계 수식의 빈칸을 채워보세요.",
      "prompt_en": "[Fill Blank] Fill in the arithmetic operator so the upper bound b is included in the range.",
      "hint_ko": "끝값 b까지 포함하도록 b에 1을 더하는 기호를 넣습니다.",
      "hint_en": "Add 1 to b so the upper bound includes b.",
      "templateCode": "a = int(input())\nb = int(input())\nfor i in range(a, b §§ 1):\n    print(i, end=\" \")",
      "targetCode": "a = int(input())\nb = int(input())\nfor i in range(a, b + 1):\n    print(i, end=\" \")",
      "testCases": [
        {
          "id": 1,
          "input": "3\n6",
          "expectedOutput": "3 4 5 6"
        }
      ]
    },
    {
      "id": 5,
      "step": 5,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 2부터 10까지 2씩 건너뛰며 짝수만 출력하는 반복문 블록을 조립해보세요.",
      "prompt_en": "[Block] Print even numbers from 2 through 10 by stepping by 2.",
      "hint_ko": "세 번째 인자 2는 매 반복마다 숫자를 2씩 증가시키는 간격(step)입니다.",
      "hint_en": "The third argument 2 is the step interval added on each iteration.",
      "targetCode": "for i in range(2, 11, 2):\n    print(i)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "2\n4\n6\n8\n10"
        }
      ]
    },
    {
      "id": 6,
      "step": 6,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 1부터 9까지 홀수만 순서대로 출력하도록 증감 간격 빈칸을 채워보세요.",
      "prompt_en": "[Fill Blank] Fill in the step interval to iterate over odd numbers from 1 through 9.",
      "hint_ko": "1에서 시작해 홀수만 거치려면 한 번에 몇 칸씩 건너뛰어야 하는지 숫자로 적어보세요.",
      "hint_en": "Enter the single-digit step needed to jump from one odd number to the next.",
      "templateCode": "for i in range(1, 10, §§):\n    print(i, end=\" \")",
      "targetCode": "for i in range(1, 10, 2):\n    print(i, end=\" \")",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "1 3 5 7 9"
        }
      ]
    },
    {
      "id": 7,
      "step": 7,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 단(dan)을 정수로 입력받아 1부터 9까지 곱한 구구단 결과를 순서대로 출력해보세요.",
      "prompt_en": "[Block] Read integer dan and print the products of dan multiplied by 1 through 9.",
      "hint_ko": "range(1, 10)은 1부터 9까지 반복하므로 구구단 한 단을 출력할 때 가장 많이 쓰입니다.",
      "hint_en": "range(1, 10) runs from 1 through 9, ideal for a multiplication table.",
      "targetCode": "dan = int(input())\nfor i in range(1, 10):\n    print(dan * i)",
      "testCases": [
        {
          "id": 1,
          "input": "3",
          "expectedOutput": "3\n6\n9\n12\n15\n18\n21\n24\n27"
        }
      ]
    },
    {
      "id": 8,
      "step": 8,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 2단의 1부터 4까지의 곱셈식을 출력하도록 산술 연산자 빈칸을 채워보세요.",
      "prompt_en": "[Fill Blank] Fill in the arithmetic operator to compute each product in the 2-times table.",
      "hint_ko": "문자열 라벨 뒤에 실제 계산된 곱셈 결과가 나오도록 별표 기호를 넣습니다.",
      "hint_en": "Use the asterisk operator to compute the product 2 * i.",
      "templateCode": "for i in range(1, 5):\n    print(\"2*\", i, \"=\", 2 §§ i, sep=\"\")",
      "targetCode": "for i in range(1, 5):\n    print(\"2*\", i, \"=\", 2 * i, sep=\"\")",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "2*1=2\n2*2=4\n2*3=6\n2*4=8"
        }
      ]
    },
    {
      "id": 9,
      "step": 9,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 2부터 n까지의 짝수들의 제곱을 출력하도록 증감 간격 빈칸을 채워보세요.",
      "prompt_en": "[Fill Blank] Fill in the step blank to print the square of each even number from 2 through n.",
      "hint_ko": "2씩 증가하며 짝수만 순회하도록 간격(step) 숫자 2를 채웁니다.",
      "hint_en": "Enter the step size 2 so the loop advances by 2 through the even numbers.",
      "templateCode": "n = int(input())\nfor i in range(2, n + 1, §§):\n    print(i ** 2, end=\" \")",
      "targetCode": "n = int(input())\nfor i in range(2, n + 1, 2):\n    print(i ** 2, end=\" \")",
      "testCases": [
        {
          "id": 1,
          "input": "6",
          "expectedOutput": "4 16 36"
        }
      ]
    },
    {
      "id": 10,
      "step": 10,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 1부터 5까지의 정수를 모두 출력하도록 반복 범위의 끝 경계 숫자를 수정해보세요.",
      "prompt_en": "[Fix Bug] Fix the stop argument in range() so 1 through 5 inclusive are printed.",
      "hint_ko": "현재 끝값이 5로 되어 있어 4까지만 출력됩니다. 5까지 포함되도록 끝값을 1 늘려보세요.",
      "hint_en": "Increase the stop value by 1 so 5 is included in the output.",
      "templateCode": "for i in range(1, 5):\n    print(i, end=\" \")",
      "targetCode": "for i in range(1, 6):\n    print(i, end=\" \")",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "1 2 3 4 5"
        }
      ]
    },
    {
      "id": 11,
      "step": 11,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 1부터 n까지의 정수를 빠짐없이 출력하도록 끝 경계 수식의 산술 기호를 수정해보세요.",
      "prompt_en": "[Fix Bug] Fix the arithmetic operator in the stop bound so 1 through n inclusive are printed.",
      "hint_ko": "끝값에 n - 1이 들어가 있어 n-2까지만 출력됩니다. n + 1로 고쳐보세요.",
      "hint_en": "Change the stop expression from n - 1 to n + 1.",
      "templateCode": "n = int(input())\nfor i in range(1, n - 1):\n    print(i)",
      "targetCode": "n = int(input())\nfor i in range(1, n + 1):\n    print(i)",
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
      "prompt_ko": "[한 줄 완성] 두 입력값을 정수로 변환해 a부터 b까지(b 포함) 2씩 건너뛰며 변수 i로 순회하는 반복문 헤더를 작성해보세요.",
      "prompt_en": "[Complete Line] Write the loop header that converts a and b to integers and iterates i from a through b inclusive with a step of 2.",
      "hint_ko": "for i in range(int(a), int(b) + 1, 2): 형태로 작성해보세요.",
      "hint_en": "Write for i in range(int(a), int(b) + 1, 2): on line 2.",
      "templateCode": "a, b = input().split()\n§§§§§§§§§§§§§§§§§§§§§§§§§§§§§§§§§§§§§§§\n    print(i)",
      "targetCode": "a, b = input().split()\nfor i in range(int(a), int(b) + 1, 2):\n    print(i)",
      "testCases": [
        {
          "id": 1,
          "input": "1 7",
          "expectedOutput": "1\n3\n5\n7"
        }
      ]
    },
    {
      "id": 13,
      "step": 13,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 3부터 n까지(n 포함) 3씩 건너뛰며 변수 i로 순회하는 반복문 헤더를 작성해보세요.",
      "prompt_en": "[Complete Line] Write the loop header iterating i from 3 through n inclusive with a step of 3.",
      "hint_ko": "n까지 포함되도록 끝값을 n + 1로 두고 간격을 3으로 지정해보세요.",
      "hint_en": "Write for i in range(3, n + 1, 3): on line 2.",
      "templateCode": "n = int(input())\n§§§§§§§§§§§§§§§§§§§§§§§§§§§§§\n    print(i, end=\" \")",
      "targetCode": "n = int(input())\nfor i in range(3, n + 1, 3):\n    print(i, end=\" \")",
      "testCases": [
        {
          "id": 1,
          "input": "10",
          "expectedOutput": "3 6 9"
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
      "hint_ko": "1에서 시작해 3씩 더해가며 8 직전까지 어떤 숫자들이 만들어지는지 확인해보세요.",
      "hint_en": "List the numbers starting at 1 with step 3 while staying strictly below 8.",
      "targetCode": "for i in range(1, 8, 3):\n    print(i, end=\"-\")",
      "choices": [
        "1-4-7-",
        "1-4-7-8-",
        "1-3-6-",
        "1-4-"
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "1-4-7-"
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
      "hint_ko": "i가 2, 4, 6으로 변할 때 각각 3으로 나눈 정수 몫(i // 3)이 얼마인지 차례로 구해보세요.",
      "hint_en": "For i = 2, 4, 6, compute the floor quotient i // 3 on each turn.",
      "targetCode": "for i in range(2, 7, 2):\n    print(i // 3, end=\" \")",
      "choices": [
        "0 1 2 ",
        "0 1 2 3 ",
        "1 1 2 ",
        "2 4 6 "
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "0 1 2 "
        }
      ]
    }
  ]
};
