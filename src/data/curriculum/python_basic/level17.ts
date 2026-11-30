import { PracticeRound } from '@/lib/practiceTypes';

export const PYTHON_LEVEL_17: PracticeRound = {
  "id": "py-basic-r17",
  "language": "python",
  "trackId": "python",
  "moduleId": "py-basic",
  "roundNumber": 17,
  "title_ko": "자료형 확인(type())과 정수·실수 형변환 (int(), float())",
  "title_en": "Checking Types with type() & Casting (int(), float())",
  "description_ko": "값의 자료형을 확인하는 type() 함수와 문자열·숫자를 정수(int())·실수(float())로 변환하는 법을 익힙니다.",
  "description_en": "Learn how to check data types with type() and convert values to integers (int()) and floats (float()).",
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
      "prompt_ko": "[블록 조립] 자료형 확인 함수를 사용해 정수와 실수의 자료형을 두 줄로 출력해보세요.",
      "prompt_en": "[Block] Use the type-checking function to print the data types of the integer and float on two lines.",
      "hint_ko": "type() 함수는 괄호 안의 값이 어떤 자료형(int, float, str 등)인지 알려줍니다.",
      "hint_en": "The type() function returns the data type (such as int, float, or str) of the value inside.",
      "targetCode": "print(type(10))\nprint(type(3.14))",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "<class 'int'>\n<class 'float'>"
        }
      ]
    },
    {
      "id": 2,
      "step": 2,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 빈칸에 자료형 확인 함수 이름을 채워 문자열의 자료형을 출력해보세요.",
      "prompt_en": "[Fill Blank] Fill in the data-inspection function name to print the data category of the string.",
      "hint_ko": "값의 종류(자료형)를 뜻하는 내장 함수 이름을 적습니다.",
      "hint_en": "Write the built-in function name that checks a value's data type.",
      "templateCode": "print(§§§§§(\"10\"))",
      "targetCode": "print(type(\"10\"))",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "<class 'str'>"
        }
      ]
    },
    {
      "id": 3,
      "step": 3,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 문자열과 실수를 각각 정수로 변환해 변수 a와 b에 저장하고 두 수의 합을 출력해보세요.",
      "prompt_en": "[Block] Convert the string and float to integers in variables a and b, then print their sum.",
      "hint_ko": "int()는 숫자 문자열을 정수로 바꾸고, 실수에 쓰면 소수점 아래를 버린 정수를 만듭니다.",
      "hint_en": "int() converts a numeric string to an integer and truncates the decimal part of a float.",
      "targetCode": "a = int(\"25\")\nb = int(3.9)\nprint(a + b)",
      "expectedVariables": {
        "a": 25,
        "b": 3
      },
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "28"
        }
      ]
    },
    {
      "id": 4,
      "step": 4,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 빈칸에 정수 변환 함수 이름을 채워 숫자 문자열을 정수로 바꾸고 10을 더한 값을 출력해보세요.",
      "prompt_en": "[Fill Blank] Fill in the integer conversion function name to convert the string and add 10.",
      "hint_ko": "정수(integer)로 변환하는 내장 함수 이름을 괄호 앞에 적습니다.",
      "hint_en": "Write the built-in function name derived from \"integer\".",
      "templateCode": "num = §§§§(\"40\")\nprint(num + 10)",
      "targetCode": "num = int(\"40\")\nprint(num + 10)",
      "expectedVariables": {
        "num": 40
      },
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "50"
        }
      ]
    },
    {
      "id": 5,
      "step": 5,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 안내 문구와 함께 나이를 정수로 입력받아 변수 age에 저장하고 1을 더한 값을 출력해보세요.",
      "prompt_en": "[Block] Read an integer with the prompt into variable age and print the value plus 1.",
      "hint_ko": "input()을 int()로 감싸면 입력받은 문자열이 즉시 정수로 변환되어 숫자 덧셈이 가능해집니다.",
      "hint_en": "Wrapping input() inside int() immediately converts the input string into an integer.",
      "targetCode": "age = int(input(\"Age:\"))\nprint(age + 1)",
      "testCases": [
        {
          "id": 1,
          "input": "19",
          "expectedOutput": "Age:20"
        }
      ]
    },
    {
      "id": 6,
      "step": 6,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 빈칸에 정수 변환 함수를 채워 입력값을 정수로 바꾸고 5로 나눈 몫과 나머지를 출력해보세요.",
      "prompt_en": "[Fill Blank] Fill in the integer conversion function to read an integer and print its quotient and remainder by 5.",
      "hint_ko": "input() 바깥을 감싸 문자열을 정수로 바꾸는 함수 이름을 적습니다.",
      "hint_en": "Write the function name that wraps input() to convert it to an integer.",
      "templateCode": "n = §§§§(input())\nprint(n // 5, n % 5)",
      "targetCode": "n = int(input())\nprint(n // 5, n % 5)",
      "testCases": [
        {
          "id": 1,
          "input": "17",
          "expectedOutput": "3 2"
        }
      ]
    },
    {
      "id": 7,
      "step": 7,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 입력값을 실수로 변환해 변수 rate에 저장하고 복합 대입으로 1.5를 더한 결과를 출력해보세요.",
      "prompt_en": "[Block] Read a float input into variable rate, add 1.5 in place using compound assignment, and print it.",
      "hint_ko": "float()는 소수점이 포함된 숫자 문자열이나 정수를 실수(float) 자료형으로 변환합니다.",
      "hint_en": "float() converts a numeric string or integer into a floating-point number.",
      "targetCode": "rate = float(input())\nrate += 1.5\nprint(rate)",
      "testCases": [
        {
          "id": 1,
          "input": "3.2",
          "expectedOutput": "4.7"
        }
      ]
    },
    {
      "id": 8,
      "step": 8,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 빈칸에 실수 변환 함수 이름을 채워 정수를 실수로 바꾸어 출력해보세요.",
      "prompt_en": "[Fill Blank] Fill in the decimal conversion function name to convert the integer to a real number and print it.",
      "hint_ko": "부동소수점 실수를 뜻하는 내장 함수 이름을 괄호 앞에 작성합니다.",
      "hint_en": "Write the built-in function name for floating-point numbers.",
      "templateCode": "x = §§§§§§(10)\nprint(x)",
      "targetCode": "x = float(10)\nprint(x)",
      "expectedVariables": {
        "x": 10
      },
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "10.0"
        }
      ]
    },
    {
      "id": 9,
      "step": 9,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 입력된 숫자에 10을 더한 값을 3으로 나눈 정수 몫을 출력하도록 빈칸을 채워보세요.",
      "prompt_en": "[Fill Blank] Fill in the blanks so the input integer plus 10 is divided by 3 and its integer quotient is printed.",
      "hint_ko": "정수 변환 함수 이름(int)과 누적 덧셈 복합 대입 연산자(+=)를 차례로 채웁니다.",
      "hint_en": "Enter the integer conversion function on line 1 and the compound addition operator on line 2.",
      "templateCode": "n = §§§§(input())\nn §§§ 10\nprint(n // 3)",
      "targetCode": "n = int(input())\nn += 10\nprint(n // 3)",
      "testCases": [
        {
          "id": 1,
          "input": "15",
          "expectedOutput": "8"
        }
      ]
    },
    {
      "id": 10,
      "step": 10,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 입력받은 숫자에 5를 더한 값이 에러 없이 출력되도록 형변환 함수를 고쳐보세요.",
      "prompt_en": "[Fix Bug] Fix the type conversion function so that 5 is added to the input number without an error.",
      "hint_ko": "숫자 덧셈을 하려면 str()이 아니라 정수로 바꾸는 int() 함수로 감싸야 합니다.",
      "hint_en": "Wrap the input() call on line 1 inside the integer conversion function.",
      "templateCode": "lv = str(input(\"Lv:\"))\nprint(lv + 5)",
      "targetCode": "lv = int(input(\"Lv:\"))\nprint(lv + 5)",
      "testCases": [
        {
          "id": 1,
          "input": "10",
          "expectedOutput": "Lv:15"
        }
      ]
    },
    {
      "id": 11,
      "step": 11,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 입력받은 정수의 제곱이 정상 출력되도록 함수 호출 괄호의 문법 오류를 고쳐보세요.",
      "prompt_en": "[Fix Bug] Fix the bracket syntax error in the function call so the square of the input integer is printed.",
      "hint_ko": "함수를 호출할 때는 대괄호가 아니라 소괄호 ()를 사용해야 합니다.",
      "hint_en": "Use parentheses () rather than square brackets [] when calling a function.",
      "templateCode": "n = int(input[])\nprint(n ** 2)",
      "targetCode": "n = int(input())\nprint(n ** 2)",
      "testCases": [
        {
          "id": 1,
          "input": "6",
          "expectedOutput": "36"
        }
      ]
    },
    {
      "id": 12,
      "step": 12,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] \"Score:\" 안내 문구와 함께 정수를 입력받아 첫째 줄 변수를 초기화해보세요.",
      "prompt_en": "[Complete Line] Write line 1 to read an integer with the prompt \"Score:\" into the variable used below.",
      "hint_ko": "변수 score에 안내 문구가 포함된 입력 호출을 정수로 감싼 식을 대입합니다.",
      "hint_en": "Assign int(input(\"Score:\")) to variable score on line 1.",
      "templateCode": "§§§§§§§§§§§§§§§§§§§§§§§§§§§§§\nprint(\"Bonus:\", score + 10)",
      "targetCode": "score = int(input(\"Score:\"))\nprint(\"Bonus:\", score + 10)",
      "testCases": [
        {
          "id": 1,
          "input": "85",
          "expectedOutput": "Score:Bonus: 95"
        }
      ]
    },
    {
      "id": 13,
      "step": 13,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 사용자 입력을 실수로 변환해 아래 출력문에서 사용하는 변수에 저장해보세요.",
      "prompt_en": "[Complete Line] Write line 1 to read user input converted to a float into the variable used below.",
      "hint_ko": "input() 호출을 float() 함수로 감싸 변수 w에 대입합니다.",
      "hint_en": "Wrap input() inside float() and assign it to w on line 1.",
      "templateCode": "§§§§§§§§§§§§§§§§§§§\nprint(w * 2)",
      "targetCode": "w = float(input())\nprint(w * 2)",
      "testCases": [
        {
          "id": 1,
          "input": "4.5",
          "expectedOutput": "9.0"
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
      "hint_ko": "int(4.8)은 반올림이 아니라 소수점 아래를 버린 정수 4가 된다는 점에 주의해보세요.",
      "hint_en": "Remember that int(4.8) truncates the decimal part to 4 rather than rounding to 5.",
      "targetCode": "a = int(\"15\")\nb = int(4.8)\nprint(a + b)\nprint(type(a))",
      "choices": [
        "20\n<class 'int'>",
        "19\n<class 'int'>",
        "19.8\n<class 'float'>",
        "19\n<class 'str'>"
      ],
      "correctChoiceIndex": 1,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "19\n<class 'int'>"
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
      "hint_ko": "실수로 변환된 x와 정수로 변환된 y의 복합 대입 결과를 각각 구해보세요.",
      "hint_en": "Trace the float conversion on x and the integer conversion and floor division on y.",
      "targetCode": "x = float(6)\ny = int(\"17\")\ny //= 5\nprint(x, y, sep=\":\")",
      "choices": [
        "6:3",
        "6.0:3",
        "6.0:3.4",
        "6:3.0"
      ],
      "correctChoiceIndex": 1,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "6.0:3"
        }
      ]
    }
  ]
};
