'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Volume2, VolumeX, ArrowRight } from 'lucide-react';
import { createMotionSfx } from './concepts/motionSfx';
import { PrintConceptScene } from './concepts/PrintConceptScene';
import { PrintOptionsConceptScene } from './concepts/PrintOptionsConceptScene';
import { VariableConceptScene } from './concepts/VariableConceptScene';
import { InputConceptScene } from './concepts/InputConceptScene';
import { TypeConceptScene } from './concepts/TypeConceptScene';
import { BooleanConceptScene } from './concepts/BooleanConceptScene';
import { IfConceptScene } from './concepts/IfConceptScene';
import { ForConceptScene } from './concepts/ForConceptScene';
import { WhileConceptScene } from './concepts/WhileConceptScene';
import { ListConceptScene } from './concepts/ListConceptScene';
import { StringIndexConceptScene } from './concepts/StringIndexConceptScene';
import {
  LogicOpsConceptScene,
  NestedForConceptScene,
  ListSlicingConceptScene,
  FStringConceptScene,
  StrSplitConceptScene,
} from './concepts/PyBasicFlowScenes';
import {
  TupleUnpackConceptScene,
  DictBasicConceptScene,
  SetBasicConceptScene,
  List2DConceptScene,
  ListCopyConceptScene,
} from './concepts/PyBasicCollectionScenes';
import {
  FuncDefConceptScene,
  FuncReturnConceptScene,
  VarScopeConceptScene,
  SetOpsConceptScene,
  ListCompConceptScene,
} from './concepts/PyBasicFuncScenes';
import {
  ClassBasicConceptScene,
  ClassInitConceptScene,
  TryExceptConceptScene,
  ClassInheritConceptScene,
  TryElseFinallyConceptScene,
} from './concepts/PyBasicOopErrorScenes';
import {
  StrJoinConceptScene,
  FStringSpecConceptScene,
  BuiltinMapConceptScene,
  BuiltinZipConceptScene,
  ArgsLambdaConceptScene,
} from './concepts/PyBasicUtilScenes';
import {
  HtmlHeadingConceptScene,
  HtmlDivSpanConceptScene,
  HtmlTableConceptScene,
  HtmlTableSpanConceptScene,
  HtmlFormConceptScene,
  HtmlSemanticConceptScene,
} from './concepts/WebHtmlConceptScenes';
import {
  CssSelectorConceptScene,
  CssBoxModelConceptScene,
  CssBoxSizingConceptScene,
  CssDisplayConceptScene,
  CssPositionConceptScene,
  CssFlexAlignConceptScene,
  CssGridConceptScene,
  CssAutoFitConceptScene,
} from './concepts/WebCssConceptScenes';
import {
  TwSpacingConceptScene,
  TwFlexConceptScene,
  TwContainerConceptScene,
  TwBreakpointConceptScene,
  TwStateConceptScene,
  RespClampConceptScene,
  RespMediaConceptScene,
  RespVarConceptScene,
  RespTransitionConceptScene,
  RespTransformConceptScene,
  RespKeyframesConceptScene,
} from './concepts/WebTailwindResponsiveScenes';
import {
  InterClickStateConceptScene,
  InterTabPatternConceptScene,
  InterBubbleConceptScene,
  InterSubmitConceptScene,
  InterDelegateConceptScene,
  InterStorageConceptScene,
} from './concepts/WebInteractiveConceptScenes';
import {
  JsLetConstConceptScene,
  JsStrictEqConceptScene,
  JsLogicShortConceptScene,
  JsForLoopConceptScene,
  JsFuncReturnConceptScene,
  JsClosureConceptScene,
  JsMapForEachConceptScene,
} from './concepts/JsBasicConceptScenesA';
import {
  JsFilterFindConceptScene,
  JsReduceConceptScene,
  JsObjectConceptScene,
  JsDestructConceptScene,
  JsSpreadConceptScene,
  JsClickEventConceptScene,
} from './concepts/JsBasicConceptScenesB';
import {
  CHelloConceptScene,
  CScanfConceptScene,
  CIfElseConceptScene,
  CSwitchConceptScene,
  CForLoopConceptScene,
  CArray1DConceptScene,
  CArray2DConceptScene,
  CStringNullConceptScene,
} from './concepts/CBasicConceptScenesA';
import {
  CCallByValueConceptScene,
  CRecursionConceptScene,
  CPointerBasicConceptScene,
  CPointerSwapConceptScene,
  CPointerArithConceptScene,
  CStructConceptScene,
  CMallocFreeConceptScene,
} from './concepts/CBasicConceptScenesB';
import {
  BdNumpy1DConceptScene,
  BdReshapeTConceptScene,
  BdAxisConceptScene,
  BdMatmulConceptScene,
  BdDataFrameConceptScene,
  BdFilterMaskConceptScene,
  BdGroupByConceptScene,
  BdMergeConceptScene,
} from './concepts/PyBigDataConceptScenes';
import {
  AiDotConceptScene,
  AiBatchConceptScene,
  AiGradStepConceptScene,
  AiEpochLoopConceptScene,
  AiSigmoidConceptScene,
  AiSoftmaxConceptScene,
  AiMlpForwardConceptScene,
} from './concepts/PyAiConceptScenes';
import {
  DlBackpropConceptScene,
  DlLinearGradConceptScene,
  DlDropoutConceptScene,
  DlAdamConceptScene,
  DlConv2DConceptScene,
  DlAttentionConceptScene,
  DlCausalMaskConceptScene,
} from './concepts/PyDeepLearningConceptScenes';
import type { ConceptSceneProps } from './concepts/ConceptScenePrimitives';
import type { ConceptConfig, ConceptId, ConceptSceneState, MascotMood } from './concepts/registry';

