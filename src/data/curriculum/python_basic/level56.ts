import { PracticeRound } from '@/lib/practiceTypes';

export const PYTHON_LEVEL_56: PracticeRound = {
  "id": "py-basic-r56",
  "language": "python",
  "trackId": "python",
  "moduleId": "py-basic",
  "roundNumber": 56,
  "title_ko": "문자열 필수 기초 종합 문제풀이",
  "title_en": "Section 6 Comprehensive Review",
  "description_ko": "삼중 따옴표, len(), 문자열 인덱싱·슬라이싱, in/for 순회, f-string, .strip()/.replace()/.split()과 리스트·제어문을 종합해 문제를 해결합니다.",
  "description_en": "Synthesize multi-line strings, len(), indexing, slicing, iteration, f-strings, .strip()/.replace()/.split(), and lists.",
  "totalQuestions": 10,
  "unlockedBlocks": [],
  "questions": [
    {
      "id": 1,
      "step": 1,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 입력 문자열을 정제해 단어 단위로 분리한 뒤 전체 단어 개수와 마지막 단어를 출력하도록 코드를 완성해보세요.",
      "prompt_en": "[Fill Blank] Complete the code to clean and separate the input string into words, then print the word count and last word.",
      "hint_ko": "공백 제거 메서드, 공백 기준 분리 메서드, 길이 함수를 순서대로 채우세요.",
      "hint_en": "Fill in the strip method, split method, and len function in order.",
      "templateCode": "raw = input().§§§§§§().replace(\"-\", \" \")\nparts = raw.§§§§§§()\nprint(f\"Count:{§§§§(parts)}/End:{parts[-1]}\")",
      "targetCode": "raw = input().strip().replace(\"-\", \" \")\nparts = raw.split()\nprint(f\"Count:{len(parts)}/End:{parts[-1]}\")",
      "testCases": [
        {
          "id": 1,
          "input": "  py-code-v2  ",
          "expectedOutput": "Count:3/End:v2"
        }
      ]
    },
    {
      "id": 2,
      "step": 2,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 입력 태그의 앞 세 글자를 판별해 뒤쪽 숫자에 10을 더한 코드 번호를 출력하도록 코드를 완성해보세요.",
      "prompt_en": "[Fill Blank] Complete the code to check the three-character prefix of tag and print the numeric suffix plus 10.",
      "hint_ko": "앞 3글자 슬라이싱, 3번부터 끝까지 슬라이싱, 포맷 문자열 접두사를 차례로 채우세요.",
      "hint_en": "Supply the prefix slice [:3], suffix slice [3:], and f-string prefix.",
      "templateCode": "tag = input().strip()\nif tag[§§§] == \"VIP\":\n    num = int(tag[§§§])\n    print(§§\"Code:{num + 10}\")\nelse:\n    print(\"Normal\")",
      "targetCode": "tag = input().strip()\nif tag[:3] == \"VIP\":\n    num = int(tag[3:])\n    print(f\"Code:{num + 10}\")\nelse:\n    print(\"Normal\")",
      "testCases": [
        {
          "id": 1,
          "input": "VIP90",
          "expectedOutput": "Code:100"
        }
      ]
    },
    {
      "id": 3,
      "step": 3,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 쉼표로 구분된 입력 정수 중 50 이상인 점수만 모아 최고점과 합계를 출력하도록 코드를 완성해보세요.",
      "prompt_en": "[Fill Blank] Complete the code to collect comma-separated scores of 50 or above and print their maximum and sum.",
      "hint_ko": "문자열 분리 메서드, 리스트 추가 메서드, 최댓값 함수를 차례로 채우세요.",
      "hint_en": "Fill in the split method, append method, and max function.",
      "templateCode": "valid = []\nfor s in input().§§§§§§(\",\"):\n    n = int(s)\n    if n >= 50:\n        valid.§§§§§§§(n)\nprint(f\"Max:{§§§§(valid)}/Sum:{sum(valid)}\")",
      "targetCode": "valid = []\nfor s in input().split(\",\"):\n    n = int(s)\n    if n >= 50:\n        valid.append(n)\nprint(f\"Max:{max(valid)}/Sum:{sum(valid)}\")",
      "testCases": [
        {
          "id": 1,
          "input": "30,60,80,40",
          "expectedOutput": "Max:80/Sum:140"
        }
      ]
    },
    {
      "id": 4,
      "step": 4,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 입력 코드에서 하이픈을 모두 제거한 정제 문자열을 출력하도록 코드의 버그를 수정해보세요.",
      "prompt_en": "[Fix Bug] Fix the bugs so all hyphens are removed from code and the cleaned result is printed.",
      "hint_ko": "문자열 치환에는 replace를 쓰고, 중괄호 포맷 문자열 따옴표 앞에는 f를 붙이세요.",
      "hint_en": "Assign code = code.replace(\"-\", \"\") and prefix the output string with f.",
      "templateCode": "code = input().strip()\ncode = code.removes(\"-\", \"\")\nprint(s\"Clean:{code}\")",
      "targetCode": "code = input().strip()\ncode = code.replace(\"-\", \"\")\nprint(f\"Clean:{code}\")",
      "testCases": [
        {
          "id": 1,
          "input": "A-10-B",
          "expectedOutput": "Clean:A10B"
        }
      ]
    },
    {
      "id": 5,
      "step": 5,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 입력 문자열 양끝의 대괄호만 제거한 본문과 글자 수를 출력하도록 코드의 버그를 수정해보세요.",
      "prompt_en": "[Fix Bug] Fix the slicing bug so only the outer brackets are removed and the body and its length are printed.",
      "hint_ko": "마지막 글자(-1번) 직전까지 잘라내려면 끝 인덱스를 -1로 지정해야 합니다.",
      "hint_en": "Change the stop index from -2 to -1 to drop only the closing bracket.",
      "templateCode": "raw = input().strip()\nbody = raw[1:-2]\nprint(f\"{body}:{len(body)}\")",
      "targetCode": "raw = input().strip()\nbody = raw[1:-1]\nprint(f\"{body}:{len(body)}\")",
      "testCases": [
        {
          "id": 1,
          "input": "[PYTHON]",
          "expectedOutput": "PYTHON:6"
        }
      ]
    },
    {
      "id": 6,
      "step": 6,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 콜론으로 구분된 시간 입력값을 시와 분으로 분리해 오전·오후 시간대를 출력하도록 버그를 수정해보세요.",
      "prompt_en": "[Fix Bug] Fix the delimiter argument so the colon-separated time string unpacks into hours and minutes.",
      "hint_ko": "시간 문자열이 콜론(\":\")으로 연결되어 있으므로 .split() 인자를 콜론으로 고치세요.",
      "hint_en": "Pass \":\" to .split() to match the input format.",
      "templateCode": "t = input().strip()\nh, m = t.split(\"-\")\nif int(h) >= 12:\n    print(f\"PM {m}m\")\nelse:\n    print(f\"AM {m}m\")",
      "targetCode": "t = input().strip()\nh, m = t.split(\":\")\nif int(h) >= 12:\n    print(f\"PM {m}m\")\nelse:\n    print(f\"AM {m}m\")",
      "testCases": [
        {
          "id": 1,
          "input": "14:30",
          "expectedOutput": "PM 30m"
        }
      ]
    },
    {
      "id": 7,
      "step": 7,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 입력 문자열 raw의 양끝 공백과 쉼표를 모두 제거해 clean에 저장하는 한 줄을 완성해보세요.",
      "prompt_en": "[Complete Line] Complete the line that trims outer whitespace and removes all commas from raw into clean.",
      "hint_ko": "공백 제거 메서드와 치환 메서드를 점(.)으로 이어 호출해 clean에 대입하세요.",
      "hint_en": "Chain raw.strip().replace(\",\", \"\") and assign it to clean.",
      "templateCode": "raw = input()\n§§§§§§§§§§§§§§§§§§§§§§§§§§§§§§§§§§§§§\nprint(int(clean) + 50)",
      "targetCode": "raw = input()\nclean = raw.strip().replace(\",\", \"\")\nprint(int(clean) + 50)",
      "testCases": [
        {
          "id": 1,
          "input": " 2,500 ",
          "expectedOutput": "2550"
        }
      ]
    },
    {
      "id": 8,
      "step": 8,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 금지어 리스트에 포함되지 않는 단어 w를 clean 리스트에 추가하는 한 줄을 완성해보세요.",
      "prompt_en": "[Complete Line] Complete the indented line that adds each allowed word w to clean.",
      "hint_ko": "들여쓰기 8칸 뒤에 clean 리스트의 추가 메서드로 w를 전달하세요.",
      "hint_en": "Indent 8 spaces and call clean.append(w).",
      "templateCode": "bans = [\"spam\", \"ad\"]\nclean = []\nfor w in input().split():\n    if w not in bans:\n        §§§§§§§§§§§§§§§§\nprint(clean)",
      "targetCode": "bans = [\"spam\", \"ad\"]\nclean = []\nfor w in input().split():\n    if w not in bans:\n        clean.append(w)\nprint(clean)",
      "testCases": [
        {
          "id": 1,
          "input": "hello spam code",
          "expectedOutput": "['hello', 'code']"
        }
      ]
    },
    {
      "id": 9,
      "step": 9,
      "type": "quiz",
      "kind": "predict_output",
      "prompt_ko": "[출력 결과 예측] 다음 문자열 정제·분리와 슬라이싱, 정수 덧셈 코드의 실행 결과를 예측해보세요.",
      "prompt_en": "[Predict Output] Select the exact output printed when the following Python code runs.",
      "hint_ko": "양끝 공백 제거와 기호 치환 후 쉼표로 나뉜 두 조각에서 앞 글자와 뒤 숫자를 각각 추출해보세요.",
      "hint_en": "Trace trimming, replacement, and comma-splitting, then check the prefix slices and integer sum.",
      "targetCode": "raw = \"  A-10,B-25  \"\nclean = raw.strip().replace(\"-\", \":\")\nleft, right = clean.split(\",\")\nn1 = int(left[2:])\nn2 = int(right[2:])\nprint(f\"{left[:1]}+{right[:1]}={n1 + n2}\")",
      "choices": [
        "A+B=35",
        "A+B=1025",
        "A:+B:=35",
        " +A=35"
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "A+B=35"
        }
      ]
    },
    {
      "id": 10,
      "step": 10,
      "type": "quiz",
      "kind": "predict_output",
      "prompt_ko": "[출력 결과 예측] 다음 문자열 분리와 리스트 정렬, 인덱싱·슬라이싱이 결합된 코드의 실행 결과를 예측해보세요.",
      "prompt_en": "[Predict Output] Select the exact output printed when the following Python code runs.",
      "hint_ko": "길이가 3 이상인 단어만 대괄호를 벗겨내어 모은 뒤 오름차순 정렬했을 때 첫 단어와 마지막 단어의 끝 글자를 확인하세요.",
      "hint_en": "Collect stripped inner words of length >= 3, sort ascending, and check the first word and last char of the last word.",
      "targetCode": "raw = \"[cat] [ox] [bear] [ant]\"\nwords = []\nfor token in raw.split():\n    w = token[1:-1]\n    if len(w) >= 3:\n        words.append(w)\nwords.sort()\nprint(f\"{len(words)}:{words[0]}-{words[-1][-1]}\")",
      "choices": [
        "3:ant-t",
        "3:cat-r",
        "4:ant-x",
        "3:ant-r"
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "3:ant-t"
        }
      ]
    }
  ]
};
