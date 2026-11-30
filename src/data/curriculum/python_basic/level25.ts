import { PracticeRound } from '@/lib/practiceTypes';

export const PYTHON_LEVEL_25: PracticeRound = {
  "id": "py-basic-r25",
  "language": "python",
  "trackId": "python",
  "moduleId": "py-basic",
  "roundNumber": 25,
  "title_ko": "논리 반전 not과 복합 논리식 읽기",
  "title_en": "Logical Negation not & Compound Logical Expressions",
  "description_ko": "참과 거짓을 반대로 뒤집는 not 연산자와 not ➔ and ➔ or 연산 우선순위를 익힙니다.",
  "description_en": "Master logical negation (not) and operator precedence (not -> and -> or) in compound expressions.",
  "totalQuestions": 15,
  "unlockedBlocks": [
    "comment",
    "print",
    "variable",
    "input",
    "type"
  ],
  "questions": [
    {
      "id": 1,
      "step": 1,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 두 불리언 상수를 각각 논리 반전 연산자로 뒤집어 출력해보세요.",
      "prompt_en": "[Block] Invert both boolean constants using logical negation and print each result.",
      "hint_ko": "not True는 False가 되고, not False는 True가 됩니다.",
      "hint_en": "not True evaluates to False, and not False evaluates to True.",
      "targetCode": "print(not True)\nprint(not False)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "False\nTrue"
        }
      ]
    },
    {
      "id": 2,
      "step": 2,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 변수 is_locked의 불리언 값을 반대로 뒤집도록 논리 반전 빈칸을 채워보세요.",
      "prompt_en": "[Fill Blank] Fill in the logical negation keyword to invert is_locked.",
      "hint_ko": "참과 거짓을 반대로 바꿀 때는 영어로 부정을 뜻하는 소문자 키워드를 앞에 붙입니다.",
      "hint_en": "Place the lowercase English negation word right before the variable.",
      "templateCode": "is_locked = False\nprint(§§§§ is_locked)",
      "targetCode": "is_locked = False\nprint(not is_locked)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "True"
        }
      ]
    },
    {
      "id": 3,
      "step": 3,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 나이가 19세 미만인지 비교한 결과를 논리 반전으로 뒤집어 미성년자가 아닌지 판별해보세요.",
      "prompt_en": "[Block] Negate the comparison checking whether age is under 19 to determine if the person is not a minor.",
      "hint_ko": "age < 19가 False이므로 그 앞에 not을 붙인 not (age < 19)는 True가 됩니다.",
      "hint_en": "Because age < 19 is False, placing not in front of (age < 19) evaluates to True.",
      "targetCode": "age = int(input())\nprint(not (age < 19))",
      "testCases": [
        {
          "id": 1,
          "input": "22",
          "expectedOutput": "True"
        }
      ]
    },
    {
      "id": 4,
      "step": 4,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 괄호 안의 같음 비교 결과를 반대로 뒤집어 x가 0이 아닌지 판별하도록 빈칸을 채워보세요.",
      "prompt_en": "[Fill Blank] Fill in the logical negation keyword to invert the equality check on x.",
      "hint_ko": "괄호로 묶인 비교식의 결과를 반대로 뒤집는 키워드를 넣습니다.",
      "hint_en": "Precede the parenthesized equality check with the negation keyword.",
      "templateCode": "x = int(input())\nprint(§§§§ (x == 0))",
      "targetCode": "x = int(input())\nprint(not (x == 0))",
      "testCases": [
        {
          "id": 1,
          "input": "5",
          "expectedOutput": "True"
        }
      ]
    },
    {
      "id": 5,
      "step": 5,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 체력(hp)은 남아 있지 않으면서 보호막(shield)은 남아 있는지 불리언 변환과 논리 연산으로 판별해보세요.",
      "prompt_en": "[Block] Check whether hp has no remaining value while shield still has value using boolean casting and logical operators.",
      "hint_ko": "hp가 0이면 bool(hp)는 False이고 not bool(hp)는 True가 되어 오른쪽 조건과 and로 결합됩니다.",
      "hint_en": "When hp is 0, bool(hp) is False and not bool(hp) becomes True.",
      "targetCode": "hp = 0\nshield = 30\nprint(not bool(hp) and bool(shield))",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "True"
        }
      ]
    },
    {
      "id": 6,
      "step": 6,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 문자열 msg가 비어 있는지 확인하도록 불리언 변환 결과를 뒤집는 빈칸을 채워보세요.",
      "prompt_en": "[Fill Blank] Fill in the negation keyword to check whether string msg is empty.",
      "hint_ko": "빈 문자열의 bool(msg) 결과인 False를 True로 뒤집는 키워드를 입력합니다.",
      "hint_en": "Invert the False result of bool(msg) using the negation keyword.",
      "templateCode": "msg = \"\"\nprint(§§§§ bool(msg))",
      "targetCode": "msg = \"\"\nprint(not bool(msg))",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "True"
        }
      ]
    },
    {
      "id": 7,
      "step": 7,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 차단 상태(banned)가 아니면서 레벨(lv)이 10 이상이거나 VIP 회원인지 판별해보세요.",
      "prompt_en": "[Block] Check that the user is not banned and either has lv at least 10 or is a VIP.",
      "hint_ko": "괄호 안의 (lv >= 10 or vip)가 먼저 계산된 뒤 not banned와 and로 결합됩니다.",
      "hint_en": "The parenthesized (lv >= 10 or vip) is evaluated first and then combined with not banned.",
      "targetCode": "banned = False\nlv = 8\nvip = True\nprint(not banned and (lv >= 10 or vip))",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "True"
        }
      ]
    },
    {
      "id": 8,
      "step": 8,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 비가 오지 않으면서 동시에 기온이 20도 이상인지 판별하도록 논리 연산자 빈칸을 채워보세요.",
      "prompt_en": "[Fill Blank] Fill in the logical keyword to check whether it is not raining and temp is at least 20.",
      "hint_ko": "not rain이 먼저 계산된 뒤 오른쪽 기온 조건과 동시에 만족해야 하므로 키워드를 씁니다.",
      "hint_en": "Combine not rain with temp >= 20 using the conjunction keyword.",
      "templateCode": "rain = False\ntemp = 24\nprint(not rain §§§§ temp >= 20)",
      "targetCode": "rain = False\ntemp = 24\nprint(not rain and temp >= 20)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "True"
        }
      ]
    },
    {
      "id": 9,
      "step": 9,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 4를 더한 n이 홀수가 아니면서 10 이상이거나 0인지 판별하도록 빈칸을 채워보세요.",
      "prompt_en": "[Fill Blank] Fill in the blank to check that updated n is not odd and is either at least 10 or equal to 0.",
      "hint_ko": "불리언 결과를 반대로 뒤집는 논리 반전 키워드(not)를 빈칸에 채웁니다.",
      "hint_en": "Fill in the logical negation keyword (not) to invert the boolean result.",
      "templateCode": "n = int(input())\nn += 4\nprint(§§§§ bool(n % 2) and (n >= 10 or n == 0))",
      "targetCode": "n = int(input())\nn += 4\nprint(not bool(n % 2) and (n >= 10 or n == 0))",
      "testCases": [
        {
          "id": 1,
          "input": "8",
          "expectedOutput": "True"
        }
      ]
    },
    {
      "id": 10,
      "step": 10,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 불리언 변수 err의 값을 반대로 뒤집도록 잘못된 논리 키워드를 수정해보세요.",
      "prompt_en": "[Fix Bug] Fix the logical keyword so that the boolean value of err is inverted.",
      "hint_ko": "단일 불리언 값을 반대로 뒤집을 때는 논리 반전 키워드(not)를 사용해야 합니다.",
      "hint_en": "A standalone ! is a syntax error in Python; use the negation keyword followed by a space.",
      "templateCode": "err = False\nprint(and err)",
      "targetCode": "err = False\nprint(not err)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "True"
        }
      ]
    },
    {
      "id": 11,
      "step": 11,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 두 변수 a와 b 중 하나라도 참인 경우를 반대로 뒤집도록 괄호 안의 연산자를 수정해보세요.",
      "prompt_en": "[Fix Bug] Fix the operator inside the parentheses to negate whether either a or b holds.",
      "hint_ko": "not (a or b)가 되도록 괄호 안의 비교 기호(==)를 선택 만족 키워드(or)로 고쳐보세요.",
      "hint_en": "To check that neither a nor b is True, negate their disjunction inside the parentheses.",
      "templateCode": "a = False\nb = True\nprint(not (a == b))",
      "targetCode": "a = False\nb = True\nprint(not (a or b))",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "False"
        }
      ]
    },
    {
      "id": 12,
      "step": 12,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 바쁘지 않으면서(busy의 반대) 동시에 준비된 상태(ready)인지 판별해 변수 go에 저장하는 한 줄을 작성해보세요.",
      "prompt_en": "[Complete Line] Write the line that stores whether busy is not set and ready is set in variable go.",
      "hint_ko": "go = not busy and ready 형태로 두 불리언 변수의 논리 연산 결과를 저장해보세요.",
      "hint_en": "Write go = not busy and ready to store the combined condition.",
      "templateCode": "busy = False\nready = True\n§§§§§§§§§§§§§§§§§§§§§§§§\nprint(go)",
      "targetCode": "busy = False\nready = True\ngo = not busy and ready\nprint(go)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "True"
        }
      ]
    },
    {
      "id": 13,
      "step": 13,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 정수 n을 불리언으로 변환한 뒤 그 결과를 반대로 뒤집어 출력하는 한 줄을 작성해보세요.",
      "prompt_en": "[Complete Line] Write the line that converts n to a boolean, inverts it, and prints the result.",
      "hint_ko": "n이 0일 때만 True가 출력되도록 print(not bool(n))을 작성해보세요.",
      "hint_en": "Write print(not bool(n)) so it outputs True only when n is 0.",
      "templateCode": "n = int(input())\n§§§§§§§§§§§§§§§§§§§",
      "targetCode": "n = int(input())\nprint(not bool(n))",
      "testCases": [
        {
          "id": 1,
          "input": "0",
          "expectedOutput": "True"
        }
      ]
    },
    {
      "id": 14,
      "step": 14,
      "type": "quiz",
      "kind": "predict_output",
      "prompt_ko": "[출력 결과 예측] 다음 파이썬 코드의 실행 결과를 선택해보세요.",
      "prompt_en": "[Predict Output] Select the exact output of the following Python code.",
      "hint_ko": "괄호가 없는 첫째 줄은 not ➔ and ➔ or 순서로 계산되고, 둘째 줄은 괄호 안의 or가 먼저 계산된다는 점을 비교해보세요.",
      "hint_en": "Line 1 follows default precedence (not -> and -> or), while line 2 evaluates the parenthesized or before not.",
      "targetCode": "print(not True or True and False)\nprint(not (False or True))",
      "choices": [
        "False\nFalse",
        "True\nFalse",
        "False\nTrue",
        "True\nTrue"
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "False\nFalse"
        }
      ]
    },
    {
      "id": 15,
      "step": 15,
      "type": "quiz",
      "kind": "predict_output",
      "prompt_ko": "[출력 결과 예측] 다음 파이썬 코드의 실행 결과를 선택해보세요.",
      "prompt_en": "[Predict Output] Select the exact output of the following Python code.",
      "hint_ko": "x -= 6 수행 후 x가 0이 되었을 때 not bool(x)의 값과 괄호로 묶인 복합 논리식을 차례로 계산해보세요.",
      "hint_en": "After x -= 6 makes x equal to 0, evaluate not bool(x) and the parenthesized expression.",
      "targetCode": "x = 6\ny = 3\nx -= 6\nprint(not bool(x) and (y % 2 == 1 or x > 0))",
      "choices": [
        "True",
        "False",
        "0",
        "1"
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "True"
        }
      ]
    }
  ]
};