const CONCEPT_SCENE_MAP: Record<ConceptId, React.ComponentType<ConceptSceneProps>> = {
  print: PrintConceptScene,
  sep_end: PrintOptionsConceptScene,
  variable: VariableConceptScene,
  input: InputConceptScene,
  data_type: TypeConceptScene,
  boolean: BooleanConceptScene,
  if_stmt: IfConceptScene,
  for_loop: ForConceptScene,
  while_loop: WhileConceptScene,
  list_basic: ListConceptScene,
  string_index: StringIndexConceptScene,
  logic_ops: LogicOpsConceptScene,
  nested_for: NestedForConceptScene,
  list_slicing: ListSlicingConceptScene,
  f_string: FStringConceptScene,
  str_split: StrSplitConceptScene,
  tuple_unpack: TupleUnpackConceptScene,
  dict_basic: DictBasicConceptScene,
  set_basic: SetBasicConceptScene,
  list_2d: List2DConceptScene,
  list_copy: ListCopyConceptScene,
  func_def: FuncDefConceptScene,
  func_return: FuncReturnConceptScene,
  var_scope: VarScopeConceptScene,
  set_ops: SetOpsConceptScene,
  list_comp: ListCompConceptScene,
  class_basic: ClassBasicConceptScene,
  class_init: ClassInitConceptScene,
  try_except: TryExceptConceptScene,
  class_inherit: ClassInheritConceptScene,
  try_else_finally: TryElseFinallyConceptScene,
  str_join: StrJoinConceptScene,
  fstring_spec: FStringSpecConceptScene,
  builtin_map: BuiltinMapConceptScene,
  builtin_zip: BuiltinZipConceptScene,
  args_lambda: ArgsLambdaConceptScene,
  html_heading: HtmlHeadingConceptScene,
  html_div_span: HtmlDivSpanConceptScene,
  html_table: HtmlTableConceptScene,
  html_table_span: HtmlTableSpanConceptScene,
  html_form: HtmlFormConceptScene,
  html_semantic: HtmlSemanticConceptScene,
  // Web CSS (8)
  css_selector: CssSelectorConceptScene,
  css_box_model: CssBoxModelConceptScene,
  css_box_sizing: CssBoxSizingConceptScene,
  css_display: CssDisplayConceptScene,
  css_position: CssPositionConceptScene,
  css_flex_align: CssFlexAlignConceptScene,
  css_grid: CssGridConceptScene,
  css_auto_fit: CssAutoFitConceptScene,
  // Web Tailwind (5) + Responsive (6)
  tw_spacing: TwSpacingConceptScene,
  tw_flex: TwFlexConceptScene,
  tw_container: TwContainerConceptScene,
  tw_breakpoint: TwBreakpointConceptScene,
  tw_state: TwStateConceptScene,
  resp_clamp: RespClampConceptScene,
  resp_media: RespMediaConceptScene,
  resp_var: RespVarConceptScene,
  resp_transition: RespTransitionConceptScene,
  resp_transform: RespTransformConceptScene,
  resp_keyframes: RespKeyframesConceptScene,
  // Web Interactive (6)
  inter_click_state: InterClickStateConceptScene,
  inter_tab_pattern: InterTabPatternConceptScene,
  inter_bubble: InterBubbleConceptScene,
  inter_submit: InterSubmitConceptScene,
  inter_delegate: InterDelegateConceptScene,
  inter_storage: InterStorageConceptScene,
  // JS Basic (13)
  js_let_const: JsLetConstConceptScene,
  js_strict_eq: JsStrictEqConceptScene,
  js_logic_short: JsLogicShortConceptScene,
  js_for_loop: JsForLoopConceptScene,
  js_func_return: JsFuncReturnConceptScene,
  js_closure: JsClosureConceptScene,
  js_map_foreach: JsMapForEachConceptScene,
  js_filter_find: JsFilterFindConceptScene,
  js_reduce: JsReduceConceptScene,
  js_object: JsObjectConceptScene,
  js_destruct: JsDestructConceptScene,
  js_spread: JsSpreadConceptScene,
  js_click_event: JsClickEventConceptScene,
  // C Basic (15)
  c_hello: CHelloConceptScene,
  c_scanf: CScanfConceptScene,
  c_if_else: CIfElseConceptScene,
  c_switch: CSwitchConceptScene,
  c_for_loop: CForLoopConceptScene,
  c_array_1d: CArray1DConceptScene,
  c_array_2d: CArray2DConceptScene,
  c_string_null: CStringNullConceptScene,
  c_call_by_value: CCallByValueConceptScene,
  c_recursion: CRecursionConceptScene,
  c_pointer_basic: CPointerBasicConceptScene,
  c_pointer_swap: CPointerSwapConceptScene,
  c_pointer_arith: CPointerArithConceptScene,
  c_struct: CStructConceptScene,
  c_malloc_free: CMallocFreeConceptScene,
  // Python BigData (8)
  bd_numpy_1d: BdNumpy1DConceptScene,
  bd_reshape_t: BdReshapeTConceptScene,
  bd_axis: BdAxisConceptScene,
  bd_matmul: BdMatmulConceptScene,
  bd_dataframe: BdDataFrameConceptScene,
  bd_filter_mask: BdFilterMaskConceptScene,
  bd_groupby: BdGroupByConceptScene,
  bd_merge: BdMergeConceptScene,
  // Python AI (7)
  ai_dot: AiDotConceptScene,
  ai_batch: AiBatchConceptScene,
  ai_grad_step: AiGradStepConceptScene,
  ai_epoch_loop: AiEpochLoopConceptScene,
  ai_sigmoid: AiSigmoidConceptScene,
  ai_softmax: AiSoftmaxConceptScene,
  ai_mlp_forward: AiMlpForwardConceptScene,
  // Python Deep Learning (7)
  dl_backprop: DlBackpropConceptScene,
  dl_linear_grad: DlLinearGradConceptScene,
  dl_dropout: DlDropoutConceptScene,
  dl_adam: DlAdamConceptScene,
  dl_conv2d: DlConv2DConceptScene,
  dl_attention: DlAttentionConceptScene,
  dl_causal_mask: DlCausalMaskConceptScene,
};

