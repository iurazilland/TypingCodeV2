import { PracticeRound } from '@/lib/practiceTypes';

export const PYTHON_LEVEL_67: PracticeRound = {
  "id": "py-basic-r67",
  "language": "python",
  "trackId": "python",
  "moduleId": "py-basic",
  "roundNumber": 67,
  "title_ko": "67레벨: return으로 결과값 반환하기 (print와 return의 차이)",
  "title_en": "Level 67: Returning Values with return (print vs return)",
  "description_ko": "함수 계산 결과를 호출한 곳으로 돌려주는 return 키워드의 원리와, return이 없는 함수가 None을 반환하는 차이를 익힙니다.",
  "description_en": "Master returning computed values with return, immediate function exit on return, and why functions without return yield None.",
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
    "for_in",
    "while",
    "break",
    "continue",
    "list",
    "tuple",
    "dict",
    "set",
    "iter",
    "method",
    "def",
    "return"
  ],
  "questions": [
    {
      "id": 1,
      "step": 1,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 두 매개변수의 덧셈 결과를 반환하는 함수를 만들고 반환값을 변수에 받아 출력해보세요.",
      "prompt_en": "[Block] Define an addition function that returns the sum, store the result in a variable, and print it.",
      "hint_ko": "return은 함수가 계산한 결과값을 호출한 자리로 돌려주어 변수에 저장할 수 있게 해줍니다.",
      "hint_en": "return sends the computed value back to the caller so it can be stored in a variable.",
      "targetCode": "def add(a, b):\n    return a + b\nres = add(3, 5)\nprint(res)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "8"
        }
      ]
    },
    {
      "id": 2,
      "step": 2,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 가로와 세로를 곱한 값을 호출부로 돌려주도록 반환 키워드를 채워보세요.",
      "prompt_en": "[Fill Blank] Fill in the keyword that sends the computed area back to the caller.",
      "hint_ko": "함수 안에서 계산한 값을 호출한 자리로 되돌려주는 파이썬 키워드를 적으세요.",
      "hint_en": "Type the keyword used to send a result back from a function.",
      "templateCode": "def area(w, h):\n    §§§§§§§ w * h\nans = area(5, 4)\nprint(ans)",
      "targetCode": "def area(w, h):\n    return w * h\nans = area(5, 4)\nprint(ans)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "20"
        }
      ]
    },
    {
      "id": 3,
      "step": 3,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 숫자의 제곱값을 반환하는 함수를 정의하고 두 번 호출한 반환값의 합을 출력해보세요.",
      "prompt_en": "[Block] Define a function returning the square of a number and print the sum of calling it with 3 and 4.",
      "hint_ko": "return으로 숫자를 돌려주는 함수는 수식 안에서 일반 숫자처럼 바로 더하거나 곱할 수 있습니다.",
      "hint_en": "Functions that return numbers can be combined directly inside arithmetic expressions.",
      "targetCode": "def square(n):\n    return n ** 2\ntotal = square(3) + square(4)\nprint(total)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "25"
        }
      ]
    },
    {
      "id": 4,
      "step": 4,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 위 함수에 5를 전달한 반환값과 뒤의 호출 결과를 더해보세요.",
      "prompt_en": "[Fill Blank] Call the function above with 5 and add its return value to the second call.",
      "hint_ko": "위에서 정의한 함수 이름에 인자 5를 넣어 호출하는 식을 적으세요.",
      "hint_en": "Write the function call passing 5 to double.",
      "templateCode": "def double(n):\n    return n * 2\nans = §§§§§§§§§§ + double(10)\nprint(ans)",
      "targetCode": "def double(n):\n    return n * 2\nans = double(5) + double(10)\nprint(ans)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "30"
        }
      ]
    },
    {
      "id": 5,
      "step": 5,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 값을 반환하는 순간 함수가 즉시 종료되어 그 아래 줄은 실행되지 않음을 확인하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Assemble the function to see that statements placed after a return statement do not execute.",
      "hint_ko": "반복문의 break처럼 함수에서는 return이 실행되는 즉시 함수가 끝나고 호출부로 돌아갑니다.",
      "hint_en": "Executing return immediately exits the function, skipping any lines below it.",
      "targetCode": "def get_ten():\n    print(\"Start\")\n    return 10\n    print(\"Never\")\nprint(get_ten())",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "Start\n10"
        }
      ]
    },
    {
      "id": 6,
      "step": 6,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 함수 본문 첫 줄에서 1을 더한 값을 바로 반환해 아래쪽 줄이 실행되지 않도록 키워드를 채워보세요.",
      "prompt_en": "[Fill Blank] Send back the incremented value on the first line of the function so it exits immediately.",
      "hint_ko": "값을 돌려주며 함수를 즉시 끝내는 키워드를 입력하세요.",
      "hint_en": "Type the keyword that returns a value and terminates the function.",
      "templateCode": "def stop_at(n):\n    §§§§§§§ n + 1\n    return n + 100\nprint(stop_at(5))",
      "targetCode": "def stop_at(n):\n    return n + 1\n    return n + 100\nprint(stop_at(5))",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "6"
        }
      ]
    },
    {
      "id": 7,
      "step": 7,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 반환문 없이 화면 출력만 수행하는 함수의 호출 결과를 변수에 받아 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Call a function that has no return statement, store its result in a variable, and print it.",
      "hint_ko": "return이 없는 함수는 실행이 끝난 뒤 자동으로 빈 값 None을 돌려줍니다.",
      "hint_en": "A function without a return statement automatically returns None.",
      "targetCode": "def say_hi():\n    print(\"Hi\")\nres = say_hi()\nprint(res)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "Hi\nNone"
        }
      ]
    },
    {
      "id": 8,
      "step": 8,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 반환문이 없는 함수의 호출 결과가 빈 값인지 판별해보세요.",
      "prompt_en": "[Fill Blank] Check whether the return value stored in the variable is empty.",
      "hint_ko": "변수 r이 빈 값 상수와 동일한지 판별하는 두 단어 표현을 적으세요.",
      "hint_en": "Write the two-word identity check testing whether r is None.",
      "templateCode": "def log_num(n):\n    print(n)\nr = log_num(7)\nprint(r §§§§§§§§)",
      "targetCode": "def log_num(n):\n    print(n)\nr = log_num(7)\nprint(r is None)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "7\nTrue"
        }
      ]
    },
    {
      "id": 9,
      "step": 9,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 숫자 리스트의 정수 평균을 반환하는 함수를 완성하고 호출해보세요.",
      "prompt_en": "[Fill Blank] Complete and call the function that returns the integer average of the list.",
      "hint_ko": "결과 반환 키워드(return)와 호출할 함수 이름(avg_sum)을 순서대로 채우세요.",
      "hint_en": "Fill in the result-returning keyword (return) and the called function name (avg_sum) in order.",
      "templateCode": "def avg_sum(nums):\n    §§§§§§§ sum(nums) // len(nums)\nans = §§§§§§§§([10, 20, 30])\nprint(ans)",
      "targetCode": "def avg_sum(nums):\n    return sum(nums) // len(nums)\nans = avg_sum([10, 20, 30])\nprint(ans)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "20"
        }
      ]
    },
    {
      "id": 10,
      "step": 10,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 함수의 계산 결과를 호출부 곱셈에 사용할 수 있도록 함수 본문을 수정해보세요.",
      "prompt_en": "[Fix Bug] Fix the function body so its computed result can be multiplied at the call site.",
      "hint_ko": "호출한 곳에서 계산 결과에 2를 곱하려면 화면 출력 함수 대신 반환 키워드를 써야 합니다.",
      "hint_en": "Replace print(...) with a return statement so calc_bonus(200) evaluates to 250.",
      "templateCode": "def calc_bonus(pay):\n    print(pay + 50)\ntotal = calc_bonus(200) * 2\nprint(total)",
      "targetCode": "def calc_bonus(pay):\n    return pay + 50\ntotal = calc_bonus(200) * 2\nprint(total)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "500"
        }
      ]
    },
    {
      "id": 11,
      "step": 11,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 1부터 n까지의 합계를 계산한 함수가 호출부로 결과값을 돌려주도록 수정해보세요.",
      "prompt_en": "[Fix Bug] Fix the function so it sends the accumulated sum back to the caller.",
      "hint_ko": "함수 밖의 print(sum_to(4))가 결과값을 받아 출력하려면 함수 끝에서 return total로 값을 반환해야 합니다.",
      "hint_en": "Place return total after the for loop finishes accumulating.",
      "templateCode": "def sum_to(n):\n    total = 0\n    for i in range(1, n + 1):\n        total += i\n    print(total)\nprint(sum_to(4))",
      "targetCode": "def sum_to(n):\n    total = 0\n    for i in range(1, n + 1):\n        total += i\n    return total\nprint(sum_to(4))",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "10"
        }
      ]
    },
    {
      "id": 12,
      "step": 12,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 전달받은 매개변수의 세제곱을 계산해 호출부로 돌려주는 함수 본문 한 줄을 작성해보세요.",
      "prompt_en": "[Complete Line] Write the indented line that returns the parameter raised to the third power.",
      "hint_ko": "반환 키워드 뒤에 거듭제곱 연산자(**)를 사용한 수식을 적으세요.",
      "hint_en": "Write return n ** 3 inside the function.",
      "templateCode": "def cube(n):\n    §§§§§§§§§§§§§§\nprint(cube(3))",
      "targetCode": "def cube(n):\n    return n ** 3\nprint(cube(3))",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "27"
        }
      ]
    },
    {
      "id": 13,
      "step": 13,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 위 함수에 4를 넣은 반환값과 9를 넣은 반환값을 더해 아래에서 출력하는 변수에 저장하는 한 줄을 작성해보세요.",
      "prompt_en": "[Complete Line] Call the function above with 4 and with 9, add their return values, and store the sum in the variable printed below.",
      "hint_ko": "등호 오른쪽에 두 함수 호출을 덧셈 연산자로 연결해 작성하세요.",
      "hint_en": "Write total = inc(4) + inc(9) on line 3.",
      "templateCode": "def inc(n):\n    return n + 1\n§§§§§§§§§§§§§§§§§§§§§§§§\nprint(total)",
      "targetCode": "def inc(n):\n    return n + 1\ntotal = inc(4) + inc(9)\nprint(total)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "15"
        }
      ]
    },
    {
      "id": 14,
      "step": 14,
      "type": "quiz",
      "kind": "predict_output",
      "prompt_ko": "[출력 결과 예측] return문 아래에 추가 연산이 적혀 있을 때 다음 코드의 출력 결과를 선택해보세요.",
      "prompt_en": "[Predict Output] Select the output of step(10) when an operation appears after return.",
      "hint_ko": "return문이 실행되는 순간 함수가 즉시 종료되므로 그 아래 줄은 무시됩니다.",
      "hint_en": "Remember that any statement placed after return inside the same block is unreachable.",
      "targetCode": "def step(x):\n    x += 5\n    return x * 2\n    x += 100\nprint(step(10))",
      "choices": [
        "30",
        "230",
        "130",
        "20"
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "30"
        }
      ]
    },
    {
      "id": 15,
      "step": 15,
      "type": "quiz",
      "kind": "predict_output",
      "prompt_ko": "[출력 결과 예측] print만 하는 함수 show와 return을 하는 함수 give를 호출했을 때의 출력 결과를 예측해보세요.",
      "prompt_en": "[Predict Output] Predict the output when calling show(3) without return and give(4) with return.",
      "hint_ko": "show(3)이 실행될 때 출력되는 값과, 변수 a에 저장되는 반환값(None)을 구분해보세요.",
      "hint_en": "Trace what show(3) prints immediately versus what value is stored in a and printed on the last line.",
      "targetCode": "def show(x):\n    print(x * 2)\ndef give(x):\n    return x * 2\na = show(3)\nb = give(4)\nprint(a, b)",
      "choices": [
        "6\nNone 8",
        "6\n6 8",
        "None 8",
        "6 8"
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "6\nNone 8"
        }
      ]
    }
  ]
};
