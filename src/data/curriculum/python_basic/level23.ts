import { PracticeRound } from '@/lib/practiceTypes';

export const PYTHON_LEVEL_23: PracticeRound = {
  "id": "py-basic-r23",
  "language": "python",
  "trackId": "python",
  "moduleId": "py-basic",
  "roundNumber": 23,
  "title_ko": "bool() 형변환과 참·거짓(Truthy / Falsy) 판별",
  "title_en": "bool() Casting & Truthy / Falsy Evaluation",
  "description_ko": "bool() 형변환을 통해 0, 0.0, 빈 문자열(\"\")의 거짓(Falsy) 성질과 참(Truthy) 값을 구분합니다.",
  "description_en": "Use bool() casting to distinguish Falsy values (0, 0.0, \"\") from Truthy values.",
  "totalQuestions": 15,
  "unlockedBlocks": [
    "comment",
    "print",
    "variable",
    "input",
    "type"
  ],
  "questions": [
    {
      "id": 1,
      "step": 1,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 정수 1과 0을 각각 불리언 자료형으로 변환하여 변수 a, b에 저장하고 나란히 출력해보세요.",
      "prompt_en": "[Block] Convert integers 1 and 0 to booleans in variables a and b, and print both results.",
      "hint_ko": "숫자 중에서는 0(과 0.0)만 False가 되고, 0이 아닌 모든 숫자는 True가 됩니다.",
      "hint_en": "Among numbers, only 0 (and 0.0) converts to False; any non-zero number converts to True.",
      "targetCode": "a = bool(1)\nb = bool(0)\nprint(a, b)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "True False"
        }
      ]
    },
    {
      "id": 2,
      "step": 2,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 음수 -5를 불리언 자료형으로 변환해 변수 x에 저장하도록 빈칸을 채워보세요.",
      "prompt_en": "[Fill Blank] Fill in the boolean casting function to convert -5 and store it in x.",
      "hint_ko": "값을 참·거짓 자료형으로 바꿀 때는 bool() 내장 함수를 사용합니다.",
      "hint_en": "Use the built-in function formed from the start of \"boolean\".",
      "templateCode": "x = §§§§§(-5)\nprint(x, bool(0.0))",
      "targetCode": "x = bool(-5)\nprint(x, bool(0.0))",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "True False"
        }
      ]
    },
    {
      "id": 3,
      "step": 3,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 빈 문자열과 공백 한 칸짜리 문자열을 각각 불리언으로 변환하여 출력해보세요.",
      "prompt_en": "[Block] Convert an empty string and a single-space string to booleans and print each result.",
      "hint_ko": "아무 글자도 없는 빈 문자열 \"\"만 False이고, 띄어쓰기 공백 \" \"이나 \"0\"은 글자가 있으므로 True입니다.",
      "hint_en": "Only the completely empty string \"\" is False; a space \" \" or \"0\" has length 1 and is True.",
      "targetCode": "s1 = \"\"\ns2 = \" \"\nprint(bool(s1))\nprint(bool(s2))",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "False\nTrue"
        }
      ]
    },
    {
      "id": 4,
      "step": 4,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 문자열 \"0\"을 불리언 자료형으로 변환해 출력하도록 빈칸을 채워보세요.",
      "prompt_en": "[Fill Blank] Fill in the boolean casting function to evaluate the truthiness of string \"0\".",
      "hint_ko": "따옴표로 감싸진 \"0\"은 빈 문자열이 아니므로 불리언 변환 함수에 넣으면 True가 됩니다.",
      "hint_en": "Because \"0\" is a non-empty string, passing it to the boolean casting function yields True.",
      "templateCode": "txt = \"0\"\nprint(§§§§§(txt))",
      "targetCode": "txt = \"0\"\nprint(bool(txt))",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "True"
        }
      ]
    },
    {
      "id": 5,
      "step": 5,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 정수 n을 2로 나눈 나머지를 불리언으로 변환해 홀수 여부를 판별해보세요.",
      "prompt_en": "[Block] Convert the remainder of n divided by 2 into a boolean to check whether n is odd.",
      "hint_ko": "홀수는 2로 나눈 나머지가 1이므로 bool(1) ➔ True, 짝수는 나머지가 0이므로 bool(0) ➔ False가 됩니다.",
      "hint_en": "Odd numbers leave remainder 1 (True), whereas even numbers leave remainder 0 (False).",
      "targetCode": "n = int(input())\nprint(bool(n % 2))",
      "testCases": [
        {
          "id": 1,
          "input": "7",
          "expectedOutput": "True"
        }
      ]
    },
    {
      "id": 6,
      "step": 6,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 정수 n을 3으로 나눈 나머지로 3의 배수가 아닌지 판별하도록 산술 연산자 빈칸을 채워보세요.",
      "prompt_en": "[Fill Blank] Fill in the arithmetic operator to check whether n leaves a non-zero remainder when divided by 3.",
      "hint_ko": "나눗셈의 나머지를 구하는 퍼센트 기호를 넣으면 나머지가 1이나 2일 때 True가 됩니다.",
      "hint_en": "Use the percent symbol so non-zero remainders convert to True.",
      "templateCode": "n = int(input())\nprint(bool(n §§ 3))",
      "targetCode": "n = int(input())\nprint(bool(n % 3))",
      "testCases": [
        {
          "id": 1,
          "input": "10",
          "expectedOutput": "True"
        }
      ]
    },
    {
      "id": 7,
      "step": 7,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 입력 문자열 s와 그것을 정수로 변환한 변수 n을 각각 불리언으로 변환해 나란히 출력해보세요.",
      "prompt_en": "[Block] Convert input string s to integer n, then print the boolean conversions of s and n side by side.",
      "hint_ko": "\"0\"이 입력되면 문자열 s는 글자가 있어 True지만, 정수 n은 숫자 0이 되어 False가 출력됩니다.",
      "hint_en": "When \"0\" is entered, non-empty string s is True, while integer 0 is False.",
      "targetCode": "s = input()\nn = int(s)\nprint(bool(s), bool(n))",
      "testCases": [
        {
          "id": 1,
          "input": "0",
          "expectedOutput": "True False"
        }
      ]
    },
    {
      "id": 8,
      "step": 8,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 정수 0을 문자열로 변환해 변수 s에 저장하고 불리언 변환 차이를 비교하도록 빈칸을 채워보세요.",
      "prompt_en": "[Fill Blank] Fill in the string-casting function to compare the truthiness of integer 0 and its string form.",
      "hint_ko": "정수 0을 문자열 \"0\"으로 바꾸는 형변환 함수를 빈칸에 작성합니다.",
      "hint_en": "Use the casting function that turns a number into text.",
      "templateCode": "n = 0\ns = §§§§(n)\nprint(bool(n), bool(s))",
      "targetCode": "n = 0\ns = str(n)\nprint(bool(n), bool(s))",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "False True"
        }
      ]
    },
    {
      "id": 9,
      "step": 9,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 남은 체력(hp)의 불리언 변환값과 0 초과 비교 결과가 같은지 확인하도록 빈칸을 채워보세요.",
      "prompt_en": "[Fill Blank] Fill in the blank to compare the truthiness of remaining hp with whether hp exceeds 0.",
      "hint_ko": "체력 정수값을 참·거짓 불리언 값으로 변환하는 내장 함수 이름(bool)을 넣습니다.",
      "hint_en": "Enter the boolean conversion function name (bool) to check the truthiness of hp.",
      "templateCode": "hp = int(input())\ndmg = int(input())\nhp -= dmg\nprint(§§§§§(hp) == (hp > 0))",
      "targetCode": "hp = int(input())\ndmg = int(input())\nhp -= dmg\nprint(bool(hp) == (hp > 0))",
      "testCases": [
        {
          "id": 1,
          "input": "50\n50",
          "expectedOutput": "True"
        }
      ]
    },
    {
      "id": 10,
      "step": 10,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 입력값을 정수로 변환한 뒤 불리언 판별을 수행하도록 잘못된 형변환 함수를 수정해보세요.",
      "prompt_en": "[Fix Bug] Fix the casting function on line 1 so the input is converted to an integer before boolean evaluation.",
      "hint_ko": "문자열 변환 함수는 글자 \"0\"을 그대로 유지하므로 정수 변환 함수로 고쳐야 숫자 0이 됩니다.",
      "hint_en": "Keeping it as a string leaves non-empty \"0\" (True); cast the input to an integer instead.",
      "templateCode": "n = str(input())\nprint(bool(n))",
      "targetCode": "n = int(input())\nprint(bool(n))",
      "testCases": [
        {
          "id": 1,
          "input": "0",
          "expectedOutput": "False"
        }
      ]
    },
    {
      "id": 11,
      "step": 11,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 변수 s가 아무 글자도 없는 빈 문자열이 되도록 저장된 값을 수정해보세요.",
      "prompt_en": "[Fix Bug] Replace the value assigned to s with an empty string for boolean evaluation.",
      "hint_ko": "글자가 하나도 없는 빈 문자열 \"\"은 bool() 변환 시 False가 됩니다.",
      "hint_en": "The 5-character string \"False\" is non-empty and therefore Truthy; make it an empty string \"\".",
      "templateCode": "s = 10\nprint(bool(s))",
      "targetCode": "s = \"\"\nprint(bool(s))",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "False"
        }
      ]
    },
    {
      "id": 12,
      "step": 12,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 변수 cnt를 불리언으로 변환한 결과를 변수 has_item에 저장하는 한 줄을 작성해보세요.",
      "prompt_en": "[Complete Line] Write the line that converts cnt to a boolean and stores it in has_item.",
      "hint_ko": "has_item 변수에 bool(cnt) 호출 결과를 대입해보세요.",
      "hint_en": "Assign the result of calling bool(cnt) to has_item.",
      "templateCode": "cnt = int(input())\n§§§§§§§§§§§§§§§§§§§§§\nprint(has_item)",
      "targetCode": "cnt = int(input())\nhas_item = bool(cnt)\nprint(has_item)",
      "testCases": [
        {
          "id": 1,
          "input": "0",
          "expectedOutput": "False"
        }
      ]
    },
    {
      "id": 13,
      "step": 13,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 변수 a에서 b를 뺀 차이를 불리언으로 변환해 두 수가 서로 다른지 출력하는 한 줄을 작성해보세요.",
      "prompt_en": "[Complete Line] Write the line that converts the difference between a and b to a boolean and prints it.",
      "hint_ko": "두 수가 같으면 a - b가 0이 되어 False, 다르면 0이 아니므로 True를 출력하는 print(bool(a - b))를 작성합니다.",
      "hint_en": "Write print(bool(a - b)) to output whether the difference is non-zero.",
      "templateCode": "a = int(input())\nb = int(input())\n§§§§§§§§§§§§§§§§§§§",
      "targetCode": "a = int(input())\nb = int(input())\nprint(bool(a - b))",
      "testCases": [
        {
          "id": 1,
          "input": "10\n10",
          "expectedOutput": "False"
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
      "hint_ko": "정수 0, 글자가 들어 있는 문자열 \"0\", 빈 문자열 \"\", 그리고 10 - 10의 계산 결과가 각각 참·거짓 중 무엇인지 확인해보세요.",
      "hint_en": "Evaluate the truthiness of integer 0, non-empty string \"0\", empty string \"\", and 10 - 10.",
      "targetCode": "print(bool(0), bool(\"0\"))\nprint(bool(\"\"), bool(10 - 10))",
      "choices": [
        "False True\nFalse False",
        "False False\nFalse False",
        "False True\nTrue False",
        "True True\nFalse False"
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "False True\nFalse False"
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
      "hint_ko": "문자열을 0번 반복한 결과(\"\")와 15를 5로 나눈 나머지(0)를 각각 불리언 및 문자열로 변환했을 때의 결과를 비교해보세요.",
      "hint_en": "Check what \"*\" * 0 produces and what 15 % 5 evaluates to before and after str() conversion.",
      "targetCode": "s = \"*\" * 0\nr = 15 % 5\nprint(bool(s), bool(r), bool(str(r)), sep=\"/\")",
      "choices": [
        "False/False/True",
        "True/False/True",
        "False/False/False",
        "False/True/True"
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "False/False/True"
        }
      ]
    }
  ]
};
