import { PracticeRound } from '@/lib/practiceTypes';

export const PYTHON_LEVEL_58: PracticeRound = {
  "id": "py-basic-r58",
  "language": "python",
  "trackId": "python",
  "moduleId": "py-basic",
  "roundNumber": 58,
  "title_ko": "58레벨: 빈 값 None 자료형과 is None, is not None 판별",
  "title_en": "Level 58: The None Type & is None / is not None Checks",
  "description_ko": "값이 아직 정해지지 않았음을 뜻하는 None 상수와 is None, is not None 판별 패턴을 익힙니다.",
  "description_en": "Learn the None constant representing absence of a value and how to check it with is None and is not None.",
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
    "iter",
    "method"
  ],
  "questions": [
    {
      "id": 1,
      "step": 1,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 변수에 빈 값 상수를 대입하고 그 값과 불리언 변환 결과를 나란히 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Assemble the code that assigns the empty value constant to val and prints it with its boolean value.",
      "hint_ko": "값이 없음을 뜻하는 None은 불리언으로 변환하면 거짓(False)으로 판별됩니다.",
      "hint_en": "None represents the absence of a value and evaluates to False in bool().",
      "targetCode": "val = None\nprint(val, bool(val))",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "None False"
        }
      ]
    },
    {
      "id": 2,
      "step": 2,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 변수 res에 아무 값도 없음을 뜻하는 파이썬 상수를 넣어 값과 자료형을 출력해보세요.",
      "prompt_en": "[Fill Blank] Assign the Python constant representing no value to res and print it with its type.",
      "hint_ko": "첫 글자만 대문자로 적는 빈 값 예약어를 빈칸에 입력하세요.",
      "hint_en": "Type the capitalized constant representing an empty value.",
      "templateCode": "res = §§§§§\nprint(res, type(res))",
      "targetCode": "res = None\nprint(res, type(res))",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "None <class 'NoneType'>"
        }
      ]
    },
    {
      "id": 3,
      "step": 3,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 변수가 비어 있는지 검사해 비어 있으면 기본값을 대입하고 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Assemble the code that checks if val is empty and assigns a default value before printing.",
      "hint_ko": "파이썬에서 None 여부를 검사할 때는 등호 대신 is None 구문을 사용합니다.",
      "hint_en": "Use is None rather than == to check whether a variable holds None.",
      "targetCode": "val = None\nif val is None:\n    val = 100\nprint(val)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "100"
        }
      ]
    },
    {
      "id": 4,
      "step": 4,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 변수 nick이 비어 있는지 검사해 기본 이름을 대입하고 출력해보세요.",
      "prompt_en": "[Fill Blank] Complete the condition checking whether nick is empty so it defaults to the guest name.",
      "hint_ko": "객체 동일성을 확인하는 키워드와 빈 값 상수를 공백으로 이어 적으세요.",
      "hint_en": "Combine the identity keyword with the null constant.",
      "templateCode": "nick = None\nif nick §§§§§§§§:\n    nick = \"Guest\"\nprint(nick)",
      "targetCode": "nick = None\nif nick is None:\n    nick = \"Guest\"\nprint(nick)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "Guest"
        }
      ]
    },
    {
      "id": 5,
      "step": 5,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 보너스 변수가 빈 값이 아닐 때만 총합에 더하고 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Assemble the code that adds bonus to total only when bonus holds a valid value.",
      "hint_ko": "is not None 조건은 변수에 유효한 값이 들어 있을 때 참이 됩니다.",
      "hint_en": "The condition is not None evaluates to True when a variable holds an actual value.",
      "targetCode": "bonus = 50\ntotal = 100\nif bonus is not None:\n    total += bonus\nprint(total)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "150"
        }
      ]
    },
    {
      "id": 6,
      "step": 6,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 할인 쿠폰 변수가 빈 값이 아닐 때만 가격에서 차감해 출력하도록 조건문을 완성해보세요.",
      "prompt_en": "[Fill Blank] Complete the condition so coupon is subtracted from price only when it is not empty.",
      "hint_ko": "빈 값이 아님을 확인하는 세 단어 정체성 부정 표현을 빈칸에 적으세요.",
      "hint_en": "Write the three-word identity negation check that tests for a non-null value.",
      "templateCode": "coupon = 300\nprice = 2000\nif coupon §§§§§§§§§§§§:\n    price -= coupon\nprint(price)",
      "targetCode": "coupon = 300\nprice = 2000\nif coupon is not None:\n    price -= coupon\nprint(price)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "1700"
        }
      ]
    },
    {
      "id": 7,
      "step": 7,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 리스트를 순회하며 빈 값이 아닌 유효한 숫자만 골라 총합을 구해 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Assemble the code that iterates through data and sums only the valid numbers.",
      "hint_ko": "None은 숫자와 더할 수 없으므로 반복문 안에서 먼저 걸러낸 뒤 누적합니다.",
      "hint_en": "Filter out None values inside the loop before adding x to total.",
      "targetCode": "data = [10, None, 20, None, 30]\ntotal = 0\nfor x in data:\n    if x is not None:\n        total += x\nprint(total)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "60"
        }
      ]
    },
    {
      "id": 8,
      "step": 8,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 리스트 logs를 순회하며 비어 있는 항목의 개수를 세어 출력해보세요.",
      "prompt_en": "[Fill Blank] Complete the condition to count how many elements in logs are empty.",
      "hint_ko": "꺼낸 요소 x가 빈 값 상수와 동일한지 확인하는 두 단어 조건을 적으세요.",
      "hint_en": "Write the two-word identity check testing whether x is the empty constant.",
      "templateCode": "logs = [5, None, 15, None]\ncnt = 0\nfor x in logs:\n    if x §§§§§§§§:\n        cnt += 1\nprint(cnt)",
      "targetCode": "logs = [5, None, 15, None]\ncnt = 0\nfor x in logs:\n    if x is None:\n        cnt += 1\nprint(cnt)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "2"
        }
      ]
    },
    {
      "id": 9,
      "step": 9,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 결과 변수를 빈 값으로 초기화하고 리스트에서 유효한 숫자들만 합산해 함께 출력하도록 코드를 완성해보세요.",
      "prompt_en": "[Fill Blank] Complete the code to initialize ans to the empty constant and sum only the valid numbers in items.",
      "hint_ko": "빈 값 상수(None)와 빈 값이 아닌지 확인하는 조건(is not None)을 순서대로 채우세요.",
      "hint_en": "Fill in the empty value constant (None) and the non-empty identity check (is not None) in order.",
      "templateCode": "items = [12, None, 8, 5]\nans = §§§§§\ntotal = 0\nfor x in items:\n    if x §§§§§§§§§§§§:\n        total += x\nprint(ans, total)",
      "targetCode": "items = [12, None, 8, 5]\nans = None\ntotal = 0\nfor x in items:\n    if x is not None:\n        total += x\nprint(ans, total)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "None 25"
        }
      ]
    },
    {
      "id": 10,
      "step": 10,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 변수 val을 파이썬의 빈 값 상수로 올바르게 초기화해 판별 결과를 출력하도록 버그를 수정해보세요.",
      "prompt_en": "[Fix Bug] Fix line 1 so val is initialized to the Python empty constant.",
      "hint_ko": "파이썬에서 값이 없음을 나타내는 빈 값 예약어는 첫 글자가 대문자인 None입니다.",
      "hint_en": "Remove the quotation marks on line 1 so val holds the null constant rather than a string.",
      "templateCode": "val = null\nif val is None:\n    print(\"Empty\")\nelse:\n    print(\"Value\")",
      "targetCode": "val = None\nif val is None:\n    print(\"Empty\")\nelse:\n    print(\"Value\")",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "Empty"
        }
      ]
    },
    {
      "id": 11,
      "step": 11,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 리스트에서 빈 값이 아닌 숫자만 골라 더하도록 조건문의 문법 오류를 수정해보세요.",
      "prompt_en": "[Fix Bug] Fix the syntax error in the condition so only non-empty numbers are added.",
      "hint_ko": "빈 값이 아닌지 판별할 때는 is not None을 사용합니다.",
      "hint_en": "Negate the identity check so total += x runs only when x holds a number.",
      "templateCode": "nums = [10, None, 20]\ntotal = 0\nfor x in nums:\n    if x is and None:\n        total += x\nprint(total)",
      "targetCode": "nums = [10, None, 20]\ntotal = 0\nfor x in nums:\n    if x is not None:\n        total += x\nprint(total)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "30"
        }
      ]
    },
    {
      "id": 12,
      "step": 12,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 변수 x가 비어 있는 값인지 검사하는 조건문 헤더 한 줄을 완성해보세요.",
      "prompt_en": "[Complete Line] Complete the if header that checks whether variable x holds the empty value.",
      "hint_ko": "if 키워드 뒤에 변수 x와 정체성 비교 구문, 콜론(:)을 붙여 한 줄을 완성하세요.",
      "hint_en": "Write the if condition testing x with the null identity check, ending with a colon.",
      "templateCode": "x = None\n§§§§§§§§§§§§§§\n    x = 50\nprint(x)",
      "targetCode": "x = None\nif x is None:\n    x = 50\nprint(x)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "50"
        }
      ]
    },
    {
      "id": 13,
      "step": 13,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 반복문 탐색 전에 결과 변수 found를 빈 값 상수로 초기화하는 한 줄을 완성해보세요.",
      "prompt_en": "[Complete Line] Complete the line that initializes variable found to the empty constant before the loop.",
      "hint_ko": "변수 found에 아직 찾은 값이 없음을 뜻하는 상수를 대입하세요.",
      "hint_en": "Assign the null constant to variable found.",
      "templateCode": "nums = [3, 8, 5]\n§§§§§§§§§§§§§\nfor n in nums:\n    if n % 2 == 0:\n        found = n\n        break\nprint(found)",
      "targetCode": "nums = [3, 8, 5]\nfound = None\nfor n in nums:\n    if n % 2 == 0:\n        found = n\n        break\nprint(found)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "8"
        }
      ]
    },
    {
      "id": 14,
      "step": 14,
      "type": "quiz",
      "kind": "predict_output",
      "prompt_ko": "[출력 결과 예측] 0, 빈 문자열, 빈 값 상수가 섞인 리스트에서 빈 값 판별과 불리언 변환 검사의 실행 결과를 예측해보세요.",
      "prompt_en": "[Predict Output] Predict the counts produced by checking non-null identity versus boolean truthiness on the list.",
      "hint_ko": "0과 빈 문자열은 None은 아니지만 불리언 변환 시 거짓(Falsy)으로 판별된다는 점을 구별해보세요.",
      "hint_en": "Remember that 0 and \"\" are not None, even though bool() evaluates them to False.",
      "targetCode": "items = [0, \"\", None, 7]\na = 0\nb = 0\nfor x in items:\n    if x is not None:\n        a += 1\n    if bool(x):\n        b += 1\nprint(a, b)",
      "choices": [
        "3 1",
        "1 1",
        "3 3",
        "2 1"
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "3 1"
        }
      ]
    },
    {
      "id": 15,
      "step": 15,
      "type": "quiz",
      "kind": "predict_output",
      "prompt_ko": "[출력 결과 예측] 튜플 언패킹과 None 판별이 결합된 다음 코드의 출력 결과를 선택해보세요.",
      "prompt_en": "[Predict Output] Select the output of the following code combining tuple unpacking and None checks.",
      "hint_ko": "각 튜플의 두 번째 요소가 빈 값이면 10을 더하고, 숫자가 있으면 그 숫자를 더할 때의 총합을 계산해보세요.",
      "hint_en": "Add 10 whenever the unpacked value v is None, otherwise add v itself.",
      "targetCode": "records = [(\"A\", 20), (\"B\", None), (\"C\", 30)]\ntotal = 0\nfor k, v in records:\n    if v is None:\n        total += 10\n    else:\n        total += v\nprint(f\"Total:{total}\")",
      "choices": [
        "Total:60",
        "Total:50",
        "Total:30",
        "Total:70"
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "Total:60"
        }
      ]
    }
  ]
};
