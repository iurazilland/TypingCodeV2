import { PracticeRound } from '@/lib/practiceTypes';

export const PYTHON_LEVEL_62: PracticeRound = {
  "id": "py-basic-r62",
  "language": "python",
  "trackId": "python",
  "moduleId": "py-basic",
  "roundNumber": 62,
  "title_ko": "62레벨: 집합(set) 생성, 중복 제거와 요소 추가(.add())",
  "title_en": "Level 62: Sets (set), Deduplication & Adding Elements (.add())",
  "description_ko": "중복을 허용하지 않는 집합(set)의 생성법, 빈 집합 set()과 .add() 요소 추가, 고유 요소 개수 구하기를 익힙니다.",
  "description_en": "Learn how sets automatically remove duplicates, create empty sets with set(), and add items using .add().",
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
      "prompt_ko": "[블록 조립] 중복된 숫자가 포함된 집합을 만들고 중복이 자동 제거된 원소의 개수를 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Create a set containing duplicate numbers and print its length to see automatic deduplication.",
      "hint_ko": "집합은 같은 값을 여러 번 넣어도 하나만 남기므로 고유한 값의 개수만 세어집니다.",
      "hint_en": "Sets automatically discard duplicate values, keeping only unique elements.",
      "targetCode": "s = {1, 2, 2, 3}\nprint(len(s))",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "3"
        }
      ]
    },
    {
      "id": 2,
      "step": 2,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 첫째 줄의 리스트를 중복이 없는 자료구조로 변환해 고유한 숫자의 개수를 출력해보세요.",
      "prompt_en": "[Fill Blank] Convert the list above into a collection of unique elements so the count of distinct values is printed.",
      "hint_ko": "집합 변환 함수 안에 리스트 변수 nums를 넣어 호출하세요.",
      "hint_en": "Pass list variable nums into the set constructor function.",
      "templateCode": "nums = [10, 20, 10, 30]\ns = §§§§§§§§§§\nprint(len(s))",
      "targetCode": "nums = [10, 20, 10, 30]\ns = set(nums)\nprint(len(s))",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "3"
        }
      ]
    },
    {
      "id": 3,
      "step": 3,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 빈 집합을 만들고 같은 숫자를 두 번 추가한 뒤 집합의 크기를 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Create an empty set, insert the same number twice, and print the size of the set.",
      "hint_ko": "빈 중괄호 {}는 빈 딕셔너리이므로, 빈 집합은 반드시 set()으로 만들고 .add()로 추가합니다.",
      "hint_en": "Empty braces {} create a dict, so always use set() for an empty set and .add() to insert items.",
      "targetCode": "s = set()\ns.add(10)\ns.add(10)\nprint(len(s))",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "1"
        }
      ]
    },
    {
      "id": 4,
      "step": 4,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 빈 집합에 문자열 요소를 추가하여 전체 원소 개수를 구해보세요.",
      "prompt_en": "[Fill Blank] Fill in the method that inserts an element into the set.",
      "hint_ko": "리스트의 append 대신 집합에 요소 하나를 더할 때 쓰는 메서드 이름을 적으세요.",
      "hint_en": "Write the method name used to insert an element into a set.",
      "templateCode": "tags = set()\ntags.§§§§(\"py\")\ntags.add(\"js\")\nprint(len(tags))",
      "targetCode": "tags = set()\ntags.add(\"py\")\ntags.add(\"js\")\nprint(len(tags))",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "2"
        }
      ]
    },
    {
      "id": 5,
      "step": 5,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 집합에 특정 숫자가 포함되어 있는지 여부와 전체 원소의 합계를 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Print whether 20 is contained in the set along with the sum of all its elements.",
      "hint_ko": "집합은 순서가 없어 인덱싱(s[0])은 불가능하지만 in 검사와 sum(), max() 집계는 가능합니다.",
      "hint_en": "Sets do not support indexing, but membership checks with in and aggregations like sum() work.",
      "targetCode": "s = {10, 20, 30}\nprint(20 in s, sum(s))",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "True 60"
        }
      ]
    },
    {
      "id": 6,
      "step": 6,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 중복이 제거된 집합의 원소 총합과 최댓값을 나란히 출력해보세요.",
      "prompt_en": "[Fill Blank] Print the total of all elements in the set alongside its maximum value.",
      "hint_ko": "중복된 5가 하나만 남은 집합 s의 전체 합을 구하는 내장 함수 호출식을 적으세요.",
      "hint_en": "Call the built-in sum function on set s.",
      "templateCode": "s = {5, 15, 5, 25}\nprint(§§§§§§§, max(s))",
      "targetCode": "s = {5, 15, 5, 25}\nprint(sum(s), max(s))",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "45 25"
        }
      ]
    },
    {
      "id": 7,
      "step": 7,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 문자열 \"banana\"를 집합으로 바꾸어 고유한 알파벳 종류 수를 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Convert string \"banana\" to a set and print its length to count unique letters.",
      "hint_ko": "문자열에 set()을 적용하면 중복된 글자가 모두 제거되어 서로 다른 글자만 남습니다.",
      "hint_en": "Passing a string to set() extracts only its distinct characters.",
      "targetCode": "word = \"banana\"\nprint(len(set(word)))",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "3"
        }
      ]
    },
    {
      "id": 8,
      "step": 8,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 위 문자열의 중복 글자를 제거한 집합을 만들어 고유한 글자 수를 출력해보세요.",
      "prompt_en": "[Fill Blank] Convert the string above into a collection of unique characters and print its length.",
      "hint_ko": "문자열 변수 word를 집합 변환 함수에 넣어 호출하세요.",
      "hint_en": "Call the set constructor with variable word as its argument.",
      "templateCode": "word = \"level\"\nuniq = §§§§§§§§§§\nprint(len(uniq))",
      "targetCode": "word = \"level\"\nuniq = set(word)\nprint(len(uniq))",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "3"
        }
      ]
    },
    {
      "id": 9,
      "step": 9,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 분리된 단어들을 집합에 모아 중복을 제외한 고유 단어의 개수를 구해보세요.",
      "prompt_en": "[Fill Blank] Collect the split words into a unique collection to count distinct words.",
      "hint_ko": "빈 집합 생성식(set())과 집합 요소 추가 메서드(add)를 차례로 채우세요.",
      "hint_en": "Fill in the empty set constructor (set()) and the set element addition method (add) in order.",
      "templateCode": "words = \"go py go js py\".split()\ns = §§§§§§\nfor w in words:\n    s.§§§§(w)\nprint(len(s))",
      "targetCode": "words = \"go py go js py\".split()\ns = set()\nfor w in words:\n    s.add(w)\nprint(len(s))",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "3"
        }
      ]
    },
    {
      "id": 10,
      "step": 10,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 빈 집합을 만들어 두 숫자를 추가한 뒤 원소 개수를 구하도록 초기화 코드를 수정해보세요.",
      "prompt_en": "[Fix Bug] Fix the initialization so the variable starts as an empty set before adding elements.",
      "hint_ko": "비어 있는 집합을 생성할 때는 set() 함수를 호출해야 합니다.",
      "hint_en": "Replace {} with the empty set constructor call on line 1.",
      "templateCode": "s = int()\ns.add(10)\ns.add(20)\nprint(len(s))",
      "targetCode": "s = set()\ns.add(10)\ns.add(20)\nprint(len(s))",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "2"
        }
      ]
    },
    {
      "id": 11,
      "step": 11,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 집합에 숫자 3을 추가한 뒤 원소 개수와 합계를 출력하도록 잘못된 메서드 호출을 수정해보세요.",
      "prompt_en": "[Fix Bug] Fix the method call used to insert 3 into the set so its length and sum are printed.",
      "hint_ko": "집합(set)에 단일 요소를 추가할 때는 .add() 메서드를 사용합니다.",
      "hint_en": "Replace the list method with the method used to add an element to a set.",
      "templateCode": "s = {1, 2}\ns.put(3)\nprint(len(s), sum(s))",
      "targetCode": "s = {1, 2}\ns.add(3)\nprint(len(s), sum(s))",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "3 6"
        }
      ]
    },
    {
      "id": 12,
      "step": 12,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 위 리스트의 중복을 집합으로 제거한 뒤 고유한 원소의 개수를 바로 출력하는 한 줄을 작성해보세요.",
      "prompt_en": "[Complete Line] Write the line that removes duplicates from the list above and prints the count of unique elements.",
      "hint_ko": "nums를 집합으로 감싸고 다시 길이 함수와 출력 함수로 감싸 한 줄로 작성하세요.",
      "hint_en": "Wrap nums in set(), pass that to len(), and print the result.",
      "templateCode": "nums = [4, 2, 4, 7, 2]\n§§§§§§§§§§§§§§§§§§§§§§",
      "targetCode": "nums = [4, 2, 4, 7, 2]\nprint(len(set(nums)))",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "3"
        }
      ]
    },
    {
      "id": 13,
      "step": 13,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 위에서 만든 빈 집합에 아래 출력문에서 검사하는 문자열을 원소로 추가하는 한 줄을 작성해보세요.",
      "prompt_en": "[Complete Line] Write the line that inserts the string checked on the last line into the set above.",
      "hint_ko": "집합 변수 visited 뒤에 요소 추가 메서드를 호출하고 인자로 \"home\"을 넣으세요.",
      "hint_en": "Call the element addition method on visited with \"home\" as the argument.",
      "templateCode": "visited = set()\n§§§§§§§§§§§§§§§§§§§§\nprint(\"home\" in visited)",
      "targetCode": "visited = set()\nvisited.add(\"home\")\nprint(\"home\" in visited)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "True"
        }
      ]
    },
    {
      "id": 14,
      "step": 14,
      "type": "quiz",
      "kind": "predict_output",
      "prompt_ko": "[출력 결과 예측] 중복된 숫자를 집합에 순서대로 추가했을 때 출력될 길이와 합계를 선택해보세요.",
      "prompt_en": "[Predict Output] Select the length and sum of set s after adding the numbers in the list.",
      "hint_ko": "이미 집합에 들어 있는 숫자는 다시 추가되지 않으므로 고유한 숫자들만 더해집니다.",
      "hint_en": "Duplicate numbers are ignored when added to a set, so only distinct values contribute to len() and sum().",
      "targetCode": "s = set()\nfor x in [10, 20, 10, 30, 20]:\n    s.add(x)\nprint(len(s), sum(s))",
      "choices": [
        "3 60",
        "5 90",
        "3 90",
        "5 60"
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "3 60"
        }
      ]
    },
    {
      "id": 15,
      "step": 15,
      "type": "quiz",
      "kind": "predict_output",
      "prompt_ko": "[출력 결과 예측] 금지 문자 집합과 문자열 순회가 결합된 다음 코드의 실행 결과를 예측해보세요.",
      "prompt_en": "[Predict Output] Predict the output when filtering characters of \"banana\" against set bans.",
      "hint_ko": "집합 bans의 크기와, \"banana\"의 여섯 글자 중 \"a\"와 \"b\"가 아닌 글자가 몇 번 나오는지 세어보세요.",
      "hint_en": "Find the size of bans and count how many characters in \"banana\" are neither \"a\" nor \"b\".",
      "targetCode": "bans = set(\"ab\")\ncnt = 0\nfor ch in \"banana\":\n    if ch not in bans:\n        cnt += 1\nprint(len(bans), cnt)",
      "choices": [
        "2 2",
        "2 1",
        "3 2",
        "2 4"
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "2 2"
        }
      ]
    }
  ]
};
