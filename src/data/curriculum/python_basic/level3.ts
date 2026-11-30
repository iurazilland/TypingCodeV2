import { PracticeRound } from '@/lib/practiceTypes';

export const PYTHON_LEVEL_3: PracticeRound = {
  "id": "py-basic-r3",
  "language": "python",
  "trackId": "python",
  "moduleId": "py-basic",
  "roundNumber": 3,
  "title_ko": "몫(//), 나머지(%)와 거듭제곱(**) 연산자",
  "title_en": "Floor Division (//), Modulo (%) & Power (**)",
  "description_ko": "나눗셈의 정수 몫(//), 나머지(%), 그리고 거듭제곱(**) 연산자를 익힙니다.",
  "description_en": "Learn integer floor division (//), modulo remainder (%), and exponentiation (**).",
  "totalQuestions": 15,
  "unlockedBlocks": [
    "print"
  ],
  "questions": [
    {
      "id": 1,
      "step": 1,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 두 수의 나눗셈에서 정수 몫만 구해 출력하도록 블록을 조립해보세요.",
      "prompt_en": "[Block] Assemble the blocks to print the integer quotient of the division.",
      "hint_ko": "몫 연산자(//)는 소수점 아래를 버리고 정수 몫만 깔끔하게 구해줍니다.",
      "hint_en": "Floor division (//) discards the fractional part and returns only the integer quotient.",
      "targetCode": "print(17 // 5)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "3"
        }
      ]
    },
    {
      "id": 2,
      "step": 2,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 빈칸에 정수 몫 연산자를 채워 나눗셈의 몫을 출력해보세요.",
      "prompt_en": "[Fill Blank] Fill in the floor division operator to print the integer quotient.",
      "hint_ko": "정수 몫을 구할 때는 슬래시 기호를 두 번 연속으로 붙여 작성합니다.",
      "hint_en": "Write two forward slashes side by side to compute the integer quotient.",
      "templateCode": "print(20 §§§ 3)",
      "targetCode": "print(20 // 3)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "6"
        }
      ]
    },
    {
      "id": 3,
      "step": 3,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 두 나눗셈 수식의 나머지를 위아래 두 줄로 출력해보세요.",
      "prompt_en": "[Block] Assemble the blocks to print the remainders of the two divisions on two lines.",
      "hint_ko": "나머지 연산자(%)는 나눗셈을 한 뒤 나누어떨어지지 않고 남은 값을 구합니다.",
      "hint_en": "The modulo operator (%) returns the remainder left over after division.",
      "targetCode": "print(17 % 5)\nprint(10 % 2)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "2\n0"
        }
      ]
    },
    {
      "id": 4,
      "step": 4,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 빈칸에 나머지 연산자를 채워 나눗셈의 나머지를 출력해보세요.",
      "prompt_en": "[Fill Blank] Fill in the modulo operator to print the remainder of the division.",
      "hint_ko": "나눗셈의 나머지를 구할 때는 퍼센트 기호를 두 수 사이에 넣습니다.",
      "hint_en": "Place the percent symbol between the two numbers to find the remainder.",
      "templateCode": "print(20 §§ 3)",
      "targetCode": "print(20 % 3)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "2"
        }
      ]
    },
    {
      "id": 5,
      "step": 5,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 거듭제곱 연산을 사용해 2의 3제곱을 출력해보세요.",
      "prompt_en": "[Block] Use exponentiation to print 2 raised to the power of 3.",
      "hint_ko": "파이썬에서 거듭제곱은 별표 두 개(**)를 빈틈없이 붙여 표기합니다.",
      "hint_en": "Python uses two asterisks (**) with no space between them for exponentiation.",
      "targetCode": "print(2 ** 3)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "8"
        }
      ]
    },
    {
      "id": 6,
      "step": 6,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 빈칸에 거듭제곱 연산자를 채워 10의 제곱을 출력해보세요.",
      "prompt_en": "[Fill Blank] Fill in the exponentiation operator to print 10 squared.",
      "hint_ko": "밑과 지수 사이에 별표 기호 두 개를 연속으로 입력합니다.",
      "hint_en": "Type two asterisks consecutively between the base and the exponent.",
      "templateCode": "print(10 §§§ 2)",
      "targetCode": "print(10 ** 2)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "100"
        }
      ]
    },
    {
      "id": 7,
      "step": 7,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 소괄호 덧셈의 정수 몫과 거듭제곱·나머지 혼합 수식의 결과를 두 줄로 출력해보세요.",
      "prompt_en": "[Block] Print the integer quotient of the parenthesized sum and the combined power and remainder expression on two lines.",
      "hint_ko": "거듭제곱(**)과 몫(//)·나머지(%)는 덧셈(+)보다 먼저 계산되며, 소괄호가 가장 먼저 계산됩니다.",
      "hint_en": "Parentheses evaluate first, followed by **, //, and %, and finally addition (+).",
      "targetCode": "print((10 + 5) // 4)\nprint(2 ** 3 + 17 % 5)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "3\n10"
        }
      ]
    },
    {
      "id": 8,
      "step": 8,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 빈칸에 나머지 연산자를 채워 소괄호 덧셈 결과를 6으로 나눈 나머지를 출력해보세요.",
      "prompt_en": "[Fill Blank] Fill in the modulo operator to print the remainder of the parenthesized sum divided by 6.",
      "hint_ko": "소괄호 안의 21을 6으로 나눈 나머지를 구하도록 퍼센트 기호를 넣습니다.",
      "hint_en": "Insert the percent sign to get the remainder when 21 is divided by 6.",
      "templateCode": "print((15 + 6) §§ 6)",
      "targetCode": "print((15 + 6) % 6)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "3"
        }
      ]
    },
    {
      "id": 9,
      "step": 9,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 출력 예제와 같은 결과가 나오도록 빈칸에 알맞은 연산자를 채워보세요.",
      "prompt_en": "[Fill Blank] Fill in the blanks with operators so the three lines match the output example.",
      "hint_ko": "첫째 줄에는 정수 몫 연산자(//)를, 셋째 줄에는 거듭제곱 연산자(**)를 차례로 채웁니다.",
      "hint_en": "Use the floor division operator (//) on line 1 and the exponentiation operator (**) on line 3.",
      "templateCode": "print(130 §§§ 60)\nprint(130 % 60)\nprint(3 §§§ 3)",
      "targetCode": "print(130 // 60)\nprint(130 % 60)\nprint(3 ** 3)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "2\n10\n27"
        }
      ]
    },
    {
      "id": 10,
      "step": 10,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 25를 4로 나눈 정수 몫이 출력되도록 잘못된 연산자를 고쳐보세요.",
      "prompt_en": "[Fix Bug] Fix the wrong operator so the integer quotient of 25 divided by 4 is printed.",
      "hint_ko": "거듭제곱 연산자(**) 대신 소수점 아래를 버리는 정수 몫 연산자(//)로 수정해야 합니다.",
      "hint_en": "Replace the power operator with the integer floor division operator.",
      "templateCode": "print(25 ** 4)",
      "targetCode": "print(25 // 4)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "6"
        }
      ]
    },
    {
      "id": 11,
      "step": 11,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 10에 2의 4제곱을 더한 값이 출력되도록 잘못된 연산자를 수정해보세요.",
      "prompt_en": "[Fix Bug] Fix the wrong operator so the expression prints 10 plus 2 to the power of 4.",
      "hint_ko": "2와 4 사이의 정수 몫 연산자(//)를 거듭제곱 연산자(**)로 고쳐야 16이 더해집니다.",
      "hint_en": "Change the floor division operator between 2 and 4 to the exponentiation operator.",
      "templateCode": "print(10 + 2 // 4)",
      "targetCode": "print(10 + 2 ** 4)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "26"
        }
      ]
    },
    {
      "id": 12,
      "step": 12,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 첫째 줄의 몫 출력에 이어 둘째 줄에 50을 8로 나눈 나머지를 출력하는 코드를 작성해보세요.",
      "prompt_en": "[Complete Line] Following line 1, write line 2 to print the remainder of 50 divided by 8.",
      "hint_ko": "첫째 줄과 같은 숫자에 나머지 연산자를 적용하여 print() 문을 작성해보세요.",
      "hint_en": "Write a print() statement using the modulo operator on 50 and 8.",
      "templateCode": "print(50 // 8)\n§§§§§§§§§§§§§§",
      "targetCode": "print(50 // 8)\nprint(50 % 8)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "6\n2"
        }
      ]
    },
    {
      "id": 13,
      "step": 13,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 둘째 줄에 2와 3을 소괄호로 먼저 더한 뒤 2제곱해 출력하는 코드를 작성해보세요.",
      "prompt_en": "[Complete Line] Write line 2 to add 2 and 3 in parentheses and square the sum.",
      "hint_ko": "소괄호로 묶은 덧셈식 뒤에 거듭제곱 연산자와 지수 2를 이어 적어보세요.",
      "hint_en": "Follow the parenthesized addition with the exponentiation operator and 2 inside print().",
      "templateCode": "print(2 + 3 ** 2)\n§§§§§§§§§§§§§§§§§§§§",
      "targetCode": "print(2 + 3 ** 2)\nprint((2 + 3) ** 2)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "11\n25"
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
      "hint_ko": "실수 나눗셈(/), 정수 몫(//), 나머지(%) 연산자의 결과 차이를 차례대로 비교해보세요.",
      "hint_en": "Compare the results of float division (/), floor division (//), and modulo (%) in order.",
      "targetCode": "print(15 / 2)\nprint(15 // 2)\nprint(15 % 2)",
      "choices": [
        "7.5\n7\n1",
        "7\n7.5\n1",
        "7.5\n8\n1",
        "7.0\n7\n2"
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "7.5\n7\n1"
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
      "hint_ko": "첫째 줄은 거듭제곱(2 ** 3)이 가장 먼저 계산되고, 둘째 줄은 소괄호 덧셈 후 정수 몫을 구합니다.",
      "hint_en": "Line 1 evaluates exponentiation (2 ** 3) first, and line 2 computes floor division after the parenthesized sum.",
      "targetCode": "print(10 + 2 ** 3)\nprint((10 + 2) // 5)",
      "choices": [
        "1728\n2",
        "18\n2",
        "18\n2.4",
        "16\n2"
      ],
      "correctChoiceIndex": 1,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "18\n2"
        }
      ]
    }
  ]
};
