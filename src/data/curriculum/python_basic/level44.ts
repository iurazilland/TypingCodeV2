import { PracticeRound } from '@/lib/practiceTypes';

export const PYTHON_LEVEL_44: PracticeRound = {
  "id": "py-basic-r44",
  "language": "python",
  "trackId": "python",
  "moduleId": "py-basic",
  "roundNumber": 44,
  "title_ko": "리스트 요소 추가(.append())와 끝 요소 꺼내기(.pop())",
  "title_en": "Adding with .append() & Removing with .pop()",
  "description_ko": ".append()로 리스트 맨 뒤에 새 요소를 추가하고, .pop()과 .pop(0)으로 요소를 꺼내어 활용하는 법을 익힙니다.",
  "description_en": "Add new elements to the end of a list with .append() and remove/return elements with .pop() and .pop(0).",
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
    "iter",
    "method"
  ],
  "questions": [
    {
      "id": 1,
      "step": 1,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 리스트의 맨 끝에 새 요소를 추가하고 전체 리스트를 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Assemble the code that adds a new element to the end of nums and prints the list.",
      "hint_ko": ".append()는 원본 리스트 맨 끝에 값을 덧붙이므로 단독 문장으로 호출합니다.",
      "hint_en": ".append() mutates the list in place by adding the item to the end.",
      "targetCode": "nums = [10, 20, 30]\nnums.append(40)\nprint(nums)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "[10, 20, 30, 40]"
        }
      ]
    },
    {
      "id": 2,
      "step": 2,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 리스트 items의 맨 뒤에 새 아이템을 추가해 출력해보세요.",
      "prompt_en": "[Fill Blank] Complete the method call to add the new item to the end of items.",
      "hint_ko": "리스트 맨 끝에 새 요소를 덧붙이는 메서드를 입력하세요.",
      "hint_en": "Type the list method that appends an element to the end.",
      "templateCode": "items = [\"sword\", \"shield\"]\nitems.§§§§§§§(\"potion\")\nprint(items)",
      "targetCode": "items = [\"sword\", \"shield\"]\nitems.append(\"potion\")\nprint(items)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "['sword', 'shield', 'potion']"
        }
      ]
    },
    {
      "id": 3,
      "step": 3,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 빈 리스트에 두 번 입력받은 문자열을 차례로 추가해 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Assemble the code that appends two input strings to an empty list and prints it.",
      "hint_ko": "빈 리스트 []에 .append()를 호출할 때마다 들어온 순서대로 요소가 쌓입니다.",
      "hint_en": "Each .append() call adds the new input string to the tail of the list.",
      "targetCode": "bag = []\nbag.append(input())\nbag.append(input())\nprint(bag)",
      "testCases": [
        {
          "id": 1,
          "input": "key\nmap",
          "expectedOutput": "['key', 'map']"
        }
      ]
    },
    {
      "id": 4,
      "step": 4,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 입력받은 정수를 점수 리스트 끝에 추가하고 전체 개수와 함께 출력해보세요.",
      "prompt_en": "[Fill Blank] Add the input integer to the end of scores and print the list with its length.",
      "hint_ko": "리스트 끝에 요소를 추가하는 메서드를 호출하세요.",
      "hint_en": "Call the method that adds n to the end of scores.",
      "templateCode": "scores = [80, 90]\nn = int(input())\nscores.§§§§§§§(n)\nprint(scores, len(scores))",
      "targetCode": "scores = [80, 90]\nn = int(input())\nscores.append(n)\nprint(scores, len(scores))",
      "testCases": [
        {
          "id": 1,
          "input": "100",
          "expectedOutput": "[80, 90, 100] 3"
        }
      ]
    },
    {
      "id": 5,
      "step": 5,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 리스트의 마지막 요소를 꺼내어 꺼낸 값과 남은 리스트를 차례로 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Assemble the code that removes the last element into last and prints both last and stack.",
      "hint_ko": ".pop()은 맨 뒤 요소를 리스트에서 제거함과 동시에 그 값을 반환합니다.",
      "hint_en": ".pop() removes the last item from the list and returns it.",
      "targetCode": "stack = [10, 20, 30]\nlast = stack.pop()\nprint(last)\nprint(stack)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "30\n[10, 20]"
        }
      ]
    },
    {
      "id": 6,
      "step": 6,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 리스트 cards의 마지막 요소를 꺼내어 남은 리스트와 함께 출력해보세요.",
      "prompt_en": "[Fill Blank] Remove and return the last element of cards into picked and print both.",
      "hint_ko": "리스트의 끝 요소를 꺼내어 반환하는 메서드를 호출하세요.",
      "hint_en": "Call the method that removes and returns the last element.",
      "templateCode": "cards = [\"A\", \"K\", \"Q\"]\npicked = cards.§§§§()\nprint(picked, cards)",
      "targetCode": "cards = [\"A\", \"K\", \"Q\"]\npicked = cards.pop()\nprint(picked, cards)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "Q ['A', 'K']"
        }
      ]
    },
    {
      "id": 7,
      "step": 7,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 리스트의 맨 앞 요소를 꺼내어 새로운 첫 요소와 더한 값 및 남은 리스트를 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Assemble the code that removes the first element, adds it to the new first element, and prints the sum with the remaining list.",
      "hint_ko": ".pop(0)처럼 괄호 안에 인덱스를 넣으면 해당 위치의 요소를 꺼내어 반환합니다.",
      "hint_en": "Passing an index like .pop(0) removes and returns the element at that position.",
      "targetCode": "nums = [100, 20, 30]\nfirst = nums.pop(0)\nprint(first + nums[0], nums)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "120 [20, 30]"
        }
      ]
    },
    {
      "id": 8,
      "step": 8,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 대기열 리스트에서 맨 앞 요소를 꺼내어 남은 리스트와 함께 출력해보세요.",
      "prompt_en": "[Fill Blank] Remove and return the front element from queue into head and print both.",
      "hint_ko": "0번 인덱스 요소를 꺼내는 메서드 호출식을 완성하세요.",
      "hint_en": "Complete the method call that removes and returns index 0.",
      "templateCode": "queue = [\"P1\", \"P2\", \"P3\"]\nhead = queue.§§§§§§§\nprint(head, queue)",
      "targetCode": "queue = [\"P1\", \"P2\", \"P3\"]\nhead = queue.pop(0)\nprint(head, queue)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "P1 ['P2', 'P3']"
        }
      ]
    },
    {
      "id": 9,
      "step": 9,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 리스트 끝에 새 값을 추가하고 맨 앞 요소를 꺼내어 마지막 요소와의 합을 출력하도록 코드를 완성해보세요.",
      "prompt_en": "[Fill Blank] Complete the code to add a value at the end, remove the front item, and print its sum with the last item.",
      "hint_ko": "끝에 요소를 추가하는 메서드(append)와 맨 앞 요소를 꺼내는 메서드 호출(pop(0))을 차례로 채우세요.",
      "hint_en": "Fill in the end-insertion method (append) and the front-removal call (pop(0)) in order.",
      "templateCode": "nums = [10, 20, 30]\nnums.§§§§§§§(40)\nfirst = nums.§§§§§§§\nprint(first + nums[-1])",
      "targetCode": "nums = [10, 20, 30]\nnums.append(40)\nfirst = nums.pop(0)\nprint(first + nums[-1])",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "50"
        }
      ]
    },
    {
      "id": 10,
      "step": 10,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 리스트 nums의 맨 끝에 새 요소를 추가해 출력하도록 잘못된 메서드를 수정해보세요.",
      "prompt_en": "[Fix Bug] Fix the method call so the new value is added to the end of nums.",
      "hint_ko": "인자 1개만 전달해 리스트 맨 끝에 요소를 덧붙일 때는 append 메서드를 사용합니다.",
      "hint_en": "Use the standard Python list method for adding a single element to the end.",
      "templateCode": "nums = [10, 20]\nnums.insert(30)\nprint(nums)",
      "targetCode": "nums = [10, 20]\nnums.append(30)\nprint(nums)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "[10, 20, 30]"
        }
      ]
    },
    {
      "id": 11,
      "step": 11,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 리스트 끝에 요소를 추가하고 맨 앞 요소를 꺼내어 남은 리스트와 함께 출력하도록 버그를 수정해보세요.",
      "prompt_en": "[Fix Bug] Fix the bugs so the new value is added to the end and the front element is removed and printed.",
      "hint_ko": "메서드 호출에는 소괄호를 쓰고, 맨 앞 요소를 꺼내려면 0번 인덱스를 전달해야 합니다.",
      "hint_en": "Call methods with parentheses and pass index 0 to pop the first item.",
      "templateCode": "nums = [10, 20]\nnums.append[30]\nfirst = nums.pop(1)\nprint(first, nums)",
      "targetCode": "nums = [10, 20]\nnums.append(30)\nfirst = nums.pop(0)\nprint(first, nums)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "10 [20, 30]"
        }
      ]
    },
    {
      "id": 12,
      "step": 12,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 리스트 stack의 마지막 요소를 꺼내어 변수 top에 저장하는 한 줄을 완성해보세요.",
      "prompt_en": "[Complete Line] Complete the line that removes the last element of stack and stores it in top.",
      "hint_ko": "리스트에서 끝 요소를 꺼내는 메서드를 호출해 top에 대입하세요.",
      "hint_en": "Assign the result of calling the pop method on stack to top.",
      "templateCode": "stack = [10, 20]\nstack.append(30)\n§§§§§§§§§§§§§§§§§§\nprint(top, len(stack), sep=\":\")",
      "targetCode": "stack = [10, 20]\nstack.append(30)\ntop = stack.pop()\nprint(top, len(stack), sep=\":\")",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "30:2"
        }
      ]
    },
    {
      "id": 13,
      "step": 13,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 반복문 안에서 현재 숫자의 10배 값을 리스트 arr의 끝에 추가하는 한 줄을 완성해보세요.",
      "prompt_en": "[Complete Line] Complete the indented line that adds 10 times the loop variable to the end of arr.",
      "hint_ko": "들여쓰기 4칸 뒤에 리스트 추가 메서드로 i * 10을 전달하세요.",
      "hint_en": "Indent 4 spaces and call the append method on arr with i * 10.",
      "templateCode": "arr = []\nfor i in range(1, 4):\n    §§§§§§§§§§§§§§§§§§§\nprint(arr)",
      "targetCode": "arr = []\nfor i in range(1, 4):\n    arr.append(i * 10)\nprint(arr)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "[10, 20, 30]"
        }
      ]
    },
    {
      "id": 14,
      "step": 14,
      "type": "quiz",
      "kind": "predict_output",
      "prompt_ko": "[출력 결과 예측] 다음 리스트 요소 추출과 추가 메서드가 연속 실행된 코드의 출력 결과를 예측해보세요.",
      "prompt_en": "[Predict Output] Select the exact output printed when the following Python code runs.",
      "hint_ko": "맨 앞에서 꺼낸 값에 10을 곱해 맨 뒤에 넣은 뒤, 다시 맨 뒤 값을 꺼냈을 때 남는 리스트를 추적해보세요.",
      "hint_en": "Trace popping index 0, appending x * 10 to the end, and popping the last item into y.",
      "targetCode": "q = [1, 2, 3]\nx = q.pop(0)\nq.append(x * 10)\ny = q.pop()\nprint(y, q)",
      "choices": [
        "10 [2, 3]",
        "30 [1, 2]",
        "3 [2, 10]",
        "10 [1, 2, 3]"
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "10 [2, 3]"
        }
      ]
    },
    {
      "id": 15,
      "step": 15,
      "type": "quiz",
      "kind": "predict_output",
      "prompt_ko": "[출력 결과 예측] 다음 반복문과 리스트 끝 요소 추출을 활용한 누적 합산 코드의 실행 결과를 예측해보세요.",
      "prompt_en": "[Predict Output] Select the exact output printed when the following Python code runs.",
      "hint_ko": "리스트의 요소 개수가 1개보다 많을 동안만 끝에서 꺼내어 더하므로 마지막에 몇 개가 남는지 확인하세요.",
      "hint_en": "The loop pops from the back only while len(nums) > 1; check both total and the remaining list.",
      "targetCode": "nums = [10, 20, 30, 40]\ntotal = 0\nwhile len(nums) > 1:\n    val = nums.pop()\n    if val == 30:\n        continue\n    total += val\nprint(total, nums)",
      "choices": [
        "60 [10]",
        "90 [10]",
        "70 [10]",
        "60 []"
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "60 [10]"
        }
      ]
    }
  ]
};
