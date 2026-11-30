import { PracticeRound } from '@/lib/practiceTypes';

export const PYTHON_LEVEL_61: PracticeRound = {
  "id": "py-basic-r61",
  "language": "python",
  "trackId": "python",
  "moduleId": "py-basic",
  "roundNumber": 61,
  "title_ko": "61레벨: 딕셔너리 키 순회와 for k, v in d.items(): 쌍 순회",
  "title_en": "Level 61: Dictionary Key Loop & for k, v in d.items(): Iteration",
  "description_ko": "for k in d:로 키를 순회하는 방법과 .items()로 키와 값을 동시에 언패킹하며 집계·필터링하는 패턴을 익힙니다.",
  "description_en": "Learn to iterate over dictionary keys with for k in d: and unpack key-value pairs with .items().",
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
    "iter",
    "method"
  ],
  "questions": [
    {
      "id": 1,
      "step": 1,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 딕셔너리의 키를 순회하며 각 키와 대응하는 값을 출력하는 코드를 조립해보세요.",
      "prompt_en": "[Block] Iterate over the dictionary keys and print each key with its value.",
      "hint_ko": "딕셔너리를 그냥 for문으로 순회하면 매 반복마다 키(Key)가 하나씩 변수 k에 담깁니다.",
      "hint_en": "Looping directly over a dictionary assigns each key one by one to the loop variable.",
      "targetCode": "d = {\"a\": 10, \"b\": 20}\nfor k in d:\n    print(k, d[k])",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "a 10\nb 20"
        }
      ]
    },
    {
      "id": 2,
      "step": 2,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 위에서 선언한 딕셔너리의 모든 키를 순회하며 품목과 가격을 출력해보세요.",
      "prompt_en": "[Fill Blank] Loop over the keys of the dictionary declared above to print each item and its price.",
      "hint_ko": "in 키워드 뒤에 순회할 딕셔너리 변수 이름을 적으세요.",
      "hint_en": "Place the dictionary variable name after the in keyword.",
      "templateCode": "menu = {\"tea\": 3000, \"pie\": 4500}\nfor k in §§§§§:\n    print(f\"{k}:{menu[k]}\")",
      "targetCode": "menu = {\"tea\": 3000, \"pie\": 4500}\nfor k in menu:\n    print(f\"{k}:{menu[k]}\")",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "tea:3000\npie:4500"
        }
      ]
    },
    {
      "id": 3,
      "step": 3,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 딕셔너리의 키와 값을 쌍으로 동시에 꺼내 포맷 문자열로 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Unpack keys and values simultaneously from the dictionary and print them with an f-string.",
      "hint_ko": ".items() 메서드는 (키, 값) 쌍을 돌려주므로 두 변수 k, v로 바로 언패킹할 수 있습니다.",
      "hint_en": "The .items() method yields (key, value) pairs that unpack directly into k and v.",
      "targetCode": "d = {\"kor\": 90, \"math\": 95}\nfor k, v in d.items():\n    print(f\"{k}:{v}\")",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "kor:90\nmath:95"
        }
      ]
    },
    {
      "id": 4,
      "step": 4,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 딕셔너리에서 키와 값을 쌍으로 꺼내는 메서드를 호출해 각 항목을 출력해보세요.",
      "prompt_en": "[Fill Blank] Call the dictionary method that returns key-value pairs to print each entry.",
      "hint_ko": "점(.) 뒤에 키-값 쌍 목록을 돌려주는 메서드 이름과 빈 소괄호를 적으세요.",
      "hint_en": "Write the method name that returns key-value pairs followed by empty parentheses.",
      "templateCode": "bag = {\"gold\": 100, \"gem\": 5}\nfor k, v in bag.§§§§§§§§:\n    print(f\"{k}={v}\")",
      "targetCode": "bag = {\"gold\": 100, \"gem\": 5}\nfor k, v in bag.items():\n    print(f\"{k}={v}\")",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "gold=100\ngem=5"
        }
      ]
    },
    {
      "id": 5,
      "step": 5,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 장바구니 딕셔너리의 키와 값을 순회하며 모든 상품 가격의 총합을 구해 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Iterate through the dictionary key-value pairs and accumulate all prices into the total.",
      "hint_ko": "언패킹된 두 번째 변수 v에 가격 숫자가 담기므로 total += v로 합계를 구합니다.",
      "hint_en": "Since v holds the numeric value of each pair, add v to total inside the loop.",
      "targetCode": "cart = {\"pen\": 500, \"note\": 1500}\ntotal = 0\nfor k, v in cart.items():\n    total += v\nprint(total)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "2000"
        }
      ]
    },
    {
      "id": 6,
      "step": 6,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 딕셔너리의 키와 값을 두 변수로 언패킹하여 점수의 총합을 구해보세요.",
      "prompt_en": "[Fill Blank] Unpack each key-value pair from the dictionary to calculate the total score.",
      "hint_ko": "반복문 본문에서 값을 v로 더하고 있으므로 키와 값 두 변수를 쉼표로 나란히 적으세요.",
      "hint_en": "Write the two single-letter loop variables for key and value separated by a comma and space.",
      "templateCode": "scores = {\"A\": 30, \"B\": 40, \"C\": 50}\ntotal = 0\nfor §§§§§ in scores.items():\n    total += v\nprint(total)",
      "targetCode": "scores = {\"A\": 30, \"B\": 40, \"C\": 50}\ntotal = 0\nfor k, v in scores.items():\n    total += v\nprint(total)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "120"
        }
      ]
    },
    {
      "id": 7,
      "step": 7,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 점수 딕셔너리를 순회하며 80점 이상인 학생의 이름만 리스트에 모아 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Loop over the score dictionary and collect the names of students scoring at least 80.",
      "hint_ko": "점수 조건은 값 변수 v로 검사하고, 합격자 리스트에는 이름 변수 k를 추가합니다.",
      "hint_en": "Check the threshold using value v, then append the corresponding key k to the list.",
      "targetCode": "scores = {\"Kim\": 85, \"Lee\": 70, \"Park\": 90}\npassed = []\nfor k, v in scores.items():\n    if v >= 80:\n        passed.append(k)\nprint(passed)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "['Kim', 'Park']"
        }
      ]
    },
    {
      "id": 8,
      "step": 8,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 재고가 0인 품목의 이름을 품절 리스트 끝에 추가하여 출력해보세요.",
      "prompt_en": "[Fill Blank] Add the item name to the end of the sold-out list whenever its stock equals 0.",
      "hint_ko": "리스트 끝에 요소를 추가하는 메서드에 키 변수 k를 인자로 넣어 호출하세요.",
      "hint_en": "Call the list method that adds an element to the end, passing key k.",
      "templateCode": "stock = {\"pen\": 0, \"note\": 5, \"eraser\": 2}\nsold_out = []\nfor k, v in stock.items():\n    if v == 0:\n        sold_out.§§§§§§§§§§\nprint(sold_out)",
      "targetCode": "stock = {\"pen\": 0, \"note\": 5, \"eraser\": 2}\nsold_out = []\nfor k, v in stock.items():\n    if v == 0:\n        sold_out.append(k)\nprint(sold_out)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "['pen']"
        }
      ]
    },
    {
      "id": 9,
      "step": 9,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 딕셔너리의 키-값 쌍을 동시에 순회하며 가격이 3000 이상인 품목의 합계를 출력해보세요.",
      "prompt_en": "[Fill Blank] Iterate over the key-value pairs of the dictionary and sum prices of at least 3000.",
      "hint_ko": "딕셔너리의 키와 값을 쌍으로 꺼내는 메서드 호출(items())을 채우세요.",
      "hint_en": "Fill in the dictionary key-value pair method call (items()).",
      "templateCode": "menu = {\"tea\": 3000, \"cake\": 5500, \"milk\": 2500}\ntotal = 0\nfor k, v in menu.§§§§§§§§:\n    if v >= 3000:\n        total += v\nprint(total)",
      "targetCode": "menu = {\"tea\": 3000, \"cake\": 5500, \"milk\": 2500}\ntotal = 0\nfor k, v in menu.items():\n    if v >= 3000:\n        total += v\nprint(total)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "8500"
        }
      ]
    },
    {
      "id": 10,
      "step": 10,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 딕셔너리의 키와 값을 동시에 꺼내 출력하려다 에러가 발생한 코드를 올바르게 수정해보세요.",
      "prompt_en": "[Fix Bug] Fix the loop header so both keys and values are unpacked and printed from the dictionary.",
      "hint_ko": "딕셔너리의 키-값 쌍을 함께 순회할 때는 .items() 메서드를 호출해야 합니다.",
      "hint_en": "Call the dictionary method that returns key-value pairs in the for loop header.",
      "templateCode": "d = {\"a\": 10, \"b\": 20}\nfor k, v in d.pairs():\n    print(k, v)",
      "targetCode": "d = {\"a\": 10, \"b\": 20}\nfor k, v in d.items():\n    print(k, v)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "a 10\nb 20"
        }
      ]
    },
    {
      "id": 11,
      "step": 11,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 80점 이상인 학생의 이름을 리스트에 담아야 하는데 점수가 담기는 버그를 수정해보세요.",
      "prompt_en": "[Fix Bug] Fix the code so that student names rather than numeric scores are collected for scores of 80 or above.",
      "hint_ko": "이름은 값이 아니라 키 변수에 들어 있으므로 리스트에 추가할 변수를 확인하세요.",
      "hint_en": "Pass the key variable holding the student name to append() instead of the score variable.",
      "templateCode": "scores = {\"Kim\": 90, \"Lee\": 65}\nnames = []\nfor k, v in scores.items():\n    if v >= 80:\n        names.append(v)\nprint(names)",
      "targetCode": "scores = {\"Kim\": 90, \"Lee\": 65}\nnames = []\nfor k, v in scores.items():\n    if v >= 80:\n        names.append(k)\nprint(names)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "['Kim']"
        }
      ]
    },
    {
      "id": 12,
      "step": 12,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 위 딕셔너리의 키와 값을 아래 출력문에서 사용하는 두 변수로 동시에 꺼내 순회하는 반복문 헤더 한 줄을 작성해보세요.",
      "prompt_en": "[Complete Line] Write the loop header that iterates over the key-value pairs of the dictionary using the two variables printed below.",
      "hint_ko": "for k, v in 뒤에 menu의 키-값 쌍 메서드를 호출하고 콜론(:)으로 마무리하세요.",
      "hint_en": "Write the for header unpacking k and v from menu.items(), ending with a colon.",
      "templateCode": "menu = {\"tea\": 3000, \"pie\": 4500}\n§§§§§§§§§§§§§§§§§§§§§§§§§§\n    print(f\"{k}:{v}\")",
      "targetCode": "menu = {\"tea\": 3000, \"pie\": 4500}\nfor k, v in menu.items():\n    print(f\"{k}:{v}\")",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "tea:3000\npie:4500"
        }
      ]
    },
    {
      "id": 13,
      "step": 13,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 반복문 안에서 꺼낸 상품 가격을 합계 변수에 누적하여 더하는 한 줄을 작성해보세요.",
      "prompt_en": "[Complete Line] Write the indented line that accumulates each item price into the total variable.",
      "hint_ko": "복합 덧셈 연산자를 사용해 total에 v를 누적하세요.",
      "hint_en": "Use the compound addition operator to add v into total.",
      "templateCode": "cart = {\"pen\": 500, \"note\": 1200}\ntotal = 0\nfor k, v in cart.items():\n    §§§§§§§§§§§\nprint(total)",
      "targetCode": "cart = {\"pen\": 500, \"note\": 1200}\ntotal = 0\nfor k, v in cart.items():\n    total += v\nprint(total)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "1700"
        }
      ]
    },
    {
      "id": 14,
      "step": 14,
      "type": "quiz",
      "kind": "predict_output",
      "prompt_ko": "[출력 결과 예측] .items() 순회와 조건 분기가 결합된 다음 코드의 실행 결과를 선택해보세요.",
      "prompt_en": "[Predict Output] Select the output of the following code combining .items() iteration and branching.",
      "hint_ko": "값이 10 이상인 항목은 더하고, 10 미만인 항목은 뺄 때 최종 계산 결과를 구해보세요.",
      "hint_en": "Add values that are at least 10 and subtract values under 10 as you step through the pairs.",
      "targetCode": "d = {\"a\": 15, \"b\": 5, \"c\": 20}\nans = 0\nfor k, v in d.items():\n    if v >= 10:\n        ans += v\n    else:\n        ans -= v\nprint(ans)",
      "choices": [
        "30",
        "40",
        "35",
        "25"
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
      "prompt_ko": "[출력 결과 예측] 딕셔너리 순회와 문자열 슬라이싱이 결합된 다음 코드의 출력 결과를 예측해보세요.",
      "prompt_en": "[Predict Output] Predict the output of the code combining dictionary iteration and string slicing.",
      "hint_ko": "값이 4 이상인 키에 대해서만 앞 두 글자(k[:2])가 리스트에 추가됩니다.",
      "hint_en": "For keys whose value is at least 4, slice the first two characters and append them to res.",
      "targetCode": "words = {\"python\": 6, \"go\": 2, \"java\": 4}\nres = []\nfor k, v in words.items():\n    if v >= 4:\n        res.append(k[:2])\nprint(res, len(res))",
      "choices": [
        "['py', 'ja'] 2",
        "['python', 'java'] 2",
        "['py', 'go', 'ja'] 3",
        "['py'] 1"
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "['py', 'ja'] 2"
        }
      ]
    }
  ]
};
