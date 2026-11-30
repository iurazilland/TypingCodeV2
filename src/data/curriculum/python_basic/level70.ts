import { PracticeRound } from '@/lib/practiceTypes';

export const PYTHON_LEVEL_70: PracticeRound = {
  "id": "py-basic-r70",
  "language": "python",
  "trackId": "python",
  "moduleId": "py-basic",
  "roundNumber": 70,
  "title_ko": "70레벨: 지역변수(Local)의 유효 범위와 global 전역변수 기초",
  "title_en": "Level 70: Local Variable Scope & global Keyword Basics",
  "description_ko": "함수 안에서 만든 지역변수(Local)와 바깥 전역변수(Global)의 차이, return 재할당 패턴과 global 키워드를 익힙니다.",
  "description_en": "Understand local vs global variable scope, updating globals via return reassignment, and the global keyword.",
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
      "prompt_ko": "[블록 조립] 함수 안에서 동명의 지역변수에 새 값을 대입해도 바깥 전역변수는 바뀌지 않음을 확인하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Assemble the code showing that assigning to a local variable inside a function does not alter the outer global variable.",
      "hint_ko": "함수 내부에서 새로 대입한 변수는 그 함수 안에서만 살아있는 별개의 지역변수입니다.",
      "hint_en": "Assigning to a variable inside a function creates a separate local variable that disappears when the function ends.",
      "targetCode": "x = 10\ndef change():\n    x = 50\n    print(x)\nchange()\nprint(x)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "50\n10"
        }
      ]
    },
    {
      "id": 2,
      "step": 2,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 함수 안에서 바깥 전역변수와 이름이 같은 지역변수에 200을 대입해보세요.",
      "prompt_en": "[Fill Blank] Assign 200 to the local variable sharing the same name inside the function.",
      "hint_ko": "함수 안의 print문에서 출력하고 있는 변수 이름을 등호 왼쪽에 적으세요.",
      "hint_en": "Write the variable name printed on the next line.",
      "templateCode": "hp = 100\ndef temp_buff():\n    §§§ = 200\n    print(hp)\ntemp_buff()\nprint(hp)",
      "targetCode": "hp = 100\ndef temp_buff():\n    hp = 200\n    print(hp)\ntemp_buff()\nprint(hp)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "200\n100"
        }
      ]
    },
    {
      "id": 3,
      "step": 3,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 함수 안에서 바깥 전역변수의 배율 값을 읽어와 매개변수와 곱해 반환하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Read the outer global multiplier inside the function to return the scaled product.",
      "hint_ko": "전역변수의 값을 수정하지 않고 읽기만 할 때는 별도 선언 없이 함수 안에서 바로 참조할 수 있습니다.",
      "hint_en": "A function can freely read an outer global variable as long as it does not reassign it.",
      "targetCode": "rate = 2\ndef calc(n):\n    return n * rate\nprint(calc(15))",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "30"
        }
      ]
    },
    {
      "id": 4,
      "step": 4,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 함수 안에서 바깥에 선언된 보너스 전역변수를 더해 반환해보세요.",
      "prompt_en": "[Fill Blank] Reference the outer global variable declared on line 1 inside the function.",
      "hint_ko": "첫째 줄에서 선언된 전역변수 이름을 덧셈 기호 뒤에 적으세요.",
      "hint_en": "Write the global variable name declared on line 1.",
      "templateCode": "bonus = 50\ndef total_score(s):\n    return s + §§§§§§\nprint(total_score(80))",
      "targetCode": "bonus = 50\ndef total_score(s):\n    return s + bonus\nprint(total_score(80))",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "130"
        }
      ]
    },
    {
      "id": 5,
      "step": 5,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 전역변수를 함수 인자로 넘기고 그 반환값으로 다시 전역변수를 덮어써 갱신하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Pass the global variable into the function and reassign the returned value back to it.",
      "hint_ko": "인자로 값을 전달하고 return 결과를 전역변수에 다시 대입하는 것이 가장 안전한 갱신 방법입니다.",
      "hint_en": "Passing a variable in and reassigning the returned result is the cleanest way to update state.",
      "targetCode": "def add_ten(n):\n    return n + 10\nx = 20\nx = add_ten(x)\nprint(x)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "30"
        }
      ]
    },
    {
      "id": 6,
      "step": 6,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 현재 레벨 변수를 위 함수에 전달해 호출한 반환값으로 갱신해보세요.",
      "prompt_en": "[Fill Blank] Call the function above with the current level variable and assign the returned result back to it.",
      "hint_ko": "위에서 정의한 함수 이름 뒤 소괄호에 변수 lv를 넣어 호출하세요.",
      "hint_en": "Invoke level_up passing lv as the argument.",
      "templateCode": "def level_up(lv):\n    return lv + 1\nlv = 5\nlv = §§§§§§§§§§§§§\nprint(lv)",
      "targetCode": "def level_up(lv):\n    return lv + 1\nlv = 5\nlv = level_up(lv)\nprint(lv)",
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
      "prompt_ko": "[블록 조립] 함수 안에서 전역변수 선언 키워드를 사용해 바깥의 카운트 변수를 직접 1씩 증가시키는 블록을 조립해보세요.",
      "prompt_en": "[Block] Declare the counter variable in the global scope inside the function so incrementing it updates the outer variable.",
      "hint_ko": "함수 안에서 전역변수의 값을 직접 변경할 때는 반드시 global 변수명을 먼저 선언해야 합니다.",
      "hint_en": "Use the global keyword before modifying an outer variable directly inside a function.",
      "targetCode": "count = 0\ndef hit():\n    global count\n    count += 1\nhit()\nhit()\nprint(count)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "2"
        }
      ]
    },
    {
      "id": 8,
      "step": 8,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 함수 안에서 바깥 전역변수를 직접 수정할 수 있도록 범위 키워드를 채워보세요.",
      "prompt_en": "[Fill Blank] Fill in the keyword that allows the function to modify the outer variable directly.",
      "hint_ko": "이 변수가 지역변수가 아니라 바깥의 전역변수임을 알려주는 키워드를 적으세요.",
      "hint_en": "Type the keyword that binds gold to the global scope.",
      "templateCode": "gold = 100\ndef earn(n):\n    §§§§§§§ gold\n    gold += n\nearn(50)\nprint(gold)",
      "targetCode": "gold = 100\ndef earn(n):\n    global gold\n    gold += n\nearn(50)\nprint(gold)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "150"
        }
      ]
    },
    {
      "id": 9,
      "step": 9,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 함수가 바깥의 점수 전역변수를 직접 15만큼 증가시키도록 정의와 호출을 완성해보세요.",
      "prompt_en": "[Fill Blank] Complete the code so the function directly adds 15 to the outer score variable.",
      "hint_ko": "전역변수 지정 키워드(global)와 호출할 함수 이름(add_pt)을 차례로 채우세요.",
      "hint_en": "Fill in the global variable declaration keyword (global) and the called function name (add_pt) in order.",
      "templateCode": "score = 10\ndef add_pt(pt):\n    §§§§§§§ score\n    score += pt\n§§§§§§§(15)\nprint(score)",
      "targetCode": "score = 10\ndef add_pt(pt):\n    global score\n    score += pt\nadd_pt(15)\nprint(score)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "25"
        }
      ]
    },
    {
      "id": 10,
      "step": 10,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 함수 안에서 바깥에 선언된 변수를 직접 1 증가시키도록 범위 선언 키워드를 수정해보세요.",
      "prompt_en": "[Fix Bug] Fix the scope keyword inside the function so it modifies the outer variable.",
      "hint_ko": "함수 안에서 전역변수를 직접 수정할 때는 global 변수명 형태로 선언해야 합니다.",
      "hint_en": "Add global count as the first line inside step().",
      "templateCode": "count = 0\ndef step():\n    locals count\n    count += 1\nstep()\nprint(count)",
      "targetCode": "count = 0\ndef step():\n    global count\n    count += 1\nstep()\nprint(count)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "1"
        }
      ]
    },
    {
      "id": 11,
      "step": 11,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 회복 함수의 반환값으로 기존 체력 변수가 갱신되도록 대입문을 수정해보세요.",
      "prompt_en": "[Fix Bug] Fix the assignment so the returned health value updates the original health variable.",
      "hint_ko": "반환된 새 체력 값으로 기존 hp 변수를 덮어쓰도록 좌변 변수를 hp로 고치세요.",
      "hint_en": "Assign the result of heal(hp) back to hp on line 4.",
      "templateCode": "def heal(hp):\n    return hp + 30\nhp = 50\nmp = heal(hp)\nprint(hp)",
      "targetCode": "def heal(hp):\n    return hp + 30\nhp = 50\nhp = heal(hp)\nprint(hp)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "80"
        }
      ]
    },
    {
      "id": 12,
      "step": 12,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 함수 안에서 바깥에 정의된 합계 전역변수를 직접 수정할 수 있도록 선언하는 한 줄을 작성해보세요.",
      "prompt_en": "[Complete Line] Write the indented line that declares the outer total variable in the global scope.",
      "hint_ko": "전역변수 선언 키워드 뒤에 변수 이름 total을 공백으로 띄워 적으세요.",
      "hint_en": "Write global total on the first line inside the function.",
      "templateCode": "total = 100\ndef add_fee(fee):\n    §§§§§§§§§§§§§\n    total += fee\nadd_fee(20)\nprint(total)",
      "targetCode": "total = 100\ndef add_fee(fee):\n    global total\n    total += fee\nadd_fee(20)\nprint(total)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "120"
        }
      ]
    },
    {
      "id": 13,
      "step": 13,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 현재 값을 위 함수에 전달해 호출한 반환값으로 기존 변수를 덮어써 갱신하는 한 줄을 작성해보세요.",
      "prompt_en": "[Complete Line] Update the variable by passing it to the function above and assigning the returned result back to it.",
      "hint_ko": "등호 왼쪽에 val을 적고 오른쪽에 boost(val) 호출식을 적으세요.",
      "hint_en": "Write val = boost(val) on line 4.",
      "templateCode": "def boost(x):\n    return x * 2\nval = 15\n§§§§§§§§§§§§§§§§§\nprint(val)",
      "targetCode": "def boost(x):\n    return x * 2\nval = 15\nval = boost(val)\nprint(val)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "30"
        }
      ]
    },
    {
      "id": 14,
      "step": 14,
      "type": "quiz",
      "kind": "predict_output",
      "prompt_ko": "[출력 결과 예측] 함수 내부에서 지역변수 x = 99를 만들어 반환했을 때 a와 바깥 변수 x의 출력값을 선택해보세요.",
      "prompt_en": "[Predict Output] Select the output of a and outer variable x after calling test().",
      "hint_ko": "반환값을 받은 a에는 99가 담기지만, 바깥 전역변수 x는 영향을 받지 않습니다.",
      "hint_en": "Variable a receives the returned 99, while the global x remains unchanged.",
      "targetCode": "x = 10\ndef test():\n    x = 99\n    return x\na = test()\nprint(a, x)",
      "choices": [
        "99 10",
        "99 99",
        "10 10",
        "10 99"
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "99 10"
        }
      ]
    },
    {
      "id": 15,
      "step": 15,
      "type": "quiz",
      "kind": "predict_output",
      "prompt_ko": "[출력 결과 예측] 지역변수를 쓰는 f1()과 global을 쓰는 f2()를 차례로 호출한 뒤 전역변수 n의 값을 예측해보세요.",
      "prompt_en": "[Predict Output] Predict the value of global variable n after calling f1() and f2().",
      "hint_ko": "f1()의 대입은 지역변수만 바꾸고 사라지며, f2()만 실제 전역변수 n에 10을 더합니다.",
      "hint_en": "Only f2() declares global n and modifies the outer variable; f1() only creates a local variable.",
      "targetCode": "n = 5\ndef f1():\n    n = 20\ndef f2():\n    global n\n    n += 10\nf1()\nf2()\nprint(n)",
      "choices": [
        "15",
        "30",
        "20",
        "5"
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "15"
        }
      ]
    }
  ]
};
