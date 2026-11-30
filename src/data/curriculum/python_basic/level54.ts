import { PracticeRound } from '@/lib/practiceTypes';

export const PYTHON_LEVEL_54: PracticeRound = {
  "id": "py-basic-r54",
  "language": "python",
  "trackId": "python",
  "moduleId": "py-basic",
  "roundNumber": 54,
  "title_ko": "문자열 공백 제거(.strip())와 특정 글자 치환(.replace())",
  "title_en": "String Trimming (.strip()) & Replacement (.replace())",
  "description_ko": ".strip()으로 문자열 양끝의 불필요한 공백을 제거하고, .replace()로 특정 글자나 기호를 치환·제거하는 법을 익힙니다.",
  "description_en": "Remove leading and trailing whitespace with .strip() and substitute substrings with .replace().",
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
      "prompt_ko": "[블록 조립] 문자열 양쪽 끝의 불필요한 공백을 제거해 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Assemble the code that removes leading and trailing whitespace from raw and prints it.",
      "hint_ko": ".strip()은 문자열 앞뒤의 공백과 줄바꿈을 깔끔하게 잘라낸 새 문자열을 반환합니다.",
      "hint_en": ".strip() returns a new string with leading and trailing whitespace removed.",
      "targetCode": "raw = \" Python \"\nclean = raw.strip()\nprint(clean)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "Python"
        }
      ]
    },
    {
      "id": 2,
      "step": 2,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 입력값 양끝의 공백을 제거해 변수에 저장하고 이름과 글자 수를 출력해보세요.",
      "prompt_en": "[Fill Blank] Trim outer whitespace from the input into name and print its value and length.",
      "hint_ko": "문자열 양끝 공백을 다듬는 메서드를 호출하세요.",
      "hint_en": "Call the string method that trims leading and trailing whitespace.",
      "templateCode": "name = input().§§§§§§()\nprint(f\"{name}:{len(name)}\")",
      "targetCode": "name = input().strip()\nprint(f\"{name}:{len(name)}\")",
      "testCases": [
        {
          "id": 1,
          "input": "  Kim  ",
          "expectedOutput": "Kim:3"
        }
      ]
    },
    {
      "id": 3,
      "step": 3,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 날짜 문자열의 모든 하이픈을 슬래시로 바꾸어 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Assemble the code that replaces all hyphens with slashes in date and prints the result.",
      "hint_ko": ".replace(찾을글자, 바꿀글자)는 문자열 안의 모든 일치 구간을 새 글자로 바꾼 문자열을 돌려줍니다.",
      "hint_en": ".replace(old, new) returns a new string with all occurrences of old replaced by new.",
      "targetCode": "date = \"2026-11-17\"\nprint(date.replace(\"-\", \"/\"))",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "2026/11/17"
        }
      ]
    },
    {
      "id": 4,
      "step": 4,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 문장 안의 기존 단어 하나를 다른 단어로 바꾸어 출력해보세요.",
      "prompt_en": "[Fill Blank] Complete the method call to substitute the target word in msg and print the result.",
      "hint_ko": "특정 부분 문자열을 다른 문자열로 바꾸는 메서드를 적으세요.",
      "hint_en": "Write the string method that substitutes substrings.",
      "templateCode": "msg = \"Hello Java\"\nprint(msg.§§§§§§§§(\"Java\", \"Python\"))",
      "targetCode": "msg = \"Hello Java\"\nprint(msg.replace(\"Java\", \"Python\"))",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "Hello Python"
        }
      ]
    },
    {
      "id": 5,
      "step": 5,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 가격 문자열에서 쉼표를 제거한 뒤 정수로 변환해 500을 더한 값을 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Assemble the code that removes commas from price, converts it to an integer, and adds 500.",
      "hint_ko": "바꿀 글자 자리에 빈 문자열(\"\")을 넣으면 특정 기호를 말끔히 지울 수 있습니다.",
      "hint_en": "Replacing a character with an empty string \"\" deletes that character.",
      "targetCode": "price = \"12,500\"\nclean = price.replace(\",\", \"\")\nprint(int(clean) + 500)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "13000"
        }
      ]
    },
    {
      "id": 6,
      "step": 6,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 입력 문자열 안의 모든 중간 공백을 제거해 출력해보세요.",
      "prompt_en": "[Fill Blank] Remove all spaces inside code by replacing them with an empty string.",
      "hint_ko": "두 번째 인자로 아무 글자도 없는 빈 문자열을 전달하세요.",
      "hint_en": "Pass an empty string literal as the second argument.",
      "templateCode": "code = input()\nres = code.replace(\" \", §§§)\nprint(res)",
      "targetCode": "code = input()\nres = code.replace(\" \", \"\")\nprint(res)",
      "testCases": [
        {
          "id": 1,
          "input": "A B C",
          "expectedOutput": "ABC"
        }
      ]
    },
    {
      "id": 7,
      "step": 7,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 문자열의 양끝 공백과 쉼표를 차례로 제거한 뒤 정수로 변환해 100을 더한 값을 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Assemble the code that trims outer whitespace and removes commas from raw, then converts to an integer and adds 100.",
      "hint_ko": "문자열 메서드는 새 문자열을 반환하므로 점(.)을 찍어 다음 메서드를 이어서 호출할 수 있습니다.",
      "hint_en": "Because string methods return new strings, you can chain them with a dot.",
      "targetCode": "raw = \" 1,900 \"\nclean = raw.strip().replace(\",\", \"\")\nprint(int(clean) + 100)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "2000"
        }
      ]
    },
    {
      "id": 8,
      "step": 8,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 입력 문자열의 양끝 공백을 제거한 뒤 하이픈을 콜론으로 바꾸어 출력해보세요.",
      "prompt_en": "[Fill Blank] Trim outer whitespace from raw before replacing hyphens with colons.",
      "hint_ko": "양끝 공백을 제거하는 메서드 호출을 점(.) 앞에 완성하세요.",
      "hint_en": "Complete the whitespace-trimming method call before the second dot.",
      "templateCode": "raw = input()\ns = raw.§§§§§§§§.replace(\"-\", \":\")\nprint(s)",
      "targetCode": "raw = input()\ns = raw.strip().replace(\"-\", \":\")\nprint(s)",
      "testCases": [
        {
          "id": 1,
          "input": "  010-1234  ",
          "expectedOutput": "010:1234"
        }
      ]
    },
    {
      "id": 9,
      "step": 9,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 양끝 공백과 화폐 기호를 제거한 숫자 문자열을 정수로 바꾸어 2배 값을 출력해보세요.",
      "prompt_en": "[Fill Blank] Complete the method call to remove the currency symbol after trimming whitespace, then print twice the integer value.",
      "hint_ko": "특정 문자를 다른 문자열로 치환하는 메서드 이름(replace)을 채우세요.",
      "hint_en": "Fill in the substring substitution method name (replace).",
      "templateCode": "raw = input()\nclean = raw.strip().§§§§§§§§(\"$\", \"\")\nprint(int(clean) * 2)",
      "targetCode": "raw = input()\nclean = raw.strip().replace(\"$\", \"\")\nprint(int(clean) * 2)",
      "testCases": [
        {
          "id": 1,
          "input": "  $150  ",
          "expectedOutput": "300"
        }
      ]
    },
    {
      "id": 10,
      "step": 10,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 전화번호 문자열에서 하이픈을 모두 제거해 출력하도록 코드의 버그를 수정해보세요.",
      "prompt_en": "[Fix Bug] Fix the method call so all hyphens are removed from s and printed.",
      "hint_ko": "문자열 안의 특정 글자를 다른 글자로 바꿀 때는 replace 메서드를 사용합니다.",
      "hint_en": "Reassign s = s.replace(\"-\", \"\") because strings are immutable.",
      "templateCode": "s = \"010-1234-5678\"\ns = s.removes(\"-\", \"\")\nprint(s)",
      "targetCode": "s = \"010-1234-5678\"\ns = s.replace(\"-\", \"\")\nprint(s)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "01012345678"
        }
      ]
    },
    {
      "id": 11,
      "step": 11,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 입력 문자열의 하이픈을 콜론으로 바꾸어 출력하도록 인자 순서를 수정해보세요.",
      "prompt_en": "[Fix Bug] Fix the argument order so hyphens are replaced with colons.",
      "hint_ko": "첫 번째 인자에는 기존에 들어 있는 문자(\"-\")를, 두 번째 인자에는 새로 바꿀 문자(\":\")를 넣으세요.",
      "hint_en": "Pass the existing target \"-\" first and the new replacement \":\" second.",
      "templateCode": "s = input().strip()\ns = s.replace(\":\", \"-\")\nprint(s)",
      "targetCode": "s = input().strip()\ns = s.replace(\"-\", \":\")\nprint(s)",
      "testCases": [
        {
          "id": 1,
          "input": "010-1234",
          "expectedOutput": "010:1234"
        }
      ]
    },
    {
      "id": 12,
      "step": 12,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 문자열 raw의 양끝 공백을 제거해 clean에 저장하는 한 줄을 완성해보세요.",
      "prompt_en": "[Complete Line] Complete the line that trims outer whitespace from raw and stores it in clean.",
      "hint_ko": "raw에 공백 제거 메서드를 호출한 결과를 clean 변수에 대입하세요.",
      "hint_en": "Assign raw.strip() to the variable clean.",
      "templateCode": "raw = \" Hello \"\n§§§§§§§§§§§§§§§§§§§§\nprint(f\"{clean} ({len(clean)})\")",
      "targetCode": "raw = \" Hello \"\nclean = raw.strip()\nprint(f\"{clean} ({len(clean)})\")",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "Hello (5)"
        }
      ]
    },
    {
      "id": 13,
      "step": 13,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 문자열 s에서 모든 별표 기호를 제거한 결과를 s에 다시 저장하는 한 줄을 완성해보세요.",
      "prompt_en": "[Complete Line] Complete the line that removes all asterisk characters from s and reassigns the result to s.",
      "hint_ko": "s.replace(\"*\", \"\") 결과를 다시 s에 대입하세요.",
      "hint_en": "Write s = s.replace(\"*\", \"\") on the second line.",
      "templateCode": "s = \"*P*y*t*h*o*n*\"\n§§§§§§§§§§§§§§§§§§§§§§§\nprint(s)",
      "targetCode": "s = \"*P*y*t*h*o*n*\"\ns = s.replace(\"*\", \"\")\nprint(s)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "Python"
        }
      ]
    },
    {
      "id": 14,
      "step": 14,
      "type": "quiz",
      "kind": "predict_output",
      "prompt_ko": "[출력 결과 예측] 다음 문자열 공백 제거와 문자 치환, 길이 측정이 결합된 코드의 실행 결과를 예측해보세요.",
      "prompt_en": "[Predict Output] Select the exact output printed when the following Python code runs.",
      "hint_ko": "양끝 공백은 사라지고 문자열 안쪽의 하이픈이 삭제된 뒤의 문자열과 글자 수를 확인하세요.",
      "hint_en": "Outer spaces are stripped, then \"-\" becomes \"\"; check the resulting text and its length.",
      "targetCode": "raw = \"  A-B-C  \"\ns = raw.strip().replace(\"-\", \"\")\nprint(f\"{s}:{len(s)}\")",
      "choices": [
        "ABC:3",
        "A B C:5",
        "ABC:7",
        "  ABC  :7"
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "ABC:3"
        }
      ]
    },
    {
      "id": 15,
      "step": 15,
      "type": "quiz",
      "kind": "predict_output",
      "prompt_ko": "[출력 결과 예측] 다음 문자열 리스트를 순회하며 정제 후 정수로 합산하는 코드의 실행 결과를 예측해보세요.",
      "prompt_en": "[Predict Output] Select the exact output printed when the following Python code runs.",
      "hint_ko": "각 문자열에서 공백과 \"G\"를 제거한 뒤 정수로 바꾸어 리스트에 모았을 때의 리스트와 총합을 구해보세요.",
      "hint_en": "Trim spaces and remove \"G\" from each item, convert to int, and check the list and its sum.",
      "targetCode": "items = [\" 10G \", \"25G\", \" 5G\"]\nnums = []\nfor s in items:\n    n = int(s.strip().replace(\"G\", \"\"))\n    nums.append(n)\nprint(f\"{nums} => {sum(nums)}\")",
      "choices": [
        "[10, 25, 5] => 40",
        "['10', '25', '5'] => 40",
        "[10, 25, 5] => 10255",
        "[10, 25] => 35"
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "[10, 25, 5] => 40"
        }
      ]
    }
  ]
};
