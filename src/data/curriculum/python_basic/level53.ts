import { PracticeRound } from '@/lib/practiceTypes';

export const PYTHON_LEVEL_53: PracticeRound = {
  "id": "py-basic-r53",
  "language": "python",
  "trackId": "python",
  "moduleId": "py-basic",
  "roundNumber": 53,
  "title_ko": "f-string (f\"{변수}\", f\"{수식}\") 기본 문자열 포맷팅",
  "title_en": "Basic f-string Formatting (f\"{var}\", f\"{expr}\")",
  "description_ko": "따옴표 앞에 f를 붙이고 중괄호 {변수}, {수식}을 넣어 문자열과 숫자·리스트 값을 깔끔하게 조립하는 f-string 포맷팅을 익힙니다.",
  "description_en": "Prefix quotes with f and interpolate {variable} and {expression} directly inside strings using f-strings.",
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
      "prompt_ko": "[블록 조립] 변수에 저장된 이름을 환영 문구 안에 삽입해 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Assemble the code that interpolates the variable name into a greeting and prints it.",
      "hint_ko": "f-string 안의 중괄호 {변수} 자리는 해당 변수에 저장된 값으로 자동 치환됩니다.",
      "hint_en": "Inside an f-string, {name} is replaced with the value stored in name.",
      "targetCode": "name = \"Alice\"\nprint(f\"Hello {name}!\")",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "Hello Alice!"
        }
      ]
    },
    {
      "id": 2,
      "step": 2,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 입력받은 사용자 이름을 환영 문구 안에 삽입해 출력해보세요.",
      "prompt_en": "[Fill Blank] Interpolate the variable user inside the greeting string and print it.",
      "hint_ko": "변수 이름을 중괄호 한 쌍으로 감싸 빈칸에 적으세요.",
      "hint_en": "Wrap the variable name in curly braces.",
      "templateCode": "user = input()\nprint(f\"Welcome §§§§§§§!\")",
      "targetCode": "user = input()\nprint(f\"Welcome {user}!\")",
      "testCases": [
        {
          "id": 1,
          "input": "Kim",
          "expectedOutput": "Welcome Kim!"
        }
      ]
    },
    {
      "id": 3,
      "step": 3,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 레벨과 체력 두 정수 변수를 하나의 포맷 문자열에 넣어 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Assemble the code that formats integer variables lv and hp into a single output string.",
      "hint_ko": "f-string을 쓰면 숫자를 일일이 str()로 바꾸지 않아도 문자열 안에 바로 넣을 수 있습니다.",
      "hint_en": "f-strings automatically convert numbers to text without needing str().",
      "targetCode": "lv = 5\nhp = 120\nprint(f\"Lv.{lv} HP:{hp}\")",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "Lv.5 HP:120"
        }
      ]
    },
    {
      "id": 4,
      "step": 4,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 아이템 이름과 골드 가격이 치환된 문자열로 출력되도록 완성해보세요.",
      "prompt_en": "[Fill Blank] Complete the string prefix so the item and gold variables are interpolated and printed.",
      "hint_ko": "따옴표 바로 앞에 포맷 문자열을 뜻하는 영문자 한 글자를 적으세요.",
      "hint_en": "Place the single-letter f-string prefix right before the quote.",
      "templateCode": "item = \"Potion\"\ngold = 50\nprint(§§\"{item}:{gold}G\")",
      "targetCode": "item = \"Potion\"\ngold = 50\nprint(f\"{item}:{gold}G\")",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "Potion:50G"
        }
      ]
    },
    {
      "id": 5,
      "step": 5,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 두 수의 덧셈 연산 과정과 단어의 글자 수를 하나의 포맷 문자열로 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Assemble the code that formats the addition of a and b alongside the character length of word.",
      "hint_ko": "중괄호 안에는 변수뿐 아니라 덧셈 수식이나 함수 호출식도 그대로 넣을 수 있습니다.",
      "hint_en": "Curly braces in an f-string can contain arithmetic expressions and function calls.",
      "targetCode": "a = 12\nb = 8\nword = \"Python\"\nprint(f\"{a} + {b} = {a + b} ({len(word)})\")",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "12 + 8 = 20 (6)"
        }
      ]
    },
    {
      "id": 6,
      "step": 6,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 단가와 수량을 곱한 총액을 포맷 문자열 안에 수식으로 작성해 출력해보세요.",
      "prompt_en": "[Fill Blank] Complete the expression inside the formatted string to print the total cost.",
      "hint_ko": "중괄호 안에 두 변수를 곱하는 수식을 적어 빈칸을 채우세요.",
      "hint_en": "Put the multiplication expression inside curly braces.",
      "templateCode": "price = int(input())\nqty = int(input())\nprint(f\"Total:§§§§§§§§§§§§§§won\")",
      "targetCode": "price = int(input())\nqty = int(input())\nprint(f\"Total:{price * qty}won\")",
      "testCases": [
        {
          "id": 1,
          "input": "500\n3",
          "expectedOutput": "Total:1500won"
        }
      ]
    },
    {
      "id": 7,
      "step": 7,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 리스트를 순회하며 각 숫자와 그 제곱값을 포맷 문자열로 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Assemble the loop that iterates through nums and prints each number with its square.",
      "hint_ko": "반복문 안에서 f\"{n}^2 = {n ** 2}\" 형태로 매 회차의 계산식을 포맷팅합니다.",
      "hint_en": "Format both n and n ** 2 inside the loop on each line.",
      "targetCode": "nums = [2, 3, 4]\nfor n in nums:\n    print(f\"{n}^2 = {n ** 2}\")",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "2^2 = 4\n3^2 = 9\n4^2 = 16"
        }
      ]
    },
    {
      "id": 8,
      "step": 8,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 리스트 items의 전체 개수와 첫 번째 요소를 하나의 포맷 문자열로 출력해보세요.",
      "prompt_en": "[Fill Blank] Complete the formatted string to print the total count and first element of items.",
      "hint_ko": "items의 0번 인덱스를 꺼내는 식을 중괄호로 감싸 적으세요.",
      "hint_en": "Wrap the index-0 expression of items in curly braces.",
      "templateCode": "items = [\"sword\", \"shield\"]\nprint(f\"Count:{len(items)}/First:§§§§§§§§§§§\")",
      "targetCode": "items = [\"sword\", \"shield\"]\nprint(f\"Count:{len(items)}/First:{items[0]}\")",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "Count:2/First:sword"
        }
      ]
    },
    {
      "id": 9,
      "step": 9,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 점수 리스트의 첫 번째 점수와 마지막 점수의 덧셈식을 포맷 문자열로 완성해보세요.",
      "prompt_en": "[Fill Blank] Complete the formatted string to display the addition of the first and last scores.",
      "hint_ko": "f-string 안에서 첫 번째 요소 값을 삽입하도록 중괄호 식({s[0]})을 채우세요.",
      "hint_en": "Fill in the braced expression ({s[0]}) to interpolate the first element inside the f-string.",
      "templateCode": "s = [70, 80, 90]\nprint(f\"§§§§§§§ + {s[-1]} = {s[0] + s[-1]}\")",
      "targetCode": "s = [70, 80, 90]\nprint(f\"{s[0]} + {s[-1]} = {s[0] + s[-1]}\")",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "70 + 90 = 160"
        }
      ]
    },
    {
      "id": 10,
      "step": 10,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 중괄호 안의 변수들이 실제 입력값으로 치환되어 출력되도록 문법 오류를 수정해보세요.",
      "prompt_en": "[Fix Bug] Fix the string prefix so the variables inside the braces are interpolated and printed.",
      "hint_ko": "중괄호 보간이 동작하려면 여는 따옴표 바로 앞에 접두사 f를 붙여야 합니다.",
      "hint_en": "Prefix the opening quote so Python treats the string as an f-string.",
      "templateCode": "name = input()\npt = int(input())\nprint(s\"{name} scored {pt}\")",
      "targetCode": "name = input()\npt = int(input())\nprint(f\"{name} scored {pt}\")",
      "testCases": [
        {
          "id": 1,
          "input": "Leo\n90",
          "expectedOutput": "Leo scored 90"
        }
      ]
    },
    {
      "id": 11,
      "step": 11,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 레벨과 체력 변수의 값이 문자열 안에 치환되어 출력되도록 코드의 버그를 수정해보세요.",
      "prompt_en": "[Fix Bug] Fix the brackets around lv and hp so their values are interpolated and printed.",
      "hint_ko": "f-string에서 변수나 수식을 넣을 때는 소괄호가 아니라 중괄호를 사용합니다.",
      "hint_en": "Use curly braces instead of parentheses for f-string interpolation.",
      "templateCode": "lv = 10\nhp = 250\nprint(f\"Lv.(lv)/HP:(hp)\")",
      "targetCode": "lv = 10\nhp = 250\nprint(f\"Lv.{lv}/HP:{hp}\")",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "Lv.10/HP:250"
        }
      ]
    },
    {
      "id": 12,
      "step": 12,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 사용자 이름과 레벨을 콜론으로 연결한 포맷 문자열을 변수 tag에 저장하는 한 줄을 완성해보세요.",
      "prompt_en": "[Complete Line] Complete the line that formats user and lv into tag.",
      "hint_ko": "두 변수를 중괄호로 감싸 넣은 포맷 문자열을 tag에 대입하세요.",
      "hint_en": "Assign the formatted string f\"{user}:Lv.{lv}\" to tag.",
      "templateCode": "user = input()\nlv = int(input())\n§§§§§§§§§§§§§§§§§§§§§§§§\nprint(tag)",
      "targetCode": "user = input()\nlv = int(input())\ntag = f\"{user}:Lv.{lv}\"\nprint(tag)",
      "testCases": [
        {
          "id": 1,
          "input": "Ace\n7",
          "expectedOutput": "Ace:Lv.7"
        }
      ]
    },
    {
      "id": 13,
      "step": 13,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 가로와 세로를 곱한 넓이를 포맷 문자열로 출력하는 한 줄을 완성해보세요.",
      "prompt_en": "[Complete Line] Complete the line that prints the area computed by multiplying w and h.",
      "hint_ko": "중괄호 안에 w * h 수식을 넣은 f-string을 print()로 출력하세요.",
      "hint_en": "Write print(f\"Area={w * h}\") on the third line.",
      "templateCode": "w = int(input())\nh = int(input())\n§§§§§§§§§§§§§§§§§§§§§§§",
      "targetCode": "w = int(input())\nh = int(input())\nprint(f\"Area={w * h}\")",
      "testCases": [
        {
          "id": 1,
          "input": "4\n6",
          "expectedOutput": "Area=24"
        }
      ]
    },
    {
      "id": 14,
      "step": 14,
      "type": "quiz",
      "kind": "predict_output",
      "prompt_ko": "[출력 결과 예측] 다음 포맷 문자열과 일반 문자열, 리스트 인덱싱이 결합된 코드의 실행 결과를 예측해보세요.",
      "prompt_en": "[Predict Output] Select the exact output printed when the following Python code runs.",
      "hint_ko": "접두사 f가 있는 문자열과 없는 일반 문자열에서 중괄호가 각각 어떻게 출력되는지 비교해보세요.",
      "hint_en": "Compare how curly braces behave with an f prefix versus without an f prefix.",
      "targetCode": "nums = [10, 20, 30]\nx = nums[-1]\nprint(f\"Val:{x * 2}\")\nprint(\"Raw:{x}\")",
      "choices": [
        "Val:60\nRaw:{x}",
        "Val:60\nRaw:30",
        "Val:{x * 2}\nRaw:{x}",
        "Val:30\nRaw:{x}"
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "Val:60\nRaw:{x}"
        }
      ]
    },
    {
      "id": 15,
      "step": 15,
      "type": "quiz",
      "kind": "predict_output",
      "prompt_ko": "[출력 결과 예측] 다음 반복문과 리스트 끝 요소 추출, 포맷 문자열 출력 코드의 실행 결과를 예측해보세요.",
      "prompt_en": "[Predict Output] Select the exact output printed when the following Python code runs.",
      "hint_ko": "반복문이 끝나는 순간 남아 있는 리스트의 길이와 그때까지 누적된 합계를 추적해보세요.",
      "hint_en": "Trace the remaining list length and accumulated total when the while condition becomes False.",
      "targetCode": "bag = [5, 10, 15]\ntotal = 0\nwhile len(bag) > 1:\n    total += bag.pop()\nprint(f\"Left={len(bag)}, Sum={total}\")",
      "choices": [
        "Left=1, Sum=25",
        "Left=0, Sum=30",
        "Left=1, Sum=15",
        "Left=2, Sum=15"
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "Left=1, Sum=25"
        }
      ]
    }
  ]
};
