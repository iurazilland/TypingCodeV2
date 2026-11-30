import { PracticeRound } from '@/lib/practiceTypes';

export const PYTHON_LEVEL_65: PracticeRound = {
  "id": "py-basic-r65",
  "language": "python",
  "trackId": "python",
  "moduleId": "py-basic",
  "roundNumber": 65,
  "title_ko": "65레벨: 매개변수 없는 함수 정의(def)와 함수 호출 기초",
  "title_en": "Level 65: Defining & Calling Parameterless Functions (def)",
  "description_ko": "def 키워드로 자주 쓰는 코드를 함수로 묶어 정의하고, 함수 이름 뒤에 소괄호(())를 붙여 호출하는 기초를 익힙니다.",
  "description_en": "Learn to define reusable parameterless functions with def and execute them by calling fn().",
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
    "def"
  ],
  "questions": [
    {
      "id": 1,
      "step": 1,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 인사말을 출력하는 함수를 정의하고 아래에서 호출해 실행하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Define a greeting function and call it below to print the message.",
      "hint_ko": "함수 본문은 4칸 들여쓰기해 작성하고, 바깥에서 함수이름()으로 호출해야 실행됩니다.",
      "hint_en": "Indent the function body by 4 spaces and call hello() at the top level to run it.",
      "targetCode": "def hello():\n    print(\"Hello!\")\nhello()",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "Hello!"
        }
      ]
    },
    {
      "id": 2,
      "step": 2,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 시작 안내 문구를 출력하는 함수를 정의해보세요.",
      "prompt_en": "[Fill Blank] Fill in the keyword used to define the function.",
      "hint_ko": "파이썬에서 새로운 함수를 선언할 때 맨 앞에 적는 키워드를 입력하세요.",
      "hint_en": "Type the Python keyword that starts a function definition.",
      "templateCode": "§§§§ start():\n    print(\"Ready\")\nstart()",
      "targetCode": "def start():\n    print(\"Ready\")\nstart()",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "Ready"
        }
      ]
    },
    {
      "id": 3,
      "step": 3,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 구분선을 출력하는 함수를 정의하고 두 번 연속 호출하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Define a function that prints five dashes and call it twice.",
      "hint_ko": "한 번 정의한 함수는 필요할 때마다 여러 번 호출해 코드를 재사용할 수 있습니다.",
      "hint_en": "Once defined, a function can be called multiple times to reuse its code.",
      "targetCode": "def line():\n    print(\"-\" * 5)\nline()\nline()",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "-----\n-----"
        }
      ]
    },
    {
      "id": 4,
      "step": 4,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 위에서 정의한 별 출력 함수를 한 번 더 호출해보세요.",
      "prompt_en": "[Fill Blank] Call the function defined above a second time.",
      "hint_ko": "함수 이름 뒤에 빈 소괄호를 붙여 함수를 실행하는 호출식을 적으세요.",
      "hint_en": "Write the function name followed by empty parentheses to invoke it.",
      "templateCode": "def star():\n    print(\"*\" * 3)\nstar()\n§§§§§§§",
      "targetCode": "def star():\n    print(\"*\" * 3)\nstar()\nstar()",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "***\n***"
        }
      ]
    },
    {
      "id": 5,
      "step": 5,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 시작 출력문과 끝 출력문 사이에서 함수를 호출해 순서대로 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Call the function between the Start and End print statements to see execution order.",
      "hint_ko": "함수는 정의된 위치가 아니라 실제로 호출된 줄에서 본문이 실행됩니다.",
      "hint_en": "A function runs when it is called, not when its def block is first read.",
      "targetCode": "def sub():\n    print(\"2. Inside\")\nprint(\"1. Start\")\nsub()\nprint(\"3. End\")",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "1. Start\n2. Inside\n3. End"
        }
      ]
    },
    {
      "id": 6,
      "step": 6,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 두 출력문 사이에서 위에서 정의한 함수를 호출해보세요.",
      "prompt_en": "[Fill Blank] Call the function defined above between the two print statements.",
      "hint_ko": "위에서 정의한 함수 이름 뒤에 호출용 소괄호를 붙여 적으세요.",
      "hint_en": "Invoke the function defined above using empty parentheses.",
      "templateCode": "def bell():\n    print(\"Ring!\")\nprint(\"Open\")\n§§§§§§§\nprint(\"Close\")",
      "targetCode": "def bell():\n    print(\"Ring!\")\nprint(\"Open\")\nbell()\nprint(\"Close\")",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "Open\nRing!\nClose"
        }
      ]
    },
    {
      "id": 7,
      "step": 7,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 함수 본문 안에서 반복문으로 1부터 3까지 출력하는 함수를 만들고 호출해보세요.",
      "prompt_en": "[Block] Define a function containing a loop from 1 to 3 and call it.",
      "hint_ko": "함수 안의 for문 본문은 한 단계 더 들여쓰기(총 8칸)하여 작성합니다.",
      "hint_en": "Indent the loop body inside the function by an additional 4 spaces (8 spaces total).",
      "targetCode": "def count_three():\n    for i in range(1, 4):\n        print(i)\ncount_three()",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "1\n2\n3"
        }
      ]
    },
    {
      "id": 8,
      "step": 8,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 함수 안에서 선언된 숫자 리스트의 전체 합계를 구해 출력해보세요.",
      "prompt_en": "[Fill Blank] Complete the expression inside the function to print the total of the list declared above.",
      "hint_ko": "숫자 리스트의 합을 계산하는 내장 함수에 변수 nums를 넣어 호출하세요.",
      "hint_en": "Pass list variable nums to the built-in sum function.",
      "templateCode": "def show_sum():\n    nums = [10, 20, 30]\n    print(§§§§§§§§§§)\nshow_sum()",
      "targetCode": "def show_sum():\n    nums = [10, 20, 30]\n    print(sum(nums))\nshow_sum()",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "60"
        }
      ]
    },
    {
      "id": 9,
      "step": 9,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 구분선을 출력하는 함수를 정의하고 마지막 줄에서 호출해보세요.",
      "prompt_en": "[Fill Blank] Complete the banner function definition and invoke it on the last line.",
      "hint_ko": "함수 정의 키워드(def)와 마지막 줄의 함수 호출식(banner())을 차례로 채우세요.",
      "hint_en": "Fill in the function definition keyword (def) and the function call (banner()) on the last line in order.",
      "templateCode": "§§§§ banner():\n    print(\"=\" * 4)\nprint(\"Go\")\n§§§§§§§§§",
      "targetCode": "def banner():\n    print(\"=\" * 4)\nprint(\"Go\")\nbanner()",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "Go\n===="
        }
      ]
    },
    {
      "id": 10,
      "step": 10,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 정의된 인사 함수가 정상 실행되도록 마지막 줄의 호출 문법을 수정해보세요.",
      "prompt_en": "[Fix Bug] Fix the function call syntax on the last line so the function executes.",
      "hint_ko": "함수를 호출할 때는 이름 뒤에 빈 소괄호 ()를 붙여야 합니다.",
      "hint_en": "Add empty parentheses after greet on the last line to actually call the function.",
      "templateCode": "def greet():\n    print(\"Welcome!\")\ngreet[]",
      "targetCode": "def greet():\n    print(\"Welcome!\")\ngreet()",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "Welcome!"
        }
      ]
    },
    {
      "id": 11,
      "step": 11,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 위에서 정의한 알람 함수가 실행되도록 호출부의 잘못된 함수 이름을 수정해보세요.",
      "prompt_en": "[Fix Bug] Fix the function name in the call so it matches the defined function.",
      "hint_ko": "첫째 줄에서 def alarm():으로 정의했으므로 호출할 때도 alarm()으로 이름을 맞춰야 합니다.",
      "hint_en": "Define the function with def first, then place the alarm() call after the definition.",
      "templateCode": "def alarm():\n    print(\"Wake up!\")\nalert()",
      "targetCode": "def alarm():\n    print(\"Wake up!\")\nalarm()",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "Wake up!"
        }
      ]
    },
    {
      "id": 12,
      "step": 12,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 마지막 줄에서 호출하고 있는 매개변수 없는 함수를 정의하는 첫째 줄 헤더를 작성해보세요.",
      "prompt_en": "[Complete Line] Write the function header on line 1 that defines the parameterless function called on the last line.",
      "hint_ko": "함수 정의 키워드 뒤에 함수 이름과 빈 소괄호, 콜론(:)을 붙여 작성하세요.",
      "hint_en": "Start with def followed by show_menu():.",
      "templateCode": "§§§§§§§§§§§§§§§§\n    print(\"Menu\")\nshow_menu()",
      "targetCode": "def show_menu():\n    print(\"Menu\")\nshow_menu()",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "Menu"
        }
      ]
    },
    {
      "id": 13,
      "step": 13,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 첫째 줄에서 정의한 함수를 호출하여 실행하는 마지막 줄을 작성해보세요.",
      "prompt_en": "[Complete Line] Write the last line that calls the function defined on line 1.",
      "hint_ko": "정의된 함수 이름 뒤에 빈 소괄호를 붙여 호출하세요.",
      "hint_en": "Write run_step() on the final line.",
      "templateCode": "def run_step():\n    print(\"Step OK\")\n§§§§§§§§§§§",
      "targetCode": "def run_step():\n    print(\"Step OK\")\nrun_step()",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "Step OK"
        }
      ]
    },
    {
      "id": 14,
      "step": 14,
      "type": "quiz",
      "kind": "predict_output",
      "prompt_ko": "[출력 결과 예측] 일반 출력문과 함수 호출이 섞여 있는 다음 코드의 출력 순서를 선택해보세요.",
      "prompt_en": "[Predict Output] Select the exact output sequence of the following code.",
      "hint_ko": "def 블록은 정의만 해두고 넘어가며, 아래에서 ping()이 호출될 때마다 본문이 실행됩니다.",
      "hint_en": "Trace top-level print statements and each ping() call in the order they execute.",
      "targetCode": "def ping():\n    print(\"P\")\nprint(\"A\")\nping()\nprint(\"B\")\nping()",
      "choices": [
        "A\nP\nB\nP",
        "P\nA\nP\nB",
        "A\nB\nP\nP",
        "P\nA\nB"
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "A\nP\nB\nP"
        }
      ]
    },
    {
      "id": 15,
      "step": 15,
      "type": "quiz",
      "kind": "predict_output",
      "prompt_ko": "[출력 결과 예측] 두 개의 함수를 정의하고 번갈아 호출하는 다음 코드의 실행 결과를 예측해보세요.",
      "prompt_en": "[Predict Output] Predict the output when calling box(), gap(), and box() in sequence.",
      "hint_ko": "각 함수가 호출되는 순서에 따라 문자열 반복 결과가 어떻게 출력되는지 확인해보세요.",
      "hint_en": "Follow the three function calls at the bottom in order.",
      "targetCode": "def box():\n    print(\"#\" * 3)\ndef gap():\n    print(\"-\")\nbox()\ngap()\nbox()",
      "choices": [
        "###\n-\n###",
        "###\n###\n-",
        "-\n###\n###",
        "#\n-\n#"
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "###\n-\n###"
        }
      ]
    }
  ]
};
