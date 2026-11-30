import { PracticeRound } from '@/lib/practiceTypes';

export const PYTHON_LEVEL_55: PracticeRound = {
  "id": "py-basic-r55",
  "language": "python",
  "trackId": "python",
  "moduleId": "py-basic",
  "roundNumber": 55,
  "title_ko": "문자열을 쪼개어 리스트로 만드는 .split()과 분리된 리스트 활용",
  "title_en": "Splitting Strings into Lists with .split()",
  "description_ko": ".split()과 구분자 지정 .split(\",\")으로 문자열을 쪼개어 리스트로 만들고, 섹션 5에서 배운 리스트 인덱싱·순회·메서드와 결합합니다.",
  "description_en": "Split strings into lists using .split() and .split(\",\"), and combine them with list indexing, loops, and methods.",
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
    "iter",
    "method"
  ],
  "questions": [
    {
      "id": 1,
      "step": 1,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 공백으로 이어진 문자열을 단어 리스트로 쪼개고 리스트와 요소 개수를 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Assemble the code that splits s by whitespace into a list and prints the list and its length.",
      "hint_ko": "인자 없이 .split()을 호출하면 공백을 기준으로 단어들을 나누어 리스트로 반환합니다.",
      "hint_en": "Calling .split() with no arguments splits on whitespace and returns a list of strings.",
      "targetCode": "s = \"red green blue\"\nwords = s.split()\nprint(words, len(words))",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "['red', 'green', 'blue'] 3"
        }
      ]
    },
    {
      "id": 2,
      "step": 2,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 한 줄로 입력된 문장을 공백 기준으로 쪼개어 첫 단어와 전체 단어 수를 출력해보세요.",
      "prompt_en": "[Fill Blank] Split the input line by whitespace into words and print the first word and total count.",
      "hint_ko": "문자열을 쪼개어 리스트로 만드는 메서드를 호출하세요.",
      "hint_en": "Call the method that splits a string into a list.",
      "templateCode": "words = input().§§§§§§()\nprint(f\"First:{words[0]}/Count:{len(words)}\")",
      "targetCode": "words = input().split()\nprint(f\"First:{words[0]}/Count:{len(words)}\")",
      "testCases": [
        {
          "id": 1,
          "input": "py js go",
          "expectedOutput": "First:py/Count:3"
        }
      ]
    },
    {
      "id": 3,
      "step": 3,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 날짜 문자열을 하이픈 기준으로 쪼개어 첫 요소와 마지막 요소를 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Assemble the code that splits the date string by hyphens and prints the first and last elements.",
      "hint_ko": ".split(\"-\")처럼 구분자를 지정하면 해당 기호를 기준으로 잘라 리스트를 만듭니다.",
      "hint_en": "Passing a delimiter like \"-\" splits the string wherever that character appears.",
      "targetCode": "s = \"2026-11-17\"\nparts = s.split(\"-\")\nprint(parts[0], parts[-1])",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "2026 17"
        }
      ]
    },
    {
      "id": 4,
      "step": 4,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 쉼표로 구분된 과일 문자열을 리스트로 쪼개어 두 번째 과일을 출력해보세요.",
      "prompt_en": "[Fill Blank] Complete the delimiter argument to split csv and print the second item.",
      "hint_ko": "split() 괄호 안에 기준이 되는 콤마 문자열을 따옴표로 감싸 적으세요.",
      "hint_en": "Put the comma string literal \",\" inside the parentheses of split().",
      "templateCode": "csv = \"apple,banana,melon\"\nitems = csv.split(§§§§)\nprint(items[1])",
      "targetCode": "csv = \"apple,banana,melon\"\nitems = csv.split(\",\")\nprint(items[1])",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "banana"
        }
      ]
    },
    {
      "id": 5,
      "step": 5,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 쉼표로 구분된 숫자 문자열을 쪼개어 순회하며 정수 총합을 구해 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Assemble the code that splits the comma-separated numbers, converts each to an integer, and prints their sum.",
      "hint_ko": ".split()의 결과는 문자열 리스트이므로 산술 덧셈을 하려면 각 요소를 int()로 변환해야 합니다.",
      "hint_en": "Because .split() returns strings, convert each piece with int(x) before adding.",
      "targetCode": "s = \"10,20,30\"\ntotal = 0\nfor x in s.split(\",\"):\n    total += int(x)\nprint(f\"Sum:{total}\")",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "Sum:60"
        }
      ]
    },
    {
      "id": 6,
      "step": 6,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 공백으로 구분된 입력 숫자들을 쪼개어 순회하며 짝수만 리스트에 담아 출력해보세요.",
      "prompt_en": "[Fill Blank] Split the input line by whitespace and collect only the even integers into evens.",
      "hint_ko": "입력 문자열을 공백 기준 리스트로 나누는 메서드 호출을 완성하세요.",
      "hint_en": "Complete the method call that splits input() by spaces.",
      "templateCode": "evens = []\nfor s in input().§§§§§§§§:\n    n = int(s)\n    if n % 2 == 0:\n        evens.append(n)\nprint(evens)",
      "targetCode": "evens = []\nfor s in input().split():\n    n = int(s)\n    if n % 2 == 0:\n        evens.append(n)\nprint(evens)",
      "testCases": [
        {
          "id": 1,
          "input": "3 8 5 12",
          "expectedOutput": "[8, 12]"
        }
      ]
    },
    {
      "id": 7,
      "step": 7,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 문자열의 양끝 공백을 제거하고 콜론 기준으로 분리한 뒤 마지막 요소를 꺼내 남은 리스트와 함께 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Assemble the code that trims and splits raw by colons, then removes the last item and prints it with the remaining list.",
      "hint_ko": ".split()이 반환한 리스트에도 .pop()이나 .append() 같은 리스트 메서드를 그대로 쓸 수 있습니다.",
      "hint_en": "The list returned by .split() supports all list methods such as .pop() and .append().",
      "targetCode": "raw = \" A:B:C \"\nparts = raw.strip().split(\":\")\nlast = parts.pop()\nprint(f\"{last}/{parts}\")",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "C/['A', 'B']"
        }
      ]
    },
    {
      "id": 8,
      "step": 8,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 입력 문자열을 등호 기호 기준으로 쪼개어 두 변수에 나누어 담고 출력해보세요.",
      "prompt_en": "[Fill Blank] Split line on the equals sign into k and v and print them.",
      "hint_ko": "등호(\"=\")를 구분자로 전달해 문자열을 두 조각으로 나누는 호출식을 적으세요.",
      "hint_en": "Call split(\"=\") to divide the string on the equals sign.",
      "templateCode": "line = input().strip()\nk, v = line.§§§§§§§§§§§\nprint(f\"{k}->{v}\")",
      "targetCode": "line = input().strip()\nk, v = line.split(\"=\")\nprint(f\"{k}->{v}\")",
      "testCases": [
        {
          "id": 1,
          "input": "mode=fast",
          "expectedOutput": "mode->fast"
        }
      ]
    },
    {
      "id": 9,
      "step": 9,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 쉼표로 연결된 점수 문자열을 분리해 첫 번째 점수와 마지막 점수의 합을 출력해보세요.",
      "prompt_en": "[Fill Blank] Complete the code to separate the comma-delimited scores and print the sum of the first and last scores.",
      "hint_ko": "문자열 분리 메서드(split)와 첫 번째 요소를 가리키는 인덱스(0)를 차례로 채우세요.",
      "hint_en": "Fill in the string separation method (split) and the first-element index (0) in order.",
      "templateCode": "raw = input().strip()\npts = raw.§§§§§§(\",\")\ntotal = int(pts[§§]) + int(pts[-1])\nprint(f\"Ends:{total}\")",
      "targetCode": "raw = input().strip()\npts = raw.split(\",\")\ntotal = int(pts[0]) + int(pts[-1])\nprint(f\"Ends:{total}\")",
      "testCases": [
        {
          "id": 1,
          "input": "10,20,30",
          "expectedOutput": "Ends:40"
        }
      ]
    },
    {
      "id": 10,
      "step": 10,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 쉼표로 구분된 숫자 문자열을 분리해 요소 개수와 첫 요소를 출력하도록 버그를 수정해보세요.",
      "prompt_en": "[Fix Bug] Fix the delimiter bug so the comma-separated numbers are split and their count and first element are printed.",
      "hint_ko": "콤마로 이어진 문자열을 나눌 때는 괄호 안에 \",\"를 지정해야 합니다.",
      "hint_en": "Specify \",\" inside .split(\",\") when the string is comma-separated.",
      "templateCode": "s = \"10,20,30\"\nparts = s.split(\".\")\nprint(len(parts), parts[0])",
      "targetCode": "s = \"10,20,30\"\nparts = s.split(\",\")\nprint(len(parts), parts[0])",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "3 10"
        }
      ]
    },
    {
      "id": 11,
      "step": 11,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 하이픈으로 연결된 입력 문자열을 두 변수로 분리해 콜론 형식으로 출력하도록 버그를 수정해보세요.",
      "prompt_en": "[Fix Bug] Fix the delimiter argument so the hyphen-separated input unpacks into tag and code.",
      "hint_ko": "입력 데이터의 실제 구분 기호에 맞춰 .split()의 인자를 고치세요.",
      "hint_en": "Match the delimiter string in .split() to the \"-\" used in the input.",
      "templateCode": "raw = input().strip()\ntag, code = raw.split(\":\")\nprint(f\"{tag}:{code}\")",
      "targetCode": "raw = input().strip()\ntag, code = raw.split(\"-\")\nprint(f\"{tag}:{code}\")",
      "testCases": [
        {
          "id": 1,
          "input": "KR-101",
          "expectedOutput": "KR:101"
        }
      ]
    },
    {
      "id": 12,
      "step": 12,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 경로 문자열 s를 슬래시 기준으로 쪼개어 리스트 parts에 저장하는 한 줄을 완성해보세요.",
      "prompt_en": "[Complete Line] Complete the line that splits s by slashes and assigns the list to parts.",
      "hint_ko": "s에 구분자 \"/\"를 넣은 분리 메서드를 호출해 parts에 대입하세요.",
      "hint_en": "Write parts = s.split(\"/\") on the second line.",
      "templateCode": "s = \"usr/local/bin\"\n§§§§§§§§§§§§§§§§§§§§§\nprint(parts[-1], len(parts))",
      "targetCode": "s = \"usr/local/bin\"\nparts = s.split(\"/\")\nprint(parts[-1], len(parts))",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "bin 3"
        }
      ]
    },
    {
      "id": 13,
      "step": 13,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 분리된 각 숫자 문자열 s를 정수로 변환해 리스트 nums에 추가하는 한 줄을 완성해보세요.",
      "prompt_en": "[Complete Line] Complete the indented line that converts each token to an integer and adds it to nums.",
      "hint_ko": "nums의 추가 메서드 안에 정수 변환 식을 넣어 작성하세요.",
      "hint_en": "Write nums.append(int(s)) inside the for loop.",
      "templateCode": "nums = []\nfor s in input().split():\n    §§§§§§§§§§§§§§§§§§§§\nprint(nums)",
      "targetCode": "nums = []\nfor s in input().split():\n    nums.append(int(s))\nprint(nums)",
      "testCases": [
        {
          "id": 1,
          "input": "4 8 12",
          "expectedOutput": "[4, 8, 12]"
        }
      ]
    },
    {
      "id": 14,
      "step": 14,
      "type": "quiz",
      "kind": "predict_output",
      "prompt_ko": "[출력 결과 예측] 다음 문자열 분리로 만들어진 리스트의 길이, 인덱싱, 슬라이싱 결과를 예측해보세요.",
      "prompt_en": "[Predict Output] Select the exact output printed when the following Python code runs.",
      "hint_ko": "하이픈으로 쪼개진 4개의 요소 중 마지막 요소와 앞 2개 슬라이싱 리스트를 확인하세요.",
      "hint_en": "Check the count of split parts, the last element, and the first two elements.",
      "targetCode": "parts = \"A-B-C-D\".split(\"-\")\nprint(f\"{len(parts)}:{parts[-1]}:{parts[:2]}\")",
      "choices": [
        "4:D:['A', 'B']",
        "4:D:AB",
        "3:D:['A', 'B']",
        "4:C:['A', 'B']"
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "4:D:['A', 'B']"
        }
      ]
    },
    {
      "id": 15,
      "step": 15,
      "type": "quiz",
      "kind": "predict_output",
      "prompt_ko": "[출력 결과 예측] 다음 문자열 정제·분리와 리스트 중복 제거 순회 코드의 실행 결과를 예측해보세요.",
      "prompt_en": "[Predict Output] Select the exact output printed when the following Python code runs.",
      "hint_ko": "콤마가 공백으로 바뀐 뒤 쪼개진 숫자들 중 0은 건너뛰고 중복 없이 모았을 때의 리스트 크기와 합계를 구해보세요.",
      "hint_en": "After replacing commas and splitting, skip 0 and collect unique numbers into seen.",
      "targetCode": "raw = \" 2, 5, 0, 4, 5 \".strip().replace(\",\", \" \")\nseen = [2]\ntotal = 0\nfor s in raw.split():\n    n = int(s)\n    if n == 0:\n        continue\n    if n not in seen:\n        seen.append(n)\n        total += n\nprint(f\"{len(seen)}:{total}\")",
      "choices": [
        "3:9",
        "4:14",
        "3:11",
        "4:16"
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "3:9"
        }
      ]
    }
  ]
};