interface ConceptMotionModalProps {
  isOpen: boolean;
  concept: ConceptConfig | null;
  isEn: boolean;
  onClose: () => void;
  finishLabelKo?: string;
  finishLabelEn?: string;
}

const MASCOT_SRC: Record<MascotMood, string> = {
  happy: '/mascot/pc-happy.jpg',
  neutral: '/mascot/pc-neutral.jpg',
  tired: '/mascot/pc-tired.jpg',
};

const SPEECH_TOKEN_RE =
  /(<\/?[a-z][a-z0-9]*>|print\(\s*\)|input\(\)|len\(\)|range\(\d+\)|\[\s*\]|\.split\(\)|\.join\(\)|\.copy\(\)|super\(\)|__init__|map\(\)|zip\(\)|set\(\)|dict\(\)|tuple\(\)|\b(?:True|False|None|while|for|if|else|elif|def|global|self|try|except|finally|lambda|sep|end|int|str|float|bool|type|list|colspan|rowspan)\b)/g;

function renderSpeechText(text: string) {
  const parts = text.split(SPEECH_TOKEN_RE);
  return parts.map((part, idx) => {
    if (!part) return null;
    if (part === 'True') {
      return (
        <span key={idx} style={{ fontFamily: 'var(--font-mono)', color: '#059669' }}>
          {part}
        </span>
      );
    }
    if (part === 'False') {
      return (
        <span key={idx} style={{ fontFamily: 'var(--font-mono)', color: '#dc2626' }}>
          {part}
        </span>
      );
    }
    if (SPEECH_TOKEN_RE.test(part)) {
      SPEECH_TOKEN_RE.lastIndex = 0;
      return (
        <span key={idx} style={{ fontFamily: 'var(--font-mono)', color: '#2563eb' }}>
          {part}
        </span>
      );
    }
    SPEECH_TOKEN_RE.lastIndex = 0;
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export function ConceptMotionModal({
  isOpen,
  concept,
  isEn,
  onClose,
  finishLabelKo,
  finishLabelEn,
}: ConceptMotionModalProps) {
  const sfx = useMemo(() => createMotionSfx(true), []);
  const [playing, setPlaying] = useState(true);
  const [isFinished, setIsFinished] = useState(false);
  const [sfxEnabled, setSfxEnabled] = useState(true);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [sceneCycleKey, setSceneCycleKey] = useState(0);
  const [sceneMeta, setSceneMeta] = useState<ConceptSceneState>({ bgColor: '#FFF7E0' });
  const [irisState, setIrisState] = useState<{ key: number; color: string }>({
    key: 0,
    color: '#FFF7E0',
  });

  const elapsedRef = useRef(0);
  const lastCommitMsRef = useRef(0);
  const playingRef = useRef(true);
  const finishedRef = useRef(false);
  const lastTsRef = useRef(0);
  const prevSceneIdxRef = useRef(-1);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const progressFillRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [stageScale, setStageScale] = useState(1);

  // Proportionally scale the 720x405 virtual canvas to fill the enlarged responsive 16:9 stage
  useEffect(() => {
    if (!isOpen) return;
    const el = stageRef.current;
    if (!el) return;
    const updateScale = () => {
      const w = el.getBoundingClientRect().width;
      if (w > 0) setStageScale(w / 720);
    };
    updateScale();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(updateScale);
    ro.observe(el);
    return () => ro.disconnect();
  }, [isOpen, concept]);

  const durations = useMemo(
    () => concept?.sceneDurations ?? ([2000, 4800, 4800, 5200] as [number, number, number, number]),
    [concept]
  );
  const totalMs = durations[0] + durations[1] + durations[2] + durations[3];

  const syncProgressBars = useCallback(
    (ms: number) => {
      let acc = 0;
      for (let idx = 0; idx < durations.length; idx++) {
        const dur = durations[idx];
        const ratio = Math.max(0, Math.min(1, (ms - acc) / dur));
        const el = progressFillRefs.current[idx];
        if (el) {
          el.style.transform = `scaleX(${ratio})`;
        }
        acc += dur;
      }
    },
    [durations]
  );

  const getSceneIndex = useCallback(
    (ms: number) => {
      let acc = 0;
      for (let i = 0; i < durations.length; i++) {
        acc += durations[i];
        if (ms < acc) return i;
      }
      return durations.length - 1;
    },
    [durations]
  );

  // Dispose Web Audio context cleanly on unmount
  useEffect(() => {
    return () => {
      sfx.dispose();
    };
  }, [sfx]);

  // Unlock AudioContext on first user gesture if browser suspended autoplay
  useEffect(() => {
    if (!isOpen || !sfxEnabled) return;
    const resumeIfEnabled = () => {
      if (sfx.isEnabled()) sfx.unlock();
    };
    window.addEventListener('pointerdown', resumeIfEnabled, { passive: true });
    window.addEventListener('keydown', resumeIfEnabled, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', resumeIfEnabled);
      window.removeEventListener('keydown', resumeIfEnabled);
    };
  }, [isOpen, sfxEnabled, sfx]);

  // Reset timeline whenever modal opens
  useEffect(() => {
    if (!isOpen || !concept) return;
    elapsedRef.current = 0;
    lastCommitMsRef.current = 0;
    playingRef.current = true;
    finishedRef.current = false;
    prevSceneIdxRef.current = 0;
    syncProgressBars(0);
    setElapsedMs(0);
    setPlaying(true);
    setIsFinished(false);
    setSceneCycleKey((k) => k + 1);
    setSceneMeta({ bgColor: '#FFF7E0' });
    setIrisState({ key: 0, color: '#FFF7E0' });
  }, [isOpen, concept, syncProgressBars]);

  // 60fps progress bar transform + throttled React timeline sync (single playthrough, stops at end)
  useEffect(() => {
    if (!isOpen || !concept) return;
    let rafId = 0;
    lastTsRef.current = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(60, now - lastTsRef.current);
      lastTsRef.current = now;

      if (playingRef.current && !finishedRef.current) {
        const next = elapsedRef.current + dt;
        if (next >= totalMs) {
          elapsedRef.current = totalMs;
          lastCommitMsRef.current = totalMs;
          playingRef.current = false;
          finishedRef.current = true;
          syncProgressBars(totalMs);
          setElapsedMs(totalMs);
          setPlaying(false);
          setIsFinished(true);
          sfx.ding([523, 659, 784, 1046]);
        } else {
          elapsedRef.current = next;
          syncProgressBars(next);
          const nextIdx = getSceneIndex(next);
          const sceneChanged = nextIdx !== prevSceneIdxRef.current;
          if (sceneChanged) {
            prevSceneIdxRef.current = nextIdx;
          }
          if (sceneChanged || next - lastCommitMsRef.current >= 50) {
            lastCommitMsRef.current = next;
            setElapsedMs(next);
          }
        }
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isOpen, concept, totalMs, getSceneIndex, sfx, syncProgressBars]);

  // Keyboard shortcuts while modal is open (Space to toggle play/replay; Enter closes only after finish)
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' && finishedRef.current) {
        e.preventDefault();
        e.stopPropagation();
        onClose();
      } else if (e.key === ' ') {
        e.preventDefault();
        e.stopPropagation();
        if (finishedRef.current) {
          elapsedRef.current = 0;
          lastCommitMsRef.current = 0;
          prevSceneIdxRef.current = 0;
          finishedRef.current = false;
          playingRef.current = true;
          syncProgressBars(0);
          setIsFinished(false);
          setPlaying(true);
          setElapsedMs(0);
          setSceneCycleKey((k) => k + 1);
          setIrisState({ key: 0, color: '#FFF7E0' });
        } else {
          playingRef.current = !playingRef.current;
          setPlaying(playingRef.current);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [isOpen, onClose, syncProgressBars]);

  const handleSceneMetaChange = useCallback((meta: ConceptSceneState) => {
    setSceneMeta(meta);
    if (meta.transition === 'iris') {
      setIrisState((prev) => ({ key: prev.key + 1, color: meta.irisColor || '#FFF7E0' }));
    }
  }, []);

  if (!isOpen || !concept) return null;

  const sceneIndex = getSceneIndex(elapsedMs);
  let sceneStartMs = 0;
  for (let i = 0; i < sceneIndex; i++) sceneStartMs += durations[i];
  const sceneLocalMs = Math.max(0, elapsedMs - sceneStartMs);

  const handleTogglePlay = () => {
    if (finishedRef.current) {
      handleReplay();
      return;
    }
    playingRef.current = !playingRef.current;
    setPlaying(playingRef.current);
    lastTsRef.current = performance.now();
  };

  const handleReplay = () => {
    elapsedRef.current = 0;
    lastCommitMsRef.current = 0;
    prevSceneIdxRef.current = 0;
    finishedRef.current = false;
    playingRef.current = true;
    syncProgressBars(0);
    setIsFinished(false);
    setPlaying(true);
    setElapsedMs(0);
    setSceneCycleKey((k) => k + 1);
    setIrisState({ key: 0, color: '#FFF7E0' });
  };

  const handleToggleSfx = () => {
    const next = !sfxEnabled;
    setSfxEnabled(next);
    sfx.setEnabled(next);
    if (next) sfx.ding([659, 880]);
  };

  const handleStageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    if (sfxEnabled) sfx.unlock();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isEn ? concept.titleEn : concept.titleKo}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 10040,
        background: 'rgba(15, 23, 42, 0.90)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
      }}
    >
      <div
        style={{
          width: 'min(1000px, calc(100vw - 40px), calc((100vh - 116px) * 16 / 9))',
          borderRadius: '22px',
          overflow: 'hidden',
          border: '1px solid rgba(255, 255, 255, 0.16)',
          background: '#0f172a',
          boxShadow: '0 32px 80px rgba(0, 0, 0, 0.58)',
          userSelect: 'none',
        }}
      >
        {/* 16:9 Full-Bleed Kinetic Motion Stage (proportionally scales 720x405 design space) */}
        <div
          ref={stageRef}
          onClick={handleStageClick}
          style={{
            position: 'relative',
            width: '100%',
            aspectRatio: '16 / 9',
            overflow: 'hidden',
            backgroundColor: sceneIndex === 1 && sceneLocalMs < 740 ? '#FFF7E0' : sceneMeta.bgColor,
            transition:
              sceneIndex === 1
                ? 'none'
                : 'background-color 0.42s cubic-bezier(0.22, 1, 0.36, 1)',
            cursor: 'pointer',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '720px',
              height: '405px',
              transform: `scale(${stageScale})`,
              transformOrigin: 'top left',
            }}
          >
          {/* Central Iris Circle Wipe Overlay */}
          {irisState.key > 0 && (
            <div
              key={`iris-${irisState.key}`}
              className="cm-iris-anim"
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                width: '940px',
                height: '940px',
                borderRadius: '999px',
                background: irisState.color,
                zIndex: 30,
                pointerEvents: 'none',
              }}
            />
          )}

          {/* Top Floating Controls: Badge(s) + SFX Toggle */}
          {(() => {
            const badgeTokens = concept.badge.split(/\s*\/\s*/).filter(Boolean);
            return (
              <div
                style={{
                  position: 'absolute',
                  top: '12px',
                  left: '14px',
                  right: '14px',
                  zIndex: 40,
                  display: 'flex',
                  alignItems: 'flex-start',
                  justifyContent: 'space-between',
                  pointerEvents: 'none',
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '4px' }}>
                  {badgeTokens.map((token) => (
                    <span
                      key={token}
                      style={{
                        padding: badgeTokens.length > 1 ? '3px 10px' : '4px 11px',
                        borderRadius: '999px',
                        background: 'rgba(15, 23, 42, 0.88)',
                        color: '#ffffff',
                        fontFamily: 'var(--font-mono)',
                        fontSize: badgeTokens.length > 2 ? '0.7rem' : '0.76rem',
                        fontWeight: 800,
                        lineHeight: 1.2,
                      }}
                    >
                      {token}
                    </span>
                  ))}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', pointerEvents: 'auto' }}>
                  <button
                    type="button"
                    onClick={handleToggleSfx}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px',
                      padding: '5px 11px',
                      borderRadius: '999px',
                      background: 'rgba(15, 23, 42, 0.88)',
                      color: '#ffffff',
                      border: 'none',
                      fontSize: '0.74rem',
                      fontWeight: 800,
                      cursor: 'pointer',
                    }}
                  >
                    {sfxEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
                    <span>
                      {sfxEnabled
                        ? isEn
                          ? 'SFX ON'
                          : '효과음 ON'
                        : isEn
                          ? 'Sound Off'
                          : '소리 꺼짐'}
                    </span>
                  </button>
                </div>
              </div>
            );
          })()}

          {/* Scene Canvas Layer (blooms radially from center on Slide 1 -> Slide 2) */}
          <div
            className={sceneIndex === 1 ? 'cm-circle-reveal' : undefined}
            style={{
              position: 'absolute',
              inset: 0,
              backgroundColor: sceneMeta.bgColor,
              transition:
                sceneIndex === 1
                  ? 'none'
                  : 'background-color 0.42s cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
          {/* Top Fixed-Size Speech Bubble (between concept badge & SFX toggle) + Original Top-Right 92x92 Mascot */}
          {sceneMeta.mascot && (() => {
            const isAlert = sceneMeta.mascot.mood === 'tired';
            const bubbleBg = isAlert ? '#fff5f5' : '#ffffff';
            const bubbleBorder = isAlert ? '#f87171' : 'rgba(15, 23, 42, 0.1)';
            const hasSpeech = Boolean(sceneMeta.mascot.speech);
            const badgeTokens = concept.badge.split(/\s*\/\s*/).filter(Boolean);
            const maxBadgeChars = Math.max(...badgeTokens.map((t) => t.length), 1);
            const bubbleLeftPx = Math.max(104, Math.ceil(maxBadgeChars * 7.6) + 46);

            return (
              <>
                {hasSpeech && (
                  <div
                    key={`speech-${sceneIndex}-${sceneCycleKey}-${sceneMeta.mascot.speech}`}
                    className="cm-bubble-pop"
                    style={{
                      position: 'absolute',
                      top: '12px',
                      left: `${bubbleLeftPx}px`,
                      right: '120px',
                      height: '74px',
                      zIndex: 25,
                      boxSizing: 'border-box',
                      padding: '0 22px',
                      borderRadius: '20px 20px 10px 20px',
                      background: bubbleBg,
                      border: `3px solid ${bubbleBorder}`,
                      boxShadow: '0 12px 28px rgba(15, 23, 42, 0.24)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      textAlign: 'center',
                      color: '#0f172a',
                      fontWeight: 900,
                      fontSize: '1.22rem',
                      lineHeight: 1.26,
                      letterSpacing: '-0.02em',
                      transformOrigin: 'right bottom',
                      pointerEvents: 'none',
                    }}
                  >
                    <span>{renderSpeechText(sceneMeta.mascot.speech!)}</span>
                    {/* 5 o'clock Comic Speech Tail pointing down-right toward the 92x92 mascot */}
                    <svg
                      width="40"
                      height="26"
                      viewBox="0 0 40 26"
                      aria-hidden="true"
                      style={{
                        position: 'absolute',
                        right: '-7px',
                        bottom: '-19px',
                        overflow: 'visible',
                      }}
                    >
                      <path
                        d="M 11 4 L 23 4 C 25 11, 30 18, 38 23 C 27 21, 18 15, 11 7 Z"
                        fill={bubbleBg}
                      />
                      <path
                        d="M 11 6.5 C 18 15, 27 21, 38 23 C 30 18, 25 11, 23 6.5"
                        fill="none"
                        stroke={bubbleBorder}
                        strokeWidth="3"
                        strokeLinejoin="round"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                )}

                <div
                  key={`mascot-${sceneIndex}-${sceneCycleKey}`}
                  style={{
                    position: 'absolute',
                    top: '54px',
                    right: '20px',
                    zIndex: 26,
                    pointerEvents: 'none',
                  }}
                >
                  <div
                    className="cm-bubble-pop"
                    style={{
                      width: '92px',
                      height: '92px',
                      borderRadius: '999px',
                      overflow: 'hidden',
                      border: '4px solid #ffffff',
                      background: '#b8ebe4',
                      boxShadow: '0 12px 26px rgba(15, 23, 42, 0.28)',
                    }}
                  >
                    <img
                      src={MASCOT_SRC[sceneMeta.mascot.mood]}
                      alt="TypingCode Mascot"
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transform: 'scaleX(-1) scale(1.22)',
                      }}
                    />
                  </div>

                  {sceneMeta.mascot.badge && (
                    <div
                      key={`badge-${sceneIndex}-${sceneMeta.mascot.badge}`}
                      className="cm-bubble-pop"
                      style={{
                        position: 'absolute',
                        top: '-6px',
                        right: '-6px',
                        zIndex: 27,
                        minWidth: '34px',
                        height: '34px',
                        padding: '0 6px',
                        borderRadius: '999px',
                        background: sceneMeta.mascot.badgeBg || '#4BB4E6',
                        color: '#ffffff',
                        fontFamily: sceneMeta.mascot.badge.length > 1 ? 'var(--font-mono)' : undefined,
                        fontWeight: 900,
                        fontSize:
                          sceneMeta.mascot.badge.length > 2
                            ? '0.68rem'
                            : sceneMeta.mascot.badge.length > 1
                              ? '0.78rem'
                              : '1.02rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: '2.5px solid #ffffff',
                        boxShadow: '0 6px 14px rgba(15, 23, 42, 0.25)',
                      }}
                    >
                      {sceneMeta.mascot.badge}
                    </div>
                  )}
                </div>
              </>
            );
          })()}

          {/* Active Concept Scene (Slide 1 tiles pop away one-by-one right before Slide 2) */}
          <div
            className={sceneIndex === 0 && sceneLocalMs >= durations[0] - 460 ? 'cm-title-out' : undefined}
            style={{ position: 'absolute', inset: 0 }}
          >
          {(() => {
            const ActiveScene = CONCEPT_SCENE_MAP[concept.id];
            if (!ActiveScene) return null;
            return (
              <ActiveScene
                sceneIndex={sceneIndex}
                sceneLocalMs={sceneLocalMs}
                sceneCycleKey={sceneCycleKey}
                isEn={isEn}
                sfx={sfx}
                onSceneMetaChange={handleSceneMetaChange}
              />
            );
          })()}
          </div>
          </div>

          {/* Bottom Slim 4-Segment Progress Bar */}
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              zIndex: 40,
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '6px',
              padding: '0 12px 10px',
              pointerEvents: 'none',
            }}
          >
            {durations.map((dur, idx) => {
              let start = 0;
              for (let i = 0; i < idx; i++) start += durations[i];
              const ratio = Math.max(0, Math.min(1, (elapsedMs - start) / dur));
              return (
                <div
                  key={idx}
                  style={{
                    height: '6px',
                    borderRadius: '999px',
                    background: 'rgba(15, 23, 42, 0.2)',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    ref={(el) => {
                      progressFillRefs.current[idx] = el;
                    }}
                    style={{
                      height: '100%',
                      width: '100%',
                      transformOrigin: 'left center',
                      transform: `scaleX(${ratio})`,
                      willChange: 'transform',
                      borderRadius: '999px',
                      background: '#ffffff',
                    }}
                  />
                </div>
              );
            })}
          </div>
          </div>
        </div>

        {/* Bottom Control Strip */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            padding: '0 20px',
            background: '#0f172a',
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            height: '64px',
            boxSizing: 'border-box',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <button
              type="button"
              onClick={handleTogglePlay}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '8px 14px',
                borderRadius: '10px',
                background: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid rgba(255, 255, 255, 0.12)',
                color: '#e2e8f0',
                fontSize: '0.84rem',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              {playing ? <Pause size={14} /> : <Play size={14} />}
              <span>{playing ? (isEn ? 'Pause' : '일시정지') : isEn ? 'Play' : '재생'}</span>
            </button>

            <button
              type="button"
              onClick={handleReplay}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '8px 13px',
                borderRadius: '10px',
                background: 'rgba(255, 255, 255, 0.06)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                color: '#cbd5e1',
                fontSize: '0.84rem',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              <RotateCcw size={14} />
              <span>{isEn ? 'Replay' : '처음부터'}</span>
            </button>
          </div>

          {isFinished ? (
            <button
              type="button"
              onClick={onClose}
              className="cm-cta-enter"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '7px',
                height: '38px',
                padding: '0 20px',
                boxSizing: 'border-box',
                borderRadius: '11px',
                background: 'linear-gradient(135deg, #10b981 0%, #0d9488 52%, #0284c7 100%)',
                border: '1.5px solid rgba(167, 243, 208, 0.75)',
                color: '#ffffff',
                fontSize: '0.88rem',
                fontWeight: 900,
                lineHeight: 1,
                letterSpacing: '-0.01em',
                cursor: 'pointer',
              }}
            >
              <span>{isEn ? (finishLabelEn || 'Start Practice') : (finishLabelKo || '연습하기')}</span>
              <ArrowRight size={16} className="cm-arrow-nudge" />
            </button>
          ) : (
            <span
              style={{
                fontSize: '0.8rem',
                fontWeight: 700,
                color: '#64748b',
                fontFamily: 'var(--font-mono)',
              }}
            >
              {sceneIndex + 1} / {durations.length}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
