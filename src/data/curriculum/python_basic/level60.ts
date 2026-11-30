import { PracticeRound } from '@/lib/practiceTypes';

export const PYTHON_LEVEL_60: PracticeRound = {
  "id": "py-basic-r60",
  "language": "python",
  "trackId": "python",
  "moduleId": "py-basic",
  "roundNumber": 60,
  "title_ko": "60레벨: 딕셔너리 쌍 추가·수정(d[k] = v), 삭제(del)와 키 확인(in)",
  "title_en": "Level 60: Dictionary Insert/Update (d[k] = v), del & Key Check (in)",
  "description_ko": "딕셔너리의 기존 값 수정, 새 키-값 추가, del 삭제 및 in / not in을 이용한 안전한 키 존재 확인을 익힙니다.",
  "description_en": "Learn how to update existing dictionary values, insert new keys, delete entries with del, and check keys with in.",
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
      "prompt_ko": "[블록 조립] 딕셔너리의 체력 값을 새 값으로 수정하고 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Assemble the code that updates the health value in dictionary d and prints it.",
      "hint_ko": "이미 존재하는 키에 새 값을 대입하면 기존 값이 새 값으로 덮어써집니다.",
      "hint_en": "Assigning to an existing key overwrites its previous value.",
      "targetCode": "d = {\"hp\": 60, \"mp\": 30}\nd[\"hp\"] = 80\nprint(d[\"hp\"])",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "80"
        }
      ]
    },
    {
      "id": 2,
      "step": 2,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 딕셔너리의 체력 값에 20을 누적해 더한 결과를 출력해보세요.",
      "prompt_en": "[Fill Blank] Complete the operator to add 20 to the health value in dictionary d.",
      "hint_ko": "기존 값에 오른쪽 숫자를 더해 덮어쓰는 연산자를 채우세요.",
      "hint_en": "Fill in the two-character operator that adds to the current value in place.",
      "templateCode": "d = {\"hp\": 80, \"mp\": 30}\nd[\"hp\"] §§§ 20\nprint(d[\"hp\"])",
      "targetCode": "d = {\"hp\": 80, \"mp\": 30}\nd[\"hp\"] += 20\nprint(d[\"hp\"])",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "100"
        }
      ]
    },
    {
      "id": 3,
      "step": 3,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 빈 딕셔너리를 만들고 새 항목을 등록한 뒤 딕셔너리와 항목 개수를 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Assemble the code that creates an empty dictionary, inserts a new entry, and prints the dictionary with its length.",
      "hint_ko": "딕셔너리에 아직 없는 키를 적어 값을 대입하면 새로운 키-값 쌍이 추가됩니다.",
      "hint_en": "Assigning to a key that does not exist yet adds a new key-value pair.",
      "targetCode": "d = {}\nd[\"mp\"] = 50\nprint(d, len(d))",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "{'mp': 50} 1"
        }
      ]
    },
    {
      "id": 4,
      "step": 4,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 출력문에서 조회하는 새 과일 항목을 딕셔너리 shop에 등록해 출력해보세요.",
      "prompt_en": "[Fill Blank] Register the new fruit entry queried in the print statement into dictionary shop.",
      "hint_ko": "등호 왼쪽에 딕셔너리 이름과 추가할 문자열 키를 대괄호로 감싸 적으세요.",
      "hint_en": "Write the dictionary name followed by the new quoted key in square brackets on the left of =.",
      "templateCode": "shop = {\"apple\": 1000}\n§§§§§§§§§§§§§ = 1500\nprint(shop[\"pear\"], len(shop))",
      "targetCode": "shop = {\"apple\": 1000}\nshop[\"pear\"] = 1500\nprint(shop[\"pear\"], len(shop))",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "1500 2"
        }
      ]
    },
    {
      "id": 5,
      "step": 5,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 딕셔너리에서 마나 항목을 삭제하고 남은 딕셔너리와 항목 개수를 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Assemble the code that deletes the mana entry from dictionary d and prints the dictionary and its length.",
      "hint_ko": "리스트에서 요소를 지울 때처럼 del 뒤에 딕셔너리[키]를 적으면 해당 쌍이 삭제됩니다.",
      "hint_en": "Placing del before d[key] removes that key-value pair from the dictionary.",
      "targetCode": "d = {\"hp\": 100, \"mp\": 50}\ndel d[\"mp\"]\nprint(d, len(d))",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "{'hp': 100} 1"
        }
      ]
    },
    {
      "id": 6,
      "step": 6,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 딕셔너리 bag에서 불필요한 항목을 삭제하고 남은 딕셔너리를 출력해보세요.",
      "prompt_en": "[Fill Blank] Complete the statement that removes the unwanted entry from bag.",
      "hint_ko": "컬렉션의 요소나 키를 제거할 때 맨 앞에 적는 파이썬 키워드를 입력하세요.",
      "hint_en": "Type the Python keyword used to delete an item.",
      "templateCode": "bag = {\"key\": 1, \"trash\": 9}\n§§§§ bag[\"trash\"]\nprint(bag)",
      "targetCode": "bag = {\"key\": 1, \"trash\": 9}\ndel bag[\"trash\"]\nprint(bag)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "{'key': 1}"
        }
      ]
    },
    {
      "id": 7,
      "step": 7,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 딕셔너리에 체력 키가 존재하는지 확인한 뒤 해당 값을 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Assemble the code that checks whether the health key exists in d before printing its value.",
      "hint_ko": "딕셔너리에 in 연산자를 쓰면 값이 아니라 키(Key)가 존재하는지 검사합니다.",
      "hint_en": "The in operator checks whether a key exists in the dictionary.",
      "targetCode": "d = {\"hp\": 100}\nif \"hp\" in d:\n    print(d[\"hp\"])",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "100"
        }
      ]
    },
    {
      "id": 8,
      "step": 8,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 딕셔너리에 마나 키가 없을 때만 초기값을 등록해 출력하도록 조건문을 완성해보세요.",
      "prompt_en": "[Fill Blank] Complete the condition to initialize the mana key in d when it is absent.",
      "hint_ko": "컬렉션에 포함되어 있지 않음을 뜻하는 두 단어 연산자를 빈칸에 적으세요.",
      "hint_en": "Write the two-word non-membership operator between \"mp\" and d.",
      "templateCode": "d = {\"hp\": 100}\nif \"mp\" §§§§§§§ d:\n    d[\"mp\"] = 40\nprint(d[\"mp\"])",
      "targetCode": "d = {\"hp\": 100}\nif \"mp\" not in d:\n    d[\"mp\"] = 40\nprint(d[\"mp\"])",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "40"
        }
      ]
    },
    {
      "id": 9,
      "step": 9,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 단어 리스트를 순회하며 각 글자의 등장 횟수를 딕셔너리에 집계해 출력해보세요.",
      "prompt_en": "[Fill Blank] Complete the code to count how many times each word in words appears using dictionary cnts.",
      "hint_ko": "이미 등록된 키인지 확인하는 연산자(in)와 기존 횟수를 1 증가시키는 연산자(+=)를 차례로 채우세요.",
      "hint_en": "Fill in the key membership operator (in) and the compound addition operator (+=) in order.",
      "templateCode": "words = [\"a\", \"b\", \"a\"]\ncnts = {}\nfor k in words:\n    if k §§§ cnts:\n        cnts[k] §§§ 1\n    else:\n        cnts[k] = 1\nprint(cnts[\"a\"], cnts[\"b\"])",
      "targetCode": "words = [\"a\", \"b\", \"a\"]\ncnts = {}\nfor k in words:\n    if k in cnts:\n        cnts[k] += 1\n    else:\n        cnts[k] = 1\nprint(cnts[\"a\"], cnts[\"b\"])",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "2 1"
        }
      ]
    },
    {
      "id": 10,
      "step": 10,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 딕셔너리 d에 실제로 등록된 키가 존재하는지 검사하도록 조건문의 버그를 수정해보세요.",
      "prompt_en": "[Fix Bug] Fix the key in the membership check so it tests for the existing key in d.",
      "hint_ko": "첫째 줄 딕셔너리에 등록된 키 이름인 \"gold\"로 검사해야 참이 됩니다.",
      "hint_en": "Test whether the string key \"gold\" is in d instead of checking the integer 500.",
      "templateCode": "d = {\"gold\": 500}\nif \"item\" in d:\n    print(\"Yes\")\nelse:\n    print(\"No\")",
      "targetCode": "d = {\"gold\": 500}\nif \"gold\" in d:\n    print(\"Yes\")\nelse:\n    print(\"No\")",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "Yes"
        }
      ]
    },
    {
      "id": 11,
      "step": 11,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 빈 딕셔너리 user에 새 항목을 등록하고 조회해 출력하도록 문법 오류를 수정해보세요.",
      "prompt_en": "[Fix Bug] Fix the syntax error on line 2 when inserting the new entry into user.",
      "hint_ko": "딕셔너리에 새 키-값 쌍을 추가할 때는 대괄호 [] 안에 키를 적어야 합니다.",
      "hint_en": "Use simple assignment (=) when inserting a brand-new key into an empty dictionary.",
      "templateCode": "user = {}\nuser(\"score\") = 10\nprint(user[\"score\"])",
      "targetCode": "user = {}\nuser[\"score\"] = 10\nprint(user[\"score\"])",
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
      "prompt_ko": "[한 줄 완성] 출력문에서 조회하는 두 번째 키를 딕셔너리 user에 정수 10으로 등록하는 한 줄을 완성해보세요.",
      "prompt_en": "[Complete Line] Complete the line that inserts the second key queried in the print statement into user with value 10.",
      "hint_ko": "딕셔너리 변수 뒤 대괄호에 문자열 키를 적고 등호 오른쪽에 10을 대입하세요.",
      "hint_en": "Index user with the quoted key \"lv\" and assign 10.",
      "templateCode": "user = {\"name\": \"Ace\"}\n§§§§§§§§§§§§§§§§\nprint(user[\"name\"], user[\"lv\"])",
      "targetCode": "user = {\"name\": \"Ace\"}\nuser[\"lv\"] = 10\nprint(user[\"name\"], user[\"lv\"])",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "Ace 10"
        }
      ]
    },
    {
      "id": 13,
      "step": 13,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 딕셔너리 menu에서 두 번째 항목을 삭제하는 한 줄을 완성해보세요.",
      "prompt_en": "[Complete Line] Complete the line that deletes the second entry from dictionary menu.",
      "hint_ko": "삭제 키워드 뒤에 딕셔너리 이름과 지울 문자열 키를 대괄호로 지정하세요.",
      "hint_en": "Use the deletion keyword followed by menu[\"old\"].",
      "templateCode": "menu = {\"new\": 2000, \"old\": 1000}\n§§§§§§§§§§§§§§§§\nprint(menu)",
      "targetCode": "menu = {\"new\": 2000, \"old\": 1000}\ndel menu[\"old\"]\nprint(menu)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "{'new': 2000}"
        }
      ]
    },
    {
      "id": 14,
      "step": 14,
      "type": "quiz",
      "kind": "predict_output",
      "prompt_ko": "[출력 결과 예측] 문자열을 한 글자씩 순회하며 딕셔너리에 빈도수를 기록하는 다음 코드의 출력 결과를 선택해보세요.",
      "prompt_en": "[Predict Output] Select the output of the following character frequency counting code.",
      "hint_ko": "문자열 \"abaac\"에서 글자 \"a\"가 몇 번 등장하고 서로 다른 글자 종류가 몇 개인지 세어보세요.",
      "hint_en": "Count how many times \"a\" appears in \"abaac\" and how many unique keys are created in d.",
      "targetCode": "d = {}\nfor ch in \"abaac\":\n    if ch in d:\n        d[ch] += 1\n    else:\n        d[ch] = 1\nprint(d[\"a\"], len(d))",
      "choices": [
        "3 3",
        "3 5",
        "2 3",
        "3 2"
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "3 3"
        }
      ]
    },
    {
      "id": 15,
      "step": 15,
      "type": "quiz",
      "kind": "predict_output",
      "prompt_ko": "[출력 결과 예측] 딕셔너리의 키 확인, 값 수정, 삭제가 순서대로 실행될 때의 최종 출력 결과를 예측해보세요.",
      "prompt_en": "[Predict Output] Predict the final output after checking, updating, inserting, and deleting keys.",
      "hint_ko": "\"a\"의 값 변경, \"c\"의 새로 추가, \"b\"의 삭제가 일어난 뒤 남은 항목 수와 합계를 추적해보세요.",
      "hint_en": "Trace the value of \"a\", the insertion of \"c\", and the deletion of \"b\" before evaluating len(bag) and the sum.",
      "targetCode": "bag = {\"a\": 10, \"b\": 20}\nif \"a\" in bag:\n    bag[\"a\"] += 5\nif \"c\" not in bag:\n    bag[\"c\"] = 30\ndel bag[\"b\"]\nprint(len(bag), bag[\"a\"] + bag[\"c\"])",
      "choices": [
        "2 45",
        "3 45",
        "2 40",
        "1 15"
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "2 45"
        }
      ]
    }
  ]
};
