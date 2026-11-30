import { PracticeRound } from '@/lib/practiceTypes';

export const PYTHON_LEVEL_37: PracticeRound = {
  "id": "py-basic-r37",
  "language": "python",
  "trackId": "python",
  "moduleId": "py-basic",
  "roundNumber": 37,
  "title_ko": "break로 반복 즉시 종료하기와 while True: 무한 루프 패턴",
  "title_en": "Exiting Loops with break & while True: Pattern",
  "description_ko": "특정 조건에서 break로 반복문을 즉시 탈출하는 방법과 while True: 무한 루프 종료 패턴을 익힙니다.",
  "description_en": "Exit loops immediately with break and control while True: infinite sentinel loops.",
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
    "break"
  ],
  "questions": [
    {
      "id": 1,
      "step": 1,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 1부터 6까지 순회하다가 i가 4가 되면 즉시 반복문을 종료하도록 블록을 조립해보세요.",
      "prompt_en": "[Block] Iterate 1 through 6 and exit the loop immediately when i reaches 4.",
      "hint_ko": "print(i)보다 위에서 if i == 4: break가 실행되므로 4는 출력되지 않고 1, 2, 3만 출력됩니다.",
      "hint_en": "Because break runs when i == 4 before print(i), only 1, 2, 3 are printed.",
      "targetCode": "for i in range(1, 7):\n    if i == 4:\n        break\n    print(i)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "1\n2\n3"
        }
      ]
    },
    {
      "id": 2,
      "step": 2,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 정수 n의 1을 제외한 가장 작은 약수 하나만 찾고 즉시 반복을 멈추도록 빈칸을 채워보세요.",
      "prompt_en": "[Fill Blank] Fill in the loop-termination keyword to stop right after finding the first divisor greater than 1.",
      "hint_ko": "첫 약수를 출력한 직후 루프를 깨고 나오는 제어 키워드를 입력합니다.",
      "hint_en": "Use the keyword meaning \"to shatter / stop immediately\".",
      "templateCode": "n = int(input())\nfor i in range(2, n + 1):\n    if n % i == 0:\n        print(i)\n        §§§§§§",
      "targetCode": "n = int(input())\nfor i in range(2, n + 1):\n    if n % i == 0:\n        print(i)\n        break",
      "testCases": [
        {
          "id": 1,
          "input": "15",
          "expectedOutput": "3"
        }
      ]
    },
    {
      "id": 3,
      "step": 3,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 1부터 10까지 정수를 total에 누적해 더하다가 합계가 10 이상이 되면 즉시 반복을 멈추고 total을 출력해보세요.",
      "prompt_en": "[Block] Accumulate integers from 1 to 10 into total, exit the loop once total reaches at least 10, and print total.",
      "hint_ko": "1+2+3+4 = 10이 되는 순간 if total >= 10: 조건이 참이 되어 break로 반복문을 빠져나옵니다.",
      "hint_en": "As soon as total reaches 10 (at i = 4), break exits the loop.",
      "targetCode": "total = 0\nfor i in range(1, 11):\n    total += i\n    if total >= 10:\n        break\nprint(total)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "10"
        }
      ]
    },
    {
      "id": 4,
      "step": 4,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 누적 합계(total)가 기준값(limit) 이상이 되는 순간 반복을 멈추도록 빈칸을 채워보세요.",
      "prompt_en": "[Fill Blank] Fill in the termination keyword to exit the loop once total reaches at least limit.",
      "hint_ko": "조건이 만족되었을 때 남은 반복을 모두 취소하고 빠져나가는 키워드입니다.",
      "hint_en": "Enter the keyword that exits the enclosing loop immediately.",
      "templateCode": "limit = int(input())\ntotal = 0\nfor i in range(1, 100):\n    total += i\n    if total >= limit:\n        §§§§§§\nprint(total)",
      "targetCode": "limit = int(input())\ntotal = 0\nfor i in range(1, 100):\n    total += i\n    if total >= limit:\n        break\nprint(total)",
      "testCases": [
        {
          "id": 1,
          "input": "12",
          "expectedOutput": "15"
        }
      ]
    },
    {
      "id": 5,
      "step": 5,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 무한 루프 안에서 i를 1부터 출력하다가 n과 같아지면 즉시 루프를 탈출하도록 블록을 조립해보세요.",
      "prompt_en": "[Block] Inside an infinite loop, print i starting from 1, exit when i equals n, and increment i each turn.",
      "hint_ko": "while True:는 조건이 항상 참이므로 반드시 내부에 if와 break를 넣어 종료 조건을 만들어야 합니다.",
      "hint_en": "Because while True: runs forever by default, an inner if + break is required to stop it.",
      "targetCode": "n = int(input())\ni = 1\nwhile True:\n    print(i)\n    if i == n:\n        break\n    i += 1",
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
      "prompt_ko": "[빈칸 채우기] 0이 입력될 때까지 정수를 계속 입력받아 누적 합계를 구하도록 무한 루프 조건 빈칸을 채워보세요.",
      "prompt_en": "[Fill Blank] Fill in the boolean constant to open the infinite loop.",
      "hint_ko": "첫 글자가 대문자인 참 상수를 while 뒤에 적습니다.",
      "hint_en": "Write the capitalized boolean constant after while.",
      "templateCode": "total = 0\nwhile §§§§§:\n    x = int(input())\n    if x == 0:\n        break\n    total += x\nprint(total)",
      "targetCode": "total = 0\nwhile True:\n    x = int(input())\n    if x == 0:\n        break\n    total += x\nprint(total)",
      "testCases": [
        {
          "id": 1,
          "input": "10\n20\n0",
          "expectedOutput": "30"
        }
      ]
    },
    {
      "id": 7,
      "step": 7,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 무한 루프 안에서 명령어(cmd)를 반복 입력받아 \"q\"이면 즉시 종료하고 그렇지 않으면 실행 문구를 출력해보세요.",
      "prompt_en": "[Block] Read cmd repeatedly in an infinite loop, exit if cmd is \"q\", and otherwise print the command.",
      "hint_ko": "\"q\"가 입력되면 print문으로 내려가기 전에 break가 실행되어 루프가 즉시 끝납니다.",
      "hint_en": "When \"q\" is entered, break runs before the print statement and exits the loop.",
      "targetCode": "while True:\n    cmd = input()\n    if cmd == \"q\":\n        break\n    print(\"Run:\" + cmd)",
      "testCases": [
        {
          "id": 1,
          "input": "go\ntest\nq",
          "expectedOutput": "Run:go\nRun:test"
        }
      ]
    },
    {
      "id": 8,
      "step": 8,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 음수가 입력되는 순간 반복을 멈추고 그전까지 입력된 점수의 개수를 세도록 빈칸을 채워보세요.",
      "prompt_en": "[Fill Blank] Fill in the termination keyword to stop counting when a negative score is entered.",
      "hint_ko": "음수가 들어오면 즉시 무한 루프를 탈출하는 키워드를 입력합니다.",
      "hint_en": "Enter the keyword that exits the while True loop when s < 0.",
      "templateCode": "cnt = 0\nwhile True:\n    s = int(input())\n    if s < 0:\n        §§§§§§\n    cnt += 1\nprint(cnt)",
      "targetCode": "cnt = 0\nwhile True:\n    s = int(input())\n    if s < 0:\n        break\n    cnt += 1\nprint(cnt)",
      "testCases": [
        {
          "id": 1,
          "input": "80\n90\n-1",
          "expectedOutput": "2"
        }
      ]
    },
    {
      "id": 9,
      "step": 9,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 0이 입력되기 전까지의 정수들을 모두 더한 누적 합계를 구하도록 무한 루프를 완성해보세요.",
      "prompt_en": "[Fill Blank] Fill in the loop blanks to sum all input integers until 0 is entered.",
      "hint_ko": "무한 루프 조건용 참 상수(True)와 반복문을 즉시 탈출하는 키워드(break)를 차례로 채웁니다.",
      "hint_en": "Enter the boolean constant (True) for the infinite loop header and the loop-exit keyword (break) in order.",
      "templateCode": "total = 0\nwhile §§§§§:\n    n = int(input())\n    if n == 0:\n        §§§§§§\n    total += n\nprint(\"Sum\", total, sep=\":\")",
      "targetCode": "total = 0\nwhile True:\n    n = int(input())\n    if n == 0:\n        break\n    total += n\nprint(\"Sum\", total, sep=\":\")",
      "testCases": [
        {
          "id": 1,
          "input": "15\n25\n0",
          "expectedOutput": "Sum:40"
        }
      ]
    },
    {
      "id": 10,
      "step": 10,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 반복 변수 i가 4가 되었을 때 반복문을 즉시 종료하도록 잘못된 제어 키워드를 수정해보세요.",
      "prompt_en": "[Fix Bug] Replace the invalid word on line 3 with the proper Python loop-exit keyword.",
      "hint_ko": "파이썬에서 반복문을 즉시 중단하고 탈출할 때는 pause가 아니라 break를 씁니다.",
      "hint_en": "Python uses a keyword instead of stop to exit a loop.",
      "templateCode": "for i in range(1, 10):\n    if i == 4:\n        pause\n    print(i, end=\" \")",
      "targetCode": "for i in range(1, 10):\n    if i == 4:\n        break\n    print(i, end=\" \")",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "1 2 3"
        }
      ]
    },
    {
      "id": 11,
      "step": 11,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 0이 입력되었을 때만 무한 루프가 종료되도록 if 조건의 비교 연산자를 수정해보세요.",
      "prompt_en": "[Fix Bug] Fix the comparison operator so the loop breaks only when x equals 0.",
      "hint_ko": "현재 x != 0일 때 종료되도록 되어 있어 첫 양수 입력에서 바로 멈춥니다. 같음 비교로 고쳐보세요.",
      "hint_en": "Change != to == so the loop exits when 0 is entered.",
      "templateCode": "total = 0\nwhile True:\n    x = int(input())\n    if x != 0:\n        break\n    total += x\nprint(total)",
      "targetCode": "total = 0\nwhile True:\n    x = int(input())\n    if x == 0:\n        break\n    total += x\nprint(total)",
      "testCases": [
        {
          "id": 1,
          "input": "10\n20\n0",
          "expectedOutput": "30"
        }
      ]
    },
    {
      "id": 12,
      "step": 12,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] word가 \"stop\"일 때 8칸 들여쓰기된 블록 안에서 무한 루프를 즉시 종료하는 한 줄을 작성해보세요.",
      "prompt_en": "[Complete Line] Write the 8-space indented statement that immediately exits the loop when word is \"stop\".",
      "hint_ko": "8칸 들여쓰기 뒤에 종료 키워드를 작성해보세요.",
      "hint_en": "Keep the 8-space indentation and write break.",
      "templateCode": "while True:\n    word = input()\n    if word == \"stop\":\n        §§§§§§\n    print(word)",
      "targetCode": "while True:\n    word = input()\n    if word == \"stop\":\n        break\n    print(word)",
      "testCases": [
        {
          "id": 1,
          "input": "hi\nok\nstop",
          "expectedOutput": "hi\nok"
        }
      ]
    },
    {
      "id": 13,
      "step": 13,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 내부 종료 조건을 만날 때까지 계속 반복 실행되는 무한 루프 헤더 한 줄을 작성해보세요.",
      "prompt_en": "[Complete Line] Write the infinite loop header on line 2 that runs until the inner exit condition is met.",
      "hint_ko": "while True: 형태로 키워드와 참 상수, 콜론을 작성해보세요.",
      "hint_en": "Write while True: including the trailing colon.",
      "templateCode": "n = int(input())\n§§§§§§§§§§§§\n    if n <= 1:\n        break\n    n //= 2\nprint(n)",
      "targetCode": "n = int(input())\nwhile True:\n    if n <= 1:\n        break\n    n //= 2\nprint(n)",
      "testCases": [
        {
          "id": 1,
          "input": "8",
          "expectedOutput": "1"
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
      "hint_ko": "print(i)가 break문보다 위에 있으므로 i == 3일 때도 출력이 먼저 실행된 뒤에 탈출합니다.",
      "hint_en": "Because print(i) comes before the if i == 3: break check, 3 is printed before the loop exits.",
      "targetCode": "for i in range(1, 6):\n    print(i, end=\" \")\n    if i == 3:\n        break",
      "choices": [
        "1 2 3 ",
        "1 2 ",
        "1 2 3 4 5 ",
        "3 "
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "1 2 3 "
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
      "hint_ko": "i가 1, 2, 3, 4로 커지며 s에 더해지다가 s > 6이 되는 순간 break로 탈출할 때의 i와 s 값을 구해보세요.",
      "hint_en": "Trace i and s each turn until s > 6 triggers break, then check the final i and s.",
      "targetCode": "i = 1\ns = 0\nwhile True:\n    s += i\n    if s > 6:\n        break\n    i += 1\nprint(i, s)",
      "choices": [
        "4 10",
        "3 6",
        "4 6",
        "5 10"
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "4 10"
        }
      ]
    }
  ]
};
