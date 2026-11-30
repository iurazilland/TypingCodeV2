import { PracticeRound } from '@/lib/practiceTypes';

export const PYTHON_LEVEL_68: PracticeRound = {
  "id": "py-basic-r68",
  "language": "python",
  "trackId": "python",
  "moduleId": "py-basic",
  "roundNumber": 68,
  "title_ko": "68레벨: 다중 값 반환(return a, b) 언패킹과 조건부 조기 return",
  "title_en": "Level 68: Multiple Return Unpacking & Early Conditional return",
  "description_ko": "쉼표로 여러 값을 동시에 반환해 언패킹으로 받는 방법과, 조건문·반복문 안에서 조기 return으로 함수를 종료하는 패턴을 익힙니다.",
  "description_en": "Learn to return multiple values as a tuple, unpack them on call, and use early conditional returns in loops.",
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
    "tuple",
    "dict",
    "set",
    "iter",
    "method",
    "def",
    "return"
  ],
  "questions": [
    {
      "id": 1,
      "step": 1,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 나눗셈의 몫과 나머지를 한꺼번에 반환하고 그 결과 튜플을 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Return both the quotient and remainder from the function and print the returned tuple.",
      "hint_ko": "return 뒤에 여러 값을 쉼표로 나열하면 자동으로 하나의 튜플로 묶여서 반환됩니다.",
      "hint_en": "Returning comma-separated values automatically packs them into a tuple.",
      "targetCode": "def div_info(a, b):\n    return a // b, a % b\nres = div_info(17, 5)\nprint(res)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "(3, 2)"
        }
      ]
    },
    {
      "id": 2,
      "step": 2,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 전달받은 리스트의 최솟값과 최댓값을 순서대로 동시에 반환해보세요.",
      "prompt_en": "[Fill Blank] Return the lowest and highest values of the parameter list separated by a comma.",
      "hint_ko": "최솟값 내장 함수 호출과 최댓값 내장 함수 호출을 쉼표와 공백으로 이어 적으세요.",
      "hint_en": "Write the min and max function calls on nums separated by a comma and space.",
      "templateCode": "def min_max(nums):\n    return §§§§§§§§§§§§§§§§§§§§§\nprint(min_max([4, 9, 2]))",
      "targetCode": "def min_max(nums):\n    return min(nums), max(nums)\nprint(min_max([4, 9, 2]))",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "(2, 9)"
        }
      ]
    },
    {
      "id": 3,
      "step": 3,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 함수가 반환한 몫과 나머지 두 값을 두 변수에 바로 언패킹해 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Unpack the two return values of the division function into separate variables and print them.",
      "hint_ko": "튜플 언패킹처럼 호출문 왼쪽에 두 변수를 쉼표로 적으면 반환값들이 순서대로 나뉘어 저장됩니다.",
      "hint_en": "Unpack multiple return values directly into comma-separated variables on the left of =.",
      "targetCode": "def div_info(a, b):\n    return a // b, a % b\nq, r = div_info(17, 5)\nprint(f\"Q={q}/R={r}\")",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "Q=3/R=2"
        }
      ]
    },
    {
      "id": 4,
      "step": 4,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 반환된 첫 글자와 끝 글자를 아래 출력문에서 사용하는 두 변수에 언패킹해보세요.",
      "prompt_en": "[Fill Blank] Unpack the returned first and last characters into the two variables printed on the last line.",
      "hint_ko": "마지막 줄 print() 안에 적힌 두 변수 이름을 쉼표와 공백으로 나란히 적으세요.",
      "hint_en": "Write the two variable names used in print() separated by a comma and space.",
      "templateCode": "def ends(s):\n    return s[0], s[-1]\n§§§§§§§§§§§§ = ends(\"python\")\nprint(first, last)",
      "targetCode": "def ends(s):\n    return s[0], s[-1]\nfirst, last = ends(\"python\")\nprint(first, last)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "p n"
        }
      ]
    },
    {
      "id": 5,
      "step": 5,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 점수가 80점 이상이면 즉시 합격 문자열을 조기 반환하고, 아니면 불합격 문자열을 반환하는 함수를 조립해보세요.",
      "prompt_en": "[Block] Return the pass string early when the score is at least 80, otherwise return the fail string.",
      "hint_ko": "if 조건이 참이어서 return이 실행되면 함수가 바로 끝나므로 else 없이도 깔끔하게 분기됩니다.",
      "hint_en": "Because return exits the function immediately, the fallback return below needs no else block.",
      "targetCode": "def grade(score):\n    if score >= 80:\n        return \"Pass\"\n    return \"Fail\"\nprint(grade(85), grade(70))",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "Pass Fail"
        }
      ]
    },
    {
      "id": 6,
      "step": 6,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 홀수일 때는 빈 값을 조기 반환하고 짝수일 때만 절반을 반환하도록 채워보세요.",
      "prompt_en": "[Fill Blank] Exit early with the empty constant when the number is odd so the first call yields no value.",
      "hint_ko": "반환 키워드와 빈 값 상수를 공백으로 연결해 조기 반환문을 작성하세요.",
      "hint_en": "Write the return statement that sends back the null constant.",
      "templateCode": "def safe_half(n):\n    if n % 2 != 0:\n        §§§§§§§§§§§§\n    return n // 2\nprint(safe_half(7), safe_half(8))",
      "targetCode": "def safe_half(n):\n    if n % 2 != 0:\n        return None\n    return n // 2\nprint(safe_half(7), safe_half(8))",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "None 4"
        }
      ]
    },
    {
      "id": 7,
      "step": 7,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 리스트 순회 중 짝수를 만나면 즉시 참을 반환하고, 끝까지 없으면 반복문 바깥에서 거짓을 반환하는 함수를 조립해보세요.",
      "prompt_en": "[Block] Return True immediately when an even number is found in the loop, or return False after the loop.",
      "hint_ko": "반복문 안에서는 찾았을 때만 return True를 하고, return False는 반드시 반복문이 끝난 바깥에 둡니다.",
      "hint_en": "Return True inside the loop upon finding a match, and place return False outside after the loop.",
      "targetCode": "def has_even(nums):\n    for x in nums:\n        if x % 2 == 0:\n            return True\n    return False\nprint(has_even([1, 4, 5]))",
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
      "prompt_ko": "[빈칸 채우기] 기준 이상인 첫 숫자를 찾으면 즉시 반환하고, 끝까지 못 찾으면 빈 값을 반환하도록 채워보세요.",
      "prompt_en": "[Fill Blank] Complete the fallback statement after the loop to send back the empty value when no match is found.",
      "hint_ko": "반복문이 끝날 때까지 반환되지 않았을 때 빈 값 상수를 돌려주는 문장을 적으세요.",
      "hint_en": "Return the null constant after the for loop.",
      "templateCode": "def find_big(nums, cut):\n    for x in nums:\n        if x >= cut:\n            return x\n    §§§§§§§§§§§§\nprint(find_big([10, 25, 30], 20))",
      "targetCode": "def find_big(nums, cut):\n    for x in nums:\n        if x >= cut:\n            return x\n    return None\nprint(find_big([10, 25, 30], 20))",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "25"
        }
      ]
    },
    {
      "id": 9,
      "step": 9,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 리스트의 합계와 원소 개수를 다중 반환 함수로 한꺼번에 구해 두 변수에 언패킹해보세요.",
      "prompt_en": "[Fill Blank] Complete the multi-value function and unpack the total and element count into two variables.",
      "hint_ko": "다중 값을 돌려주는 반환 키워드(return)와 호출부에서 언패킹할 두 변수(s, c)를 차례로 채우세요.",
      "hint_en": "Fill in the multi-value return keyword (return) and the two unpacked variables (s, c) at the call site in order.",
      "templateCode": "def sum_len(nums):\n    if len(nums) == 0:\n        return 0, 0\n    §§§§§§§ sum(nums), len(nums)\n§§§§§ = sum_len([10, 20, 30])\nprint(s, c)",
      "targetCode": "def sum_len(nums):\n    if len(nums) == 0:\n        return 0, 0\n    return sum(nums), len(nums)\ns, c = sum_len([10, 20, 30])\nprint(s, c)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "60 3"
        }
      ]
    },
    {
      "id": 10,
      "step": 10,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 리스트 안에 찾는 값이 존재할 때만 참을 조기 반환하도록 비교 조건을 수정해보세요.",
      "prompt_en": "[Fix Bug] Fix the comparison condition inside the loop so it returns true only when the target value is found.",
      "hint_ko": "현재 요소 x가 target과 같을 때 True를 반환해야 하므로 if x == target:으로 고치세요.",
      "hint_en": "Remove else: and unindent return False so it runs only after the for loop finishes.",
      "templateCode": "def has_target(nums, target):\n    for x in nums:\n        if x != target:\n            return True\n    return False\nprint(has_target([3, 7, 9], 7))",
      "targetCode": "def has_target(nums, target):\n    for x in nums:\n        if x == target:\n            return True\n    return False\nprint(has_target([3, 7, 9], 7))",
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
      "prompt_ko": "[틀린 곳 수정] 호출부에서 몫과 나머지를 두 변수로 언패킹할 수 있도록 함수 본문을 수정해보세요.",
      "prompt_en": "[Fix Bug] Fix the function body so the quotient and remainder can be unpacked into two variables at the call site.",
      "hint_ko": "호출부에서 두 변수로 언패킹하려면 print() 대신 다중 return문을 사용해야 합니다.",
      "hint_en": "Replace print(a // b, a % b) with return a // b, a % b.",
      "templateCode": "def split_num(a, b):\n    print(a // b, a % b)\nq, r = split_num(19, 5)\nprint(q, r)",
      "targetCode": "def split_num(a, b):\n    return a // b, a % b\nq, r = split_num(19, 5)\nprint(q, r)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "3 4"
        }
      ]
    },
    {
      "id": 12,
      "step": 12,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 전달받은 리스트의 최솟값과 최댓값을 순서대로 동시에 돌려주는 함수 내부 한 줄을 작성해보세요.",
      "prompt_en": "[Complete Line] Write the indented line that sends back both the lowest and highest values of the parameter list.",
      "hint_ko": "반환 키워드 뒤에 최솟값 함수와 최댓값 함수를 쉼표로 나란히 적으세요.",
      "hint_en": "Write return min(arr), max(arr) inside the function.",
      "templateCode": "def stats(arr):\n    §§§§§§§§§§§§§§§§§§§§§§§§§§\nlow, high = stats([8, 2, 15, 4])\nprint(low, high)",
      "targetCode": "def stats(arr):\n    return min(arr), max(arr)\nlow, high = stats([8, 2, 15, 4])\nprint(low, high)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "2 15"
        }
      ]
    },
    {
      "id": 13,
      "step": 13,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 리스트 [10, 20, 30]을 위 함수에 전달해 반환된 첫 값과 끝 값을 아래 덧셈식의 두 변수로 언패킹하는 한 줄을 작성해보세요.",
      "prompt_en": "[Complete Line] Pass [10, 20, 30] to the function above and unpack its two returned values into the variables added on the last line.",
      "hint_ko": "등호 왼쪽에 두 변수 이름을 쉼표로 적고 오른쪽에 함수 호출식을 적으세요.",
      "hint_en": "Write first, last = ends([10, 20, 30]).",
      "templateCode": "def ends(nums):\n    return nums[0], nums[-1]\n§§§§§§§§§§§§§§§§§§§§§§§§§§§§§§§§§\nprint(first + last)",
      "targetCode": "def ends(nums):\n    return nums[0], nums[-1]\nfirst, last = ends([10, 20, 30])\nprint(first + last)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "40"
        }
      ]
    },
    {
      "id": 14,
      "step": 14,
      "type": "quiz",
      "kind": "predict_output",
      "prompt_ko": "[출력 결과 예측] 반복문 내부 조기 return이 포함된 first_over 함수의 두 호출 결과를 선택해보세요.",
      "prompt_en": "[Predict Output] Select the output of the two calls to first_over featuring early return.",
      "hint_ko": "첫 번째 호출에서 20보다 큰 첫 숫자가 무엇인지, 두 번째 호출에서 조건을 만족하는 숫자가 있는지 확인해보세요.",
      "hint_en": "Find the first element greater than 20 in the first call, and trace what happens when the second call finishes the loop.",
      "targetCode": "def first_over(nums, cut):\n    for x in nums:\n        if x > cut:\n            return x\n    return -1\nprint(first_over([10, 25, 40], 20), first_over([5, 15], 20))",
      "choices": [
        "25 -1",
        "40 -1",
        "25 None",
        "10 -1"
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "25 -1"
        }
      ]
    },
    {
      "id": 15,
      "step": 15,
      "type": "quiz",
      "kind": "predict_output",
      "prompt_ko": "[출력 결과 예측] 조건부 조기 return과 다중 반환 언패킹이 결합된 다음 코드의 결과를 예측해보세요.",
      "prompt_en": "[Predict Output] Predict the output of the code combining an early guard return and tuple unpacking.",
      "hint_ko": "첫 호출은 10 + 5와 10 - 5를 반환하고, 두 번째 호출은 b가 0이므로 (0, 0)을 조기 반환합니다.",
      "hint_en": "The first call returns (15, 5), while the second call hits the b == 0 guard and returns (0, 0).",
      "targetCode": "def calc(a, b):\n    if b == 0:\n        return 0, 0\n    return a + b, a - b\nx, y = calc(10, 5)\nz, w = calc(10, 0)\nprint(x, y, z + w)",
      "choices": [
        "15 5 0",
        "15 5 10",
        "10 5 0",
        "15 0 0"
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "15 5 0"
        }
      ]
    }
  ]
};
