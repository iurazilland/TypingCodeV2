import { PracticeRound } from '@/lib/practiceTypes';

export const PYTHON_LEVEL_15: PracticeRound = {
  "id": "py-basic-r15",
  "language": "python",
  "trackId": "python",
  "moduleId": "py-basic",
  "roundNumber": 15,
  "title_ko": "input()으로 사용자 문자열 입력받기",
  "title_en": "Reading User String Input with input()",
  "description_ko": "사용자가 키보드로 입력한 한 줄을 문자열로 읽어와 변수에 저장하는 input() 함수를 익힙니다.",
  "description_en": "Learn the input() function to read a line of user input as a string and store it in a variable.",
  "totalQuestions": 15,
  "unlockedBlocks": [
    "comment",
    "print",
    "variable",
    "input"
  ],
  "questions": [
    {
      "id": 1,
      "step": 1,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 사용자 입력을 변수 name에 받아 화면에 그대로 출력해보세요.",
      "prompt_en": "[Block] Read a line of user input into variable name and print it.",
      "hint_ko": "input()은 사용자가 입력한 한 줄을 문자열로 돌려주며, 대입 연산자(=)로 변수에 저장합니다.",
      "hint_en": "input() returns the line typed by the user as a string, which is stored in name with =.",
      "targetCode": "name = input()\nprint(name)",
      "testCases": [
        {
          "id": 1,
          "input": "Alice",
          "expectedOutput": "Alice"
        }
      ]
    },
    {
      "id": 2,
      "step": 2,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 빈칸에 입력 함수를 채워 사용자가 입력한 문자열을 변수에 저장하고 출력해보세요.",
      "prompt_en": "[Fill Blank] Fill in the built-in reading function to store the user's text in the variable and print it.",
      "hint_ko": "키보드 입력을 읽어오는 소문자 내장 함수 이름을 괄호 앞에 적습니다.",
      "hint_en": "Write the lowercase built-in function name for reading input before ().",
      "templateCode": "city = §§§§§§()\nprint(city)",
      "targetCode": "city = input()\nprint(city)",
      "testCases": [
        {
          "id": 1,
          "input": "Seoul",
          "expectedOutput": "Seoul"
        }
      ]
    },
    {
      "id": 3,
      "step": 3,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 사용자 입력을 변수 user에 저장하고 인사말 라벨 뒤에 나란히 출력해보세요.",
      "prompt_en": "[Block] Read user input into variable user and print it alongside the greeting label.",
      "hint_ko": "첫째 줄에서 입력받은 변수 user를 둘째 줄의 print()에서 라벨과 함께 출력합니다.",
      "hint_en": "Store the input in user on line 1, then print \"Hello,\" and user on line 2.",
      "targetCode": "user = input()\nprint(\"Hello,\", user)",
      "testCases": [
        {
          "id": 1,
          "input": "Jimin",
          "expectedOutput": "Hello, Jimin"
        }
      ]
    },
    {
      "id": 4,
      "step": 4,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 둘째 줄 빈칸에 문자열 결합 연산자를 채워 라벨과 입력값을 공백 없이 이어붙여 출력해보세요.",
      "prompt_en": "[Fill Blank] Fill in the string concatenation operator to join the label and input without spaces.",
      "hint_ko": "input()의 결과는 문자열이므로 더하기 기호로 다른 문자열과 공백 없이 이어붙일 수 있습니다.",
      "hint_en": "Because input() returns a string, use the plus sign to join it with the label string.",
      "templateCode": "tag = input()\nprint(\"ID:\" §§ tag)",
      "targetCode": "tag = input()\nprint(\"ID:\" + tag)",
      "testCases": [
        {
          "id": 1,
          "input": "VIP",
          "expectedOutput": "ID:VIP"
        }
      ]
    },
    {
      "id": 5,
      "step": 5,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 두 줄의 입력을 각각 first와 second에 저장하고 공백 없이 하나로 이어붙여 출력해보세요.",
      "prompt_en": "[Block] Read two lines of input into first and second, then print them concatenated without spaces.",
      "hint_ko": "input()을 두 번 호출하면 첫 번째 입력 줄은 first에, 두 번째 입력 줄은 second에 저장됩니다.",
      "hint_en": "Calling input() twice reads the first line into first and the second line into second.",
      "targetCode": "first = input()\nsecond = input()\nprint(first + second)",
      "testCases": [
        {
          "id": 1,
          "input": "Py\nthon",
          "expectedOutput": "Python"
        }
      ]
    },
    {
      "id": 6,
      "step": 6,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 둘째 줄 빈칸에 한 줄 입력을 받는 함수 호출을 채워 두 줄의 입력을 하이픈으로 연결해 출력해보세요.",
      "prompt_en": "[Fill Blank] Fill in the function call on line 2 to read the second line so both inputs join with a hyphen.",
      "hint_ko": "첫째 줄과 동일하게 입력 함수 이름과 빈 소괄호를 작성해 두 번째 입력을 받습니다.",
      "hint_en": "Write the input function name with empty parentheses just like on line 1.",
      "templateCode": "a = input()\nb = §§§§§§§§\nprint(a, b, sep=\"-\")",
      "targetCode": "a = input()\nb = input()\nprint(a, b, sep=\"-\")",
      "testCases": [
        {
          "id": 1,
          "input": "2026\n11",
          "expectedOutput": "2026-11"
        }
      ]
    },
    {
      "id": 7,
      "step": 7,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 입력받은 문자열 변수 n을 3번 반복해 출력하도록 블록을 조립해보세요.",
      "prompt_en": "[Block] Read input into n and repeat the string 3 times.",
      "hint_ko": "input()은 7을 입력해도 숫자 7이 아닌 문자열 \"7\"로 받아오므로 * 3을 하면 777이 됩니다.",
      "hint_en": "Even when typing digits, input() returns a string (\"7\"), so * 3 repeats it as \"777\".",
      "targetCode": "n = input()\nprint(n * 3)",
      "testCases": [
        {
          "id": 1,
          "input": "7",
          "expectedOutput": "777"
        }
      ]
    },
    {
      "id": 8,
      "step": 8,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 빈칸에 문자열 반복 연산자를 채워 입력받은 기호를 5번 반복해 출력해보세요.",
      "prompt_en": "[Fill Blank] Fill in the repetition operator so the input character repeats 5 times.",
      "hint_ko": "입력받은 문자열 변수를 5번 연속 반복하려면 변수와 5 사이에 별표 기호를 넣습니다.",
      "hint_en": "Place the asterisk operator between the string variable and 5.",
      "templateCode": "ch = input()\nprint(ch §§ 5)",
      "targetCode": "ch = input()\nprint(ch * 5)",
      "testCases": [
        {
          "id": 1,
          "input": "*",
          "expectedOutput": "*****"
        }
      ]
    },
    {
      "id": 9,
      "step": 9,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 입력받은 아이디 뒤에 느낌표를 덧붙여 라벨과 함께 출력하도록 빈칸을 채워보세요.",
      "prompt_en": "[Fill Blank] Fill in the blanks to read the user ID, append an exclamation mark, and print it with the label.",
      "hint_ko": "입력 함수 이름(input)과 문자열 복합 대입 연산자(+=)를 차례로 채워 넣습니다.",
      "hint_en": "Fill in the input function name on line 1 and the += operator on line 2.",
      "templateCode": "user = §§§§§§()\nuser §§§ \"!\"\nprint(\"ID\", user, sep=\":\")",
      "targetCode": "user = input()\nuser += \"!\"\nprint(\"ID\", user, sep=\":\")",
      "testCases": [
        {
          "id": 1,
          "input": "hero",
          "expectedOutput": "ID:hero!"
        }
      ]
    },
    {
      "id": 10,
      "step": 10,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 입력 함수의 대소문자 오타를 고쳐 입력받은 단어가 2번 반복 출력되게 해보세요.",
      "prompt_en": "[Fix Bug] Fix the capitalization typo in the input function so the word prints twice.",
      "hint_ko": "파이썬의 기본 내장 함수 이름은 첫 글자까지 모두 소문자로 작성해야 합니다.",
      "hint_en": "Built-in function names in Python must be written entirely in lowercase.",
      "templateCode": "word = Input()\nprint(word * 2)",
      "targetCode": "word = input()\nprint(word * 2)",
      "testCases": [
        {
          "id": 1,
          "input": "Go",
          "expectedOutput": "GoGo"
        }
      ]
    },
    {
      "id": 11,
      "step": 11,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 두 줄로 입력받은 두 문자열이 공백 없이 하나로 이어붙어 출력되도록 연산자를 고쳐보세요.",
      "prompt_en": "[Fix Bug] Fix the operator on line 3 so the two input strings concatenate without spaces.",
      "hint_ko": "문자열끼리는 곱셈을 할 수 없으므로 두 변수를 이어붙이는 덧셈 기호로 수정합니다.",
      "hint_en": "Two strings cannot be multiplied together; use the addition operator to concatenate them.",
      "templateCode": "a = input()\nb = input()\nprint(a * b)",
      "targetCode": "a = input()\nb = input()\nprint(a + b)",
      "testCases": [
        {
          "id": 1,
          "input": "Code\nRun",
          "expectedOutput": "CodeRun"
        }
      ]
    },
    {
      "id": 12,
      "step": 12,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 첫째 줄에서 사용자 입력을 받아 아래 출력문에서 사용하는 변수에 저장해보세요.",
      "prompt_en": "[Complete Line] Write line 1 to read user input into the variable used in the print statement below.",
      "hint_ko": "변수 item에 등호(=)와 입력 함수 호출을 연결해 한 줄로 작성합니다.",
      "hint_en": "Assign the result of calling input() to variable item on line 1.",
      "templateCode": "§§§§§§§§§§§§§§§\nprint(\"Item:\", item)",
      "targetCode": "item = input()\nprint(\"Item:\", item)",
      "testCases": [
        {
          "id": 1,
          "input": "Potion",
          "expectedOutput": "Item: Potion"
        }
      ]
    },
    {
      "id": 13,
      "step": 13,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 첫째 줄에서 입력받은 문자열 변수를 4번 반복해 출력하는 한 줄을 작성해보세요.",
      "prompt_en": "[Complete Line] Write line 2 to print the input string variable repeated 4 times.",
      "hint_ko": "print() 안에서 문자열 변수 s에 반복 연산자와 4를 곱해 작성합니다.",
      "hint_en": "Multiply s by 4 inside print() on line 2.",
      "templateCode": "s = input()\n§§§§§§§§§§§§§",
      "targetCode": "s = input()\nprint(s * 4)",
      "testCases": [
        {
          "id": 1,
          "input": "3",
          "expectedOutput": "3333"
        }
      ]
    },
    {
      "id": 14,
      "step": 14,
      "type": "quiz",
      "kind": "predict_output",
      "prompt_ko": "[출력 결과 예측] 다음 파이썬 코드를 실행했을 때 출력될 결과를 선택해보세요.",
      "prompt_en": "[Predict Output] Select the exact output when the following Python code runs.",
      "hint_ko": "따옴표로 감싼 숫자 문자열끼리의 +는 숫자 덧셈이 아니라 글자 이어붙이기로 동작합니다.",
      "hint_en": "Adding two quoted numeric strings with + concatenates their characters instead of summing.",
      "targetCode": "a = \"15\"\nb = \"20\"\nprint(a + b, b * 2)",
      "choices": [
        "35 40",
        "1520 2020",
        "1520 40",
        "35 2020"
      ],
      "correctChoiceIndex": 1,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "1520 2020"
        }
      ]
    },
    {
      "id": 15,
      "step": 15,
      "type": "quiz",
      "kind": "predict_output",
      "prompt_ko": "[출력 결과 예측] 다음 파이썬 코드를 실행했을 때 출력될 결과를 선택해보세요.",
      "prompt_en": "[Predict Output] Select the exact output when the following Python code runs.",
      "hint_ko": "문자열 변수 word에 \"!\"가 이어붙여진 뒤 2번 반복되어 출력되는 모양을 확인해보세요.",
      "hint_en": "Append \"!\" to word first, then repeat the combined string twice after the label.",
      "targetCode": "word = \"Go\"\nword += \"!\"\nprint(\"Msg\", word * 2, sep=\":\")",
      "choices": [
        "Msg:Go!!",
        "Msg:Go!Go!",
        "Msg: Go!Go!",
        "Msg:GoGo!"
      ],
      "correctChoiceIndex": 1,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "Msg:Go!Go!"
        }
      ]
    }
  ]
};
