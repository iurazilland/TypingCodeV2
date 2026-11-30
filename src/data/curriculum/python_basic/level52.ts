import { PracticeRound } from '@/lib/practiceTypes';

export const PYTHON_LEVEL_52: PracticeRound = {
  "id": "py-basic-r52",
  "language": "python",
  "trackId": "python",
  "moduleId": "py-basic",
  "roundNumber": 52,
  "title_ko": "문자열 포함 연산자(in, not in)와 for ch in s: 한 글자씩 순회",
  "title_en": "String Membership (in, not in) & for ch in s: Iteration",
  "description_ko": "in과 not in으로 부분 문자열 포함 여부를 검사하고, for ch in s:로 문자열을 한 글자씩 순회하며 조건에 맞는 글자를 세거나 모으는 법을 익힙니다.",
  "description_en": "Check substring membership with in and not in, and iterate character by character with for ch in s:.",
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
      "prompt_ko": "[블록 조립] 문자열 안에 특정 부분 문자열이 포함되어 있는지와 특정 기호가 없는지를 차례로 확인해 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Assemble the code that checks whether a substring is present and a symbol is absent in text.",
      "hint_ko": "문자열에서의 in은 한 글자뿐 아니라 연속된 부분 문자열(\"Py\")의 포함 여부도 검사할 수 있습니다.",
      "hint_en": "On strings, in checks for both single characters and contiguous substrings.",
      "targetCode": "text = \"Python3\"\nprint(\"Py\" in text)\nprint(\"@\" not in text)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "True\nTrue"
        }
      ]
    },
    {
      "id": 2,
      "step": 2,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 입력받은 이메일 문자열에 공백이 포함되어 있지 않은지 확인해 결과를 출력해보세요.",
      "prompt_en": "[Fill Blank] Complete the expression to check whether a space is absent from email.",
      "hint_ko": "특정 문자가 들어 있지 않을 때 참이 되는 두 단어 연산자를 적으세요.",
      "hint_en": "Write the two-word operator that tests non-membership.",
      "templateCode": "email = input()\nprint(\" \" §§§§§§§ email)",
      "targetCode": "email = input()\nprint(\" \" not in email)",
      "testCases": [
        {
          "id": 1,
          "input": "a@b.com",
          "expectedOutput": "True"
        }
      ]
    },
    {
      "id": 3,
      "step": 3,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 문자열의 글자를 앞에서부터 한 글자씩 꺼내 하이픈으로 이어 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Assemble the loop that iterates through each character in word and prints them separated by hyphens.",
      "hint_ko": "리스트 순회와 똑같이 for ch in 문자열:로 적으면 앞에서부터 한 글자씩 ch에 대입됩니다.",
      "hint_en": "Writing for ch in word: assigns each character from left to right to ch.",
      "targetCode": "word = \"Code\"\nfor ch in word:\n    print(ch, end=\"-\")",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "C-o-d-e-"
        }
      ]
    },
    {
      "id": 4,
      "step": 4,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 입력 문자열 s의 각 글자를 순회하며 한 줄에 한 글자씩 출력해보세요.",
      "prompt_en": "[Fill Blank] Complete the loop header to print each character of s on its own line.",
      "hint_ko": "반복 변수 ch와 문자열 s 사이에 들어갈 순회 키워드를 적으세요.",
      "hint_en": "Write the iteration keyword between ch and s.",
      "templateCode": "s = input()\nfor ch §§§ s:\n    print(ch)",
      "targetCode": "s = input()\nfor ch in s:\n    print(ch)",
      "testCases": [
        {
          "id": 1,
          "input": "Hi",
          "expectedOutput": "H\ni"
        }
      ]
    },
    {
      "id": 5,
      "step": 5,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 소문자 단어를 한 글자씩 순회하며 모음의 총개수를 세어 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Assemble the code that counts how many characters in word are vowels and prints the count.",
      "hint_ko": "if ch in \"aeiou\": 조건을 쓰면 ch가 a, e, i, o, u 중 하나인지 한 번에 검사할 수 있습니다.",
      "hint_en": "if ch in \"aeiou\": checks whether ch matches any of the five vowels at once.",
      "targetCode": "word = \"education\"\ncnt = 0\nfor ch in word:\n    if ch in \"aeiou\":\n        cnt += 1\nprint(\"Vowels:\", cnt)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "Vowels: 5"
        }
      ]
    },
    {
      "id": 6,
      "step": 6,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 입력 문자열 s를 한 글자씩 순회하며 특정 소문자의 등장 횟수를 세어 출력해보세요.",
      "prompt_en": "[Fill Blank] Complete the code to count how many times the target letter appears in s.",
      "hint_ko": "조건이 참일 때마다 개수 변수 cnt를 1씩 늘리는 복합 대입 연산자를 적으세요.",
      "hint_en": "Use the compound addition operator to increment cnt by 1.",
      "templateCode": "s = input()\ncnt = 0\nfor ch in s:\n    if ch == \"a\":\n        cnt §§§ 1\nprint(cnt)",
      "targetCode": "s = input()\ncnt = 0\nfor ch in s:\n    if ch == \"a\":\n        cnt += 1\nprint(cnt)",
      "testCases": [
        {
          "id": 1,
          "input": "banana",
          "expectedOutput": "3"
        }
      ]
    },
    {
      "id": 7,
      "step": 7,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 문자열을 순회하며 구분 기호를 제외한 글자만 새 문자열과 리스트에 각각 모아 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Assemble the code that collects non-delimiter characters from raw into both a string and a list.",
      "hint_ko": "문자열에는 +=로 글자를 이어붙이고, 리스트에는 .append()로 글자 요소를 추가합니다.",
      "hint_en": "Use += to append characters to a string and .append() to add them to a list.",
      "targetCode": "raw = \"01-2/3\"\nclean = \"\"\narr = []\nfor ch in raw:\n    if ch not in \"-/\":\n        clean += ch\n        arr.append(ch)\nprint(clean, arr)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "0123 ['0', '1', '2', '3']"
        }
      ]
    },
    {
      "id": 8,
      "step": 8,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 문자열을 순회하다 특정 기호를 만나면 즉시 반복을 멈추고 그 전까지 모은 문자열과 길이를 출력해보세요.",
      "prompt_en": "[Fill Blank] Stop the loop immediately when the symbol is encountered and print the collected string and its length.",
      "hint_ko": "반복문을 즉시 탈출하는 제어 키워드를 채우세요.",
      "hint_en": "Fill in the keyword that exits the loop immediately.",
      "templateCode": "s = input()\ncmd = \"\"\nfor ch in s:\n    if ch == \"#\":\n        §§§§§§\n    cmd += ch\nprint(cmd, len(cmd))",
      "targetCode": "s = input()\ncmd = \"\"\nfor ch in s:\n    if ch == \"#\":\n        break\n    cmd += ch\nprint(cmd, len(cmd))",
      "testCases": [
        {
          "id": 1,
          "input": "run#1",
          "expectedOutput": "run 3"
        }
      ]
    },
    {
      "id": 9,
      "step": 9,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 입력 문자열을 한 글자씩 순회하며 숫자 글자들만 골라 그 총합을 구해 출력해보세요.",
      "prompt_en": "[Fill Blank] Complete the code to iterate through s and sum only the digit characters.",
      "hint_ko": "문자열 순회 키워드(in)와 부분 문자열 포함 검사 연산자(in)를 순서대로 채워보세요.",
      "hint_en": "Fill in the string iteration keyword (in) and the substring membership operator (in) in order.",
      "templateCode": "s = input()\ntotal = 0\nfor ch §§§ s:\n    if ch §§§ \"0123456789\":\n        total += int(ch)\nprint(total)",
      "targetCode": "s = input()\ntotal = 0\nfor ch in s:\n    if ch in \"0123456789\":\n        total += int(ch)\nprint(total)",
      "testCases": [
        {
          "id": 1,
          "input": "a2b5c3",
          "expectedOutput": "10"
        }
      ]
    },
    {
      "id": 10,
      "step": 10,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 입력 문자열 code에 금지 문자가 포함되어 있지 않을 때 통과 문구를 출력하도록 버그를 수정해보세요.",
      "prompt_en": "[Fix Bug] Fix the condition so the pass message prints when the forbidden character is absent from code.",
      "hint_ko": "특정 문자가 포함되어 있지 않은지 검사할 때는 not in 연산자를 사용합니다.",
      "hint_en": "Use the non-membership operator so the first branch runs when \"X\" is absent.",
      "templateCode": "code = input()\nif \"X\" and in code:\n    print(\"Pass\")\nelse:\n    print(\"Fail\")",
      "targetCode": "code = input()\nif \"X\" not in code:\n    print(\"Pass\")\nelse:\n    print(\"Fail\")",
      "testCases": [
        {
          "id": 1,
          "input": "AB12",
          "expectedOutput": "Pass"
        }
      ]
    },
    {
      "id": 11,
      "step": 11,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 입력 문자열에서 밑줄 기호만 건너뛰고 나머지 글자를 이어붙여 출력하도록 잘못된 제어문을 수정해보세요.",
      "prompt_en": "[Fix Bug] Fix the invalid loop control keyword so underscores are skipped and the remaining characters are printed.",
      "hint_ko": "현재 글자만 건너뛰어 다음 반복 차례로 넘어가는 키워드는 continue입니다.",
      "hint_en": "Use the keyword that skips to the next iteration instead of exiting the loop.",
      "templateCode": "s = input()\nout = \"\"\nfor ch in s:\n    if ch == \"_\":\n        nextchar\n    out += ch\nprint(out)",
      "targetCode": "s = input()\nout = \"\"\nfor ch in s:\n    if ch == \"_\":\n        continue\n    out += ch\nprint(out)",
      "testCases": [
        {
          "id": 1,
          "input": "a_b_c",
          "expectedOutput": "abc"
        }
      ]
    },
    {
      "id": 12,
      "step": 12,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 입력 이메일 문자열에 두 필수 기호가 모두 포함되어 있는지 판별해 출력하는 한 줄을 완성해보세요.",
      "prompt_en": "[Complete Line] Complete the line that prints whether both required symbols are present in mail.",
      "hint_ko": "print() 안에 두 개의 포함 검사식을 and로 연결해 작성하세요.",
      "hint_en": "Join the two in checks with and inside print().",
      "templateCode": "mail = input()\n§§§§§§§§§§§§§§§§§§§§§§§§§§§§§§§§§§§",
      "targetCode": "mail = input()\nprint(\"@\" in mail and \".\" in mail)",
      "testCases": [
        {
          "id": 1,
          "input": "user@site.com",
          "expectedOutput": "True"
        }
      ]
    },
    {
      "id": 13,
      "step": 13,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 숫자가 아닌 글자를 결과 문자열 res 뒤에 누적해 이어붙이는 한 줄을 완성해보세요.",
      "prompt_en": "[Complete Line] Complete the indented line that appends each non-digit character onto res.",
      "hint_ko": "문자열 복합 덧셈 연산자를 사용해 res에 ch를 이어붙이세요.",
      "hint_en": "Use += to concatenate ch onto res.",
      "templateCode": "s = input()\nres = \"\"\nfor ch in s:\n    if ch not in \"0123456789\":\n        §§§§§§§§§§\nprint(res)",
      "targetCode": "s = input()\nres = \"\"\nfor ch in s:\n    if ch not in \"0123456789\":\n        res += ch\nprint(res)",
      "testCases": [
        {
          "id": 1,
          "input": "P1y2t3h4o5n",
          "expectedOutput": "Python"
        }
      ]
    },
    {
      "id": 14,
      "step": 14,
      "type": "quiz",
      "kind": "predict_output",
      "prompt_ko": "[출력 결과 예측] 다음 문자열 슬라이싱과 순회 흐름 제어 코드의 실행 결과를 예측해보세요.",
      "prompt_en": "[Predict Output] Select the exact output printed when the following Python code runs.",
      "hint_ko": "2번 인덱스부터 순회를 시작해 숫자 글자는 건너뛰고 \"#\"에서 멈췄을 때 모인 문자열과 길이를 확인하세요.",
      "hint_en": "Start from index 2, skip digits in \"123\", stop at \"#\", and check res and len(res).",
      "targetCode": "s = \"P-a1b2#c3\"\nres = \"\"\nfor ch in s[2:]:\n    if ch in \"123\":\n        continue\n    if ch == \"#\":\n        break\n    res += ch\nprint(res, len(res), sep=\":\")",
      "choices": [
        "ab:2",
        "P-ab:4",
        "abc:3",
        "a1b2:4"
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "ab:2"
        }
      ]
    },
    {
      "id": 15,
      "step": 15,
      "type": "quiz",
      "kind": "predict_output",
      "prompt_ko": "[출력 결과 예측] 다음 문자열 순회와 리스트 중복 제거 수집 코드의 실행 결과를 예측해보세요.",
      "prompt_en": "[Predict Output] Select the exact output printed when the following Python code runs.",
      "hint_ko": "\"banana\"를 한 글자씩 순회하며 리스트에 아직 없는 글자만 추가했을 때의 리스트와 길이를 구해보세요.",
      "hint_en": "Trace which unique characters of \"banana\" are appended to uniq in order.",
      "targetCode": "word = \"banana\"\nuniq = []\nfor ch in word:\n    if ch not in uniq:\n        uniq.append(ch)\nprint(uniq, len(uniq))",
      "choices": [
        "['b', 'a', 'n'] 3",
        "['b', 'a', 'n', 'a'] 4",
        "['a', 'b', 'n'] 3",
        "['b', 'a', 'n'] 6"
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "['b', 'a', 'n'] 3"
        }
      ]
    }
  ]
};
