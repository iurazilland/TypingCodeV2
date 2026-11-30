import { PracticeRound } from '@/lib/practiceTypes';

export const PYTHON_LEVEL_63: PracticeRound = {
  "id": "py-basic-r63",
  "language": "python",
  "trackId": "python",
  "moduleId": "py-basic",
  "roundNumber": 63,
  "title_ko": "63레벨: 필수 자료구조 상호 형변환 (list(), tuple(), set())",
  "title_en": "Level 63: Collection Type Casting (list(), tuple(), set())",
  "description_ko": "문자열·range·딕셔너리·리스트·튜플·집합 사이를 list(), tuple(), set()으로 자유롭게 변환하는 패턴을 익힙니다.",
  "description_en": "Convert freely among strings, ranges, dicts, lists, tuples, and sets using list(), tuple(), and set().",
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
    "method"
  ],
  "questions": [
    {
      "id": 1,
      "step": 1,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 문자열을 리스트로 형변환하여 한 글자씩 나뉜 리스트를 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Convert the string into a list of individual characters and print it.",
      "hint_ko": "문자열에 list()를 적용하면 각 글자가 순서대로 분리된 리스트가 만들어집니다.",
      "hint_en": "Passing a string to list() splits it into a list of individual characters.",
      "targetCode": "chars = list(\"abc\")\nprint(chars)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "['a', 'b', 'c']"
        }
      ]
    },
    {
      "id": 2,
      "step": 2,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 주어진 숫자 구간을 리스트로 형변환해보세요.",
      "prompt_en": "[Fill Blank] Cast the given number range into a mutable sequence.",
      "hint_ko": "range 객체를 대괄호 리스트로 만들어 주는 형변환 함수를 적으세요.",
      "hint_en": "Write the type conversion function that builds a list.",
      "templateCode": "nums = §§§§§(range(1, 4))\nprint(nums)",
      "targetCode": "nums = list(range(1, 4))\nprint(nums)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "[1, 2, 3]"
        }
      ]
    },
    {
      "id": 3,
      "step": 3,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 리스트를 수정 불가능한 튜플로 형변환하여 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Convert the list into an immutable tuple and print it.",
      "hint_ko": "tuple() 함수는 리스트의 요소 순서를 그대로 유지한 채 수정 불가능한 튜플로 바꿉니다.",
      "hint_en": "The tuple() function converts a list into an immutable tuple with the same elements.",
      "targetCode": "nums = [10, 20]\nt = tuple(nums)\nprint(t)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "(10, 20)"
        }
      ]
    },
    {
      "id": 4,
      "step": 4,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 리스트로 바꾸어 요소를 추가한 데이터를 다시 튜플로 형변환해보세요.",
      "prompt_en": "[Fill Blank] Cast the modified list back into an immutable sequence.",
      "hint_ko": "수정이 끝난 리스트 arr를 다시 소괄호 튜플로 잠그는 형변환 함수를 적으세요.",
      "hint_en": "Use the constructor function that converts a sequence into a tuple.",
      "templateCode": "tup = (1, 2, 3)\narr = list(tup)\narr.append(4)\ntup = §§§§§§(arr)\nprint(tup)",
      "targetCode": "tup = (1, 2, 3)\narr = list(tup)\narr.append(4)\ntup = tuple(arr)\nprint(tup)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "(1, 2, 3, 4)"
        }
      ]
    },
    {
      "id": 5,
      "step": 5,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 리스트의 중복을 집합으로 제거한 뒤 다시 리스트로 바꾸어 오름차순 정렬하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Deduplicate the list via a set, convert it back to a list, sort it in place, and print it.",
      "hint_ko": "집합은 .sort()를 쓸 수 없으므로 set()으로 중복을 없앤 뒤 다시 list()로 감싸 정렬합니다.",
      "hint_en": "Deduplicate with set() first, then wrap with list() so .sort() can order the items.",
      "targetCode": "nums = [3, 1, 3, 2]\nuniq = list(set(nums))\nuniq.sort()\nprint(uniq)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "[1, 2, 3]"
        }
      ]
    },
    {
      "id": 6,
      "step": 6,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 리스트의 중복을 제거한 뒤 정렬할 수 있도록 다시 리스트로 변환해보세요.",
      "prompt_en": "[Fill Blank] Deduplicate the initial sequence and convert it back into a sortable sequence.",
      "hint_ko": "raw를 집합으로 바꾼 식을 다시 리스트 변환 함수로 감싸 작성하세요.",
      "hint_en": "Wrap raw in the set constructor and pass that inside the list constructor.",
      "templateCode": "raw = [20, 10, 20, 30]\narr = §§§§§§§§§§§§§§§\narr.sort()\nprint(arr)",
      "targetCode": "raw = [20, 10, 20, 30]\narr = list(set(raw))\narr.sort()\nprint(arr)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "[10, 20, 30]"
        }
      ]
    },
    {
      "id": 7,
      "step": 7,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 딕셔너리를 리스트로 형변환하여 키(Key)들만 모은 리스트를 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Cast the dictionary into a list to extract its keys and print the result.",
      "hint_ko": "딕셔너리를 list()에 넣으면 등록된 키(Key)들만 순서대로 담긴 리스트가 만들어집니다.",
      "hint_en": "Passing a dictionary to list() returns a list containing all of its keys.",
      "targetCode": "d = {\"hp\": 100, \"mp\": 50}\nkeys = list(d)\nprint(keys)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "['hp', 'mp']"
        }
      ]
    },
    {
      "id": 8,
      "step": 8,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 위 딕셔너리의 키 목록을 인덱싱 가능한 리스트로 변환해 첫 번째 키와 개수를 출력해보세요.",
      "prompt_en": "[Fill Blank] Convert the keys of the dictionary above into an indexable sequence in names.",
      "hint_ko": "딕셔너리 변수 menu를 리스트 형변환 함수로 감싸 적으세요.",
      "hint_en": "Pass dictionary variable menu into the list constructor.",
      "templateCode": "menu = {\"tea\": 3000, \"pie\": 4500}\nnames = §§§§§§§§§§§\nprint(names[0], len(names))",
      "targetCode": "menu = {\"tea\": 3000, \"pie\": 4500}\nnames = list(menu)\nprint(names[0], len(names))",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "tea 2"
        }
      ]
    },
    {
      "id": 9,
      "step": 9,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 리스트의 중복 원소를 제거한 뒤 오름차순으로 정렬해보세요.",
      "prompt_en": "[Fill Blank] Deduplicate the sequence into a list before sorting it in ascending order.",
      "hint_ko": "중복 요소를 제거하기 위해 안쪽에서 먼저 감싸는 집합 변환 함수(set)를 채우세요.",
      "hint_en": "Fill in the inner set conversion function (set) to remove duplicate elements.",
      "templateCode": "nums = [4, 2, 4, 1, 2]\nuniq = list(§§§§(nums))\nuniq.sort()\nprint(uniq)",
      "targetCode": "nums = [4, 2, 4, 1, 2]\nuniq = list(set(nums))\nuniq.sort()\nprint(uniq)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "[1, 2, 4]"
        }
      ]
    },
    {
      "id": 10,
      "step": 10,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 튜플을 수정 가능한 리스트로 변환해 새 원소를 추가하도록 형변환 코드를 수정해보세요.",
      "prompt_en": "[Fix Bug] Fix the type conversion so a new element can be appended to the sequence.",
      "hint_ko": ".append()를 사용하려면 튜플을 list(t)로 형변환해야 합니다.",
      "hint_en": "Convert t using the list constructor on line 2 so .append() works.",
      "templateCode": "t = (10, 20)\narr = dict(t)\narr.append(30)\nprint(arr)",
      "targetCode": "t = (10, 20)\narr = list(t)\narr.append(30)\nprint(arr)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "[10, 20, 30]"
        }
      ]
    },
    {
      "id": 11,
      "step": 11,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 리스트의 중복 숫자를 제거한 뒤 오름차순으로 정렬하도록 안쪽 형변환 함수를 수정해보세요.",
      "prompt_en": "[Fix Bug] Fix the inner type conversion so duplicate numbers are removed before sorting.",
      "hint_ko": "중복 요소를 제거하려면 list() 안쪽에서 set(nums)으로 먼저 변환해야 합니다.",
      "hint_en": "Wrap the set conversion inside the list constructor on line 2.",
      "templateCode": "nums = [3, 1, 2, 1]\narr = list(str(nums))\narr.sort()\nprint(arr)",
      "targetCode": "nums = [3, 1, 2, 1]\narr = list(set(nums))\narr.sort()\nprint(arr)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "[1, 2, 3]"
        }
      ]
    },
    {
      "id": 12,
      "step": 12,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 리스트의 중복을 제거한 뒤 다시 리스트로 변환해 정렬할 변수에 저장하는 한 줄을 작성해보세요.",
      "prompt_en": "[Complete Line] Write the line that removes duplicates from the sequence and stores the sortable collection in the variable used below.",
      "hint_ko": "arr를 집합으로 바꾼 뒤 리스트 변환 함수로 한 번 더 감싸 uniq에 대입하세요.",
      "hint_en": "Assign list(set(arr)) to variable uniq.",
      "templateCode": "arr = [5, 2, 5, 8]\n§§§§§§§§§§§§§§§§§§§§§§\nuniq.sort()\nprint(uniq)",
      "targetCode": "arr = [5, 2, 5, 8]\nuniq = list(set(arr))\nuniq.sort()\nprint(uniq)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "[2, 5, 8]"
        }
      ]
    },
    {
      "id": 13,
      "step": 13,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 2부터 9 미만까지 2씩 증가하는 숫자 구간을 튜플로 변환해 변수에 저장하는 한 줄을 작성해보세요.",
      "prompt_en": "[Complete Line] Store the immutable sequence of even numbers from 2 up to 9 in the variable printed below.",
      "hint_ko": "등호 오른쪽에 튜플 변환 함수로 range(2, 9, 2)를 감싸 작성하세요.",
      "hint_en": "Wrap range(2, 9, 2) inside tuple() and assign it to evens.",
      "templateCode": "§§§§§§§§§§§§§§§§§§§§§§§§§§§§§§\nprint(evens)",
      "targetCode": "evens = tuple(range(2, 9, 2))\nprint(evens)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "(2, 4, 6, 8)"
        }
      ]
    },
    {
      "id": 14,
      "step": 14,
      "type": "quiz",
      "kind": "predict_output",
      "prompt_ko": "[출력 결과 예측] 문자열과 range를 각각 리스트, 집합, 튜플로 변환했을 때의 출력 결과를 선택해보세요.",
      "prompt_en": "[Predict Output] Select the output after converting \"hello\" and range(3) into different collections.",
      "hint_ko": "\"hello\"의 전체 글자 수와 중복(\"l\")이 제거된 글자 수, 그리고 range(3)의 마지막 숫자를 확인해보세요.",
      "hint_en": "Compare the total length of \"hello\", its unique character count in a set, and the last item of range(3).",
      "targetCode": "a = list(\"hello\")\nb = set(\"hello\")\nc = tuple(range(3))\nprint(len(a), len(b), c[-1])",
      "choices": [
        "5 4 2",
        "5 5 2",
        "4 4 3",
        "5 4 3"
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "5 4 2"
        }
      ]
    },
    {
      "id": 15,
      "step": 15,
      "type": "quiz",
      "kind": "predict_output",
      "prompt_ko": "[출력 결과 예측] 딕셔너리 키 리스트 추출, 정렬, 슬라이싱, 튜플 변환이 결합된 코드의 결과를 예측해보세요.",
      "prompt_en": "[Predict Output] Predict the output when extracting dictionary keys, sorting, slicing, and casting to a tuple.",
      "hint_ko": "정렬된 키 리스트에서 앞 두 개를 잘라 만든 튜플과 첫 번째 키의 딕셔너리 값을 확인해보세요.",
      "hint_en": "Sort the keys alphabetically, slice the first two into a tuple, and look up the first key in d.",
      "targetCode": "d = {\"b\": 2, \"a\": 1, \"c\": 3}\nks = list(d)\nks.sort()\nt = tuple(ks[:2])\nprint(t, d[t[0]])",
      "choices": [
        "('a', 'b') 1",
        "('b', 'a') 2",
        "['a', 'b'] 1",
        "('a', 'c') 1"
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "('a', 'b') 1"
        }
      ]
    }
  ]
};
