import { PracticeRound } from '@/lib/practiceTypes';

export const PYTHON_LEVEL_29: PracticeRound = {
  "id": "py-basic-r29",
  "language": "python",
  "trackId": "python",
  "moduleId": "py-basic",
  "roundNumber": 29,
  "title_ko": "중첩 if문(Nested if)과 빈 블록 pass",
  "title_en": "Nested if Statements & pass Keyword",
  "description_ko": "조건문 안에 또 다른 조건문을 넣는 중첩 if 구조(8칸 들여쓰기)와 아무 동작 없이 넘어가는 pass 키워드를 익힙니다.",
  "description_en": "Master nested if statements (8-space indentation) and the no-op pass placeholder keyword.",
  "totalQuestions": 15,
  "unlockedBlocks": [
    "comment",
    "print",
    "variable",
    "input",
    "type",
    "if"
  ],
  "questions": [
    {
      "id": 1,
      "step": 1,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 중첩 조건문을 사용해 정수 n이 양수일 때 100 이상인지 한 번 더 검사하도록 블록을 조립해보세요.",
      "prompt_en": "[Block] Use a nested conditional inside the positive check to test whether n is at least 100.",
      "hint_ko": "바깥 if 안의 중첩 if 헤더는 4칸, 그 안의 print(\"Big\")은 8칸 들여쓰기됩니다.",
      "hint_en": "The nested if header is indented 4 spaces, and print(\"Big\") inside it is indented 8 spaces.",
      "targetCode": "n = int(input())\nif n > 0:\n    if n >= 100:\n        print(\"Big\")\nprint(\"End\")",
      "testCases": [
        {
          "id": 1,
          "input": "150",
          "expectedOutput": "Big\nEnd"
        }
      ]
    },
    {
      "id": 2,
      "step": 2,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 정수 n이 양수일 때 짝수인지 한 번 더 검사하도록 중첩 조건문 빈칸을 채워보세요.",
      "prompt_en": "[Fill Blank] Fill in the conditional keyword on line 3 to complete the nested even check.",
      "hint_ko": "4칸 들여쓰기된 안쪽 조건문도 바깥과 똑같이 조건 키워드로 시작합니다.",
      "hint_en": "Start the 4-space indented inner check with the same conditional keyword.",
      "templateCode": "n = int(input())\nif n > 0:\n    §§§ n % 2 == 0:\n        print(\"PosEven\")",
      "targetCode": "n = int(input())\nif n > 0:\n    if n % 2 == 0:\n        print(\"PosEven\")",
      "testCases": [
        {
          "id": 1,
          "input": "8",
          "expectedOutput": "PosEven"
        }
      ]
    },
    {
      "id": 3,
      "step": 3,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 중첩 조건문으로 n이 양수일 때는 짝수와 홀수를 구분하고 양수가 아닐 때는 별도 분기로 처리해보세요.",
      "prompt_en": "[Block] Use a nested two-way check when n is positive to separate even and odd numbers from non-positive numbers.",
      "hint_ko": "바깥 조건(n > 0)이 참일 때만 안쪽 if - else로 들어가고, 거짓이면 바깥 else로 이동합니다.",
      "hint_en": "Only when n > 0 is True does execution enter the inner if-else; otherwise it jumps to the outer else.",
      "targetCode": "n = int(input())\nif n > 0:\n    if n % 2 == 0:\n        print(\"Plus Even\")\n    else:\n        print(\"Plus Odd\")\nelse:\n    print(\"Zero or Minus\")",
      "testCases": [
        {
          "id": 1,
          "input": "8",
          "expectedOutput": "Plus Even"
        }
      ]
    },
    {
      "id": 4,
      "step": 4,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 아이디는 일치하지만 비밀번호가 다를 때를 처리하도록 안쪽 조건문의 분기 빈칸을 채워보세요.",
      "prompt_en": "[Fill Blank] Fill in the fallback keyword for the inner password check on line 6.",
      "hint_ko": "안쪽 if pw_in == \"1234\":와 같은 4칸 들여쓰기 줄에 나머지 분기 키워드를 적습니다.",
      "hint_en": "Write the fallback keyword aligned with the inner if at 4 spaces.",
      "templateCode": "id_in = input()\npw_in = input()\nif id_in == \"admin\":\n    if pw_in == \"1234\":\n        print(\"Admin OK\")\n    §§§§§:\n        print(\"Wrong PW\")\nelse:\n    print(\"No User\")",
      "targetCode": "id_in = input()\npw_in = input()\nif id_in == \"admin\":\n    if pw_in == \"1234\":\n        print(\"Admin OK\")\n    else:\n        print(\"Wrong PW\")\nelse:\n    print(\"No User\")",
      "testCases": [
        {
          "id": 1,
          "input": "admin\n0000",
          "expectedOutput": "Wrong PW"
        }
      ]
    },
    {
      "id": 5,
      "step": 5,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 정수 n이 음수일 때는 아무 동작 없이 빈 블록을 통과하고 그렇지 않을 때만 n을 출력해보세요.",
      "prompt_en": "[Block] Do nothing when n is negative and print n otherwise before the final message.",
      "hint_ko": "pass는 문법상 들여쓰기 블록이 필요하지만 아무 작업도 하지 않고 지나가고 싶을 때 사용합니다.",
      "hint_en": "pass is a null operation used when syntax requires an indented block but no action is needed.",
      "targetCode": "n = int(input())\nif n < 0:\n    pass\nelse:\n    print(n)\nprint(\"Done\")",
      "testCases": [
        {
          "id": 1,
          "input": "-5",
          "expectedOutput": "Done"
        }
      ]
    },
    {
      "id": 6,
      "step": 6,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] mode가 \"mute\"일 때는 아무 작업도 하지 않고 넘어가도록 빈 블록의 빈칸을 채워보세요.",
      "prompt_en": "[Fill Blank] Fill in the no-op placeholder keyword so \"mute\" mode does nothing.",
      "hint_ko": "영어로 지나가다·통과하다를 뜻하는 소문자 키워드로 빈 블록을 채웁니다.",
      "hint_en": "Use the lowercase English keyword meaning \"to move past / skip\".",
      "templateCode": "mode = input()\nif mode == \"mute\":\n    §§§§§\nelse:\n    print(\"Beep\")\nprint(\"OK\")",
      "targetCode": "mode = input()\nif mode == \"mute\":\n    pass\nelse:\n    print(\"Beep\")\nprint(\"OK\")",
      "testCases": [
        {
          "id": 1,
          "input": "mute",
          "expectedOutput": "OK"
        }
      ]
    },
    {
      "id": 7,
      "step": 7,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 정수 x가 양수일 때, 짝수이면 아무 작업 없이 넘어가고 홀수이면 res에 x를 누적해 더한 뒤 최종 res를 출력해보세요.",
      "prompt_en": "[Block] When x is positive, do nothing if x is even, or add x to res if odd, then print res.",
      "hint_ko": "x가 양수이면서 짝수일 때는 pass가 실행되어 res가 초기값 10 그대로 유지됩니다.",
      "hint_en": "When x is positive and even, pass executes and leaves res unchanged at 10.",
      "targetCode": "x = int(input())\nres = 10\nif x > 0:\n    if x % 2 == 0:\n        pass\n    else:\n        res += x\nprint(res)",
      "testCases": [
        {
          "id": 1,
          "input": "6",
          "expectedOutput": "10"
        }
      ]
    },
    {
      "id": 8,
      "step": 8,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 정수 n이 양수이면서 짝수일 때만 n을 2로 나눈 정수 몫으로 갱신하도록 빈칸을 채워보세요.",
      "prompt_en": "[Fill Blank] Fill in the compound operator to update n with its integer quotient by 2 when positive and even.",
      "hint_ko": "슬래시 두 개와 등호를 붙인 몫 복합 대입 연산자를 8칸 들여쓰기 뒤에 작성합니다.",
      "hint_en": "Use the double-slash-equals operator to update n with its integer quotient.",
      "templateCode": "n = int(input())\nif n > 0:\n    if n % 2 == 0:\n        n §§§§ 2\n    else:\n        pass\nprint(n)",
      "targetCode": "n = int(input())\nif n > 0:\n    if n % 2 == 0:\n        n //= 2\n    else:\n        pass\nprint(n)",
      "testCases": [
        {
          "id": 1,
          "input": "14",
          "expectedOutput": "7"
        }
      ]
    },
    {
      "id": 9,
      "step": 9,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 출금액(amt)이 1 이상 잔액(bal) 이하일 때만 잔액을 차감하고 그 외에는 아무 처리 없이 넘어가도록 조건문을 완성해보세요.",
      "prompt_en": "[Fill Blank] Fill in the blanks so bal decreases only when amt is a valid positive withdrawal within the current balance.",
      "hint_ko": "빈 블록을 통과시키는 키워드(pass)와 다중 조건 분기 키워드(elif)를 차례로 채웁니다.",
      "hint_en": "Enter the no-op placeholder keyword (pass) and the multi-way branch keyword (elif) in order.",
      "templateCode": "bal = 100\namt = int(input())\nif amt <= 0:\n    §§§§§\n§§§§§ amt <= bal:\n    bal -= amt\nelse:\n    pass\nprint(bal)",
      "targetCode": "bal = 100\namt = int(input())\nif amt <= 0:\n    pass\nelif amt <= bal:\n    bal -= amt\nelse:\n    pass\nprint(bal)",
      "testCases": [
        {
          "id": 1,
          "input": "-10",
          "expectedOutput": "100"
        }
      ]
    },
    {
      "id": 10,
      "step": 10,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 음수일 때 아무 동작 없이 넘어가도록 잘못 적힌 단어를 파이썬 예약어로 수정해보세요.",
      "prompt_en": "[Fix Bug] Replace the invalid word on line 3 with the proper Python no-op keyword.",
      "hint_ko": "파이썬에서 빈 블록을 그냥 통과할 때 쓰는 예약어로 고쳐야 NameError가 발생하지 않습니다.",
      "hint_en": "Replace the undefined identifier with Python’s no-op keyword.",
      "templateCode": "n = int(input())\nif n < 0:\n    skip\nelse:\n    n += 10\nprint(n)",
      "targetCode": "n = int(input())\nif n < 0:\n    pass\nelse:\n    n += 10\nprint(n)",
      "testCases": [
        {
          "id": 1,
          "input": "-5",
          "expectedOutput": "-5"
        }
      ]
    },
    {
      "id": 11,
      "step": 11,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 양수이면서 100 이상일 때 첫 번째 안쪽 분기가 실행되도록 중첩 조건문의 부등호 방향을 수정해보세요.",
      "prompt_en": "[Fix Bug] Fix the relational operator in the nested if condition so it tests for at least 100.",
      "hint_ko": "현재 안쪽 조건이 100 이하로 되어 있습니다. 100 이상이 되도록 부등호를 반대로 고쳐보세요.",
      "hint_en": "Reverse the angle bracket in the inner condition so it tests for at least 100.",
      "templateCode": "n = int(input())\nif n > 0:\n    if n <= 100:\n        print(\"VIP\")\n    else:\n        print(\"Member\")",
      "targetCode": "n = int(input())\nif n > 0:\n    if n >= 100:\n        print(\"VIP\")\n    else:\n        print(\"Member\")",
      "testCases": [
        {
          "id": 1,
          "input": "120",
          "expectedOutput": "VIP"
        }
      ]
    },
    {
      "id": 12,
      "step": 12,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 바깥 양수 조건문 안에서 변수 n이 100 이상인지 한 번 더 검사하는 중첩 조건문 헤더 한 줄을 작성해보세요.",
      "prompt_en": "[Complete Line] Write the 4-space indented nested conditional header checking whether n is at least 100.",
      "hint_ko": "4칸 들여쓰기를 유지하며 if n >= 100:을 작성해보세요.",
      "hint_en": "Keep the 4-space indentation and write if n >= 100:.",
      "templateCode": "n = int(input())\nif n > 0:\n    §§§§§§§§§§§§§\n        print(\"Big\")",
      "targetCode": "n = int(input())\nif n > 0:\n    if n >= 100:\n        print(\"Big\")",
      "testCases": [
        {
          "id": 1,
          "input": "150",
          "expectedOutput": "Big"
        }
      ]
    },
    {
      "id": 13,
      "step": 13,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] n이 음수일 때 아무 처리 없이 넘어가도록 빈 블록을 채우는 한 줄을 셋째 줄에 작성해보세요.",
      "prompt_en": "[Complete Line] Write the 4-space indented placeholder statement that does nothing when n is negative.",
      "hint_ko": "4칸 들여쓰기 뒤에 통과 키워드를 작성해보세요.",
      "hint_en": "Keep the 4-space indentation and write pass.",
      "templateCode": "n = int(input())\nif n < 0:\n    §§§§§\nelse:\n    print(n)\nprint(\"Done\")",
      "targetCode": "n = int(input())\nif n < 0:\n    pass\nelse:\n    print(n)\nprint(\"Done\")",
      "testCases": [
        {
          "id": 1,
          "input": "-5",
          "expectedOutput": "Done"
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
      "hint_ko": "x = 6이 바깥 조건과 안쪽 짝수 조건에서 참이 되어 pass를 만났을 때 res의 값이 어떻게 되는지 확인해보세요.",
      "hint_en": "Trace x = 6 into the outer and inner conditions, and observe what pass does to res.",
      "targetCode": "x = 6\nres = 10\nif x > 0:\n    if x % 2 == 0:\n        pass\n    else:\n        res += x\nelse:\n    res -= 5\nprint(res)",
      "choices": [
        "10",
        "16",
        "5",
        "6"
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "10"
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
      "hint_ko": "바깥 if에서 pt += 50이 실행된 뒤 안쪽 중첩 조건의 else 분기가 실행되고, 바깥 elif는 건너뛰어집니다.",
      "hint_en": "After pt += 50 runs in the outer if, trace the nested else branch and note that the outer elif is skipped.",
      "targetCode": "n = 70\npt = 100\nif n >= 50:\n    pt += 50\n    if n % 20 == 0:\n        pass\n    else:\n        pt -= 10\nelif n >= 30:\n    pt += 20\nprint(pt)",
      "choices": [
        "140",
        "150",
        "160",
        "120"
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "140"
        }
      ]
    }
  ]
};
