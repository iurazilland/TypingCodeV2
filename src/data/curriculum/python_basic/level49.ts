import { PracticeRound } from '@/lib/practiceTypes';

export const PYTHON_LEVEL_49: PracticeRound = {
  "id": "py-basic-r49",
  "language": "python",
  "trackId": "python",
  "moduleId": "py-basic",
  "roundNumber": 49,
  "title_ko": "여러 줄 문자열(\"\"\"...\"\"\")과 문자열 길이(len())",
  "title_en": "Multi-line Strings (\"\"\"...\"\"\") & String Length (len())",
  "description_ko": "삼중 따옴표(\"\"\"...\"\"\")로 여러 줄 문자열을 만들고, len()으로 문자열의 글자 수와 리스트 요소 개수를 비교하는 법을 익힙니다.",
  "description_en": "Create multi-line strings with triple quotes (\"\"\"...\"\"\") and measure string character counts with len().",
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
      "prompt_ko": "[블록 조립] 줄바꿈이 포함된 두 줄 문자열을 만들고 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Assemble the code that creates a two-line string and prints it.",
      "hint_ko": "삼중 따옴표로 감싸면 엔터 줄바꿈이 문자열 안에 그대로 보존됩니다.",
      "hint_en": "Triple quotes preserve line breaks directly inside the string.",
      "targetCode": "msg = \"\"\"Hello\nPython\"\"\"\nprint(msg)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "Hello\nPython"
        }
      ]
    },
    {
      "id": 2,
      "step": 2,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 두 줄짜리 안내판 문자열 sign이 올바르게 닫히도록 완성해 출력해보세요.",
      "prompt_en": "[Fill Blank] Close the multi-line string sign and print it.",
      "hint_ko": "시작할 때 사용한 큰따옴표 세 개를 끝에도 똑같이 적어 닫아주세요.",
      "hint_en": "Close the multi-line string with three consecutive double quotes.",
      "templateCode": "sign = \"\"\"Open!\nClose!§§§§\nprint(sign)",
      "targetCode": "sign = \"\"\"Open!\nClose!\"\"\"\nprint(sign)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "Open!\nClose!"
        }
      ]
    },
    {
      "id": 3,
      "step": 3,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 일반 단어와 공백·기호가 포함된 문자열의 글자 수를 나란히 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Assemble the code that prints the character counts of word and text.",
      "hint_ko": "문자열에서 len()은 알파벳뿐 아니라 공백과 특수문자도 각각 1글자로 세어 줍니다.",
      "hint_en": "len() counts every character in a string, including spaces and symbols.",
      "targetCode": "word = \"Python\"\ntext = \"Hi Py!\"\nprint(len(word), len(text))",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "6 6"
        }
      ]
    },
    {
      "id": 4,
      "step": 4,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 입력받은 문자열 msg의 전체 글자 수를 구해 출력해보세요.",
      "prompt_en": "[Fill Blank] Complete the function call to print the total character count of msg.",
      "hint_ko": "리스트의 요소 개수를 구할 때와 똑같은 내장 함수를 사용합니다.",
      "hint_en": "Use the same built-in function used for list length.",
      "templateCode": "msg = input()\nprint(\"Length:\", §§§§(msg))",
      "targetCode": "msg = input()\nprint(\"Length:\", len(msg))",
      "testCases": [
        {
          "id": 1,
          "input": "Hello",
          "expectedOutput": "Length: 5"
        }
      ]
    },
    {
      "id": 5,
      "step": 5,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 입력받은 비밀번호가 8글자 이상인지 판별해 강도 문구를 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Assemble the code that checks whether the input password has at least 8 characters and prints its strength.",
      "hint_ko": "len(pw)가 돌려주는 정수 길이를 기준 숫자와 비교해 분기합니다.",
      "hint_en": "Compare the integer returned by len(pw) against 8 in the if condition.",
      "targetCode": "pw = input()\nif len(pw) >= 8:\n    print(\"Strong\")\nelse:\n    print(\"Weak\")",
      "testCases": [
        {
          "id": 1,
          "input": "secret99",
          "expectedOutput": "Strong"
        }
      ]
    },
    {
      "id": 6,
      "step": 6,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 두 문자열 a와 b의 글자 수 합계를 계산해 출력해보세요.",
      "prompt_en": "[Fill Blank] Complete the expression to compute and print the sum of the lengths of strings a and b.",
      "hint_ko": "변수 b의 글자 수를 구하는 함수 호출식을 빈칸에 적으세요.",
      "hint_en": "Write the function call that returns the length of string b.",
      "templateCode": "a = \"Py\"\nb = \"Code\"\nprint(len(a) + §§§§§§§)",
      "targetCode": "a = \"Py\"\nb = \"Code\"\nprint(len(a) + len(b))",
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
      "prompt_ko": "[블록 조립] 단어 리스트의 전체 요소 개수와 두 번째 단어의 글자 수를 나란히 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Assemble the code that prints the number of items in words and the character length of its second word.",
      "hint_ko": "len(words)는 리스트 안의 단어 개수를 세고, len(words[1])은 꺼낸 문자열의 글자 수를 셉니다.",
      "hint_en": "len(words) counts list items, while len(words[1]) counts characters in the second string.",
      "targetCode": "words = [\"Hi\", \"Python\"]\nprint(len(words), len(words[1]))",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "2 6"
        }
      ]
    },
    {
      "id": 8,
      "step": 8,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 리스트 tags의 전체 요소 개수와 마지막 단어의 글자 수를 나란히 출력해보세요.",
      "prompt_en": "[Fill Blank] Complete the expression to print the length of tags and the character count of its last word.",
      "hint_ko": "두 번째 len() 괄호 안에 리스트의 마지막 요소를 가리키는 음수 인덱싱 식을 넣으세요.",
      "hint_en": "Pass the negative indexing expression for the last item of tags into len().",
      "templateCode": "tags = [\"go\", \"rust\", \"python\"]\nprint(len(tags), len(§§§§§§§§§))",
      "targetCode": "tags = [\"go\", \"rust\", \"python\"]\nprint(len(tags), len(tags[-1]))",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "3 6"
        }
      ]
    },
    {
      "id": 9,
      "step": 9,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 첫 번째 단어의 글자 수가 5글자 이상일 때 해당 단어와 글자 수를 출력해보세요.",
      "prompt_en": "[Fill Blank] Complete the condition to print the first word and its character count when it has at least 5 characters.",
      "hint_ko": "문자열의 글자 수를 구하는 내장 함수 이름(len)을 채워보세요.",
      "hint_en": "Fill in the built-in length function name (len) to check the character count.",
      "templateCode": "words = [\"apple\", \"pie\"]\nif §§§§(words[0]) >= 5:\n    print(words[0], len(words[0]))",
      "targetCode": "words = [\"apple\", \"pie\"]\nif len(words[0]) >= 5:\n    print(words[0], len(words[0]))",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "apple 5"
        }
      ]
    },
    {
      "id": 10,
      "step": 10,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 줄바꿈이 포함된 두 줄 문자열 banner가 문법 오류 없이 출력되도록 코드를 수정해보세요.",
      "prompt_en": "[Fix Bug] Fix the syntax error on the multi-line string banner so both lines are printed.",
      "hint_ko": "여러 줄에 걸친 문자열은 양끝을 큰따옴표 세 개(\"\"\")로 감싸야 합니다.",
      "hint_en": "Use triple double-quotes at both ends of a multi-line string literal.",
      "templateCode": "banner = \"**Step 1\nStep 2**\"\nprint(banner)",
      "targetCode": "banner = \"\"\"Step 1\nStep 2\"\"\"\nprint(banner)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "Step 1\nStep 2"
        }
      ]
    },
    {
      "id": 11,
      "step": 11,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 문자열 word의 전체 글자 수를 구해 출력하도록 코드의 버그를 수정해보세요.",
      "prompt_en": "[Fix Bug] Fix the function call so the character length of word is printed.",
      "hint_ko": "문자열의 길이를 구할 때는 len(word) 함수를 사용합니다.",
      "hint_en": "Pass word as an argument to the built-in length function instead of calling .len().",
      "templateCode": "word = \"Coding\"\nprint(max(word))",
      "targetCode": "word = \"Coding\"\nprint(len(word))",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "6"
        }
      ]
    },
    {
      "id": 12,
      "step": 12,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 문자열 s를 3번 반복한 문자열의 전체 글자 수를 출력하는 한 줄을 완성해보세요.",
      "prompt_en": "[Complete Line] Complete the line that prints the character length of string s repeated 3 times.",
      "hint_ko": "print()와 길이 함수 안에 문자열 반복 수식 s * 3을 넣어 작성하세요.",
      "hint_en": "Wrap s * 3 inside len() and pass it to print().",
      "templateCode": "s = \"Ab\"\n§§§§§§§§§§§§§§§§§§",
      "targetCode": "s = \"Ab\"\nprint(len(s * 3))",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "6"
        }
      ]
    },
    {
      "id": 13,
      "step": 13,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 반복문 안에서 각 단어 w의 글자 수를 리스트 lens에 추가하는 한 줄을 완성해보세요.",
      "prompt_en": "[Complete Line] Complete the indented line that adds the character length of w to lens.",
      "hint_ko": "리스트 추가 메서드 괄호 안에 단어 w의 길이를 구하는 식을 넣으세요.",
      "hint_en": "Call lens.append() with the length of w.",
      "templateCode": "words = [\"a\", \"py\", \"code\"]\nlens = []\nfor w in words:\n    §§§§§§§§§§§§§§§§§§§§\nprint(lens)",
      "targetCode": "words = [\"a\", \"py\", \"code\"]\nlens = []\nfor w in words:\n    lens.append(len(w))\nprint(lens)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "[1, 2, 4]"
        }
      ]
    },
    {
      "id": 14,
      "step": 14,
      "type": "quiz",
      "kind": "predict_output",
      "prompt_ko": "[출력 결과 예측] 다음 공백과 줄바꿈이 포함된 문자열들의 길이 측정 결과를 예측해보세요.",
      "prompt_en": "[Predict Output] Select the exact output printed when the following Python code runs.",
      "hint_ko": "공백(\" \")과 줄바꿈(\"\\n\")도 각각 정확히 1글자로 계산된다는 점을 기억하세요.",
      "hint_en": "Remember that both a space (\" \") and a newline (\"\\n\") count as 1 character each.",
      "targetCode": "a = \"A B\"\nb = \"\"\"Hi\nPy\"\"\"\nprint(len(a), len(b))",
      "choices": [
        "3 5",
        "2 4",
        "3 4",
        "2 5"
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "3 5"
        }
      ]
    },
    {
      "id": 15,
      "step": 15,
      "type": "quiz",
      "kind": "predict_output",
      "prompt_ko": "[출력 결과 예측] 다음 문자열 리스트 순회와 글자 수 조건 필터링 코드의 실행 결과를 예측해보세요.",
      "prompt_en": "[Predict Output] Select the exact output printed when the following Python code runs.",
      "hint_ko": "글자 수가 4글자 이상인 단어만 골라 모은 리스트의 요소 개수와 첫 단어의 길이를 확인하세요.",
      "hint_en": "Collect words with length >= 4 into long_words, then check its item count and the length of its first word.",
      "targetCode": "words = [\"cat\", \"tiger\", \"ox\", \"bear\"]\nlong_words = []\nfor w in words:\n    if len(w) >= 4:\n        long_words.append(w)\nprint(len(long_words), len(long_words[0]))",
      "choices": [
        "2 5",
        "2 4",
        "4 5",
        "3 5"
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "2 5"
        }
      ]
    }
  ]
};
