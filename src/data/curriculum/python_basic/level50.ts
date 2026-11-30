import { PracticeRound } from '@/lib/practiceTypes';

export const PYTHON_LEVEL_50: PracticeRound = {
  "id": "py-basic-r50",
  "language": "python",
  "trackId": "python",
  "moduleId": "py-basic",
  "roundNumber": 50,
  "title_ko": "문자열 양수·음수 인덱싱(s[0], s[-1])과 불변성(수정 불가)",
  "title_en": "String Indexing (s[0], s[-1]) & Immutability",
  "description_ko": "리스트와 동일한 원리로 문자열의 양수·음수 인덱싱(s[0], s[-1])을 다루고, 문자열은 특정 글자만 직접 수정할 수 없는 불변(Immutable) 자료형임을 익힙니다.",
  "description_en": "Access characters via positive and negative indexing (s[0], s[-1]) and understand string immutability.",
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
      "prompt_ko": "[블록 조립] 문자열의 첫 번째 글자와 두 번째 글자를 나란히 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Assemble the code that prints the first and second characters of string s.",
      "hint_ko": "리스트와 똑같이 문자열도 맨 앞 첫 글자가 0번 인덱스에서 시작합니다.",
      "hint_en": "Just like lists, string indexing starts at 0 for the first character.",
      "targetCode": "s = \"Python\"\nprint(s[0], s[1])",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "P y"
        }
      ]
    },
    {
      "id": 2,
      "step": 2,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 단어 word의 첫 번째 글자와 세 번째 글자를 나란히 출력해보세요.",
      "prompt_en": "[Fill Blank] Complete the index to print the first and third characters of word.",
      "hint_ko": "첫 번째 글자를 가리키는 양수 인덱스 번호를 대괄호 안에 적으세요.",
      "hint_en": "Write the index number for the first character inside the brackets.",
      "templateCode": "word = \"Coding\"\nprint(word[§§], word[2])",
      "targetCode": "word = \"Coding\"\nprint(word[0], word[2])",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "C d"
        }
      ]
    },
    {
      "id": 3,
      "step": 3,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 문자열의 마지막 글자와 뒤에서 두 번째 글자를 나란히 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Assemble the code that prints the last and second-to-last characters of s.",
      "hint_ko": "뒤에서 첫 번째 글자는 -1번, 뒤에서 두 번째 글자는 -2번 인덱스입니다.",
      "hint_en": "Index -1 refers to the last character and -2 refers to the second-to-last character.",
      "targetCode": "s = \"Korea\"\nprint(s[-1], s[-2])",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "a e"
        }
      ]
    },
    {
      "id": 4,
      "step": 4,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 입력 문자열 code의 두 번째 글자와 마지막 글자를 나란히 출력해보세요.",
      "prompt_en": "[Fill Blank] Complete the negative index to print the second and last characters of code.",
      "hint_ko": "맨 끝 글자를 가리키는 음수 인덱스 번호를 대괄호 안에 적으세요.",
      "hint_en": "Write the negative index for the last character inside the brackets.",
      "templateCode": "code = input()\nprint(code[1], code[§§§])",
      "targetCode": "code = input()\nprint(code[1], code[-1])",
      "testCases": [
        {
          "id": 1,
          "input": "ABCDE",
          "expectedOutput": "B E"
        }
      ]
    },
    {
      "id": 5,
      "step": 5,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 문자열의 첫 글자와 끝 글자를 이어붙여 출력하고 첫 글자가 특정 대문자인지 판별하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Assemble the code that joins the first and last characters of s and checks whether the first character matches.",
      "hint_ko": "인덱싱으로 꺼낸 단일 글자들도 문자열이므로 + 연산자로 바로 이어붙일 수 있습니다.",
      "hint_en": "Indexed characters are strings themselves and can be joined with +.",
      "targetCode": "s = \"Apple\"\nprint(s[0] + s[-1])\nif s[0] == \"A\":\n    print(\"Starts with A\")",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "Ae\nStarts with A"
        }
      ]
    },
    {
      "id": 6,
      "step": 6,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 입력 단어 s의 첫 글자와 마지막 글자가 서로 같은지 비교해 결과를 출력해보세요.",
      "prompt_en": "[Fill Blank] Compare the first and last characters of s and print the matching result.",
      "hint_ko": "마지막 글자를 꺼내는 음수 인덱싱 표현식을 등호 오른쪽에 적으세요.",
      "hint_en": "Write the negative indexing expression for the last character of s.",
      "templateCode": "s = input()\nif s[0] == §§§§§§:\n    print(\"Match\")\nelse:\n    print(\"Diff\")",
      "targetCode": "s = input()\nif s[0] == s[-1]:\n    print(\"Match\")\nelse:\n    print(\"Diff\")",
      "testCases": [
        {
          "id": 1,
          "input": "level",
          "expectedOutput": "Match"
        }
      ]
    },
    {
      "id": 7,
      "step": 7,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 기존 단어의 첫 글자만 다른 글자로 바꾼 새 문자열을 조립해 재할당하고 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Assemble the code that constructs a new string with a changed first letter and reassigns it to word.",
      "hint_ko": "리스트와 달리 문자열은 불변(Immutable)이므로 새 문자열을 조립해 변수에 다시 대입해야 합니다.",
      "hint_en": "Strings cannot be mutated in place by index; reassign a newly constructed string instead.",
      "targetCode": "word = \"cat\"\nword = \"b\" + word[1] + word[2]\nprint(word)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "bat"
        }
      ]
    },
    {
      "id": 8,
      "step": 8,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 단어 리스트 words에서 두 번째 단어의 첫 글자를 꺼내 출력해보세요.",
      "prompt_en": "[Fill Blank] Complete the chained index to print the first character of the second word in words.",
      "hint_ko": "words[1]로 꺼낸 단어 바로 뒤에 첫 글자를 가리키는 대괄호 인덱스를 이어 붙이세요.",
      "hint_en": "Follow words[1] with the bracketed index for its first character.",
      "templateCode": "words = [\"cat\", \"dog\", \"fox\"]\nprint(words[1]§§§§)",
      "targetCode": "words = [\"cat\", \"dog\", \"fox\"]\nprint(words[1][0])",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "d"
        }
      ]
    },
    {
      "id": 9,
      "step": 9,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 입력 문자열의 첫 글자와 마지막 글자를 이어붙여 출력해보세요.",
      "prompt_en": "[Fill Blank] Complete the negative index to join the first and last characters of s into ends.",
      "hint_ko": "문자열의 맨 마지막 글자를 가리키는 음수 인덱스(-1)를 채우세요.",
      "hint_en": "Fill in the negative index (-1) that refers to the last character of the string.",
      "templateCode": "s = input()\nends = s[0] + s[§§§]\nprint(\"Ends:\", ends)",
      "targetCode": "s = input()\nends = s[0] + s[-1]\nprint(\"Ends:\", ends)",
      "testCases": [
        {
          "id": 1,
          "input": "Python",
          "expectedOutput": "Ends: Pn"
        }
      ]
    },
    {
      "id": 10,
      "step": 10,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 두 문자열을 하나로 이어붙여 새 단어를 출력하도록 잘못된 연산자를 수정해보세요.",
      "prompt_en": "[Fix Bug] Fix the operator on line 2 so the two strings are concatenated and printed.",
      "hint_ko": "두 문자열을 하나로 이어붙여 재할당할 때는 + 연산자를 사용합니다.",
      "hint_en": "Assign \"P\" + \"ython\" to word instead of mutating word[0].",
      "templateCode": "word = \"Jython\"\nword = \"P\" * \"ython\"\nprint(word)",
      "targetCode": "word = \"Jython\"\nword = \"P\" + \"ython\"\nprint(word)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "Python"
        }
      ]
    },
    {
      "id": 11,
      "step": 11,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 입력 문자열 s의 첫 번째 글자와 마지막 글자를 나란히 출력하도록 코드의 버그를 수정해보세요.",
      "prompt_en": "[Fix Bug] Fix the index bug so the first and last characters of s are printed.",
      "hint_ko": "문자열의 가장 앞 글자는 몇 번 인덱스인지 확인하세요.",
      "hint_en": "Check the index number of the very first character in a string.",
      "templateCode": "s = input()\nprint(s[1], s[-1])",
      "targetCode": "s = input()\nprint(s[0], s[-1])",
      "testCases": [
        {
          "id": 1,
          "input": "Code",
          "expectedOutput": "C e"
        }
      ]
    },
    {
      "id": 12,
      "step": 12,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 문자열 s의 전체 길이에서 1을 뺀 마지막 인덱스를 변수 last에 저장하는 한 줄을 완성해보세요.",
      "prompt_en": "[Complete Line] Complete the line that subtracts 1 from the length of s and stores it in last.",
      "hint_ko": "전체 문자열 길이에서 1을 뺀 값을 last 변수에 대입하세요.",
      "hint_en": "Subtract 1 from the length of s and assign it to last.",
      "templateCode": "s = input()\n§§§§§§§§§§§§§§§§§§\nprint(last, s[last])",
      "targetCode": "s = input()\nlast = len(s) - 1\nprint(last, s[last])",
      "testCases": [
        {
          "id": 1,
          "input": "Sky",
          "expectedOutput": "2 y"
        }
      ]
    },
    {
      "id": 13,
      "step": 13,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 문자열 s의 길이를 2로 나눈 정수 몫을 구해 변수 mid에 저장하는 한 줄을 완성해보세요.",
      "prompt_en": "[Complete Line] Complete the line that floor-divides the length of s by 2 and stores the middle index in mid.",
      "hint_ko": "문자열 길이를 2로 나눈 정수 몫(//)을 mid 변수에 대입하세요.",
      "hint_en": "Floor-divide len(s) by 2 using // and assign to mid.",
      "templateCode": "s = input()\n§§§§§§§§§§§§§§§§§§\nprint(s[mid])",
      "targetCode": "s = input()\nmid = len(s) // 2\nprint(s[mid])",
      "testCases": [
        {
          "id": 1,
          "input": "KOREA",
          "expectedOutput": "R"
        }
      ]
    },
    {
      "id": 14,
      "step": 14,
      "type": "quiz",
      "kind": "predict_output",
      "prompt_ko": "[출력 결과 예측] 다음 문자열 리스트의 2단계 인덱싱과 문자열 결합 코드의 실행 결과를 예측해보세요.",
      "prompt_en": "[Predict Output] Select the exact output printed when the following Python code runs.",
      "hint_ko": "첫 번째 단어의 마지막 글자와 두 번째 단어의 첫 글자, 마지막 단어의 두 번째 글자를 차례로 이어붙여보세요.",
      "hint_en": "Combine the last char of \"cat\", the first char of \"dog\", and the second char of \"fox\".",
      "targetCode": "words = [\"cat\", \"dog\", \"fox\"]\ncode = words[0][-1] + words[1][0] + words[-1][1]\nprint(code)",
      "choices": [
        "tdo",
        "cdx",
        "tdf",
        "cdo"
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "tdo"
        }
      ]
    },
    {
      "id": 15,
      "step": 15,
      "type": "quiz",
      "kind": "predict_output",
      "prompt_ko": "[출력 결과 예측] 다음 불리언 변환과 while 문자열 인덱스 순회 코드의 실행 결과를 예측해보세요.",
      "prompt_en": "[Predict Output] Select the exact output printed when the following Python code runs.",
      "hint_ko": "빈 문자열의 참·거짓 값과 1번 인덱스부터 2칸씩 건너뛰며 모은 글자, 뒤에서 세 번째 글자를 확인하세요.",
      "hint_en": "Evaluate bool(\"\"), trace characters at indices 1 and 3, and check s[-3].",
      "targetCode": "s = \"AB12\"\nempty = \"\"\ni = 1\nout = \"\"\nwhile i < len(s):\n    out += s[i]\n    i += 2\nprint(bool(empty), out, s[-3])",
      "choices": [
        "False B2 B",
        "True B2 B",
        "False A1 B",
        "False B2 1"
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "False B2 B"
        }
      ]
    }
  ]
};
