import { SupportedLanguage } from './types';
import { CanvasBlock } from './blockGeometry';

// ============================================================================
// MakeCode & Duolingo-style Practice Learning Types
// ============================================================================

export type BlockCategory = 
  | 'keyword'   // print, if, for, while, def
  | 'function'  // input, range, len, sum
  | 'string'    // "text", 'text'
  | 'number'    // 10, 42, 3.14
  | 'operator'  // =, +, -, *, /
  | 'variable'  // name, level, score
  | 'syntax';   // (, ), ,, :, f""

export interface BlockPiece {
  id: string;
  label: string;
  codeSnippet: string;
  category: BlockCategory;
}

export type ChallengeKind = 'fill_blank' | 'fix_bug' | 'one_line' | 'predict_output' | 'standard';

export interface WorkspaceFile {
  path: string; // e.g. 'data/scores.csv', 'config.json', 'utils.py' (ASCII relative path)
  content: string; // Read-only file content (ASCII)
}

export interface DomSimEvent {
  selector?: string; // CSS selector (omitted => document/window event)
  type: 'click' | 'input' | 'change' | 'submit' | 'keydown';
  value?: string; // For input / select value update before dispatch
  checked?: boolean; // For checkbox state update before dispatch
  key?: string; // For keydown event (e.g. 'Escape', 'Enter')
}

export interface TestCase {
  id?: string | number;
  input?: string; // Standard input (stdin) for input() execution
  expectedOutput: string; // Expected terminal stdout
  expectedVariables?: Record<string, any>; // Expected variable state in memory
  domEvents?: DomSimEvent[]; // Optional DOM event simulation sequence (web-interactive)
  initialStorage?: Record<string, string>; // Optional initial localStorage entries
  isHidden?: boolean; // Hidden test case flag for grading mode
}

export interface PracticeQuestion {
  id: number;
  step: number; // 1 ~ 13 (or 1 ~ 10 for comprehensive review levels)
  type?: 'block' | 'typing' | 'quiz'; // 'block' | 'typing' | 'quiz' (output prediction)
  kind?: ChallengeKind; // 'fill_blank' | 'fix_bug' | 'one_line' | 'predict_output' | 'standard'
  prompt_ko: string;
  prompt_en?: string;
  hint_ko: string;
  hint_en?: string;
  templateCode?: string; // Code template shown in background guide layer (uses § for blanks)
  targetCode: string; // Canonical / reference answer code (or displayed code for quiz)
  choices?: string[]; // Multiple-choice output options for 'quiz' / 'predict_output'
  correctChoiceIndex?: number; // 0-based index of the correct choice in choices[]
  blankToken?: string; // Legacy / optional blank token
  expectedOutput?: string; // Optional ground truth expected terminal output (prefer testCases[0].expectedOutput)
  expectedVariables?: Record<string, any>; // Expected runtime memory variables (e.g. { x: 10, total: 55 })
  testCases?: TestCase[]; // Test cases for input/output verification
  starterCode?: string;
  initialBlocks?: Partial<CanvasBlock>[]; // Optional pre-placed canvas blocks for Block Mode
  availableBlocks?: BlockPiece[]; // Legacy block pieces
  workspaceFiles?: WorkspaceFile[]; // Optional question-specific read-only workspace files
}

export interface PracticeRound {
  id: string;
  language: SupportedLanguage;
  trackId: string;
  moduleId: string;
  roundNumber: number;
  title_ko: string;
  title_en: string;
  description_ko?: string;
  description_en?: string;
  totalQuestions: number;
  unlockedBlocks?: string[]; // 블록 도구함(팔레트)에 노출할 블록 식별자 목록 (예: ['print', 'for_range'])
  workspaceFiles?: WorkspaceFile[]; // Level-shared read-only workspace files
  questions: PracticeQuestion[];
}

export interface PracticeSessionState {
  hearts: number;         // Max 5, decrements on failure, triggers game over at 0
  maxHearts: number;      // 5
  currentStep: number;    // 1 ~ 10
  mode: 'typing' | 'block';
  isComplete: boolean;
  isGameOver: boolean;
  streak: number;
}
