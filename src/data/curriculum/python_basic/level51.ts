import { PracticeRound } from '@/lib/practiceTypes';

export const PYTHON_LEVEL_51: PracticeRound = {
  "id": "py-basic-r51",
  "language": "python",
  "trackId": "python",
  "moduleId": "py-basic",
  "roundNumber": 51,
  "title_ko": "문자열 기본 슬라이싱 (s[a:b], s[:b], s[a:])",
  "title_en": "Basic String Slicing (s[a:b], s[:b], s[a:])",
  "description_ko": "리스트 슬라이싱과 동일한 원리로 문자열에서 원하는 구간의 부분 문자열(s[a:b], s[:b], s[a:])을 잘라내어 활용하는 법을 익힙니다.",
  "description_en": "Extract substrings using basic slicing (s[a:b], s[:b], s[a:]) with the same rules as list slicing.",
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
      "prompt_ko": "[블록 조립] 문자열에서 두 번째부터 네 번째 글자까지의 부분 문자열을 잘라내어 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Assemble the code that extracts the second through fourth characters of word and prints them.",
      "hint_ko": "리스트 슬라이싱과 똑같이 끝 인덱스 번호(4번)의 글자는 포함되지 않습니다.",
      "hint_en": "Just like list slicing, the character at the stop index (4) is excluded.",
      "targetCode": "word = \"Python\"\nprint(word[1:4])",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "yth"
        }
      ]
    },
    {
      "id": 2,
      "step": 2,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 입력 문자열 s의 맨 앞 두 글자만 잘라내어 출력해보세요.",
      "prompt_en": "[Fill Blank] Complete the slice to print the first two characters of s.",
      "hint_ko": "0번부터 2번 직전까지 잘라내는 슬라이싱 범위를 대괄호 안에 적으세요.",
      "hint_en": "Write the slice range from index 0 up to index 2 inside the brackets.",
      "templateCode": "s = input()\nprint(s[§§§§])",
      "targetCode": "s = input()\nprint(s[0:2])",
      "testCases": [
        {
          "id": 1,
          "input": "Python",
          "expectedOutput": "Py"
        }
      ]
    },
    {
      "id": 3,
      "step": 3,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 코드 문자열의 앞 3글자와 나머지 뒷부분을 나누어 나란히 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Assemble the code that prints the three-character prefix and remaining suffix of code.",
      "hint_ko": "[:3]은 맨 앞부터 2번 글자까지, [3:]은 3번 글자부터 맨 끝까지 잘라냅니다.",
      "hint_en": "[:3] slices the first 3 characters and [3:] slices from index 3 to the end.",
      "targetCode": "code = \"KOR2026\"\nprint(code[:3], code[3:])",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "KOR 2026"
        }
      ]
    },
    {
      "id": 4,
      "step": 4,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 입력 태그 문자열에서 앞 3글자를 제외한 나머지 뒷부분을 잘라내어 출력해보세요.",
      "prompt_en": "[Fill Blank] Complete the slice to print the substring of tag starting after the first three characters.",
      "hint_ko": "시작 번호 3 뒤에 콜론만 적고 끝 번호를 생략한 범위를 대괄호 안에 적으세요.",
      "hint_en": "Write 3: inside the brackets to slice from index 3 to the end.",
      "templateCode": "tag = input()\nprint(tag[§§§])",
      "targetCode": "tag = input()\nprint(tag[3:])",
      "testCases": [
        {
          "id": 1,
          "input": "ID_905",
          "expectedOutput": "905"
        }
      ]
    },
    {
      "id": 5,
      "step": 5,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 문자열의 뒤 3글자와 마지막 한 글자만 제외한 부분 문자열을 나란히 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Assemble the code that prints the last three characters of s and s without its last character.",
      "hint_ko": "s[-3:]은 뒤에서 세 번째부터 끝까지, s[:-1]은 처음부터 맨 끝 글자 직전까지 잘라냅니다.",
      "hint_en": "s[-3:] takes the last 3 characters, while s[:-1] excludes only the last character.",
      "targetCode": "s = \"2026W\"\nprint(s[-3:], s[:-1])",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "26W 2026"
        }
      ]
    },
    {
      "id": 6,
      "step": 6,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 입력된 전화번호 문자열에서 맨 뒤 4자리만 잘라내어 마스킹된 번호를 출력해보세요.",
      "prompt_en": "[Fill Blank] Complete the slice to extract the last four digits of phone and print the masked number.",
      "hint_ko": "뒤에서 네 번째 위치부터 끝까지 잘라내는 범위를 대괄호 안에 적으세요.",
      "hint_en": "Write the slice range starting at -4 to the end inside the brackets.",
      "templateCode": "phone = input()\nlast4 = phone[§§§§]\nprint(\"****-\" + last4)",
      "targetCode": "phone = input()\nlast4 = phone[-4:]\nprint(\"****-\" + last4)",
      "testCases": [
        {
          "id": 1,
          "input": "01012345678",
          "expectedOutput": "****-5678"
        }
      ]
    },
    {
      "id": 7,
      "step": 7,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 8자리 날짜 문자열을 연·월·일로 각각 잘라내어 하이픈 구분자로 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Assemble the code that slices the date string into year, month, and day and prints them separated by hyphens.",
      "hint_ko": "[:4]는 연도 4자리, [4:6]은 월 2자리, [6:]은 일 2자리를 각각 잘라냅니다.",
      "hint_en": "[:4] extracts the 4-digit year, [4:6] the 2-digit month, and [6:] the 2-digit day.",
      "targetCode": "d = \"20261117\"\nprint(d[:4], d[4:6], d[6:], sep=\"-\")",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "2026-11-17"
        }
      ]
    },
    {
      "id": 8,
      "step": 8,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 문자열 앞의 세 글자를 제외한 숫자 부분을 정수로 변환해 1을 더한 값을 출력해보세요.",
      "prompt_en": "[Fill Blank] Complete the slice to extract the number portion of s, convert it to an integer, and add 1.",
      "hint_ko": "3번 인덱스부터 끝까지 잘라내는 슬라이싱 범위를 대괄호 안에 적으세요.",
      "hint_en": "Write the slice range from index 3 onward inside the brackets.",
      "templateCode": "s = \"Lv.19\"\nlv = int(s[§§§])\nprint(lv + 1)",
      "targetCode": "s = \"Lv.19\"\nlv = int(s[3:])\nprint(lv + 1)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "20"
        }
      ]
    },
    {
      "id": 9,
      "step": 9,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 8자리 날짜 문자열을 연도 4자리와 월일 4자리로 나누어 슬래시로 연결해 출력해보세요.",
      "prompt_en": "[Fill Blank] Complete the code to split the 8-digit date string into year and month-day and print them separated by a slash.",
      "hint_ko": "앞 4글자 슬라이싱 범위(:4)와 4번 인덱스부터 끝까지 슬라이싱 범위(4:)를 차례로 채우세요.",
      "hint_en": "Fill in the first-4 slice range (:4) and the from-4 slice range (4:) in order.",
      "templateCode": "d = input()\nyr = d[§§§]\nmd = d[§§§]\nprint(yr, md, sep=\"/\")",
      "targetCode": "d = input()\nyr = d[:4]\nmd = d[4:]\nprint(yr, md, sep=\"/\")",
      "testCases": [
        {
          "id": 1,
          "input": "20261117",
          "expectedOutput": "2026/1117"
        }
      ]
    },
    {
      "id": 10,
      "step": 10,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 입력 문자열 s의 맨 앞 세 글자를 잘라내어 출력하도록 코드의 버그를 수정해보세요.",
      "prompt_en": "[Fix Bug] Fix the slice range so the first three characters of s are printed.",
      "hint_ko": "끝 인덱스 번호는 포함되지 않으므로 0, 1, 2번 세 글자를 가져오려면 끝 번호를 3으로 지정해야 합니다.",
      "hint_en": "Increase the exclusive stop index to 3 to capture three characters.",
      "templateCode": "s = input()\nprint(s[0:2])",
      "targetCode": "s = input()\nprint(s[0:3])",
      "testCases": [
        {
          "id": 1,
          "input": "PYTHON",
          "expectedOutput": "PYT"
        }
      ]
    },
    {
      "id": 11,
      "step": 11,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 입력 문자열의 양끝 한 글자씩만 제외하고 안쪽 본문 전체가 출력되도록 버그를 수정해보세요.",
      "prompt_en": "[Fix Bug] Fix the slicing bug so only the first and last characters are excluded from s.",
      "hint_ko": "맨 끝 글자(-1번) 직전까지 포함하려면 끝 인덱스를 -1로 지정해야 합니다.",
      "hint_en": "Use -1 as the stop index to exclude only the very last character.",
      "templateCode": "s = input()\nprint(s[1:-2])",
      "targetCode": "s = input()\nprint(s[1:-1])",
      "testCases": [
        {
          "id": 1,
          "input": "[25]",
          "expectedOutput": "25"
        }
      ]
    },
    {
      "id": 12,
      "step": 12,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 문자열 s의 첫 글자를 다른 글자로 바꾸고 나머지 뒷부분을 이어붙여 s에 재할당하는 한 줄을 완성해보세요.",
      "prompt_en": "[Complete Line] Complete the line that replaces the first character of s and reassigns the new string to s.",
      "hint_ko": "\"B\" 뒤에 1번 인덱스부터 끝까지 잘라낸 슬라이싱을 +로 이어 s에 대입하세요.",
      "hint_en": "Concatenate \"B\" and s[1:] and assign the result back to s.",
      "templateCode": "s = \"Cat\"\n§§§§§§§§§§§§§§§§\nprint(s)",
      "targetCode": "s = \"Cat\"\ns = \"B\" + s[1:]\nprint(s)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "Bat"
        }
      ]
    },
    {
      "id": 13,
      "step": 13,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 입력 문자열 raw의 양끝 한 글자씩을 제외한 안쪽 숫자 부분을 정수로 변환해 num에 저장하는 한 줄을 완성해보세요.",
      "prompt_en": "[Complete Line] Complete the line that extracts the inner digits of raw, converts them to an integer, and stores the result in num.",
      "hint_ko": "int() 안에 슬라이싱 식 raw[1:-1]을 넣어 num에 대입하세요.",
      "hint_en": "Assign int(raw[1:-1]) to the variable num.",
      "templateCode": "raw = input()\n§§§§§§§§§§§§§§§§§§§§§\nprint(num + 10)",
      "targetCode": "raw = input()\nnum = int(raw[1:-1])\nprint(num + 10)",
      "testCases": [
        {
          "id": 1,
          "input": "[25]",
          "expectedOutput": "35"
        }
      ]
    },
    {
      "id": 14,
      "step": 14,
      "type": "quiz",
      "kind": "predict_output",
      "prompt_ko": "[출력 결과 예측] 다음 문자열 슬라이싱과 반복 연산 코드의 실행 결과를 예측해보세요.",
      "prompt_en": "[Predict Output] Select the exact output printed when the following Python code runs.",
      "hint_ko": "양끝 한 글자씩을 제외한 가운데 부분 문자열을 2번 반복한 결과를 확인하세요.",
      "hint_en": "Slice the inner characters s[1:-1] and repeat them twice.",
      "targetCode": "s = \"ABCD\"\nmid = s[1:-1] * 2\nprint(mid)",
      "choices": [
        "BCBC",
        "ABAB",
        "BCDC",
        "BC"
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "BCBC"
        }
      ]
    },
    {
      "id": 15,
      "step": 15,
      "type": "quiz",
      "kind": "predict_output",
      "prompt_ko": "[출력 결과 예측] 다음 문자열 변환과 반복 슬라이싱으로 리스트에 조각을 모으는 코드의 실행 결과를 예측해보세요.",
      "prompt_en": "[Predict Output] Select the exact output printed when the following Python code runs.",
      "hint_ko": "문자열 길이가 2보다 클 동안 앞 두 글자씩 잘라 리스트에 추가하고 남은 꼬리 문자열을 확인하세요.",
      "hint_en": "Trace which 2-character slices are appended to parts while len(s) > 2, and see what remains in s.",
      "targetCode": "n = 202650\ns = str(n)\nparts = []\nwhile len(s) > 2:\n    parts.append(s[:2])\n    s = s[2:]\nprint(parts, s)",
      "choices": [
        "['20', '26'] 50",
        "['20', '26', '50'] ",
        "['202', '650'] 50",
        "['20', '26'] 2650"
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "['20', '26'] 50"
        }
      ]
    }
  ]
};
