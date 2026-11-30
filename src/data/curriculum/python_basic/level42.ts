import { PracticeRound } from '@/lib/practiceTypes';

export const PYTHON_LEVEL_42: PracticeRound = {
  "id": "py-basic-r42",
  "language": "python",
  "trackId": "python",
  "moduleId": "py-basic",
  "roundNumber": 42,
  "title_ko": "리스트 요소 값 변경(nums[i] = v)과 del 키워드 삭제",
  "title_en": "Updating List Elements (nums[i] = v) & Deleting with del",
  "description_ko": "인덱스를 지정해 리스트의 특정 위치 값을 수정하거나 교환하고, del 키워드로 요소를 삭제하는 법을 익힙니다.",
  "description_en": "Learn to update and swap list elements by index and delete elements using the del keyword.",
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
    "while",
    "break",
    "continue",
    "list",
    "iter"
  ],
  "questions": [
    {
      "id": 1,
      "step": 1,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 리스트의 첫 번째 요소 값을 변경하고 전체 리스트를 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Assemble the code that updates the first element of nums and prints the list.",
      "hint_ko": "대괄호 인덱스를 등호 왼쪽에 적으면 해당 위치의 요소 값만 새 값으로 바뀝니다.",
      "hint_en": "Placing a bracketed index on the left of = replaces the value at that position.",
      "targetCode": "nums = [10, 20, 30]\nnums[0] = 99\nprint(nums)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "[99, 20, 30]"
        }
      ]
    },
    {
      "id": 2,
      "step": 2,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 리스트 items의 마지막 요소를 새 문자열로 변경해 출력해보세요.",
      "prompt_en": "[Fill Blank] Complete the index to update the last element of items and print the list.",
      "hint_ko": "뒤에서 첫 번째 위치를 가리키는 음수 인덱스를 대괄호 안에 적으세요.",
      "hint_en": "Use the negative index that refers to the last item inside the brackets.",
      "templateCode": "items = [\"sword\", \"shield\", \"staff\"]\nitems[§§§] = \"bow\"\nprint(items)",
      "targetCode": "items = [\"sword\", \"shield\", \"staff\"]\nitems[-1] = \"bow\"\nprint(items)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "['sword', 'shield', 'bow']"
        }
      ]
    },
    {
      "id": 3,
      "step": 3,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 리스트의 특정 위치 요소 값들을 직접 증감시켜 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Assemble the code that updates specific list elements in place and prints the list.",
      "hint_ko": "인덱스로 지정한 요소에도 일반 변수처럼 복합 대입 연산자를 그대로 사용할 수 있습니다.",
      "hint_en": "Indexed list elements support compound assignment operators just like regular variables.",
      "targetCode": "hp = [100, 50, 30]\nhp[1] += 20\nhp[-1] *= 2\nprint(hp)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "[100, 70, 60]"
        }
      ]
    },
    {
      "id": 4,
      "step": 4,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 첫 번째 점수에서 15점을 차감해 전체 점수 리스트를 출력해보세요.",
      "prompt_en": "[Fill Blank] Subtract 15 from the first score in place and print the list.",
      "hint_ko": "기존 값에서 오른쪽 값을 빼서 다시 저장하는 연산자를 입력하세요.",
      "hint_en": "Type the two-character operator that subtracts a value in place.",
      "templateCode": "scores = [95, 80, 70]\nscores[0] §§§ 15\nprint(scores)",
      "targetCode": "scores = [95, 80, 70]\nscores[0] -= 15\nprint(scores)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "[80, 80, 70]"
        }
      ]
    },
    {
      "id": 5,
      "step": 5,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 리스트 양끝 요소의 위치를 서로 맞바꾸어 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Assemble the code that swaps the first and last elements of nums and prints the list.",
      "hint_ko": "쉼표로 양끝 인덱스를 나란히 적어 임시 변수 없이 두 위치의 값을 한 번에 교환합니다.",
      "hint_en": "Simultaneous assignment swaps the values at both indices in a single line.",
      "targetCode": "nums = [10, 20, 30, 40]\nnums[0], nums[-1] = nums[-1], nums[0]\nprint(nums)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "[40, 20, 30, 10]"
        }
      ]
    },
    {
      "id": 6,
      "step": 6,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 리스트 cards의 첫 번째 요소와 두 번째 요소의 위치를 맞바꾸어 출력해보세요.",
      "prompt_en": "[Fill Blank] Complete the assignment to swap the first and second elements of cards.",
      "hint_ko": "우변의 첫 자리에 와야 할 두 번째 요소 인덱싱 표현식을 채우세요.",
      "hint_en": "Fill in the indexed expression for the second element on the right-hand side.",
      "templateCode": "cards = [\"A\", \"B\", \"C\"]\ncards[0], cards[1] = §§§§§§§§§, cards[0]\nprint(cards)",
      "targetCode": "cards = [\"A\", \"B\", \"C\"]\ncards[0], cards[1] = cards[1], cards[0]\nprint(cards)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "['B', 'A', 'C']"
        }
      ]
    },
    {
      "id": 7,
      "step": 7,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 리스트의 두 번째 요소를 삭제하고 남은 리스트와 개수를 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Assemble the code that deletes the second element of nums and prints the list and its length.",
      "hint_ko": "특정 인덱스의 요소를 삭제하면 뒤쪽 요소들이 앞으로 한 칸씩 당겨집니다.",
      "hint_en": "Deleting an element shifts all subsequent elements one position to the left.",
      "targetCode": "nums = [10, 20, 30, 40]\ndel nums[1]\nprint(nums, len(nums))",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "[10, 30, 40] 3"
        }
      ]
    },
    {
      "id": 8,
      "step": 8,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 리스트 logs의 첫 번째 요소를 삭제하고 남은 리스트를 출력해보세요.",
      "prompt_en": "[Fill Blank] Remove the first element of logs and print the updated list.",
      "hint_ko": "지정한 인덱스의 요소를 제거하는 파이썬 키워드를 적으세요.",
      "hint_en": "Write the Python keyword that deletes an indexed item.",
      "templateCode": "logs = [\"err\", \"ok\", \"done\"]\n§§§§ logs[0]\nprint(logs)",
      "targetCode": "logs = [\"err\", \"ok\", \"done\"]\ndel logs[0]\nprint(logs)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "['ok', 'done']"
        }
      ]
    },
    {
      "id": 9,
      "step": 9,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 리스트의 첫 요소를 제거한 뒤 새로운 첫 요소의 값을 증가시켜 리스트와 길이를 출력하도록 코드를 완성해보세요.",
      "prompt_en": "[Fill Blank] Complete the code to remove the first element, increment the new first element, and print the list with its length.",
      "hint_ko": "요소 삭제 키워드(del)와 누적 덧셈 연산자(+=)를 순서대로 채워보세요.",
      "hint_en": "Fill in the deletion keyword (del) and the compound addition operator (+=) in order.",
      "templateCode": "nums = [99, 10, 20, 30]\n§§§§ nums[0]\nnums[0] §§§ 5\nprint(nums, len(nums))",
      "targetCode": "nums = [99, 10, 20, 30]\ndel nums[0]\nnums[0] += 5\nprint(nums, len(nums))",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "[15, 20, 30] 3"
        }
      ]
    },
    {
      "id": 10,
      "step": 10,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 리스트 nums의 두 번째 요소를 새 값으로 변경해 출력하도록 코드의 버그를 수정해보세요.",
      "prompt_en": "[Fix Bug] Fix the index bug so the second element of nums is updated.",
      "hint_ko": "0번부터 시작하는 인덱스에서 두 번째 요소가 몇 번인지 확인하세요.",
      "hint_en": "Remember that indexing starts at 0 when targeting the second element.",
      "templateCode": "nums = [10, 20, 30]\nnums[2] = 50\nprint(nums)",
      "targetCode": "nums = [10, 20, 30]\nnums[1] = 50\nprint(nums)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "[10, 50, 30]"
        }
      ]
    },
    {
      "id": 11,
      "step": 11,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 가방 리스트의 요소가 2개보다 많을 때 마지막 요소를 삭제하도록 코드의 버그를 수정해보세요.",
      "prompt_en": "[Fix Bug] Fix the bug so the last element of bag is deleted when its length exceeds 2.",
      "hint_ko": "del 리스트[인덱스] 형태로 작성해야 해당 위치의 요소를 삭제할 수 있습니다.",
      "hint_en": "Use the keyword for deleting an element by index in Python.",
      "templateCode": "bag = [\"potion\", \"key\", \"trash\"]\nif len(bag) > 2:\n    pop bag[-1]\nprint(bag)",
      "targetCode": "bag = [\"potion\", \"key\", \"trash\"]\nif len(bag) > 2:\n    del bag[-1]\nprint(bag)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "['potion', 'key']"
        }
      ]
    },
    {
      "id": 12,
      "step": 12,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 리스트 nums의 마지막 요소를 삭제하는 한 줄을 완성해보세요.",
      "prompt_en": "[Complete Line] Complete the line that deletes the last element of nums.",
      "hint_ko": "삭제 키워드 뒤에 리스트의 음수 인덱스 [-1]을 적어 마지막 칸을 지우세요.",
      "hint_en": "Follow the del keyword with the negative index for the last element.",
      "templateCode": "nums = [10, 20, 30, 99]\n§§§§§§§§§§§§§\nprint(nums)",
      "targetCode": "nums = [10, 20, 30, 99]\ndel nums[-1]\nprint(nums)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "[10, 20, 30]"
        }
      ]
    },
    {
      "id": 13,
      "step": 13,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 입력받은 보너스가 양수일 때 첫 번째 점수에 보너스를 누적해 더하는 한 줄을 완성해보세요.",
      "prompt_en": "[Complete Line] Complete the indented line that adds bonus to the first element of scores.",
      "hint_ko": "0번 인덱스 요소에 복합 덧셈 연산자로 입력 변수를 더하세요.",
      "hint_en": "Use += to add bonus onto index 0 of scores.",
      "templateCode": "scores = [70, 80, 90]\nbonus = int(input())\nif bonus > 0:\n    §§§§§§§§§§§§§§§§§§§\nprint(scores)",
      "targetCode": "scores = [70, 80, 90]\nbonus = int(input())\nif bonus > 0:\n    scores[0] += bonus\nprint(scores)",
      "testCases": [
        {
          "id": 1,
          "input": "15",
          "expectedOutput": "[85, 80, 90]"
        }
      ]
    },
    {
      "id": 14,
      "step": 14,
      "type": "quiz",
      "kind": "predict_output",
      "prompt_ko": "[출력 결과 예측] 다음 리스트 요소 삭제와 값 변경 코드의 실행 결과를 예측해보세요.",
      "prompt_en": "[Predict Output] Select the exact output printed when the following Python code runs.",
      "hint_ko": "0번 요소가 삭제된 직후 어느 숫자가 새로운 0번 요소가 되는지 주의 깊게 추적해보세요.",
      "hint_en": "Pay attention to which number shifts into index 0 right after del nums[0] runs.",
      "targetCode": "nums = [10, 20, 30, 40]\ndel nums[0]\nnums[0] += 5\nprint(nums[0], len(nums))",
      "choices": [
        "25 3",
        "15 3",
        "25 4",
        "20 3"
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "25 3"
        }
      ]
    },
    {
      "id": 15,
      "step": 15,
      "type": "quiz",
      "kind": "predict_output",
      "prompt_ko": "[출력 결과 예측] 다음 반복문과 리스트 양끝 교환, 요소 삭제가 결합된 코드의 실행 결과를 예측해보세요.",
      "prompt_en": "[Predict Output] Select the exact output printed when the following Python code runs.",
      "hint_ko": "반복문으로 앞 두 요소가 2배가 된 뒤 양끝 교환과 가운데 요소 삭제가 차례로 일어납니다.",
      "hint_en": "Trace doubling the first two items, swapping the ends, and deleting index 1.",
      "targetCode": "arr = [2, 3, 4]\nfor i in range(2):\n    arr[i] *= 2\narr[0], arr[-1] = arr[-1], arr[0]\ndel arr[1]\nprint(arr, sep=\"-\")",
      "choices": [
        "[4, 4]",
        "[4, 6]",
        "[6, 4]",
        "[4, 6, 4]"
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "[4, 4]"
        }
      ]
    }
  ]
};
