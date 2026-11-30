import { PracticeRound } from '@/lib/practiceTypes';

export const PYTHON_LEVEL_43: PracticeRound = {
  "id": "py-basic-r43",
  "language": "python",
  "trackId": "python",
  "moduleId": "py-basic",
  "roundNumber": 43,
  "title_ko": "리스트 슬라이싱(nums[a:b])과 리스트 연결(+)·반복(*)",
  "title_en": "List Slicing (nums[a:b]), Concatenation (+) & Repetition (*)",
  "description_ko": "슬라이싱(nums[a:b], nums[:b], nums[a:])으로 부분 리스트를 잘라내고 +와 * 연산자로 리스트를 연결·반복하는 법을 익힙니다.",
  "description_en": "Extract sublists using slicing (nums[a:b], nums[:b], nums[a:]) and combine or repeat lists with + and *.",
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
      "prompt_ko": "[블록 조립] 리스트에서 가운데 세 요소를 부분 리스트로 잘라내어 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Assemble the code that extracts the middle three elements of nums into sub and prints it.",
      "hint_ko": "range()와 마찬가지로 슬라이싱의 끝 인덱스 번호는 결과에 포함되지 않습니다.",
      "hint_en": "Just like range(), the stop index in a slice is exclusive.",
      "targetCode": "nums = [10, 20, 30, 40, 50]\nsub = nums[1:4]\nprint(sub)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "[20, 30, 40]"
        }
      ]
    },
    {
      "id": 2,
      "step": 2,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 리스트 nums의 가운데 두 요소만 부분 리스트로 잘라내어 출력해보세요.",
      "prompt_en": "[Fill Blank] Complete the slice range to extract the middle two elements of nums.",
      "hint_ko": "시작 번호 1과 끝 번호(미포함) 3을 콜론으로 연결해 대괄호 안에 적으세요.",
      "hint_en": "Join start index 1 and exclusive stop index 3 with a colon inside the brackets.",
      "templateCode": "nums = [10, 20, 30, 40]\nmid = nums[§§§§]\nprint(mid)",
      "targetCode": "nums = [10, 20, 30, 40]\nmid = nums[1:3]\nprint(mid)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "[20, 30]"
        }
      ]
    },
    {
      "id": 3,
      "step": 3,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 리스트의 앞쪽 세 요소와 세 번째 요소부터 끝까지의 부분 리스트를 차례로 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Assemble the code that prints the first three elements and the elements from the third item onward.",
      "hint_ko": "콜론 앞을 비우면 맨 처음(0번)부터, 콜론 뒤를 비우면 맨 끝까지 잘라냅니다.",
      "hint_en": "Omitting the start slices from index 0; omitting the stop slices to the end.",
      "targetCode": "nums = [10, 20, 30, 40, 50]\nprint(nums[:3])\nprint(nums[2:])",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "[10, 20, 30]\n[30, 40, 50]"
        }
      ]
    },
    {
      "id": 4,
      "step": 4,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 리스트 tags의 맨 앞 2개 요소만 잘라내어 출력해보세요.",
      "prompt_en": "[Fill Blank] Complete the slice to print the first two elements of tags.",
      "hint_ko": "콜론 바로 뒤에 끝 인덱스 번호만 적어 앞 두 요소를 잘라내세요.",
      "hint_en": "Write a colon followed by the stop index inside the brackets.",
      "templateCode": "tags = [\"a\", \"b\", \"c\", \"d\"]\nprint(tags[§§§])",
      "targetCode": "tags = [\"a\", \"b\", \"c\", \"d\"]\nprint(tags[:2])",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "['a', 'b']"
        }
      ]
    },
    {
      "id": 5,
      "step": 5,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 동일한 요소를 반복한 리스트와 다른 리스트를 하나로 이어붙여 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Assemble the code that repeats a single-element list and concatenates it with another list.",
      "hint_ko": "문자열처럼 리스트도 *로 요소를 반복하고 +로 두 리스트를 이어붙일 수 있습니다.",
      "hint_en": "Like strings, lists repeat their elements with * and join together with +.",
      "targetCode": "zeros = [0] * 3\nmerged = zeros + [1, 2]\nprint(merged)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "[0, 0, 0, 1, 2]"
        }
      ]
    },
    {
      "id": 6,
      "step": 6,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 두 리스트 left와 right를 하나로 이어붙여 출력해보세요.",
      "prompt_en": "[Fill Blank] Concatenate left and right into a single list and print it.",
      "hint_ko": "두 리스트를 순서대로 연결하는 연산자를 빈칸에 적으세요.",
      "hint_en": "Place the concatenation operator between left and right.",
      "templateCode": "left = [1, 2]\nright = [3, 4]\nprint(left §§ right)",
      "targetCode": "left = [1, 2]\nright = [3, 4]\nprint(left + right)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "[1, 2, 3, 4]"
        }
      ]
    },
    {
      "id": 7,
      "step": 7,
      "type": "block",
      "kind": "standard",
      "prompt_ko": "[블록 조립] 리스트의 앞 두 요소와 뒤 두 요소를 잘라내어 하나로 합친 리스트와 길이를 출력하는 블록을 조립해보세요.",
      "prompt_en": "[Block] Assemble the code that combines the first two and last two elements of nums and prints the result and its length.",
      "hint_ko": "nums[-2:]는 뒤에서 두 번째 요소부터 끝까지 잘라낸 부분 리스트입니다.",
      "hint_en": "nums[-2:] slices from the second-to-last element to the end of the list.",
      "targetCode": "nums = [10, 20, 30, 40, 50]\nends = nums[:2] + nums[-2:]\nprint(ends, len(ends))",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "[10, 20, 40, 50] 4"
        }
      ]
    },
    {
      "id": 8,
      "step": 8,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 리스트를 3번 반복해 만든 리스트에서 앞 4개 요소만 잘라내어 출력해보세요.",
      "prompt_en": "[Fill Blank] Repeat the list three times and print its first four elements.",
      "hint_ko": "리스트를 지정한 횟수만큼 반복 생성하는 연산자를 빈칸에 채우세요.",
      "hint_en": "Fill in the operator that repeats a list a given number of times.",
      "templateCode": "seq = [1, 2] §§ 3\nprint(seq[:4])",
      "targetCode": "seq = [1, 2] * 3\nprint(seq[:4])",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "[1, 2, 1, 2]"
        }
      ]
    },
    {
      "id": 9,
      "step": 9,
      "type": "typing",
      "kind": "fill_blank",
      "prompt_ko": "[빈칸 채우기] 리스트의 앞 2개 요소 뒤에 반복 생성된 리스트를 이어붙여 출력해보세요.",
      "prompt_en": "[Fill Blank] Complete the slice to join the first two elements of nums with the repeated list.",
      "hint_ko": "처음부터 인덱스 2 직전까지 앞 두 요소를 잘라내는 슬라이싱(:2)을 채우세요.",
      "hint_en": "Fill in the prefix slice (:2) that extracts the first two elements from index 0 up to 2.",
      "templateCode": "nums = [5, 10, 15, 20]\nres = nums[§§§] + [0] * 2\nprint(res)",
      "targetCode": "nums = [5, 10, 15, 20]\nres = nums[:2] + [0] * 2\nprint(res)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "[5, 10, 0, 0]"
        }
      ]
    },
    {
      "id": 10,
      "step": 10,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 리스트 nums의 가운데 두 요소를 부분 리스트로 잘라내어 출력하도록 문법 오류를 수정해보세요.",
      "prompt_en": "[Fix Bug] Fix the slicing syntax error so the middle two elements of nums are printed.",
      "hint_ko": "슬라이싱의 시작과 끝 인덱스 사이는 쉼표(,)가 아니라 콜론(:)으로 구분합니다.",
      "hint_en": "Separate the start and stop indices of a slice with the proper punctuation mark.",
      "templateCode": "nums = [10, 20, 30, 40]\nprint(nums[1,3])",
      "targetCode": "nums = [10, 20, 30, 40]\nprint(nums[1:3])",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "[20, 30]"
        }
      ]
    },
    {
      "id": 11,
      "step": 11,
      "type": "typing",
      "kind": "fix_bug",
      "prompt_ko": "[틀린 곳 수정] 리스트 nums에서 두 번째부터 네 번째까지의 요소 3개를 잘라내어 개수와 함께 출력하도록 버그를 수정해보세요.",
      "prompt_en": "[Fix Bug] Fix the slice range so three elements from the second through the fourth item are extracted and printed.",
      "hint_ko": "끝 인덱스는 포함되지 않으므로 3번 인덱스까지 포함하려면 끝 번호를 1 늘려야 합니다.",
      "hint_en": "Because the stop index is exclusive, increase it by 1 to include index 3.",
      "templateCode": "nums = [10, 20, 30, 40, 50]\nsub = nums[1:3]\nprint(len(sub), sub)",
      "targetCode": "nums = [10, 20, 30, 40, 50]\nsub = nums[1:4]\nprint(len(sub), sub)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "3 [20, 30, 40]"
        }
      ]
    },
    {
      "id": 12,
      "step": 12,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 리스트 nums의 맨 앞 3개 요소를 잘라내어 변수 top3에 저장하는 한 줄을 완성해보세요.",
      "prompt_en": "[Complete Line] Complete the line that slices the first three elements of nums into top3.",
      "hint_ko": "시작 인덱스를 생략한 슬라이싱 결과를 top3 변수에 대입하세요.",
      "hint_en": "Assign the 3-element prefix slice of nums to top3.",
      "templateCode": "nums = [90, 85, 80, 75, 70]\n§§§§§§§§§§§§§§§§\nprint(top3)",
      "targetCode": "nums = [90, 85, 80, 75, 70]\ntop3 = nums[:3]\nprint(top3)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "[90, 85, 80]"
        }
      ]
    },
    {
      "id": 13,
      "step": 13,
      "type": "typing",
      "kind": "one_line",
      "prompt_ko": "[한 줄 완성] 리스트 a의 앞 2개 요소와 리스트 b를 하나로 이어붙여 res에 저장하는 한 줄을 완성해보세요.",
      "prompt_en": "[Complete Line] Complete the line that combines the first two elements of a with b into res.",
      "hint_ko": "a의 앞 2개 슬라이싱과 b를 더한 결과를 res에 대입하세요.",
      "hint_en": "Join the 2-item prefix slice of a with b using + and assign to res.",
      "templateCode": "a = [10, 20, 30]\nb = [99]\n§§§§§§§§§§§§§§§§\nprint(res)",
      "targetCode": "a = [10, 20, 30]\nb = [99]\nres = a[:2] + b\nprint(res)",
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "[10, 20, 99]"
        }
      ]
    },
    {
      "id": 14,
      "step": 14,
      "type": "quiz",
      "kind": "predict_output",
      "prompt_ko": "[출력 결과 예측] 다음 양수·음수 슬라이싱과 리스트 연결 코드의 실행 결과를 예측해보세요.",
      "prompt_en": "[Predict Output] Select the exact output printed when the following Python code runs.",
      "hint_ko": "앞에서 잘라낸 요소와 뒤에서 잘라낸 요소를 합친 새 리스트와 그 길이를 확인하세요.",
      "hint_en": "Check which elements are captured by nums[:1] and nums[-2:], then count the combined length.",
      "targetCode": "nums = [10, 20, 30, 40]\nres = nums[:1] + nums[-2:]\nprint(res, len(res))",
      "choices": [
        "[10, 30, 40] 3",
        "[10, 20, 30, 40] 4",
        "[10, 20, 40] 3",
        "[20, 30, 40] 3"
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "[10, 30, 40] 3"
        }
      ]
    },
    {
      "id": 15,
      "step": 15,
      "type": "quiz",
      "kind": "predict_output",
      "prompt_ko": "[출력 결과 예측] 다음 리스트 반복과 요소 수정, 슬라이싱이 결합된 코드의 실행 결과를 예측해보세요.",
      "prompt_en": "[Predict Output] Select the exact output printed when the following Python code runs.",
      "hint_ko": "[1, 2]가 두 번 반복된 리스트에서 앞 두 칸이 10씩 증가한 뒤 1~2번 인덱스 슬라이싱 결과를 추적해보세요.",
      "hint_en": "Trace [1, 2, 1, 2] after adding 10 to indices 0 and 1, then evaluate nums[1:3] + [9].",
      "targetCode": "nums = [1, 2] * 2\ni = 0\nwhile i < 2:\n    nums[i] += 10\n    i += 1\nprint(nums[1:3] + [9])",
      "choices": [
        "[12, 1, 9]",
        "[11, 12, 9]",
        "[12, 2, 9]",
        "[2, 1, 9]"
      ],
      "correctChoiceIndex": 0,
      "testCases": [
        {
          "id": 1,
          "input": "",
          "expectedOutput": "[12, 1, 9]"
        }
      ]
    }
  ]
};
