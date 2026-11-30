import { PracticeRound } from '@/lib/practiceTypes';

export const PYTHON_LEVEL_38: PracticeRound = {
  "id": "py-basic-r38",
  "language": "python",
  "trackId": "python",
  "moduleId": "py-basic",
  "roundNumber": 38,
  "title_ko": "continue로 특정 조건 건너뛰기",
  "title_en": "Skipping Iterations with continue",
  "description_ko": "반복문을 끝내지 않고 현재 차례의 아래 코드만 건너뛰어 다음 반복으로 넘어가는 continue를 익힙니다.",
  "description_en": "Use continue to skip the rest of the current iteration and jump to the next turn of a loop.",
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
      "prompt_ko": "[블록 조립] 1부터 5까지 순회하며 숫자가 3일 때만 출력을 건너뛰고 다음 반복으로 넘어가는 블록을 조립해보세요.",
      "prompt_en": "[Block] Iterate 1 through 5 and skip printing when i is 3.",
      "hint_ko": "break와 달리 continue는 루프를 끝내지 않고 이번 차례만 건너뛰어 4와 5는 정상 출력됩니다.",
      "hint_en": "Unlike break, continue only skips the current turn, so 4 and 5 still print.",
      "targetCode": "for i in range(1, 6):\n    if i == 3:\n        continue\n    print(i)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "1\n2\n4\n5"
        }
      ]
    },
    {
      "id": 2,
      "step": 2,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 1부터 4까지 순회하며 숫자가 2일 때만 현재 반복을 건너뛰도록 제어 키워드 빈칸을 채워보세요.",
      "prompt_en": "[Fill Blank] Fill in the skip keyword so the current turn is skipped when i is 2.",
      "hint_ko": "영어로 계속하다·이어가다를 뜻하는 제어 키워드를 입력합니다.",
      "hint_en": "Enter the keyword meaning \"keep going\" to jump to the next iteration.",
      "templateCode": "for i in range(1, 5):\n    if i == 2:\n        §§§§§§§§§\n    print(i, end=\" \")",
      "targetCode": "for i in range(1, 5):\n    if i == 2:\n        continue\n    print(i, end=\" \")",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "1 3 4"
        }
      ]
    },
    {
      "id": 3,
      "step": 3,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 1부터 n까지 순회하며 짝수일 때는 아래 합산을 건너뛰고 홀수만 total에 더해 출력해보세요.",
      "prompt_en": "[Block] Skip even numbers and accumulate only odd numbers from 1 through n into total.",
      "hint_ko": "짝수일 때 continue를 만나면 아래쪽 total += i가 실행되지 않고 다음 숫자로 넘어갑니다.",
      "hint_en": "When i is even, continue jumps past total += i to the next number.",
      "targetCode": "n = int(input())\ntotal = 0\nfor i in range(1, n + 1):\n    if i % 2 == 0:\n        continue\n    total += i\nprint(total)",
      "testCases": [
        {
          "id": 1,
          "input": "5",
          "expectedOutput": "9"
        }
      ]
    },
    {
      "id": 4,
      "step": 4,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 1부터 n까지의 정수 중 3의 배수는 건너뛰고 나머지 수들의 합만 구하도록 빈칸을 채워보세요.",
      "prompt_en": "[Fill Blank] Fill in the skip keyword to exclude multiples of 3 from total.",
      "hint_ko": "3의 배수일 때 아래 덧셈 줄을 건너뛰도록 키워드를 넣습니다.",
      "hint_en": "Use the continue keyword to skip adding multiples of 3.",
      "templateCode": "n = int(input())\ntotal = 0\nfor i in range(1, n + 1):\n    if i % 3 == 0:\n        §§§§§§§§§\n    total += i\nprint(total)",
      "targetCode": "n = int(input())\ntotal = 0\nfor i in range(1, n + 1):\n    if i % 3 == 0:\n        continue\n    total += i\nprint(total)",
      "testCases": [
        {
          "id": 1,
          "input": "5",
          "expectedOutput": "12"
        }
      ]
    },
    {
      "id": 5,
      "step": 5,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 무한 루프 안에서 정수를 입력받아 0이면 반복을 종료하고, 음수이면 건너뛰어 양수만 합산한 결과를 출력해보세요.",
      "prompt_en": "[Block] In an infinite loop, exit on 0, skip negative numbers, and accumulate only positive numbers into total.",
      "hint_ko": "음수는 continue로 건너뛰어 합산에서 제외하고, 0이 들어오면 break로 루프를 끝냅니다.",
      "hint_en": "Negative inputs trigger continue (skipping addition), while 0 triggers break (ending the loop).",
      "targetCode": "total = 0\nwhile True:\n    x = int(input())\n    if x == 0:\n        break\n    if x < 0:\n        continue\n    total += x\nprint(total)",
      "testCases": [
        {
          "id": 1,
          "input": "5\n-3\n7\n0",
          "expectedOutput": "12"
        }
      ]
    },
    {
      "id": 6,
      "step": 6,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] \"skip\" 명령일 때는 합산을 건너뛰고 \"end\" 명령일 때 반복을 종료하도록 빈칸을 채워보세요.",
      "prompt_en": "[Fill Blank] Fill in the skip keyword so \"skip\" commands do not add to total.",
      "hint_ko": "\"skip\"일 때 아래쪽 덧셈을 실행하지 않고 다음 입력을 받으러 올라가는 키워드입니다.",
      "hint_en": "Use the keyword to jump straight to the next iteration.",
      "templateCode": "total = 0\nwhile True:\n    cmd, val = input().split()\n    if cmd == \"end\":\n        break\n    if cmd == \"skip\":\n        §§§§§§§§§\n    total += int(val)\nprint(total)",
      "targetCode": "total = 0\nwhile True:\n    cmd, val = input().split()\n    if cmd == \"end\":\n        break\n    if cmd == \"skip\":\n        continue\n    total += int(val)\nprint(total)",
      "testCases": [
        {
          "id": 1,
          "input": "add 10\nskip 50\nadd 25\nend 0",
          "expectedOutput": "35"
        }
      ]
    },
    {
      "id": 7,
      "step": 7,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] n이 5 미만인 동안 먼저 n을 1 증가시킨 뒤, 짝수는 건너뛰고 홀수만 출력하도록 조건 반복문을 조립해보세요.",
      "prompt_en": "[Block] While n is less than 5, increment n by 1 first, skip even numbers, and print only odd numbers.",
      "hint_ko": "while문에서 continue를 쓸 때는 증감식(n += 1)을 continue보다 위에 두어야 무한 루프에 빠지지 않습니다.",
      "hint_en": "In a while loop, place n += 1 above continue so n still advances when an iteration is skipped.",
      "targetCode": "n = 0\nwhile n < 5:\n    n += 1\n    if n % 2 == 0:\n        continue\n    print(n)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "1\n3\n5"
        }
      ]
    },
    {
      "id": 8,
      "step": 8,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 조건 반복문이 무한 루프에 빠지지 않도록 반복 시작 시 i를 1씩 증가시키는 연산자 빈칸을 채워보세요.",
      "prompt_en": "[Fill Blank] Fill in the compound operator at the top of the loop so i advances by 1 each turn.",
      "hint_ko": "continue를 만나더라도 숫자가 먼저 1 커지도록 덧셈 복합 대입 기호를 넣습니다.",
      "hint_en": "Use the plus-equals operator to increment i at the start of each turn.",
      "templateCode": "i = 0\nwhile i < 4:\n    i §§§ 1\n    if i == 2:\n        continue\n    print(i, end=\" \")",
      "targetCode": "i = 0\nwhile i < 4:\n    i += 1\n    if i == 2:\n        continue\n    print(i, end=\" \")",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "1 3 4"
        }
      ]
    },
    {
      "id": 9,
      "step": 9,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 홀수는 건너뛰고 짝수만 누적해 더하다가 합계가 12 이상이 되면 멈추도록 흐름 제어문을 완성해보세요.",
      "prompt_en": "[Fill Blank] Fill in the flow-control blanks to accumulate only even numbers and stop once the sum reaches at least 12.",
      "hint_ko": "이번 차례를 건너뛰는 키워드(continue)와 루프를 완전히 종료하는 키워드(break)를 순서대로 채웁니다.",
      "hint_en": "Enter the iteration-skipping keyword (continue) and the loop-termination keyword (break) in order.",
      "templateCode": "s = 0\nfor i in range(1, 11):\n    if i % 2 == 1:\n        §§§§§§§§§\n    s += i\n    if s >= 12:\n        §§§§§§\nprint(s)",
      "targetCode": "s = 0\nfor i in range(1, 11):\n    if i % 2 == 1:\n        continue\n    s += i\n    if s >= 12:\n        break\nprint(s)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "12"
        }
      ]
    },
    {
      "id": 10,
      "step": 10,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] i가 2일 때만 현재 반복을 건너뛰고 나머지를 출력하도록 잘못 적힌 제어문을 수정해보세요.",
      "prompt_en": "[Fix Bug] Replace the invalid word on line 3 with the iteration-skipping keyword.",
      "hint_ko": "현재 반복 차례만 건너뛰고 다음 차례로 넘어갈 때는 continue 키워드를 사용합니다.",
      "hint_en": "Replace break with continue so only i == 2 is skipped.",
      "templateCode": "for i in range(1, 5):\n    if i == 2:\n        nextstep\n    print(i, end=\" \")",
      "targetCode": "for i in range(1, 5):\n    if i == 2:\n        continue\n    print(i, end=\" \")",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "1 3 4"
        }
      ]
    },
    {
      "id": 11,
      "step": 11,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 짝수는 건너뛰고 1부터 n까지의 홀수만 더하도록 조건식의 나머지 값을 수정해보세요.",
      "prompt_en": "[Fix Bug] Fix the remainder value in the condition so even numbers are skipped and odd numbers are summed.",
      "hint_ko": "현재 홀수(나머지 1)를 건너뛰고 있습니다. 짝수(나머지 0)를 건너뛰도록 고쳐보세요.",
      "hint_en": "Change 1 to 0 in i % 2 == 0 so even numbers trigger continue.",
      "templateCode": "n = int(input())\ntotal = 0\nfor i in range(1, n + 1):\n    if i % 2 == 1:\n        continue\n    total += i\nprint(total)",
      "targetCode": "n = int(input())\ntotal = 0\nfor i in range(1, n + 1):\n    if i % 2 == 0:\n        continue\n    total += i\nprint(total)",
      "testCases": [
        {
          "id": 1,
          "input": "5",
          "expectedOutput": "9"
        }
      ]
    },
    {
      "id": 12,
      "step": 12,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] i가 3의 배수일 때 8칸 들여쓰기된 블록 안에서 아래 합산을 건너뛰는 한 줄을 작성해보세요.",
      "prompt_en": "[Complete Line] Write the 8-space indented statement that skips the current iteration when i is a multiple of 3.",
      "hint_ko": "8칸 들여쓰기 뒤에 건너뛰기 키워드를 작성해보세요.",
      "hint_en": "Keep the 8-space indentation and write continue.",
      "templateCode": "n = int(input())\ntotal = 0\nfor i in range(1, n + 1):\n    if i % 3 == 0:\n        §§§§§§§§§\n    total += i\nprint(total)",
      "targetCode": "n = int(input())\ntotal = 0\nfor i in range(1, n + 1):\n    if i % 3 == 0:\n        continue\n    total += i\nprint(total)",
      "testCases": [
        {
          "id": 1,
          "input": "5",
          "expectedOutput": "12"
        }
      ]
    },
    {
      "id": 13,
      "step": 13,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 입력된 단어가 \"pass\"일 때 출력을 건너뛰고 다음 반복으로 넘어가는 한 줄을 작성해보세요.",
      "prompt_en": "[Complete Line] Write the 8-space indented statement that skips printing when w is \"pass\".",
      "hint_ko": "8칸 들여쓰기 뒤에 continue를 작성해 아래쪽 print(w)를 건너뛰어보세요.",
      "hint_en": "Keep the 8-space indentation and write continue.",
      "templateCode": "for i in range(3):\n    w = input()\n    if w == \"pass\":\n        §§§§§§§§§\n    print(w)",
      "targetCode": "for i in range(3):\n    w = input()\n    if w == \"pass\":\n        continue\n    print(w)",
      "testCases": [
        {
          "id": 1,
          "input": "apple\npass\nbanana",
          "expectedOutput": "apple\nbanana"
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
      "hint_ko": "i == 2일 때 pass는 아무것도 건너뛰지 않아 아래 print(i)가 그대로 실행되고, i == 3일 때 continue는 아래 print(i)를 건너뜁니다.",
      "hint_en": "Compare pass at i == 2 (which still reaches print) with continue at i == 3 (which skips print).",
      "targetCode": "for i in range(1, 5):\n    if i == 2:\n        pass\n    if i == 3:\n        continue\n    print(i, end=\" \")",
      "choices": [
        "1 2 4 ",
        "1 4 ",
        "1 2 3 4 ",
        "1 3 4 "
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "1 2 4 "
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
      "hint_ko": "짝수(2, 4, 6)는 continue로 건너뛰므로 i == 6에서는 break에 도달하지 않고 i == 7에서 break가 실행됩니다.",
      "hint_en": "Because even numbers hit continue before the i > 5 check, i == 6 is skipped and the loop breaks at i == 7.",
      "targetCode": "i = 0\ns = 0\nwhile True:\n    i += 1\n    if i % 2 == 0:\n        continue\n    if i > 5:\n        break\n    s += i\nprint(i, s)",
      "choices": [
        "7 9",
        "6 9",
        "7 16",
        "5 9"
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "7 9"
        }
      ]
    }
  ]
};
