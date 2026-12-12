import { PracticeRound, PracticeQuestion } from '@/lib/practiceTypes';

const b = (ans: string): string => '§'.repeat(ans.length + 1);

interface CRoundSpec {
  roundNumber: number;
  title_ko: string;
  title_en: string;
  description_ko: string;
  description_en: string;
  unlockedBlocks: string[];
  questions: PracticeQuestion[];
}

function mkRound(spec: CRoundSpec): PracticeRound {
  return {
    id: `c-basic-lv${spec.roundNumber}`,
    language: 'c',
    trackId: 'c-basic',
    moduleId: 'c-basic',
    roundNumber: spec.roundNumber,
    title_ko: spec.title_ko,
    title_en: spec.title_en,
    description_ko: spec.description_ko,
    description_en: spec.description_en,
    totalQuestions: spec.roundNumber === 10 ? 10 : 15,
    unlockedBlocks: spec.unlockedBlocks,
    questions: spec.questions,
  };
}

export const C_BASIC_SECTION_2_ROUNDS: PracticeRound[] = [
  // ==========================================================================
  // Level 6 (15 Q): Floating-Point Numbers & Decimal Precision
  // ==========================================================================
  mkRound({
    roundNumber: 6,
    title_ko: '실수와 출력 자릿수',
    title_en: 'Floating-Point Numbers & Decimal Precision',
    description_ko:
      '실수 자료형으로 소수 값을 저장하고 소수점 아래 자릿수를 맞춰 출력하며, 정수 나눗셈과의 차이를 익힙니다.',
    description_en:
      'Store decimal values, control printed decimal places, and distinguish integer division from floating-point division.',
    unlockedBlocks: [
      'c_comment',
      'c_include',
      'c_main',
      'c_printf',
      'c_var',
      'c_assign',
      'c_return',
    ],
    questions: [
      {
        id: 1,
        step: 1,
        type: 'block',
        kind: 'standard',
        prompt_ko:
          '설명 메모와 함께 실수 변수 rate에 값을 저장하고 기본 실수 형식으로 출력하도록 조립해보세요.',
        prompt_en:
          'Assemble blocks to add a short note, store a decimal value in rate, and print it with the default floating-point format.',
        hint_ko:
          '헤더와 진입점 안에 주석, 실수 변수 선언, 출력, 종료 블록을 순서대로 연결하세요.',
        hint_en:
          'Place the comment, variable declaration, output, and return blocks inside the entry block.',
        targetCode:
          '#include <stdio.h>\n\nint main(void) {\n  // Store and print decimal\n  double rate = 2.5;\n  printf("%f\\n", rate);\n  return 0;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: '2.500000' }],
      },
      {
        id: 2,
        step: 2,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 소수가 포함된 온도 값을 변수에 저장하고 출력하도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the code so the decimal temperature value is stored and printed.',
        hint_ko: '소수점이 있는 실수를 저장할 때 사용하는 기본 자료형 이름을 입력하세요.',
        hint_en: 'Write the standard C data type used to store floating-point decimals.',
        templateCode: `#include <stdio.h>\n\nint main(void) {\n  ${b('double')} temp = 36.5;\n  printf("%f\\n", temp);\n  return 0;\n}`,
        targetCode:
          '#include <stdio.h>\n\nint main(void) {\n  double temp = 36.5;\n  printf("%f\\n", temp);\n  return 0;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: '36.500000' }],
      },
      {
        id: 3,
        step: 3,
        type: 'block',
        kind: 'standard',
        prompt_ko:
          '실수 변수 price에 값을 저장한 뒤 소수점 아래 둘째 자리까지 출력하도록 조립해보세요.',
        prompt_en:
          'Assemble blocks to store a value in price and print it rounded to two decimal places.',
        hint_ko: '실수 변수 선언 아래에 둘째 자리 형식 지정자를 넣은 출력 블록을 연결하세요.',
        hint_en: 'Follow the variable declaration with an output block formatted to two decimals.',
        targetCode:
          '#include <stdio.h>\n\nint main(void) {\n  double price = 12.5;\n  printf("%.2f\\n", price);\n  return 0;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: '12.50' }],
      },
      {
        id: 4,
        step: 4,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 평균 점수가 소수점 아래 둘째 자리까지 출력되도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the blank so the average prints with two decimal places.',
        hint_ko: '실수 형식 지정자 사이에 점과 자릿수 숫자를 넣어 두 자리만 표시하세요.',
        hint_en: 'Specify two decimal places between the percent sign and the format letter.',
        templateCode: `#include <stdio.h>\n\nint main(void) {\n  double avg = 8.4;\n  printf("${b('%.2f')}\\n", avg);\n  return 0;\n}`,
        targetCode:
          '#include <stdio.h>\n\nint main(void) {\n  double avg = 8.4;\n  printf("%.2f\\n", avg);\n  return 0;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: '8.40' }],
      },
      {
        id: 5,
        step: 5,
        type: 'block',
        kind: 'standard',
        prompt_ko:
          '정수 나눗셈과 실수 나눗셈의 차이를 비교해 한 줄에 함께 출력하도록 조립해보세요.',
        prompt_en:
          'Assemble blocks to compare integer division and floating-point division on one line.',
        hint_ko: '두 변수를 각각 선언한 뒤 정수와 둘째 자리 실수 형식을 한 출력 블록에 넣으세요.',
        hint_en: 'Declare q and d separately, then print them together with integer and two-decimal formats.',
        targetCode:
          '#include <stdio.h>\n\nint main(void) {\n  int q = 5 / 2;\n  double d = 5.0 / 2.0;\n  printf("%d %.2f\\n", q, d);\n  return 0;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: '2 2.50' }],
      },
      {
        id: 6,
        step: 6,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 정수 나눗셈 결과와 기본 자릿수의 실수 나눗셈 결과를 나란히 출력하도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the blank so the integer and default-precision decimal results print side by side.',
        hint_ko: '두 번째 인자가 실수 자료형이므로 그에 맞는 기본 실수 형식 지정자를 적으세요.',
        hint_en: 'Use the default floating-point format specifier for the second argument.',
        templateCode: `#include <stdio.h>\n\nint main(void) {\n  int whole = 7 / 2;\n  double exact = 7.0 / 2.0;\n  printf("%d ${b('%f')}\\n", whole, exact);\n  return 0;\n}`,
        targetCode:
          '#include <stdio.h>\n\nint main(void) {\n  int whole = 7 / 2;\n  double exact = 7.0 / 2.0;\n  printf("%d %f\\n", whole, exact);\n  return 0;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: '3 3.500000' }],
      },
      {
        id: 7,
        step: 7,
        type: 'block',
        kind: 'standard',
        prompt_ko:
          '정수 sum과 cnt를 나눌 때 소수점 손실 없이 계산한 값을 res에 다시 대입해 출력하도록 조립해보세요.',
        prompt_en:
          'Assemble the blocks so the integer average is computed without losing decimals and printed.',
        hint_ko: '세 변수를 먼저 선언한 뒤 대입 블록에서 한쪽 값을 실수로 바꾸어 나누고 출력하세요.',
        hint_en: 'Declare the variables first, then use an assignment block with an explicit cast before dividing.',
        targetCode:
          '#include <stdio.h>\n\nint main(void) {\n  int sum = 7;\n  int cnt = 2;\n  double res = 0.0;\n  res = (double)sum / cnt;\n  printf("%.2f\\n", res);\n  return 0;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: '3.50' }],
      },
      {
        id: 8,
        step: 8,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 두 정수 나눗셈에서 소수점 아래 값까지 보존되어 계산되도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the division so the decimal part is preserved before dividing two integers.',
        hint_ko: '나눗셈을 수행하기 전에 앞선 정수 변수를 실수 자료형으로 바꾸는 괄호 변환을 적으세요.',
        hint_en: 'Cast the numerator to a floating-point type in parentheses before dividing.',
        templateCode: `#include <stdio.h>\n\nint main(void) {\n  int total = 9;\n  int n = 4;\n  double avg = 0.0;\n  avg = ${b('(double)')}total / n;\n  printf("%.2f\\n", avg);\n  return 0;\n}`,
        targetCode:
          '#include <stdio.h>\n\nint main(void) {\n  int total = 9;\n  int n = 4;\n  double avg = 0.0;\n  avg = (double)total / n;\n  printf("%.2f\\n", avg);\n  return 0;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: '2.25' }],
      },
      {
        id: 9,
        step: 9,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 두 정수의 평균을 소수점 둘째 자리까지 계산해 출력하도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the code to compute the average of two integers and print it to two decimal places.',
        hint_ko: '정수 변수 선언, 두 값의 덧셈, 나눗셈 전 실수 변환을 문맥에 맞게 채우세요.',
        hint_en: 'Check the integer declaration, the sum inside parentheses, and the conversion before dividing.',
        templateCode: `#include <stdio.h>\n\nint main(void) {\n  ${b('int')} x = 3;\n  int y = 4;\n  double avg = ${b('(double)')}(x ${b('+')} y) / 2;\n  printf("Avg: %.2f\\n", avg);\n  return 0;\n}`,
        targetCode:
          '#include <stdio.h>\n\nint main(void) {\n  int x = 3;\n  int y = 4;\n  double avg = (double)(x + y) / 2;\n  printf("Avg: %.2f\\n", avg);\n  return 0;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: 'Avg: 3.50' }],
      },
      {
        id: 10,
        step: 10,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko:
          '[틀린 곳 수정] 금액이 소수점 아래 둘째 자리까지 출력되도록 틀린 곳을 수정해보세요.',
        prompt_en:
          '[Fix Bug] Fix the wrong part so the price prints to two decimal places.',
        hint_ko: '출력 문자열 안에서 소수점 아래 자릿수를 지정하는 숫자를 확인하세요.',
        hint_en: 'Review how decimal precision is controlled when printing a floating-point number.',
        templateCode:
          '#include <stdio.h>\n\nint main(void) {\n  double price = 12.34;\n  printf("Pay: %.1f\\n", price);\n  return 0;\n}',
        targetCode:
          '#include <stdio.h>\n\nint main(void) {\n  double price = 12.34;\n  printf("Pay: %.2f\\n", price);\n  return 0;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: 'Pay: 12.34' }],
      },
      {
        id: 11,
        step: 11,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko:
          '[틀린 곳 수정] 두 실수의 올바른 평균값이 출력되도록 틀린 곳을 수정해보세요.',
        prompt_en:
          '[Fix Bug] Fix the wrong part so the true average of the two numbers is calculated.',
        hint_ko: '나눗셈이 덧셈보다 먼저 계산되지 않도록 먼저 묶어야 하는 계산 순서를 살펴보세요.',
        hint_en: 'Ensure the addition happens before dividing by 2.',
        templateCode:
          '#include <stdio.h>\n\nint main(void) {\n  double a = 4.0;\n  double b = 6.0;\n  double avg = a + b / 2;  \n  printf("%.2f\\n", avg);\n  return 0;\n}',
        targetCode:
          '#include <stdio.h>\n\nint main(void) {\n  double a = 4.0;\n  double b = 6.0;\n  double avg = (a + b) / 2;\n  printf("%.2f\\n", avg);\n  return 0;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: '5.00' }],
      },
      {
        id: 12,
        step: 12,
        type: 'typing',
        kind: 'one_line',
        prompt_ko:
          '[한 줄 완성] 나눗셈 전에 한쪽 값을 실수로 바꾸어 변수 avg에 정확한 평균을 저장하는 한 줄을 완성해보세요.',
        prompt_en:
          '[One Line] Complete the line to declare avg and store the floating-point division of sum by cnt.',
        hint_ko: '실수 자료형 선언과 명시적 형변환을 함께 사용해 나눗셈 결과를 대입하세요.',
        hint_en: 'Declare a floating-point variable and cast sum before dividing by cnt.',
        templateCode: `#include <stdio.h>\n\nint main(void) {\n  int sum = 5;\n  int cnt = 2;\n  ${b('double avg = (double)sum / cnt;')}\n  printf("%.2f\\n", avg);\n  return 0;\n}`,
        targetCode:
          '#include <stdio.h>\n\nint main(void) {\n  int sum = 5;\n  int cnt = 2;\n  double avg = (double)sum / cnt;\n  printf("%.2f\\n", avg);\n  return 0;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: '2.50' }],
      },
      {
        id: 13,
        step: 13,
        type: 'typing',
        kind: 'one_line',
        prompt_ko:
          '[한 줄 완성] 개수 count와 소수점 둘째 자리까지의 단가 unit을 한 줄에 함께 출력하는 코드를 완성해보세요.',
        prompt_en:
          '[One Line] Complete the line to print count and the two-decimal unit price together.',
        hint_ko: '정수 형식과 둘째 자리 실수 형식을 레이블과 함께 출력 함수 안에 배치하세요.',
        hint_en: 'Print both variables in one call using integer and two-decimal specifiers.',
        templateCode: `#include <stdio.h>\n\nint main(void) {\n  int count = 3;\n  double total = 7.5;\n  double unit = total / count;\n  ${b('printf("Count: %d, Unit: %.2f\\n", count, unit);')}\n  return 0;\n}`,
        targetCode:
          '#include <stdio.h>\n\nint main(void) {\n  int count = 3;\n  double total = 7.5;\n  double unit = total / count;\n  printf("Count: %d, Unit: %.2f\\n", count, unit);\n  return 0;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: 'Count: 3, Unit: 2.50' }],
      },
      {
        id: 14,
        step: 14,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko:
          '[출력 결과 예측] 다음 코드를 실행했을 때 출력되는 결과를 골라보세요.',
        prompt_en:
          '[Predict Output] Select the exact output produced when this code runs.',
        hint_ko:
          '정수끼리의 나눗셈 결과가 먼저 정해진 뒤 대입되는 경우와, 나누기 전에 실수로 바꾼 경우를 비교하세요.',
        hint_en:
          'Compare integer division stored in a double with division after an explicit cast.',
        targetCode:
          '#include <stdio.h>\n\nint main(void) {\n  int a = 5;\n  int b = 2;\n  double x = a / b;\n  double y = (double)a / b;\n  printf("%.2f %.2f\\n", x, y);\n  return 0;\n}',
        choices: ['2.50 2.50', '2.00 2.50', '2 2.50', '2.00 2.00'],
        correctChoiceIndex: 1,
        testCases: [{ id: 1, input: '', expectedOutput: '2.00 2.50' }],
      },
      {
        id: 15,
        step: 15,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko:
          '[출력 결과 예측] 다음 코드를 순서대로 실행했을 때 출력되는 결과를 골라보세요.',
        prompt_en:
          '[Predict Output] Select the exact output produced when this code runs in sequence.',
        hint_ko:
          '변수 a 값이 바뀐 뒤 괄호 덧셈과 실수 변환 나눗셈이 차례로 계산되고 줄바꿈이 적용됩니다.',
        hint_en:
          'Track the updated value of a before evaluating the parenthesized sum and cast division.',
        targetCode:
          '#include <stdio.h>\n\nint main(void) {\n  int a = 1;\n  int b = 3;\n  a = a + 1;\n  double avg = (double)(a + b) / 2;\n  printf("%d\\n%.2f\\n", a, avg);\n  return 0;\n}',
        choices: ['1\n2.00', '2\n2.00', '2\n2.50', '2 2.50'],
        correctChoiceIndex: 2,
        testCases: [{ id: 1, input: '', expectedOutput: '2\n2.50' }],
      },
    ],
  }),

  // ==========================================================================
  // Level 7 (15 Q): Characters & Constants
  // ==========================================================================
  mkRound({
    roundNumber: 7,
    title_ko: '문자와 상수',
    title_en: 'Characters & Constants',
    description_ko:
      '문자 자료형으로 한 글자를 다루고, 프로그램에서 바뀌지 않도록 고정한 값에 이름을 붙이는 방법을 배웁니다.',
    description_en:
      'Work with single characters and define unchangeable named constants using const and #define.',
    unlockedBlocks: [
      'c_comment',
      'c_include',
      'c_main',
      'c_printf',
      'c_var',
      'c_return',
      'c_stmt',
    ],
    questions: [
      {
        id: 1,
        step: 1,
        type: 'block',
        kind: 'standard',
        prompt_ko:
          '설명 메모와 함께 문자 변수 grade에 한 글자를 저장하고 문자 형식으로 출력하도록 조립해보세요.',
        prompt_en:
          'Assemble blocks to add a short note, store a single character in grade, and print it in character format.',
        hint_ko: '문자 리터럴은 작은따옴표로 감싸고, 출력 형식은 한 글자용 지정자를 쓰세요.',
        hint_en: 'Wrap the single character in single quotes and print it with the character specifier.',
        targetCode:
          "#include <stdio.h>\n\nint main(void) {\n  // Print single character\n  char grade = 'A';\n  printf(\"%c\\n\", grade);\n  return 0;\n}",
        testCases: [{ id: 1, input: '', expectedOutput: 'A' }],
      },
      {
        id: 2,
        step: 2,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 한 글자 문자 값을 변수에 저장하고 출력하도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the code so the single character is stored in a variable and printed.',
        hint_ko: '문자 한 글자를 저장할 때 사용하는 자료형 이름을 입력하세요.',
        hint_en: 'Enter the C data type name for storing a single character.',
        templateCode: `#include <stdio.h>\n\nint main(void) {\n  ${b('char')} code = 'B';\n  printf("%c\\n", code);\n  return 0;\n}`,
        targetCode:
          "#include <stdio.h>\n\nint main(void) {\n  char code = 'B';\n  printf(\"%c\\n\", code);\n  return 0;\n}",
        testCases: [{ id: 1, input: '', expectedOutput: 'B' }],
      },
      {
        id: 3,
        step: 3,
        type: 'block',
        kind: 'standard',
        prompt_ko:
          '바꿀 수 없는 고정 정수 maxLevel을 선언해 출력하도록 조립해보세요.',
        prompt_en:
          'Assemble blocks to declare an unchangeable integer maxLevel and print it.',
        hint_ko: '변수 선언 블록에서 정수 앞에 변경 불가 속성을 붙여 선언하고 출력하세요.',
        hint_en: 'Use the variable declaration block with the unchangeable qualifier before int.',
        targetCode:
          '#include <stdio.h>\n\nint main(void) {\n  const int maxLevel = 10;\n  printf("%d\\n", maxLevel);\n  return 0;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: '10' }],
      },
      {
        id: 4,
        step: 4,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 한 번 정한 정수 값이 이후에 바뀌지 않도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the blank so the integer limit cannot be modified later.',
        hint_ko: '변수를 읽기 전용으로 고정할 때 자료형 앞에 붙이는 예약어를 입력하세요.',
        hint_en: 'Add the keyword that marks a variable declaration as read-only.',
        templateCode: `#include <stdio.h>\n\nint main(void) {\n  ${b('const')} int limit = 50;\n  printf("%d\\n", limit);\n  return 0;\n}`,
        targetCode:
          '#include <stdio.h>\n\nint main(void) {\n  const int limit = 50;\n  printf("%d\\n", limit);\n  return 0;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: '50' }],
      },
      {
        id: 5,
        step: 5,
        type: 'block',
        kind: 'standard',
        prompt_ko:
          '고정 문자와 소수점 둘째 자리 실수를 함께 출력하도록 조립해보세요.',
        prompt_en:
          'Assemble blocks to declare a fixed character and a floating-point value, then print them together to two decimal places.',
        hint_ko: '문자 변수와 실수 변수를 차례로 선언하고 각각의 출력 형식에 맞춰 연결하세요.',
        hint_en: 'Declare both variables and format the output with character and two-decimal specifiers.',
        targetCode:
          "#include <stdio.h>\n\nint main(void) {\n  const char rank = 'S';\n  double bonus = 1.5;\n  printf(\"%c %.2f\\n\", rank, bonus);\n  return 0;\n}",
        testCases: [{ id: 1, input: '', expectedOutput: 'S 1.50' }],
      },
      {
        id: 6,
        step: 6,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 고정 문자와 실수 값이 각각의 형식에 맞춰 한 줄에 출력되도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the blank so the fixed character and decimal value print together.',
        hint_ko: '첫 번째 값인 한 글자 문자를 그대로 보여주는 형식 지정자를 입력하세요.',
        hint_en: 'Enter the format specifier that prints a single character.',
        templateCode: `#include <stdio.h>\n\nint main(void) {\n  const char tag = 'K';\n  double tax = 0.25;\n  printf("${b('%c')} %.2f\\n", tag, tax);\n  return 0;\n}`,
        targetCode:
          "#include <stdio.h>\n\nint main(void) {\n  const char tag = 'K';\n  double tax = 0.25;\n  printf(\"%c %.2f\\n\", tag, tax);\n  return 0;\n}",
        testCases: [{ id: 1, input: '', expectedOutput: 'K 0.25' }],
      },
      {
        id: 7,
        step: 7,
        type: 'block',
        kind: 'standard',
        prompt_ko:
          '파일 위쪽에 정한 고정 값으로 합계를 계산해 출력하도록 블록을 조립해보세요.',
        prompt_en:
          'Assemble the blocks to compute a total from a file-level fixed value and print it.',
        hint_ko: '일반 문장 블록으로 헤더 아래에 전처리기 정의를 두고 본문에서 계산 결과를 출력하세요.',
        hint_en: 'Place the preprocessor definition block below #include, then compute and print total inside main.',
        targetCode:
          '#include <stdio.h>\n#define LIMIT 5\n\nint main(void) {\n  int total = LIMIT * 2;\n  printf("%d\\n", total);\n  return 0;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: '10' }],
      },
      {
        id: 8,
        step: 8,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 파일 위쪽의 고정 이름 LIMIT을 계산에 사용할 수 있도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the blank so LIMIT can be used as a fixed value in the calculation.',
        hint_ko: '전처리기로 이름에 값을 붙여 고정할 때 `#`으로 시작하는 지시문을 입력하세요.',
        hint_en: 'Write the preprocessor directive starting with # that binds a fixed value to a name.',
        templateCode: `#include <stdio.h>\n${b('#define')} LIMIT 8\n\nint main(void) {\n  int total = LIMIT * 2;\n  printf("%d\\n", total);\n  return 0;\n}`,
        targetCode:
          '#include <stdio.h>\n#define LIMIT 8\n\nint main(void) {\n  int total = LIMIT * 2;\n  printf("%d\\n", total);\n  return 0;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: '16' }],
      },
      {
        id: 9,
        step: 9,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 고정 문자 mode와 평균 계산 결과를 한 줄에 출력하도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the code to compute the decimal average and print it alongside the fixed character.',
        hint_ko: '평균값을 소수 손실 없이 계산하는 부분과 첫 번째 값의 출력 형식을 확인하세요.',
        hint_en: 'Check how the decimal average is calculated and how the first argument is formatted.',
        templateCode: `#include <stdio.h>\n#define STEP 2\n\nint main(void) {\n  const char mode = 'R';\n  int count = 5;\n  double avg = ${b('(double)')}count ${b('/')} STEP;\n  printf("${b('%c')} %.2f\\n", mode, avg);\n  return 0;\n}`,
        targetCode:
          "#include <stdio.h>\n#define STEP 2\n\nint main(void) {\n  const char mode = 'R';\n  int count = 5;\n  double avg = (double)count / STEP;\n  printf(\"%c %.2f\\n\", mode, avg);\n  return 0;\n}",
        testCases: [{ id: 1, input: '', expectedOutput: 'R 2.50' }],
      },
      {
        id: 10,
        step: 10,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko:
          '[틀린 곳 수정] 변수에 저장된 글자가 숫자 코드 대신 문자 그대로 출력되도록 틀린 곳을 수정해보세요.',
        prompt_en:
          '[Fix Bug] Fix the wrong part so the stored character prints as a letter instead of its ASCII number.',
        hint_ko: '문자 변수를 숫자 형식으로 출력하면 문자 코드 값이 나온다는 점을 떠올려보세요.',
        hint_en: 'Printing a char with the integer specifier outputs its numeric code instead of the character.',
        templateCode:
          "#include <stdio.h>\n\nint main(void) {\n  char c = 'A';\n  printf(\"%d\\n\", c);\n  return 0;\n}",
        targetCode:
          "#include <stdio.h>\n\nint main(void) {\n  char c = 'A';\n  printf(\"%c\\n\", c);\n  return 0;\n}",
        testCases: [{ id: 1, input: '', expectedOutput: 'A' }],
      },
      {
        id: 11,
        step: 11,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko:
          '[틀린 곳 수정] 고정 실수 값이 소수점 아래 둘째 자리까지 출력되도록 틀린 곳을 수정해보세요.',
        prompt_en:
          '[Fix Bug] Fix the wrong part so the fixed decimal value prints to two decimal places.',
        hint_ko: '출력 문자열에 적힌 소수점 자릿수 숫자를 확인해보세요.',
        hint_en: 'Review how many decimal places are specified when printing the floating-point value.',
        templateCode:
          '#include <stdio.h>\n\nint main(void) {\n  const double tax = 0.24;\n  printf("%.1f\\n", tax);\n  return 0;\n}',
        targetCode:
          '#include <stdio.h>\n\nint main(void) {\n  const double tax = 0.24;\n  printf("%.2f\\n", tax);\n  return 0;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: '0.24' }],
      },
      {
        id: 12,
        step: 12,
        type: 'typing',
        kind: 'one_line',
        prompt_ko:
          '[한 줄 완성] 바뀌지 않는 등급 문자를 grade에 저장하는 한 줄을 완성해보세요.',
        prompt_en:
          '[One Line] Complete the line that stores an unchangeable grade character in grade.',
        hint_ko: '고정 속성과 문자 자료형을 함께 적고 작은따옴표로 감싼 글자를 대입하세요.',
        hint_en: 'Combine the read-only qualifier and character type with the single-quoted literal.',
        templateCode: `#include <stdio.h>\n\nint main(void) {\n  ${b("const char grade = 'A';")}\n  printf("Grade: %c\\n", grade);\n  return 0;\n}`,
        targetCode:
          "#include <stdio.h>\n\nint main(void) {\n  const char grade = 'A';\n  printf(\"Grade: %c\\n\", grade);\n  return 0;\n}",
        testCases: [{ id: 1, input: '', expectedOutput: 'Grade: A' }],
      },
      {
        id: 13,
        step: 13,
        type: 'typing',
        kind: 'one_line',
        prompt_ko:
          '[한 줄 완성] 고정 문자 key와 계산된 정수 total을 한 줄에 공백으로 구분해 출력하는 코드를 완성해보세요.',
        prompt_en:
          '[One Line] Complete the line to print the fixed character key and integer total separated by a space.',
        hint_ko: '문자 형식 지정자와 정수 형식 지정자를 공백으로 띄워 출력문 한 줄을 작성하세요.',
        hint_en: 'Pass key and total to one print call using character and integer specifiers.',
        templateCode: `#include <stdio.h>\n#define LIMIT 4\n\nint main(void) {\n  const char key = 'X';\n  int total = LIMIT * 3;\n  ${b('printf("%c %d\\n", key, total);')}\n  return 0;\n}`,
        targetCode:
          "#include <stdio.h>\n#define LIMIT 4\n\nint main(void) {\n  const char key = 'X';\n  int total = LIMIT * 3;\n  printf(\"%c %d\\n\", key, total);\n  return 0;\n}",
        testCases: [{ id: 1, input: '', expectedOutput: 'X 12' }],
      },
      {
        id: 14,
        step: 14,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko:
          '[출력 결과 예측] 다음 코드를 실행했을 때 출력되는 결과를 골라보세요.',
        prompt_en:
          '[Predict Output] Select the exact output produced when this code runs.',
        hint_ko:
          '문자 형식과 실수 변환 나눗셈 뒤 둘째 자리 출력 형식을 차례대로 확인하세요.',
        hint_en:
          'Trace the character format, the cast before division, and the two-decimal format.',
        targetCode:
          "#include <stdio.h>\n#define STEP 2\n\nint main(void) {\n  const char tier = 'B';\n  int base = 5;\n  double avg = (double)base / STEP;\n  printf(\"%c %.2f\\n\", tier, avg);\n  return 0;\n}",
        choices: ['B 2.00', 'B 2.50', '66 2.50', 'B 2.5'],
        correctChoiceIndex: 1,
        testCases: [{ id: 1, input: '', expectedOutput: 'B 2.50' }],
      },
      {
        id: 15,
        step: 15,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko:
          '[출력 결과 예측] 다음 코드를 순서대로 실행했을 때 출력되는 결과를 골라보세요.',
        prompt_en:
          '[Predict Output] Select the exact output produced when this code runs in sequence.',
        hint_ko:
          '치환된 BONUS 값으로 괄호 안을 먼저 더한 뒤 곱하고 줄바꿈을 반영해 읽으세요.',
        hint_en:
          'Substitute BONUS, add inside the parentheses first, multiply, and note the newline.',
        targetCode:
          "#include <stdio.h>\n#define BONUS 3\n\nint main(void) {\n  char rank = 'C';\n  int score = 2;\n  score = (score + BONUS) * 2;\n  printf(\"%c\\n%d\\n\", rank, score);\n  return 0;\n}",
        choices: ['C\n7', 'C\n10', 'C 10', 'C\n8'],
        correctChoiceIndex: 1,
        testCases: [{ id: 1, input: '', expectedOutput: 'C\n10' }],
      },
    ],
  }),

  // ==========================================================================
  // Level 8 (15 Q): Compound Assignment & Increment/Decrement
  // ==========================================================================
  mkRound({
    roundNumber: 8,
    title_ko: '복합 대입과 증감',
    title_en: 'Compound Assignment & Increment/Decrement',
    description_ko:
      '복합 대입 연산자와 독립 증감 문장으로 변수 값을 한 단계씩 갱신하고 문장별 값의 변화를 추적합니다.',
    description_en:
      'Update variables step by step using compound assignment operators and standalone increment/decrement statements.',
    unlockedBlocks: [
      'c_comment',
      'c_include',
      'c_main',
      'c_printf',
      'c_var',
      'c_assign',
      'c_return',
      'c_stmt',
    ],
    questions: [
      {
        id: 1,
        step: 1,
        type: 'block',
        kind: 'standard',
        prompt_ko:
          '점수를 복합 대입으로 단계별로 갱신해 출력하도록 블록을 조립해보세요.',
        prompt_en:
          'Assemble the blocks to update a score step by step with compound assignment and print it.',
        hint_ko: '변수 선언 아래에 복합 대입 블록 두 개를 순서대로 연결한 뒤 출력하세요.',
        hint_en: 'Stack two compound assignment blocks under the declaration before printing.',
        targetCode:
          '#include <stdio.h>\n\nint main(void) {\n  // Update score step by step\n  int score = 10;\n  score += 5;\n  score -= 3;\n  printf("%d\\n", score);\n  return 0;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: '12' }],
      },
      {
        id: 2,
        step: 2,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 기존 체력에 15를 바로 더하여 갱신하도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the statement to add 15 directly into hp.',
        hint_ko: '덧셈과 대입을 한 번에 처리하는 두 글자 기호를 입력하세요.',
        hint_en: 'Enter the two-character operator that adds to the variable and stores the result.',
        templateCode: `#include <stdio.h>\n\nint main(void) {\n  int hp = 20;\n  hp ${b('+=')} 15;\n  printf("%d\\n", hp);\n  return 0;\n}`,
        targetCode:
          '#include <stdio.h>\n\nint main(void) {\n  int hp = 20;\n  hp += 15;\n  printf("%d\\n", hp);\n  return 0;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: '35' }],
      },
      {
        id: 3,
        step: 3,
        type: 'block',
        kind: 'standard',
        prompt_ko:
          '실수 값을 복합 대입으로 거듭 갱신해 둘째 자리까지 출력하도록 블록을 조립해보세요.',
        prompt_en:
          'Assemble the blocks to update a decimal value with compound assignments and print it to two decimals.',
        hint_ko: '곱셈과 나눗셈 복합 대입 블록을 순서대로 연결한 뒤 둘째 자리 실수 형식으로 출력하세요.',
        hint_en: 'Use *= then /= assignment blocks before printing with two decimal places.',
        targetCode:
          '#include <stdio.h>\n\nint main(void) {\n  double val = 6.0;\n  val *= 3;\n  val /= 4;\n  printf("%.2f\\n", val);\n  return 0;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: '4.50' }],
      },
      {
        id: 4,
        step: 4,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 변수 값을 4로 나눈 몫으로 바로 갱신하도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the statement to divide coins by 4 and store the result back.',
        hint_ko: '나눗셈과 대입을 합친 두 글자 기호를 입력하세요.',
        hint_en: 'Use the compound assignment operator for division.',
        templateCode: `#include <stdio.h>\n\nint main(void) {\n  int coins = 24;\n  coins ${b('/=')} 4;\n  printf("%d\\n", coins);\n  return 0;\n}`,
        targetCode:
          '#include <stdio.h>\n\nint main(void) {\n  int coins = 24;\n  coins /= 4;\n  printf("%d\\n", coins);\n  return 0;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: '6' }],
      },
      {
        id: 5,
        step: 5,
        type: 'block',
        kind: 'standard',
        prompt_ko:
          '증가 전 값과 증가 후 값을 나란히 출력하도록 블록을 조립해보세요.',
        prompt_en:
          'Assemble the blocks to print the value before incrementing alongside the updated value.',
        hint_ko: '한 칸 증가 문장은 일반 문장 블록으로 넣고, 마지막에 두 정수를 함께 출력하세요.',
        hint_en: 'Use a statement block to increment step by 1, then print before and step.',
        targetCode:
          '#include <stdio.h>\n\nint main(void) {\n  int step = 3;\n  int before = step;\n  step++;\n  printf("%d %d\\n", before, step);\n  return 0;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: '3 4' }],
      },
      {
        id: 6,
        step: 6,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 저장된 문자를 한 칸 다음 글자로 바꾼 뒤 출력하도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the statement to advance the character by one before printing it.',
        hint_ko: '변수 값을 1만큼 올릴 때 변수 이름 뒤에 붙이는 두 글자 기호를 입력하세요.',
        hint_en: 'Enter the two-character operator that increments a variable by one.',
        templateCode: `#include <stdio.h>\n\nint main(void) {\n  char ch = 'A';\n  ch${b('++')};\n  printf("%c\\n", ch);\n  return 0;\n}`,
        targetCode:
          "#include <stdio.h>\n\nint main(void) {\n  char ch = 'A';\n  ch++;\n  printf(\"%c\\n\", ch);\n  return 0;\n}",
        testCases: [{ id: 1, input: '', expectedOutput: 'B' }],
      },
      {
        id: 7,
        step: 7,
        type: 'block',
        kind: 'standard',
        prompt_ko:
          '남은 목숨과 보너스를 반영한 합계를 함께 보여주도록 조립해보세요.',
        prompt_en:
          'Assemble the blocks to show the updated lives alongside the bonus total.',
        hint_ko: '일반 문장 블록으로 1 감소시킨 뒤 새 변수에 합계를 저장하고 두 값을 출력하세요.',
        hint_en: 'Decrement lives with a statement block, declare total, and print both integers.',
        targetCode:
          '#include <stdio.h>\n\nint main(void) {\n  const int bonus = 2;\n  int lives = 5;\n  lives--;\n  int total = lives + bonus;\n  printf("%d %d\\n", lives, total);\n  return 0;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: '4 6' }],
      },
      {
        id: 8,
        step: 8,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 남은 횟수를 1 줄인 뒤 기준 값과 함께 출력하도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the statement to decrease left by one before printing both integers.',
        hint_ko: '변수 값을 1만큼 내릴 때 변수 이름 뒤에 붙이는 두 글자 기호를 입력하세요.',
        hint_en: 'Enter the two-character operator that decrements a variable by one.',
        templateCode: `#include <stdio.h>\n\nint main(void) {\n  const int min = 1;\n  int left = 4;\n  left${b('--')};\n  printf("%d %d\\n", min, left);\n  return 0;\n}`,
        targetCode:
          '#include <stdio.h>\n\nint main(void) {\n  const int min = 1;\n  int left = 4;\n  left--;\n  printf("%d %d\\n", min, left);\n  return 0;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: '1 3' }],
      },
      {
        id: 9,
        step: 9,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 고정 세금을 반영한 최종 금액을 보여주도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the blanks so the final price including the fixed tax is shown.',
        hint_ko: '변경 불가 선언, 누적 덧셈, 둘째 자리 실수 출력 형식을 문맥에 맞춰 채우세요.',
        hint_en: 'Check how tax is kept fixed, how price is updated, and how the decimal result is formatted.',
        templateCode: `#include <stdio.h>\n\nint main(void) {\n  ${b('const')} int tax = 2;\n  double price = 5.0;\n  price ${b('+=')} tax;\n  price *= 2;\n  printf("${b('%.2f')}\\n", price);\n  return 0;\n}`,
        targetCode:
          '#include <stdio.h>\n\nint main(void) {\n  const int tax = 2;\n  double price = 5.0;\n  price += tax;\n  price *= 2;\n  printf("%.2f\\n", price);\n  return 0;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: '14.00' }],
      },
      {
        id: 10,
        step: 10,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko:
          '[틀린 곳 수정] 다음 단계로 넘어가며 레벨이 1 올라가도록 틀린 곳을 수정해보세요.',
        prompt_en:
          '[Fix Bug] Fix the wrong part so the level increases by 1.',
        hint_ko: '값이 1 늘어나는 방향인지, 1 줄어드는 방향인지 기호를 확인하세요.',
        hint_en: 'Check whether the standalone statement increases or decreases the value.',
        templateCode:
          '#include <stdio.h>\n\nint main(void) {\n  int level = 5;\n  level--;\n  printf("Next: %d\\n", level);\n  return 0;\n}',
        targetCode:
          '#include <stdio.h>\n\nint main(void) {\n  int level = 5;\n  level++;\n  printf("Next: %d\\n", level);\n  return 0;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: 'Next: 6' }],
      },
      {
        id: 11,
        step: 11,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko:
          '[틀린 곳 수정] 한 칸 다음 문자로 바꾼 결과가 숫자 코드 대신 글자로 출력되도록 틀린 곳을 수정해보세요.',
        prompt_en:
          '[Fix Bug] Fix the wrong part so the incremented letter prints as a character rather than its numeric code.',
        hint_ko: '문자를 한 칸 올린 뒤 출력할 때 쓰는 형식 지정자가 글자용인지 확인하세요.',
        hint_en: 'Verify that the format specifier displays a character rather than an integer.',
        templateCode:
          "#include <stdio.h>\n\nint main(void) {\n  char ch = 'A';\n  ch++;\n  printf(\"%d\\n\", ch);\n  return 0;\n}",
        targetCode:
          "#include <stdio.h>\n\nint main(void) {\n  char ch = 'A';\n  ch++;\n  printf(\"%c\\n\", ch);\n  return 0;\n}",
        testCases: [{ id: 1, input: '', expectedOutput: 'B' }],
      },
      {
        id: 12,
        step: 12,
        type: 'typing',
        kind: 'one_line',
        prompt_ko:
          '[한 줄 완성] score를 기존 값의 몇 배로 키워 다시 저장하는 한 줄을 완성해보세요.',
        prompt_en:
          '[One Line] Complete the line that scales score up based on its current value and stores it back.',
        hint_ko: '곱셈과 대입을 한 번에 쓰는 방식으로 작성하고 세미콜론으로 마무리하세요.',
        hint_en: 'Update score with the multiplication compound assignment ending in a semicolon.',
        templateCode: `#include <stdio.h>\n\nint main(void) {\n  int score = 10;\n  ${b('score *= 3;')}\n  printf("%d\\n", score);\n  return 0;\n}`,
        targetCode:
          '#include <stdio.h>\n\nint main(void) {\n  int score = 10;\n  score *= 3;\n  printf("%d\\n", score);\n  return 0;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: '30' }],
      },
      {
        id: 13,
        step: 13,
        type: 'typing',
        kind: 'one_line',
        prompt_ko:
          '[한 줄 완성] 정의된 STEP으로 변수 price를 나눈 값으로 다시 저장하는 한 줄을 완성해보세요.',
        prompt_en:
          '[One Line] Complete the line to divide price by STEP and store the result back in price.',
        hint_ko: '나눗셈과 대입을 한 번에 처리하는 한 줄로 기존 값을 줄여보세요.',
        hint_en: 'Update price in one line using the operator that divides and stores back.',
        templateCode: `#include <stdio.h>\n#define STEP 4\n\nint main(void) {\n  double price = 12.0;\n  ${b('price /= STEP;')}\n  printf("%.2f\\n", price);\n  return 0;\n}`,
        targetCode:
          '#include <stdio.h>\n#define STEP 4\n\nint main(void) {\n  double price = 12.0;\n  price /= STEP;\n  printf("%.2f\\n", price);\n  return 0;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: '3.00' }],
      },
      {
        id: 14,
        step: 14,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko:
          '[출력 결과 예측] 다음 코드를 실행했을 때 출력되는 결과를 골라보세요.',
        prompt_en:
          '[Predict Output] Select the exact output produced when this code runs.',
        hint_ko:
          '문자 변수가 1 증가하면 다음 알파벳이 되고, 실수 변수는 나눗셈 복합 대입 뒤 둘째 자리까지 출력됩니다.',
        hint_en:
          'Incrementing a char moves to the next letter, and score is divided by 2 before formatting.',
        targetCode:
          "#include <stdio.h>\n\nint main(void) {\n  char grade = 'A';\n  double score = 5.0;\n  grade++;\n  score /= 2;\n  printf(\"%c %.2f\\n\", grade, score);\n  return 0;\n}",
        choices: ['A 2.50', 'B 2.00', 'B 2.50', '66 2.50'],
        correctChoiceIndex: 2,
        testCases: [{ id: 1, input: '', expectedOutput: 'B 2.50' }],
      },
      {
        id: 15,
        step: 15,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko:
          '[출력 결과 예측] 다음 코드를 순서대로 실행했을 때 출력되는 결과를 골라보세요.',
        prompt_en:
          '[Predict Output] Select the exact output produced when this code runs in order.',
        hint_ko:
          '변수 b에 초기값을 복사해 둔 뒤에는 변수 a만 여러 문장에 걸쳐 차례로 바뀝니다.',
        hint_en:
          'Once b copies the initial value of a, subsequent updates affect only a.',
        targetCode:
          '#include <stdio.h>\n\nint main(void) {\n  int a = 3;\n  int b = a;\n  a += 2;\n  a *= 2;\n  a--;\n  printf("%d %d\\n", b, a);\n  return 0;\n}',
        choices: ['9 9', '3 9', '3 10', '3 8'],
        correctChoiceIndex: 1,
        testCases: [{ id: 1, input: '', expectedOutput: '3 9' }],
      },
    ],
  }),

  // ==========================================================================
  // Level 9 (15 Q): Standard Input (scanf)
  // ==========================================================================
  mkRound({
    roundNumber: 9,
    title_ko: '표준 입력',
    title_en: 'Standard Input (scanf)',
    description_ko:
      '정수, 실수, 문자를 표준 입력으로 받아 변수에 저장하고, 문자 입력 앞의 공백 처리까지 익힙니다.',
    description_en:
      'Read integers, floating-point numbers, and characters from standard input, including leading space handling for %c.',
    unlockedBlocks: [
      'c_comment',
      'c_include',
      'c_main',
      'c_printf',
      'c_scanf',
      'c_var',
      'c_assign',
      'c_return',
    ],
    questions: [
      {
        id: 1,
        step: 1,
        type: 'block',
        kind: 'standard',
        prompt_ko:
          '설명 메모와 함께 정수 변수 n을 선언하고 입력받은 값을 그대로 출력하도록 조립해보세요.',
        prompt_en:
          'Assemble blocks to add a note, declare integer n, read a value into it from standard input, and print it.',
        hint_ko: '변수 선언 아래에 입력 블록을 두고 변수 이름 앞에 주소 기호를 붙여 전달하세요.',
        hint_en: 'Follow the declaration with an input block passing the address of n.',
        targetCode:
          '#include <stdio.h>\n\nint main(void) {\n  // Read and print integer\n  int n = 0;\n  scanf("%d", &n);\n  printf("%d\\n", n);\n  return 0;\n}',
        testCases: [
          { id: 1, input: '7', expectedOutput: '7' },
          { id: 2, input: '42', expectedOutput: '42' },
        ],
      },
      {
        id: 2,
        step: 2,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 사용자로부터 정수 하나를 입력받아 출력하도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the code to read an integer from standard input and print it.',
        hint_ko: '서식에 맞춰 값을 읽어 변수 주소에 저장하는 표준 입력 함수 이름을 입력하세요.',
        hint_en: 'Write the standard C input function name used to read formatted input.',
        templateCode: `#include <stdio.h>\n\nint main(void) {\n  int age = 0;\n  ${b('scanf')}("%d", &age);\n  printf("%d\\n", age);\n  return 0;\n}`,
        targetCode:
          '#include <stdio.h>\n\nint main(void) {\n  int age = 0;\n  scanf("%d", &age);\n  printf("%d\\n", age);\n  return 0;\n}',
        testCases: [
          { id: 1, input: '12', expectedOutput: '12' },
          { id: 2, input: '25', expectedOutput: '25' },
        ],
      },
      {
        id: 3,
        step: 3,
        type: 'block',
        kind: 'standard',
        prompt_ko:
          '실수 변수 price를 선언해 입력받은 값을 소수점 아래 둘째 자리까지 출력하도록 조립해보세요.',
        prompt_en:
          'Assemble blocks to declare price, read a floating-point value into it, and print it to two decimal places.',
        hint_ko: '입력 블록에서는 실수용 두 글자 서식을 쓰고, 출력 블록에서는 둘째 자리 서식을 쓰세요.',
        hint_en: 'Use the double input specifier in the input block and two-decimal format in output.',
        targetCode:
          '#include <stdio.h>\n\nint main(void) {\n  double price = 0.0;\n  scanf("%lf", &price);\n  printf("%.2f\\n", price);\n  return 0;\n}',
        testCases: [
          { id: 1, input: '3.5', expectedOutput: '3.50' },
          { id: 2, input: '12.75', expectedOutput: '12.75' },
        ],
      },
      {
        id: 4,
        step: 4,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 실수 값이 변수에 올바르게 입력되어 출력되도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the blank to read a floating-point number into weight.',
        hint_ko: '입력 함수에서 double 값을 읽을 때 쓰는 세 글자 형식 지정자를 입력하세요.',
        hint_en: 'Enter the three-character format specifier required by the input function to read a double.',
        templateCode: `#include <stdio.h>\n\nint main(void) {\n  double weight = 0.0;\n  scanf("${b('%lf')}", &weight);\n  printf("%f\\n", weight);\n  return 0;\n}`,
        targetCode:
          '#include <stdio.h>\n\nint main(void) {\n  double weight = 0.0;\n  scanf("%lf", &weight);\n  printf("%f\\n", weight);\n  return 0;\n}',
        testCases: [
          { id: 1, input: '3.14', expectedOutput: '3.140000' },
          { id: 2, input: '2.5', expectedOutput: '2.500000' },
        ],
      },
      {
        id: 5,
        step: 5,
        type: 'block',
        kind: 'standard',
        prompt_ko:
          '문자 변수 grade를 선언하고 한 글자를 입력받아 그대로 출력하도록 조립해보세요.',
        prompt_en:
          'Assemble blocks to declare character variable grade, read one letter into it, and print it.',
        hint_ko: '문자 변수 선언 아래에 문자 서식을 넣은 입력 블록과 출력 블록을 연결하세요.',
        hint_en: 'Declare grade, read one character with an input block, and print it.',
        targetCode:
          "#include <stdio.h>\n\nint main(void) {\n  char grade = 'A';\n  scanf(\"%c\", &grade);\n  printf(\"%c\\n\", grade);\n  return 0;\n}",
        testCases: [
          { id: 1, input: 'B', expectedOutput: 'B' },
          { id: 2, input: 'Z', expectedOutput: 'Z' },
        ],
      },
      {
        id: 6,
        step: 6,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 입력받은 문자가 변수 rank에 올바르게 저장되어 출력되도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the blank so the input character is stored in rank.',
        hint_ko: '입력 함수에 변수 자체가 아니라 저장될 위치 주소를 넘기는 한 글자 기호를 적으세요.',
        hint_en: 'Prefix the variable name with the address-of symbol.',
        templateCode: `#include <stdio.h>\n\nint main(void) {\n  char rank = 'C';\n  scanf("%c", ${b('&')}rank);\n  printf("%c\\n", rank);\n  return 0;\n}`,
        targetCode:
          "#include <stdio.h>\n\nint main(void) {\n  char rank = 'C';\n  scanf(\"%c\", &rank);\n  printf(\"%c\\n\", rank);\n  return 0;\n}",
        testCases: [
          { id: 1, input: 'S', expectedOutput: 'S' },
          { id: 2, input: 'A', expectedOutput: 'A' },
        ],
      },
      {
        id: 7,
        step: 7,
        type: 'block',
        kind: 'standard',
        prompt_ko:
          '입력받은 점수를 갱신해 다음 줄에 입력한 등급과 함께 보여주도록 조립해보세요.',
        prompt_en:
          'Assemble the blocks to update the entered score and show it with the grade from the next line.',
        hint_ko: '대입 블록으로 점수를 갱신한 뒤 두 번째 입력 서식 앞에 공백을 한 칸 넣어 문자를 읽으세요.',
        hint_en: 'Update score with an assignment block and put a leading space in the second input format.',
        targetCode:
          "#include <stdio.h>\n\nint main(void) {\n  int score = 0;\n  char grade = 'A';\n  scanf(\"%d\", &score);\n  score += 5;\n  scanf(\" %c\", &grade);\n  printf(\"%d %c\\n\", score, grade);\n  return 0;\n}",
        testCases: [
          { id: 1, input: '10\nB', expectedOutput: '15 B' },
          { id: 2, input: '20\nS', expectedOutput: '25 S' },
        ],
      },
      {
        id: 8,
        step: 8,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 숫자를 입력받아 두 배로 키운 뒤 다음 줄의 문자를 정상적으로 읽어 함께 출력하도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the blank so the number is doubled and the character on the next line is read and printed together.',
        hint_ko: '앞선 입력 뒤에 남은 줄바꿈 문자를 건너뛰려면 문자 서식 앞에 공백을 한 칸 넣어야 합니다.',
        hint_en: 'Include a leading space inside the format string before the character specifier.',
        templateCode: `#include <stdio.h>\n\nint main(void) {\n  int count = 0;\n  char tag = 'A';\n  scanf("%d", &count);\n  count *= 2;\n  scanf(${b('" %c"')}, &tag);\n  printf("%d %c\\n", count, tag);\n  return 0;\n}`,
        targetCode:
          "#include <stdio.h>\n\nint main(void) {\n  int count = 0;\n  char tag = 'A';\n  scanf(\"%d\", &count);\n  count *= 2;\n  scanf(\" %c\", &tag);\n  printf(\"%d %c\\n\", count, tag);\n  return 0;\n}",
        testCases: [
          { id: 1, input: '4\nK', expectedOutput: '8 K' },
          { id: 2, input: '7\nM', expectedOutput: '14 M' },
        ],
      },
      {
        id: 9,
        step: 9,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 입력받은 실수에 보너스를 반영한 결과를 보여주도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the blanks so the bonus-adjusted input value is shown.',
        hint_ko: '입력과 출력의 실수 형식 지정자와 변수 값을 바로 더하는 부분을 문맥에 맞게 채우세요.',
        hint_en: 'Check the floating-point input and output format specifiers and the value update.',
        templateCode: `#include <stdio.h>\n\nint main(void) {\n  int bonus = 2;\n  double base = 0.0;\n  scanf("${b('%lf')}", &base);\n  base ${b('+=')} bonus;\n  printf("${b('%.2f')}\\n", base);\n  return 0;\n}`,
        targetCode:
          '#include <stdio.h>\n\nint main(void) {\n  int bonus = 2;\n  double base = 0.0;\n  scanf("%lf", &base);\n  base += bonus;\n  printf("%.2f\\n", base);\n  return 0;\n}',
        testCases: [
          { id: 1, input: '3.5', expectedOutput: '5.50' },
          { id: 2, input: '10.25', expectedOutput: '12.25' },
        ],
      },
      {
        id: 10,
        step: 10,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko:
          '[틀린 곳 수정] 입력받은 정수가 그대로 출력되도록 틀린 곳을 수정해보세요.',
        prompt_en:
          '[Fix Bug] Fix the wrong part so the entered integer is printed back.',
        hint_ko: '열린 괄호는 문장이 끝나기 전에 반드시 닫아야 합니다.',
        hint_en: 'Every opened parenthesis must be closed before the statement ends.',
        templateCode:
          '#include <stdio.h>\n\nint main(void) {\n  int num = 0;\n  scanf("%d", &num; \n  printf("%d\\n", num);\n  return 0;\n}',
        targetCode:
          '#include <stdio.h>\n\nint main(void) {\n  int num = 0;\n  scanf("%d", &num);\n  printf("%d\\n", num);\n  return 0;\n}',
        testCases: [
          { id: 1, input: '9', expectedOutput: '9' },
          { id: 2, input: '15', expectedOutput: '15' },
        ],
      },
      {
        id: 11,
        step: 11,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko:
          '[틀린 곳 수정] 숫자와 다음 줄의 문자를 차례로 입력받아 함께 출력하도록 틀린 곳을 수정해보세요.',
        prompt_en:
          '[Fix Bug] Fix the wrong part so the integer and the character on the next line are read and printed together.',
        hint_ko: '앞선 숫자 입력 뒤 남은 줄바꿈이 문자 입력에 들어가지 않도록 형식 문자열 안을 살펴보세요.',
        hint_en: 'Make sure leftover whitespace from the previous input is ignored before reading the character.',
        templateCode:
          "#include <stdio.h>\n\nint main(void) {\n  int n = 0;\n  char ch = 'A';\n  scanf(\"%d\", &n);\n  scanf(\"%c\", &ch); \n  printf(\"%d %c\\n\", n, ch);\n  return 0;\n}",
        targetCode:
          "#include <stdio.h>\n\nint main(void) {\n  int n = 0;\n  char ch = 'A';\n  scanf(\"%d\", &n);\n  scanf(\" %c\", &ch);\n  printf(\"%d %c\\n\", n, ch);\n  return 0;\n}",
        testCases: [
          { id: 1, input: '10\nX', expectedOutput: '10 X' },
          { id: 2, input: '25\nY', expectedOutput: '25 Y' },
        ],
      },
      {
        id: 12,
        step: 12,
        type: 'typing',
        kind: 'one_line',
        prompt_ko:
          '[한 줄 완성] 실수 변수 height에 값을 입력받아 저장하는 한 줄을 완성해보세요.',
        prompt_en:
          '[One Line] Complete the line to read a floating-point value from standard input into height.',
        hint_ko: '실수용 입력 형식과 변수 주소를 전달해 입력 호출 한 줄을 작성하세요.',
        hint_en: 'Call the standard input function with the double specifier and the address of height.',
        templateCode: `#include <stdio.h>\n\nint main(void) {\n  double height = 0.0;\n  ${b('scanf("%lf", &height);')}\n  printf("%.2f\\n", height);\n  return 0;\n}`,
        targetCode:
          '#include <stdio.h>\n\nint main(void) {\n  double height = 0.0;\n  scanf("%lf", &height);\n  printf("%.2f\\n", height);\n  return 0;\n}',
        testCases: [
          { id: 1, input: '1.75', expectedOutput: '1.75' },
          { id: 2, input: '2.4', expectedOutput: '2.40' },
        ],
      },
      {
        id: 13,
        step: 13,
        type: 'typing',
        kind: 'one_line',
        prompt_ko:
          '[한 줄 완성] 정수와 실수를 한 번에 입력받아 함께 출력하도록 한 줄을 완성해보세요.',
        prompt_en:
          '[One Line] Complete the line to read an integer and a decimal together so both print.',
        hint_ko:
          '입력 함수 하나에 공백으로 구분된 정수 서식과 double 입력 서식을 함께 쓰고 두 변수의 주소를 순서대로 전달하세요.',
        hint_en:
          'Combine the integer and double input specifiers separated by a space in one call, passing both variable addresses in order.',
        templateCode: `#include <stdio.h>\n\nint main(void) {\n  int n = 0;\n  double w = 0.0;\n  ${b('scanf("%d %lf", &n, &w);')}\n  printf("%d %.2f\\n", n, w);\n  return 0;\n}`,
        targetCode:
          '#include <stdio.h>\n\nint main(void) {\n  int n = 0;\n  double w = 0.0;\n  scanf("%d %lf", &n, &w);\n  printf("%d %.2f\\n", n, w);\n  return 0;\n}',
        testCases: [
          { id: 1, input: '3 2.5', expectedOutput: '3 2.50' },
          { id: 2, input: '7 4.25', expectedOutput: '7 4.25' },
        ],
      },
      {
        id: 14,
        step: 14,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko:
          '[출력 결과 예측] 다음 코드를 실행했을 때 출력되는 결과를 골라보세요.',
        prompt_en:
          '[Predict Output] Select the exact output produced when this code runs.',
        hint_ko:
          '소수점 아래 자릿수 지정과 두 값 사이의 줄바꿈 기호에 주의해 읽어보세요.',
        hint_en:
          'Check the two-decimal format specifier and the newline separating the two values.',
        targetCode:
          "#include <stdio.h>\n\nint main(void) {\n  double ratio = 2.5;\n  char code = 'K';\n  printf(\"%.2f\\n%c\\n\", ratio, code);\n  return 0;\n}",
        choices: ['2.5\nK', '2.50\nK', '2.50 K', '2.500000\nK'],
        correctChoiceIndex: 1,
        testCases: [{ id: 1, input: '', expectedOutput: '2.50\nK' }],
      },
      {
        id: 15,
        step: 15,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko:
          '[출력 결과 예측] 다음 코드를 순서대로 실행했을 때 출력되는 결과를 골라보세요.',
        prompt_en:
          '[Predict Output] Select the exact output produced when this code runs in sequence.',
        hint_ko:
          'b가 먼저 갱신된 뒤 그 값으로 나머지를 구해 두 값을 차례로 읽으세요.',
        hint_en:
          'Update b first, compute its remainder and read both integers.',
        targetCode:
          '#include <stdio.h>\n\nint main(void) {\n  int a = 2;\n  int b = 3;\n  b += a;\n  int rem = b % 2;\n  printf("%d %d\\n", b, rem);\n  return 0;\n}',
        choices: ['3 1', '5 1', '5 0', '2 1'],
        correctChoiceIndex: 1,
        testCases: [{ id: 1, input: '', expectedOutput: '5 1' }],
      },
    ],
  }),

  // ==========================================================================
  // Level 10 (10 Q): Section 2 Comprehensive Review
  // ==========================================================================
  mkRound({
    roundNumber: 10,
    title_ko: '섹션 2 종합 문제풀이',
    title_en: 'Section 2 Comprehensive Review',
    description_ko:
      '자료형, 상수, 복합 대입·증감, 표준 입력을 종합해 입력·갱신·출력 흐름을 스스로 완성합니다.',
    description_en:
      'Synthesize data types, constants, compound operations, and standard input across complete C programs.',
    unlockedBlocks: [],
    questions: [
      {
        id: 1,
        step: 1,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 실수 가격을 입력받아 소수점 아래 둘째 자리까지 출력하도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the code to read a floating-point price and print it to two decimal places.',
        hint_ko: '실수 자료형 선언과 입력 시 사용하는 서식, 그리고 변수 주소 표기를 함께 점검하세요.',
        hint_en: 'Check the floating-point declaration, input format specifier, and address symbol.',
        templateCode: `#include <stdio.h>\n\nint main(void) {\n  ${b('double')} price = 0.0;\n  scanf("${b('%lf')}", ${b('&')}price);\n  printf("Price: %.2f\\n", price);\n  return 0;\n}`,
        targetCode:
          '#include <stdio.h>\n\nint main(void) {\n  double price = 0.0;\n  scanf("%lf", &price);\n  printf("Price: %.2f\\n", price);\n  return 0;\n}',
        testCases: [
          { id: 1, input: '4.5', expectedOutput: 'Price: 4.50' },
          { id: 2, input: '19.8', expectedOutput: 'Price: 19.80' },
        ],
      },
      {
        id: 2,
        step: 2,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 입력받은 합계의 정확한 평균을 보여주도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the blanks so the exact average of the input sum is shown.',
        hint_ko: '전처리기 상수 정의, 나눗셈 전 실수 변환, 둘째 자리 출력 형식을 문맥에서 맞춰보세요.',
        hint_en: 'Match the preprocessor definition, pre-division cast, and two-decimal format.',
        templateCode: `#include <stdio.h>\n${b('#define')} COUNT 4\n\nint main(void) {\n  int sum = 0;\n  scanf("%d", &sum);\n  double avg = ${b('(double)')}sum / COUNT;\n  printf("Avg: ${b('%.2f')}\\n", avg);\n  return 0;\n}`,
        targetCode:
          '#include <stdio.h>\n#define COUNT 4\n\nint main(void) {\n  int sum = 0;\n  scanf("%d", &sum);\n  double avg = (double)sum / COUNT;\n  printf("Avg: %.2f\\n", avg);\n  return 0;\n}',
        testCases: [
          { id: 1, input: '10', expectedOutput: 'Avg: 2.50' },
          { id: 2, input: '9', expectedOutput: 'Avg: 2.25' },
        ],
      },
      {
        id: 3,
        step: 3,
        type: 'typing',
        kind: 'fill_blank',
        prompt_ko:
          '[빈칸 채우기] 입력받은 점수와 등급을 함께 보여주도록 빈칸을 채워보세요.',
        prompt_en:
          '[Fill Blank] Complete the blanks so the adjusted score and the grade from input display together.',
        hint_ko: '앞 입력 뒤에 남는 줄바꿈과 자료형별 서식 규칙을 떠올려보세요.',
        hint_en: 'Recall the leftover newline after input and the per-type format rules.',
        templateCode: `#include <stdio.h>\n\nint main(void) {\n  int score = 0;\n  char grade = 'A';\n  scanf("%d", &score);\n  score ${b('+=')} 10;\n  scanf(${b('" %c"')}, &grade);\n  printf("%d ${b('%c')}\\n", score, grade);\n  return 0;\n}`,
        targetCode:
          "#include <stdio.h>\n\nint main(void) {\n  int score = 0;\n  char grade = 'A';\n  scanf(\"%d\", &score);\n  score += 10;\n  scanf(\" %c\", &grade);\n  printf(\"%d %c\\n\", score, grade);\n  return 0;\n}",
        testCases: [
          { id: 1, input: '15\nB', expectedOutput: '25 B' },
          { id: 2, input: '5\nS', expectedOutput: '15 S' },
        ],
      },
      {
        id: 4,
        step: 4,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko:
          '[틀린 곳 수정] 두 정수를 입력받아 구한 평균이 소수점 아래 둘째 자리까지 출력되도록 틀린 곳을 수정해보세요.',
        prompt_en:
          '[Fix Bug] Fix the wrong part so the computed average prints to two decimal places.',
        hint_ko: '마지막 출력 문자열에서 소수점 아래 표시 자릿수를 결정하는 숫자를 살펴보세요.',
        hint_en: 'Review how decimal precision is controlled in the output format.',
        templateCode:
          '#include <stdio.h>\n\nint main(void) {\n  int a = 0;\n  int b = 0;\n  scanf("%d %d", &a, &b);\n  double avg = (double)(a + b) / 2;\n  printf("%.1f\\n", avg);\n  return 0;\n}',
        targetCode:
          '#include <stdio.h>\n\nint main(void) {\n  int a = 0;\n  int b = 0;\n  scanf("%d %d", &a, &b);\n  double avg = (double)(a + b) / 2;\n  printf("%.2f\\n", avg);\n  return 0;\n}',
        testCases: [
          { id: 1, input: '3 2', expectedOutput: '2.50' },
          { id: 2, input: '5 4', expectedOutput: '4.50' },
        ],
      },
      {
        id: 5,
        step: 5,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko:
          '[틀린 곳 수정] 고정 기준값과 늘어난 개수가 함께 출력되도록 틀린 곳을 수정해보세요.',
        prompt_en:
          '[Fix Bug] Fix the wrong part so the fixed limit and the increased count print together.',
        hint_ko: '읽기 전용으로 선언된 이름은 값을 다시 저장할 수 없으므로 갱신 대상을 확인하세요.',
        hint_en: 'A read-only variable cannot be modified; check which variable should be updated.',
        templateCode:
          '#include <stdio.h>\n\nint main(void) {\n  const int limit = 5;\n  int count = 4;\n  limit += 2;\n  printf("%d %d\\n", limit, count);\n  return 0;\n}',
        targetCode:
          '#include <stdio.h>\n\nint main(void) {\n  const int limit = 5;\n  int count = 4;\n  count += 2;\n  printf("%d %d\\n", limit, count);\n  return 0;\n}',
        testCases: [{ id: 1, input: '', expectedOutput: '5 6' }],
      },
      {
        id: 6,
        step: 6,
        type: 'typing',
        kind: 'fix_bug',
        prompt_ko:
          '[틀린 곳 수정] 정수와 다음 줄의 문자를 차례로 입력받아 한 줄에 함께 출력하도록 틀린 곳을 수정해보세요.',
        prompt_en:
          '[Fix Bug] Fix the wrong part so the integer and the character on the next line are read and printed together.',
        hint_ko: '문자 입력 서식 앞에 공백이 빠지면 앞선 입력의 줄바꿈이 문자로 읽힐 수 있습니다.',
        hint_en: 'Make sure leftover whitespace from the previous input is ignored before reading the character.',
        templateCode:
          "#include <stdio.h>\n\nint main(void) {\n  int id = 0;\n  char key = 'A';\n  scanf(\"%d\", &id);\n  scanf(\"%c\", &key); \n  printf(\"%d %c\\n\", id, key);\n  return 0;\n}",
        targetCode:
          "#include <stdio.h>\n\nint main(void) {\n  int id = 0;\n  char key = 'A';\n  scanf(\"%d\", &id);\n  scanf(\" %c\", &key);\n  printf(\"%d %c\\n\", id, key);\n  return 0;\n}",
        testCases: [
          { id: 1, input: '1\nK', expectedOutput: '1 K' },
          { id: 2, input: '9\nZ', expectedOutput: '9 Z' },
        ],
      },
      {
        id: 7,
        step: 7,
        type: 'typing',
        kind: 'one_line',
        prompt_ko:
          '[한 줄 완성] 정수와 실수를 한 번에 입력받아 변수에 저장하는 한 줄을 완성해보세요.',
        prompt_en:
          '[One Line] Complete the line to read an integer and a floating-point number in one call.',
        hint_ko: '두 형식 지정자를 공백으로 구분해 적고 각 변수의 주소를 순서대로 전달하세요.',
        hint_en: 'Separate the two input format specifiers with a space and pass both variable addresses in order.',
        templateCode: `#include <stdio.h>\n\nint main(void) {\n  int n = 0;\n  double w = 0.0;\n  ${b('scanf("%d %lf", &n, &w);')}\n  printf("%d %.2f\\n", n, w);\n  return 0;\n}`,
        targetCode:
          '#include <stdio.h>\n\nint main(void) {\n  int n = 0;\n  double w = 0.0;\n  scanf("%d %lf", &n, &w);\n  printf("%d %.2f\\n", n, w);\n  return 0;\n}',
        testCases: [
          { id: 1, input: '4 3.5', expectedOutput: '4 3.50' },
          { id: 2, input: '9 1.25', expectedOutput: '9 1.25' },
        ],
      },
      {
        id: 8,
        step: 8,
        type: 'typing',
        kind: 'one_line',
        prompt_ko:
          '[한 줄 완성] 입력받은 score에 정의된 BONUS를 더해 값을 갱신하는 한 줄을 완성해보세요.',
        prompt_en:
          '[One Line] Complete the line to add BONUS to score and store the updated value.',
        hint_ko: '계산과 대입을 한 번에 처리하는 방식을 떠올려보세요.',
        hint_en: 'Recall how C adds a value and stores the result back in a single step.',
        templateCode: `#include <stdio.h>\n#define BONUS 5\n\nint main(void) {\n  int score = 0;\n  scanf("%d", &score);\n  ${b('score += BONUS;')}\n  score++;\n  printf("%d\\n", score);\n  return 0;\n}`,
        targetCode:
          '#include <stdio.h>\n#define BONUS 5\n\nint main(void) {\n  int score = 0;\n  scanf("%d", &score);\n  score += BONUS;\n  score++;\n  printf("%d\\n", score);\n  return 0;\n}',
        testCases: [
          { id: 1, input: '10', expectedOutput: '16' },
          { id: 2, input: '24', expectedOutput: '30' },
        ],
      },
      {
        id: 9,
        step: 9,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko:
          '[출력 결과 예측] 다음 코드를 실행했을 때 출력되는 결과를 골라보세요.',
        prompt_en:
          '[Predict Output] Select the exact output produced when this code runs.',
        hint_ko:
          '정수끼리의 나눗셈 결과와 한쪽을 실수로 변환한 나눗셈 결과가 실수 변수에 어떻게 저장되는지 비교하세요.',
        hint_en:
          'Compare how integer division and cast division store their results into floating-point variables before printing.',
        targetCode:
          '#include <stdio.h>\n\nint main(void) {\n  int a = 7;\n  double x = a / 2;\n  double y = (double)a / 2;\n  printf("%.1f %.1f\\n", x, y);\n  return 0;\n}',
        choices: ['3.5 3.5', '3.0 3.5', '3 3.5', '3.0 3.0'],
        correctChoiceIndex: 1,
        testCases: [{ id: 1, input: '', expectedOutput: '3.0 3.5' }],
      },
      {
        id: 10,
        step: 10,
        type: 'quiz',
        kind: 'predict_output',
        prompt_ko:
          '[출력 결과 예측] 다음 코드를 순서대로 실행했을 때 출력되는 결과를 골라보세요.',
        prompt_en:
          '[Predict Output] Select the exact output produced when this code runs in sequence.',
        hint_ko:
          '문자를 한 칸 올린 결과와 곱셈·뺄셈 복합 대입을 순서대로 적용한 결과를 추적하세요.',
        hint_en:
          'Track the incremented character and the sequential multiply/subtract compound updates.',
        targetCode:
          "#include <stdio.h>\n\nint main(void) {\n  char ch = 'A';\n  int x = 4;\n  ch++;\n  x *= 3;\n  x -= 2;\n  printf(\"%c %d\\n\", ch, x);\n  return 0;\n}",
        choices: ['A 10', 'B 12', 'B 10', 'C 10'],
        correctChoiceIndex: 2,
        testCases: [{ id: 1, input: '', expectedOutput: 'B 10' }],
      },
    ],
  }),
];
