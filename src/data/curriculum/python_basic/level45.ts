import { PracticeRound } from '@/lib/practiceTypes';

export const PYTHON_LEVEL_45: PracticeRound = {
  "id": "py-basic-r45",
  "language": "python",
  "trackId": "python",
  "moduleId": "py-basic",
  "roundNumber": 45,
  "title_ko": "리스트 포함 검사(in, not in)와 for x in nums: 순회",
  "title_en": "List Membership (in, not in) & for x in nums: Iteration",
  "description_ko": "in, not in 연산자로 리스트 내 값 존재 여부를 확인하고, for x in nums: 구문으로 요소를 차례대로 순회하는 법을 익힙니다.",
  "description_en": "Check element membership with in and not in, and iterate directly over list elements using for x in nums:.",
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
      "prompt_ko": "[블록 조립] 리스트 안에 특정 권한이 존재하는지와 존재하지 않는지를 차례로 확인해 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Assemble the code that checks whether specific roles are present or absent in roles.",
      "hint_ko": "찾을 값과 리스트 사이에 in 또는 not in을 적으면 포함 여부가 True나 False로 계산됩니다.",
      "hint_en": "Placing in or not in between a value and a list evaluates to True or False.",
      "targetCode": "roles = [\"user\", \"vip\", \"admin\"]\nprint(\"vip\" in roles)\nprint(\"guest\" not in roles)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "True\nTrue"
        }
      ]
    },
    {
      "id": 2,
      "step": 2,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 가방 리스트에 열쇠가 들어 있는지 검사해 문구를 출력하도록 조건문을 완성해보세요.",
      "prompt_en": "[Fill Blank] Complete the membership condition to check whether the key is inside bag.",
      "hint_ko": "리스트 안에 특정 요소가 포함되어 있는지 검사하는 연산자를 채우세요.",
      "hint_en": "Fill in the operator that tests whether an item belongs to a list.",
      "templateCode": "bag = [\"map\", \"key\", \"coin\"]\nif \"key\" §§§ bag:\n    print(\"Open\")",
      "targetCode": "bag = [\"map\", \"key\", \"coin\"]\nif \"key\" in bag:\n    print(\"Open\")",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "Open"
        }
      ]
    },
    {
      "id": 3,
      "step": 3,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 리스트의 모든 요소를 첫 번째부터 끝까지 차례로 순회하며 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Assemble the loop that iterates over nums and prints each element in order.",
      "hint_ko": "in 뒤에 리스트를 두면 매 반복마다 요소가 하나씩 변수 x에 직접 대입됩니다.",
      "hint_en": "Placing a list after in assigns each element directly to x on each iteration.",
      "targetCode": "nums = [10, 20, 30]\nfor x in nums:\n    print(x)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "10\n20\n30"
        }
      ]
    },
    {
      "id": 4,
      "step": 4,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 리스트 tags의 모든 요소를 순서대로 순회하며 한 줄에 출력해보세요.",
      "prompt_en": "[Fill Blank] Complete the loop header to iterate over tags and print each element on one line.",
      "hint_ko": "반복 변수와 순회할 리스트 사이를 연결하는 키워드를 적으세요.",
      "hint_en": "Write the keyword that connects the loop variable to the list being iterated.",
      "templateCode": "tags = [\"py\", \"js\", \"go\"]\nfor t §§§ tags:\n    print(t, end=\" \")",
      "targetCode": "tags = [\"py\", \"js\", \"go\"]\nfor t in tags:\n    print(t, end=\" \")",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "py js go "
        }
      ]
    },
    {
      "id": 5,
      "step": 5,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 점수 리스트를 순회하며 전체 합계와 80점 이상인 점수의 개수를 구해 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Assemble the code that iterates through scores to compute the total sum and count scores of 80 or above.",
      "hint_ko": "반복문 안에서 모든 점수는 total에 더하고, 조건이 참인 경우에만 cnt를 1 증가시킵니다.",
      "hint_en": "Add every score to total, and increment cnt by 1 only when the condition holds.",
      "targetCode": "scores = [70, 85, 90, 60]\ntotal = 0\ncnt = 0\nfor x in scores:\n    total += x\n    if x >= 80:\n        cnt += 1\nprint(total, cnt)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "305 2"
        }
      ]
    },
    {
      "id": 6,
      "step": 6,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 가격 리스트의 모든 요소를 순회하며 누적 합계를 구해 출력해보세요.",
      "prompt_en": "[Fill Blank] Accumulate each price in prices into total and print the sum.",
      "hint_ko": "현재 가격 p를 기존 합계 변수 total에 누적해 더하는 복합 대입 연산자를 적으세요.",
      "hint_en": "Write the compound addition operator that adds p onto total.",
      "templateCode": "prices = [500, 1200, 800]\ntotal = 0\nfor p in prices:\n    total §§§ p\nprint(\"Total:\", total)",
      "targetCode": "prices = [500, 1200, 800]\ntotal = 0\nfor p in prices:\n    total += p\nprint(\"Total:\", total)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "Total: 2500"
        }
      ]
    },
    {
      "id": 7,
      "step": 7,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 리스트의 전체 인덱스를 순회하며 각 요소의 값을 제자리에서 2배로 변경해 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Assemble the code that iterates over the indices of nums to double every element in place.",
      "hint_ko": "원본 리스트의 각 칸을 직접 수정할 때는 range(len(nums))로 인덱스 i를 만들어 접근합니다.",
      "hint_en": "To mutate elements in place during a loop, iterate over indices with range(len(nums)).",
      "targetCode": "nums = [10, 20, 30]\nfor i in range(len(nums)):\n    nums[i] *= 2\nprint(nums)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "[20, 40, 60]"
        }
      ]
    },
    {
      "id": 8,
      "step": 8,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 리스트의 전체 인덱스를 순회하며 모든 요소의 값을 5씩 증가시켜 출력해보세요.",
      "prompt_en": "[Fill Blank] Complete the loop range so every element of nums is increased by 5 in place.",
      "hint_ko": "range() 괄호 안에 리스트의 요소 개수를 구하는 식을 적으세요.",
      "hint_en": "Pass the expression that returns the length of nums into range().",
      "templateCode": "nums = [5, 10, 15]\nfor i in range(§§§§§§§§§§):\n    nums[i] += 5\nprint(nums)",
      "targetCode": "nums = [5, 10, 15]\nfor i in range(len(nums)):\n    nums[i] += 5\nprint(nums)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "[10, 15, 20]"
        }
      ]
    },
    {
      "id": 9,
      "step": 9,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 리스트를 순회하며 중복 없이 고유한 숫자만 모으고 그 총합을 함께 출력하도록 코드를 완성해보세요.",
      "prompt_en": "[Fill Blank] Complete the code to collect unique numbers from raw in order and print them with their sum.",
      "hint_ko": "리스트 순회 키워드(in)와 불포함 검사 연산자(not in)를 차례로 채워보세요.",
      "hint_en": "Fill in the loop iteration keyword (in) and the non-membership operator (not in) in order.",
      "templateCode": "raw = [10, 20, 10, 30]\nseen = []\ntotal = 0\nfor x §§§ raw:\n    if x §§§§§§§ seen:\n        seen.append(x)\n        total += x\nprint(seen, total)",
      "targetCode": "raw = [10, 20, 10, 30]\nseen = []\ntotal = 0\nfor x in raw:\n    if x not in seen:\n        seen.append(x)\n        total += x\nprint(seen, total)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "[10, 20, 30] 60"
        }
      ]
    },
    {
      "id": 10,
      "step": 10,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 리스트 nums의 모든 요소를 한 줄에 하나씩 차례로 출력하도록 반복문의 버그를 수정해보세요.",
      "prompt_en": "[Fix Bug] Fix the bug in the loop header so each element of nums is printed in order.",
      "hint_ko": "첫째 줄에 선언한 리스트 변수 이름 nums를 in 뒤에 적어야 합니다.",
      "hint_en": "Place the list variable itself after in instead of calling len() on it.",
      "templateCode": "nums = [10, 20, 30]\nfor x in item:\n    print(x)",
      "targetCode": "nums = [10, 20, 30]\nfor x in nums:\n    print(x)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "10\n20\n30"
        }
      ]
    },
    {
      "id": 11,
      "step": 11,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 금지 목록에 포함되지 않은 정상 단어의 개수를 세어 출력하도록 코드의 버그를 수정해보세요.",
      "prompt_en": "[Fix Bug] Fix the bugs so the code counts words not on the ban list and prints the result.",
      "hint_ko": "금지 목록에 포함되지 않을 때는 not in을 쓰고, 개수는 1씩 증가시켜야 합니다.",
      "hint_en": "Check non-membership against bans and increment cnt by 1.",
      "templateCode": "words = [\"ok\", \"spam\", \"run\", \"ad\", \"go\"]\nbans = [\"spam\", \"ad\"]\ncnt = 0\nfor w in words:\n    if w and in bans:\n        cnt += 2\nprint(\"Valid:\", cnt)",
      "targetCode": "words = [\"ok\", \"spam\", \"run\", \"ad\", \"go\"]\nbans = [\"spam\", \"ad\"]\ncnt = 0\nfor w in words:\n    if w not in bans:\n        cnt += 1\nprint(\"Valid:\", cnt)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "Valid: 3"
        }
      ]
    },
    {
      "id": 12,
      "step": 12,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 입력받은 품목이 장바구니 리스트에 없을 때만 추가하도록 조건문 헤더 한 줄을 완성해보세요.",
      "prompt_en": "[Complete Line] Complete the if header that checks whether the input item is absent from cart.",
      "hint_ko": "불포함 연산자를 사용한 if 조건문 끝에 콜론(:)을 잊지 말고 적으세요.",
      "hint_en": "Write the if statement using not in and end the line with a colon (:).",
      "templateCode": "cart = [\"milk\", \"egg\"]\nitem = input()\n§§§§§§§§§§§§§§§§§§§§§\n    cart.append(item)\nprint(cart)",
      "targetCode": "cart = [\"milk\", \"egg\"]\nitem = input()\nif item not in cart:\n    cart.append(item)\nprint(cart)",
      "testCases": [
        {
          "id": 1,
          "input": "bread",
          "expectedOutput": "['milk', 'egg', 'bread']"
        }
      ]
    },
    {
      "id": 13,
      "step": 13,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 리스트의 각 요소를 하나씩 꺼내 순회하는 반복문 헤더 한 줄을 완성해보세요.",
      "prompt_en": "[Complete Line] Complete the loop header that iterates over each element of nums.",
      "hint_ko": "for 변수 in 리스트: 형식에 맞춰 첫째 줄 아래의 반복문 헤더를 작성하세요.",
      "hint_en": "Write the for-in loop header using variable x and list nums.",
      "templateCode": "nums = [4, 7, 10, 13]\n§§§§§§§§§§§§§§§\n    if x % 2 == 0:\n        print(x)",
      "targetCode": "nums = [4, 7, 10, 13]\nfor x in nums:\n    if x % 2 == 0:\n        print(x)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "4\n10"
        }
      ]
    },
    {
      "id": 14,
      "step": 14,
      "type": "quiz",
      "kind": "predict_output",
      "prompt_ko": "[출력 결과 예측] 다음 리스트 순회와 흐름 제어 코드의 실행 결과를 예측해보세요.",
      "prompt_en": "[Predict Output] Select the exact output printed when the following Python code runs.",
      "hint_ko": "음수는 건너뛰고 0을 만나는 순간 반복이 즉시 종료될 때 어디까지 합산되는지 계산해보세요.",
      "hint_en": "Negative numbers are skipped and 0 stops the loop; sum only the numbers processed before 0.",
      "targetCode": "logs = [10, -5, 20, 0, 30]\ntotal = 0\nfor x in logs:\n    if x < 0:\n        continue\n    if x == 0:\n        break\n    total += x\nprint(\"Valid:\", total)",
      "choices": [
        "Valid: 30",
        "Valid: 60",
        "Valid: 25",
        "Valid: 55"
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "Valid: 30"
        }
      ]
    },
    {
      "id": 15,
      "step": 15,
      "type": "quiz",
      "kind": "predict_output",
      "prompt_ko": "[출력 결과 예측] 다음 인덱스 순회 수정과 포함 여부 검사 코드의 실행 결과를 예측해보세요.",
      "prompt_en": "[Predict Output] Select the exact output printed when the following Python code runs.",
      "hint_ko": "짝수 값만 절반(// 2)으로 줄어든 뒤 리스트에 3이 포함되어 있는지와 최종 리스트를 확인하세요.",
      "hint_en": "Even numbers are floor-divided by 2 in place; then check whether 3 is in arr.",
      "targetCode": "arr = [6, 5, 8]\nfor i in range(len(arr)):\n    if arr[i] % 2 == 0:\n        arr[i] //= 2\nprint(3 in arr, arr)",
      "choices": [
        "True [3, 5, 4]",
        "False [6, 5, 8]",
        "True [3, 2, 4]",
        "False [3, 5, 4]"
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "True [3, 5, 4]"
        }
      ]
    }
  ]
};
