import { PracticeRound } from '@/lib/practiceTypes';

export const PYTHON_LEVEL_16: PracticeRound = {
  "id": "py-basic-r16",
  "language": "python",
  "trackId": "python",
  "moduleId": "py-basic",
  "roundNumber": 16,
  "title_ko": "input(\"안내 문구\") 프롬프트 출력과 입력값 활용하기",
  "title_en": "input(\"Prompt\") Message & Using Input Values",
  "description_ko": "input(\"안내 문구\")로 화면에 안내 메시지를 출력하면서 동시에 사용자 입력을 받는 방법을 익힙니다.",
  "description_en": "Learn how to display a prompt message inside input(\"...\") while reading user input.",
  "totalQuestions": 15,
  "unlockedBlocks": [
    "comment",
    "print",
    "variable",
    "input"
  ],
  "questions": [
    {
      "id": 1,
      "step": 1,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 안내 문구와 함께 이름을 변수 name에 입력받고 인사말 뒤에 나란히 출력해보세요.",
      "prompt_en": "[Block] Prompt to read a name into variable name and print it alongside the greeting.",
      "hint_ko": "input() 괄호 안에 문자열을 넣으면 입력을 기다리기 전에 그 안내 문구를 먼저 화면에 출력합니다.",
      "hint_en": "Passing a string inside input() displays that prompt message before waiting for user input.",
      "targetCode": "name = input(\"Name:\")\nprint(\"Hi,\", name)",
      "testCases": [
        {
          "id": 1,
          "input": "Alice",
          "expectedOutput": "Name:Hi, Alice"
        }
      ]
    },
    {
      "id": 2,
      "step": 2,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 출력 예제와 같이 안내 문구가 출력되도록 빈칸에 큰따옴표로 감싼 문자열을 채워보세요.",
      "prompt_en": "[Fill Blank] Fill in the double-quoted prompt string matching the output example.",
      "hint_ko": "콜론(:)까지 포함된 안내 문구를 큰따옴표로 감싸 괄호 안에 적습니다.",
      "hint_en": "Wrap the prompt text including the colon in double quotes.",
      "templateCode": "city = input(§§§§§§§§)\nprint(\"Go to\", city)",
      "targetCode": "city = input(\"City:\")\nprint(\"Go to\", city)",
      "testCases": [
        {
          "id": 1,
          "input": "Seoul",
          "expectedOutput": "City:Go to Seoul"
        }
      ]
    },
    {
      "id": 3,
      "step": 3,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 두 개의 안내 문구로 두 줄의 입력을 uid와 pw에 받아 한 줄에 나란히 출력해보세요.",
      "prompt_en": "[Block] Read two inputs into uid and pw with their prompts, then print both values side by side.",
      "hint_ko": "각 input()의 안내 문구가 순서대로 출력되며 두 줄의 입력값이 각 변수에 저장됩니다.",
      "hint_en": "Each input() prompt displays in turn and stores its respective line of input.",
      "targetCode": "uid = input(\"ID:\")\npw = input(\"PW:\")\nprint(uid, pw)",
      "testCases": [
        {
          "id": 1,
          "input": "hero\n1234",
          "expectedOutput": "ID:PW:hero 1234"
        }
      ]
    },
    {
      "id": 4,
      "step": 4,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 둘째 줄 빈칸에 입력 함수 이름을 채워 두 개의 프롬프트 입력을 완성해보세요.",
      "prompt_en": "[Fill Blank] Fill in the built-in reading function on line 2 to complete the two prompt lines.",
      "hint_ko": "첫째 줄과 똑같이 안내 문구를 출력하며 입력을 받는 내장 함수 이름을 적습니다.",
      "hint_en": "Write the built-in function name that displays the prompt and reads input.",
      "templateCode": "job = input(\"Job:\")\nrank = §§§§§§(\"Rank:\")\nprint(job, rank)",
      "targetCode": "job = input(\"Job:\")\nrank = input(\"Rank:\")\nprint(job, rank)",
      "testCases": [
        {
          "id": 1,
          "input": "Mage\nS",
          "expectedOutput": "Job:Rank:Mage S"
        }
      ]
    },
    {
      "id": 5,
      "step": 5,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 안내 문구로 입력받은 문자열 변수 tag 뒤에 복합 대입으로 느낌표를 덧붙여 출력해보세요.",
      "prompt_en": "[Block] Read a string with its prompt into tag, append an exclamation mark using compound assignment, and print it.",
      "hint_ko": "프롬프트로 입력받은 결과도 문자열이므로 += 연산자로 뒤에 글자를 이어붙일 수 있습니다.",
      "hint_en": "The value returned by input(\"...\") is a string, so += appends text to it.",
      "targetCode": "tag = input(\"Tag:\")\ntag += \"!\"\nprint(tag)",
      "testCases": [
        {
          "id": 1,
          "input": "VIP",
          "expectedOutput": "Tag:VIP!"
        }
      ]
    },
    {
      "id": 6,
      "step": 6,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 둘째 줄 빈칸에 문자열 반복 연산자를 채워 입력받은 기호를 4번 반복 출력해보세요.",
      "prompt_en": "[Fill Blank] Fill in the string repetition operator on line 2 to repeat the input 4 times.",
      "hint_ko": "프롬프트로 입력받은 문자열 변수를 4번 반복하도록 별표 기호를 넣습니다.",
      "hint_en": "Place the asterisk operator between the variable and 4.",
      "templateCode": "ch = input(\"Char:\")\nprint(ch §§ 4)",
      "targetCode": "ch = input(\"Char:\")\nprint(ch * 4)",
      "testCases": [
        {
          "id": 1,
          "input": "#",
          "expectedOutput": "Char:####"
        }
      ]
    },
    {
      "id": 7,
      "step": 7,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 안내 문구로 연도와 월을 y와 m에 입력받고 슬래시 구분자 옵션으로 연결해 출력해보세요.",
      "prompt_en": "[Block] Read the year and month with prompts into y and m, and print them joined by a slash separator option.",
      "hint_ko": "두 프롬프트 입력 변수를 쉼표로 나열하고 sep=\"/\"를 지정하면 슬래시로 연결됩니다.",
      "hint_en": "Pass both input variables to print() with sep=\"/\" to join them with a slash.",
      "targetCode": "y = input(\"Year:\")\nm = input(\"Month:\")\nprint(y, m, sep=\"/\")",
      "testCases": [
        {
          "id": 1,
          "input": "2026\n11",
          "expectedOutput": "Year:Month:2026/11"
        }
      ]
    },
    {
      "id": 8,
      "step": 8,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 빈칸에 구분자 옵션 이름을 채워 라벨과 입력받은 팀명을 하이픈으로 연결해 출력해보세요.",
      "prompt_en": "[Fill Blank] Fill in the separator option name to join the label and input team name with a hyphen.",
      "hint_ko": "쉼표로 나열된 두 문자열 사이를 하이픈으로 연결하는 옵션 이름을 적습니다.",
      "hint_en": "Write the separator option name before the equals sign.",
      "templateCode": "team = input(\"Team:\")\nprint(\"Team\", team, §§§§=\"-\")",
      "targetCode": "team = input(\"Team:\")\nprint(\"Team\", team, sep=\"-\")",
      "testCases": [
        {
          "id": 1,
          "input": "Alpha",
          "expectedOutput": "Team:Team-Alpha"
        }
      ]
    },
    {
      "id": 9,
      "step": 9,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 출력 예제와 같이 안내 문구로 입력받은 아이디 뒤에 접미사를 덧붙여 출력하도록 빈칸을 채워보세요.",
      "prompt_en": "[Fill Blank] Fill in the blanks so the prompted ID is updated with the suffix and printed as shown in the output example.",
      "hint_ko": "큰따옴표로 감싼 프롬프트 문자열(\"ID:\")과 문자열 복합 대입 연산자(+=)를 차례로 채웁니다.",
      "hint_en": "Enter the double-quoted prompt string on line 1 and the += operator on line 2.",
      "templateCode": "uid = input(§§§§§§)\nuid §§§ \"_OK\"\nprint(\"User\", uid, sep=\":\")",
      "targetCode": "uid = input(\"ID:\")\nuid += \"_OK\"\nprint(\"User\", uid, sep=\":\")",
      "testCases": [
        {
          "id": 1,
          "input": "hero",
          "expectedOutput": "ID:User:hero_OK"
        }
      ]
    },
    {
      "id": 10,
      "step": 10,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 안내 문구 문자열의 따옴표 오류를 고쳐 입력받은 직업이 정상 출력되게 해보세요.",
      "prompt_en": "[Fix Bug] Fix the quote error in the prompt string so the input job is printed properly.",
      "hint_ko": "큰따옴표로 시작한 안내 문구 문자열은 끝에도 큰따옴표(\")로 닫아야 합니다.",
      "hint_en": "The prompt text inside input() must have matching opening and closing double quotes.",
      "templateCode": "job = input(\"Job:')\nprint(\"Role:\", job)",
      "targetCode": "job = input(\"Job:\")\nprint(\"Role:\", job)",
      "testCases": [
        {
          "id": 1,
          "input": "Mage",
          "expectedOutput": "Job:Role: Mage"
        }
      ]
    },
    {
      "id": 11,
      "step": 11,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 프롬프트 문자열의 따옴표 짝 불일치 오류를 고쳐 정상 실행되게 해보세요.",
      "prompt_en": "[Fix Bug] Fix the mismatched quotes in the prompt string inside input() so the code runs.",
      "hint_ko": "input() 안의 안내 문구도 일반 문자열이므로 여는 따옴표와 닫는 따옴표가 같아야 합니다.",
      "hint_en": "Make sure the opening and closing quotes of the prompt string match.",
      "templateCode": "zone = input(\"Zone:')\nprint(zone)",
      "targetCode": "zone = input(\"Zone:\")\nprint(zone)",
      "testCases": [
        {
          "id": 1,
          "input": "A1",
          "expectedOutput": "Zone:A1"
        }
      ]
    },
    {
      "id": 12,
      "step": 12,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] \"Nick:\" 안내 문구와 함께 문자열을 입력받아 아래 출력문에서 사용하는 변수를 초기화해보세요.",
      "prompt_en": "[Complete Line] Write line 1 to prompt with \"Nick:\" and store the input in the variable used below.",
      "hint_ko": "변수 nick에 input(\"Nick:\") 호출 결과를 대입하는 한 줄을 작성합니다.",
      "hint_en": "Assign input(\"Nick:\") to the variable nick on line 1.",
      "templateCode": "§§§§§§§§§§§§§§§§§§§§§§\nprint(\"Player:\", nick)",
      "targetCode": "nick = input(\"Nick:\")\nprint(\"Player:\", nick)",
      "testCases": [
        {
          "id": 1,
          "input": "Leo",
          "expectedOutput": "Nick:Player: Leo"
        }
      ]
    },
    {
      "id": 13,
      "step": 13,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 첫째 줄에서 입력받은 문자열 변수를 2번 반복해 출력하는 한 줄을 작성해보세요.",
      "prompt_en": "[Complete Line] Write line 2 to print the input string variable repeated 2 times.",
      "hint_ko": "print() 안에서 변수 code에 문자열 반복 연산자와 2를 곱해 작성합니다.",
      "hint_en": "Multiply code by 2 inside print() on line 2.",
      "templateCode": "code = input(\"Code:\")\n§§§§§§§§§§§§§§§§",
      "targetCode": "code = input(\"Code:\")\nprint(code * 2)",
      "testCases": [
        {
          "id": 1,
          "input": "AB",
          "expectedOutput": "Code:ABAB"
        }
      ]
    },
    {
      "id": 14,
      "step": 14,
      "type": "quiz",
      "kind": "predict_output",
      "prompt_ko": "[출력 결과 예측] 다음 파이썬 코드를 실행했을 때 출력될 결과를 선택해보세요.",
      "prompt_en": "[Predict Output] Select the exact output when the following Python code runs.",
      "hint_ko": "변수 p에 접미사가 이어붙여진 뒤, 첫째 print()의 end=\" \"와 둘째 print()의 sep=\":\"이 어떻게 결합되는지 확인하세요.",
      "hint_en": "Check how += updates p, and how end=\" \" connects the first print() to the second print() with sep=\":\".",
      "targetCode": "p = \"ID\"\np += \"01\"\nprint(\"User\", end=\" \")\nprint(p, \"OK\", sep=\":\")",
      "choices": [
        "User ID01:OK",
        "User\nID01:OK",
        "User ID:01:OK",
        "User ID01 OK"
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "User ID01:OK"
        }
      ]
    },
    {
      "id": 15,
      "step": 15,
      "type": "quiz",
      "kind": "predict_output",
      "prompt_ko": "[출력 결과 예측] 다음 파이썬 코드를 실행했을 때 출력될 결과를 선택해보세요.",
      "prompt_en": "[Predict Output] Select the exact output when the following Python code runs.",
      "hint_ko": "주석 줄을 건너뛰고 문자열 반복과 숫자 거듭제곱 결과를 슬래시(/) 구분자로 연결해보세요.",
      "hint_en": "Skip the comment line and join the repeated string and squared number with \"/\".",
      "targetCode": "ch = \"A\"\n# ch = \"B\"\nn = 3\nn **= 2\nprint(ch * 2, n, sep=\"/\")",
      "choices": [
        "BB/9",
        "AA/9",
        "AA/6",
        "A2/9"
      ],
      "correctChoiceIndex": 1,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "AA/9"
        }
      ]
    }
  ]
};
