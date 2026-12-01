import { createContext } from 'react';

export type JudgeLanguage = 'python' | 'c' | 'cpp' | 'java' | 'javascript';

export interface ProblemStudioConfig {
  problem: JudgeProblem;
  isSolved: boolean;
  selectedLanguage: JudgeLanguage;
  onLanguageChange: (lang: JudgeLanguage) => void;
  initialCode?: string;
  currentIndex: number;
  totalCount: number;
  hasPrev: boolean;
  hasNext: boolean;
  onBackToList: () => void;
  onPrevProblem: () => void;
  onNextProblem: () => void;
  onSolved: (problemId: number, code: string, lang: JudgeLanguage) => void;
  onDraftChange?: (problemId: number, code: string, lang: JudgeLanguage) => void;
}

export const ProblemStudioContext = createContext<ProblemStudioConfig | null>(null);

export interface JudgeLanguageOption {
  id: JudgeLanguage;
  label: string;
  ext: string;
  /** Toggle to true once Block Mode code generation/palette is implemented for this language */
  supportsBlockMode: boolean;
}

export const JUDGE_LANGUAGES: JudgeLanguageOption[] = [
  { id: 'python', label: 'Python', ext: 'py', supportsBlockMode: true },
  { id: 'c', label: 'C', ext: 'c', supportsBlockMode: false },
  { id: 'cpp', label: 'C++', ext: 'cpp', supportsBlockMode: false },
  { id: 'java', label: 'Java', ext: 'java', supportsBlockMode: false },
  { id: 'javascript', label: 'JavaScript', ext: 'js', supportsBlockMode: false },
];

export function isBlockModeSupported(lang: JudgeLanguage): boolean {
  return JUDGE_LANGUAGES.some((opt) => opt.id === lang && opt.supportsBlockMode);
}

export function getJudgeLanguageLabel(lang: JudgeLanguage): string {
  return JUDGE_LANGUAGES.find((opt) => opt.id === lang)?.label || lang.toUpperCase();
}

export interface ProblemTestCase {
  input: string;
  output: string;
}

export interface JudgeProblem {
  id: number;
  mbppTaskId?: number;
  title: string;
  title_en?: string;
  difficulty: '입문' | '중급' | '심화';
  diffColor: string;
  category: string;
  description: string;
  description_en?: string;
  inputDesc: string;
  inputDesc_en?: string;
  outputDesc: string;
  outputDesc_en?: string;
  solutionCode: string;
  testCases: ProblemTestCase[];
}

export const PROBLEM_CATEGORY_EN_MAP: Record<string, string> = {
  '배열': 'Arrays & Lists',
  '수학': 'Math',
  '연산': 'Operators',
  '조건문': 'Conditionals',
  '반복문': 'Loops',
  '문자열': 'Strings',
  '탐색': 'Search & Hash',
  '정렬': 'Sorting',
  'DP': 'Dynamic Programming',
};

export const PROBLEM_DIFFICULTY_EN_MAP: Record<'입문' | '중급' | '심화', string> = {
  '입문': 'Lv.1 Easy',
  '중급': 'Lv.2 Medium',
  '심화': 'Lv.3 Hard',
};

export function getProblemCategoryLabel(category: string, isEn: boolean): string {
  if (!isEn) return category;
  return PROBLEM_CATEGORY_EN_MAP[category] || category;
}

export function getProblemDifficultyLabel(difficulty: '입문' | '중급' | '심화', isEn: boolean): string {
  if (!isEn) return difficulty;
  return PROBLEM_DIFFICULTY_EN_MAP[difficulty] || difficulty;
}

export function getJudgeFileName(lang: JudgeLanguage): string {
  switch (lang) {
    case 'c':
      return 'main.c';
    case 'cpp':
      return 'main.cpp';
    case 'java':
      return 'Main.java';
    case 'javascript':
      return 'main.js';
    case 'python':
    default:
      return 'main.py';
  }
}

export function getJudgeRunCommand(lang: JudgeLanguage, isDebug: boolean): string {
  switch (lang) {
    case 'c':
      return 'gcc main.c && ./a.out';
    case 'cpp':
      return 'g++ main.cpp && ./a.out';
    case 'java':
      return 'javac Main.java && java Main';
    case 'javascript':
      return 'node main.js';
    case 'python':
    default:
      return isDebug ? 'python -m pdb main.py' : 'python main.py';
  }
}

export function getStarterSkeleton(lang: JudgeLanguage): string {
  switch (lang) {
    case 'python':
      return `import sys
input = sys.stdin.readline

# 여기에 풀이를 작성하세요
`;
    case 'c':
      return `#include <stdio.h>

int main(void) {
    // 여기에 풀이를 작성하세요
    return 0;
}
`;
    case 'cpp':
      return `#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    // 여기에 풀이를 작성하세요
    return 0;
}
`;
    case 'java':
      return `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // 여기에 풀이를 작성하세요
    }
}
`;
    case 'javascript':
      return `const fs = require('fs');
const input = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);

// 여기에 풀이를 작성하세요
`;
  }
}

// All 212 Coding Problems are stored in Supabase DB (`public.coding_problems`).
export const PROBLEMS_BANK: JudgeProblem[] = [];
