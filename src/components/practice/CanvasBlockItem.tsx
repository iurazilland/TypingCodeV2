import React from 'react';
import { Play } from 'lucide-react';
import {
  CanvasBlock,
  BlockType,
  AssignOperator,
  IfBranch,
  SnapTarget,
  BLOCK_GEOMETRY,
  BLOCK_THEMES,
} from '@/lib/blockGeometry';
import {
  BlockOutline,
  BlockTraceInput,
  GhostMethod,
  InsertionMarker,
  MarkerShape,
  OutlineSpec,
  useBlockOutline,
} from './BlockPuzzleShapes';

const G = BLOCK_GEOMETRY;

// Blocks that accept a chained method on their right edge (.split(), .append() ...)
export const METHOD_HOST_TYPES = new Set<string>([
  'input', 'str', 'open', 'list', 'dict', 'set', 'tuple', 'sorted', 'call', 'variable', 'method',
]);
const LOOP_C_TYPES = new Set<string>([
  'for_range',
  'for_in',
  'while',
  'def',
  'class',
  'html_container',
  'css_rule',
  'js_for',
  'js_while',
  'js_func',
  'c_main',
  'c_for',
  'c_while',
  'c_func',
]);

export interface CanvasBlockItemProps {
  block: CanvasBlock;
  isNested?: boolean; // inside a C/E mouth
  isSlotArg?: boolean; // inside an argument slot
  isToolbox?: boolean; // palette preview (not interactive)
  isHead?: boolean; // first block of a root stack
  connectedAbove?: boolean;
  connectedBelow?: boolean;
  cIdx?: number;
  parentBlockId?: string;
  branchId?: string;
  canvasBlocks?: CanvasBlock[];
  snap?: SnapTarget | null;
  marker?: MarkerShape | null;
  activeInputHelp?: { blockId: string; funcType: string } | null;
  executingBlockId?: string | null;
  isDebugging?: boolean;
  onBlockPointerDown?: (e: React.PointerEvent, blockId: string) => void;
  onContextMenu?: (e: React.MouseEvent, blockId: string) => void;
  onContentChange: (val: string, blockId: string, parentBlockId?: string, cIdx?: number, branchId?: string) => void;
  onVarNameChange?: (val: string, blockId: string, parentBlockId?: string, cIdx?: number, branchId?: string) => void;
  onIndexExprChange?: (val: string, blockId: string, parentBlockId?: string, cIdx?: number, branchId?: string) => void;
  onBranchConditionChange?: (blockId: string, branchId: string, val: string) => void;
  onAddBranch?: (blockId: string, kind: 'elif' | 'else' | 'except' | 'finally') => void;
  onRemoveBranch?: (blockId: string, branchId: string) => void;
  onPrintOptionChange?: (blockId: string, field: 'sep' | 'end', val: string) => void;
  onAssignOpChange?: (blockId: string, op: AssignOperator) => void;
  onRemoveInnerBlock?: (parentBlockId: string, cIdx: number, branchId?: string) => void;
  onMethodNameChange?: (blockId: string, methodName: string) => void;
  onBlockTypeChange?: (blockId: string, newType: BlockType) => void;
  onAddItem?: (blockId: string) => void;
  onRemoveItem?: (blockId: string, idx: number) => void;
  onItemChange?: (blockId: string, idx: number, val: string) => void;
  onAddDictPair?: (blockId: string) => void;
  onRemoveDictPair?: (blockId: string, idx: number) => void;
  onDictKeyChange?: (blockId: string, idx: number, val: string) => void;
  onDictValChange?: (blockId: string, idx: number, val: string) => void;
  methodCategories?: Array<{ category: string; methods: Array<{ name: string; label: string; placeholder?: string }> }>;
  getMethodSelectWidth?: (name: string) => number;
  renderSpeechBubble?: (blockId: string, funcType: string) => React.ReactNode;
  handleInputFocusSelect?: (e: React.FocusEvent<HTMLInputElement>) => void;
  handleInputClickSelect?: (e: React.MouseEvent<HTMLInputElement>) => void;
}

// Props that describe where a block sits; everything else is shared with child blocks.
type SharedProps = Omit<
  CanvasBlockItemProps,
  'block' | 'isNested' | 'isSlotArg' | 'isHead' | 'connectedAbove' | 'connectedBelow' | 'cIdx' | 'parentBlockId' | 'branchId'
>;

const pickShared = (p: CanvasBlockItemProps): SharedProps => {
  const {
    block: _block,
    isNested: _nested,
    isSlotArg: _slot,
    isHead: _head,
    connectedAbove: _above,
    connectedBelow: _below,
    cIdx: _cIdx,
    parentBlockId: _parent,
    branchId: _branch,
    ...shared
  } = p;
  return shared;
};

// Methods chained to the right of a block: host -> m1 -> m2 ...
export function getMethodChain(host: CanvasBlock, blocks: CanvasBlock[]): CanvasBlock[] {
  const chain: CanvasBlock[] = [];
  const seen = new Set<string>([host.id]);
  let nextId = host.attachedMethodId;
  while (nextId && !seen.has(nextId)) {
    seen.add(nextId);
    const m = blocks.find((b) => b.id === nextId);
    if (!m) break;
    chain.push(m);
    nextId = m.attachedMethodId;
  }
  return chain;
}

// if/try blocks always render as branches; older data may only carry innerBlocks.
export function getBranches(block: CanvasBlock): IfBranch[] {
  if (block.branches && block.branches.length > 0) return block.branches;
  if (block.type === 'try') {
    return [
      { id: `br-try-${block.id}`, kind: 'try', innerBlocks: block.innerBlocks || [] },
      { id: `br-except-${block.id}`, kind: 'except', innerBlocks: [] },
    ];
  }
  return [
    {
      id: `br-if-${block.id}`,
      kind: 'if',
      condition: block.content !== undefined ? block.content : block.targetContent !== undefined ? '' : 'False',
      targetCondition: block.targetContent,
      innerBlocks: block.innerBlocks || [],
    },
  ];
}

function findInTree(list: CanvasBlock[] | undefined, id: string | undefined): CanvasBlock | null {
  if (!list || !id) return null;
  for (const b of list) {
    if (b.id === id) return b;
    const found =
      (b.argBlock && findInTree([b.argBlock], id)) ||
      findInTree(b.innerBlocks, id) ||
      (b.branches || []).reduce<CanvasBlock | null>((acc, br) => acc || findInTree(br.innerBlocks, id), null);
    if (found) return found;
  }
  return null;
}

function hasDescendant(b: CanvasBlock, targetId: string): boolean {
  if (b.argBlock && (b.argBlock.id === targetId || hasDescendant(b.argBlock, targetId))) return true;
  for (const child of b.innerBlocks || []) {
    if (child.id === targetId || hasDescendant(child, targetId)) return true;
  }
  for (const br of b.branches || []) {
    for (const child of br.innerBlocks || []) {
      if (child.id === targetId || hasDescendant(child, targetId)) return true;
    }
  }
  return false;
}

// Methods (and the grey method marker) rendered inline after `host`.
function renderMethodChain(host: CanvasBlock, shared: SharedProps, inSlot: boolean): React.ReactNode[] {
  const { canvasBlocks = [], snap, marker } = shared;
  const out: React.ReactNode[] = [];
  const addMarker = (afterId: string) => {
    if (marker && snap?.type === 'method_right' && snap.targetBlockId === afterId) {
      out.push(<GhostMethod key={`ghost-${afterId}`} width={marker.width} />);
    }
  };
  addMarker(host.id);
  for (const m of getMethodChain(host, canvasBlocks)) {
    out.push(
      <CanvasBlockItem key={m.id} {...shared} block={m} isSlotArg={inSlot} parentBlockId={m.attachedToBlockId} />
    );
    addMarker(m.id);
  }
  return out;
}

// A stack-level block plus the methods chained to its right; rows share one height.
export const BlockRow: React.FC<CanvasBlockItemProps> = (props) => (
  <div style={{ display: 'flex', alignItems: 'stretch', width: 'max-content', flexShrink: 0 }}>
    <CanvasBlockItem {...props} />
    {renderMethodChain(props.block, pickShared(props), false)}
  </div>
);

// A free-standing stack on the canvas: blocks flow top to bottom, so they can never drift apart.
export const BlockStack: React.FC<SharedProps & { chain: CanvasBlock[]; isDragging?: boolean }> = ({
  chain,
  isDragging = false,
  ...shared
}) => {
  const head = chain[0];
  const { snap, marker } = shared;
  return (
    <div
      className={isDragging ? 'blk-stack dragging' : 'blk-stack'}
      data-stack={head.id}
      style={{
        position: 'absolute',
        left: `${head.x}px`,
        top: `${head.y}px`,
        zIndex: head.zIndex ?? 10,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
      }}
    >
      {marker && snap?.type === 'above' && snap.targetBlockId === head.id && (
        <InsertionMarker shape={marker} style={{ position: 'absolute', left: 0, bottom: '100%' }} />
      )}
      {chain.map((b, i) => (
        <React.Fragment key={b.id}>
          <BlockRow
            {...shared}
            block={b}
            isHead={i === 0}
            connectedAbove={i > 0}
            connectedBelow={i < chain.length - 1}
          />
          {marker && snap?.type === 'below' && snap.targetBlockId === b.id && <InsertionMarker shape={marker} />}
        </React.Fragment>
      ))}
    </div>
  );
};

const deleteButtonStyle: React.CSSProperties = {
  background: 'rgba(0, 0, 0, 0.25)',
  border: 'none',
  color: '#ffffff',
  borderRadius: '50%',
  width: '13px',
  height: '13px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: '10px',
  cursor: 'pointer',
  padding: 0,
};

const addButtonStyle: React.CSSProperties = {
  marginLeft: '3px',
  background: 'rgba(255, 255, 255, 0.25)',
  border: '1px dashed rgba(255, 255, 255, 0.6)',
  color: '#ffffff',
  borderRadius: '4px',
  padding: '1px 5px',
  height: '18px',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
  fontWeight: 800,
  fontSize: '0.74rem',
};

export const CanvasBlockItem: React.FC<CanvasBlockItemProps> = (props) => {
  const {
    block,
    isNested = false,
    isSlotArg = false,
    isToolbox = false,
    isHead = false,
    connectedAbove = false,
    connectedBelow = false,
    cIdx = 0,
    parentBlockId,
    branchId,
    canvasBlocks = [],
    snap = null,
    marker = null,
    executingBlockId = null,
    isDebugging = false,
    onBlockPointerDown,
    onContextMenu,
    onContentChange,
    onVarNameChange,
    onIndexExprChange,
    onBranchConditionChange,
    onRemoveBranch,
    onPrintOptionChange,
    onAssignOpChange,
    onMethodNameChange,
    onBlockTypeChange,
    onAddItem,
    onRemoveItem,
    onItemChange,
    onAddDictPair,
    onRemoveDictPair,
    onDictKeyChange,
    onDictValChange,
    methodCategories = [],
    renderSpeechBubble,
  } = props;
  const shared = pickShared(props);
  const type = block.type;

  const theme =
    type === 'call' && /^[A-Z]/.test((block.varName || block.targetVarName || '').trim())
      ? BLOCK_THEMES.class
      : BLOCK_THEMES[type] || BLOCK_THEMES.print;
  const isBranchBlock = type === 'if' || type === 'try' || type === 'js_if' || type === 'c_if';
  const isCBlock = LOOP_C_TYPES.has(type) || isBranchBlock;
  const branches = isBranchBlock ? getBranches(block) : [];
  const isStackLevel = !isSlotArg && type !== 'method';
  const hasMethod = !isToolbox && getMethodChain(block, canvasBlocks).length > 0;
  const squareTop = isNested || connectedAbove;
  const squareBottom = isNested || connectedBelow;

  const outline: OutlineSpec =
    type === 'start'
      ? { kind: 'hat', squareBL: squareBottom }
      : isCBlock
        ? { kind: 'c', squareTL: squareTop, squareBL: squareBottom }
        : type === 'method'
          ? { kind: 'method', squareL: !isToolbox && !!block.attachedToBlockId, squareR: hasMethod }
          : isSlotArg
            ? { kind: 'reporter', rightNotch: METHOD_HOST_TYPES.has(type), squareR: hasMethod }
            : { kind: 'stack', squareTL: squareTop, squareBL: squareBottom, squareR: hasMethod, rightNotch: METHOD_HOST_TYPES.has(type) };
  const mouthCount = isCBlock ? (isBranchBlock ? branches.length : 1) : 0;
  const { rootRef, pathRef } = useBlockOutline(outline, mouthCount);

  // Visual debugging: dim everything except the executing block (and the blocks containing it).
  const isExecutingThisBlock = Boolean(isDebugging && executingBlockId && executingBlockId === block.id);
  const isDescendantExecuting = Boolean(
    !isExecutingThisBlock && isDebugging && executingBlockId && hasDescendant(block, executingBlockId)
  );
  const debugStyle: React.CSSProperties = !isDebugging || !executingBlockId
    ? { transition: 'opacity 0.2s ease, filter 0.2s ease' }
    : isExecutingThisBlock
      ? {
        opacity: 1,
        filter: 'brightness(1.35) saturate(1.3) drop-shadow(0 0 5px #38bdf8) drop-shadow(0 0 14px rgba(56, 189, 248, 0.85))',
        zIndex: 2,
        transition: 'all 0.15s ease-out',
      }
      : isDescendantExecuting
        ? { opacity: 0.95, filter: 'none', transition: 'all 0.15s ease-out' }
        : { opacity: 0.35, filter: 'brightness(0.65) saturate(0.65)', transition: 'all 0.15s ease-out' };

  const handlePointerDown = (e: React.PointerEvent) => {
    if (isToolbox) return;
    // The open area of a C mouth is not part of the block.
    if ((e.target as HTMLElement).dataset?.mouth !== undefined) return;
    onBlockPointerDown?.(e, block.id);
  };

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    onContextMenu?.(e, block.id);
  };

  const isArgSlotTarget = !isToolbox && snap?.type === 'arg_slot' && snap.targetBlockId === block.id;

  const renderArgSlot = (funcType: string, isVarValue: boolean = false) => {
    if (block.argBlock) {
      return (
        <div
          id={`arg-slot-${block.id}`}
          className="arg-slot-filled"
          style={{ display: 'inline-flex', alignItems: 'stretch' }}
        >
          <CanvasBlockItem {...shared} block={block.argBlock} isSlotArg parentBlockId={block.id} />
          {renderMethodChain(block.argBlock, shared, true)}
        </div>
      );
    }

    return (
      <div
        id={`arg-slot-${block.id}`}
        data-slot={isToolbox ? undefined : block.id}
        style={{ position: 'relative', display: 'inline-flex', borderRadius: '6px' }}
      >
        <BlockTraceInput
          value={block.content || ''}
          targetValue={block.targetContent}
          onChange={(val) => onContentChange(val, block.id, parentBlockId, cIdx, branchId)}
          height={isSlotArg ? '20px' : '24px'}
          padding={isSlotArg ? '0 5px' : '1px 6px'}
          borderRadius={isSlotArg ? '5px' : '6px'}
          minWidthPx={isSlotArg ? 20 : 22}
          fontSize={isSlotArg ? '0.82rem' : '0.88rem'}
          background={isArgSlotTarget ? '#fef9c3' : '#ffffff'}
          border={isArgSlotTarget ? '2px solid #eab308' : '1px solid rgba(0,0,0,0.2)'}
          boxShadow={isArgSlotTarget ? '0 0 0 2.5px rgba(250, 204, 21, 0.5), 0 0 10px rgba(234, 179, 8, 0.65)' : 'none'}
        />
        {!isVarValue && renderSpeechBubble?.(block.id, funcType)}
      </div>
    );
  };

  // Dropdown pill used by type / math / iter / method selectors.
  const renderSelectPill = (label: string, value: string, onChange: (v: string) => void, options: React.ReactNode) => (
    <div
      onMouseDown={(e) => e.stopPropagation()}
      onPointerDown={(e) => e.stopPropagation()}
      style={{
        position: 'relative',
        display: 'inline-flex',
        alignItems: 'center',
        gap: '3px',
        height: isSlotArg ? '22px' : '24px',
        padding: isSlotArg ? '0 6px' : '0 7px',
        borderRadius: '5px',
        background: '#ffffff',
        color: '#0f172a',
        fontWeight: 800,
        fontFamily: 'var(--font-mono)',
        fontSize: isSlotArg ? '0.82rem' : '0.88rem',
        cursor: 'pointer',
        boxSizing: 'border-box',
        userSelect: 'none',
        lineHeight: 1,
      }}
    >
      <span>{label}</span>
      <span style={{ fontSize: isSlotArg ? '0.58rem' : '0.62rem', transform: 'scaleY(0.85)', opacity: 0.9 }}>▼</span>
      <select
        tabIndex={-1}
        value={value}
        onMouseDown={(e) => e.stopPropagation()}
        onPointerDown={(e) => e.stopPropagation()}
        onChange={(e) => onChange(e.target.value)}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          opacity: 0,
          cursor: 'pointer',
          fontSize: '0.85rem',
        }}
      >
        {options}
      </select>
    </div>
  );

  // ==========================================================================
  // Mouth of a C/E block: inner rows plus the insertion marker
  // ==========================================================================
  const renderMouth = (inner: CanvasBlock[], brId: string | undefined, mouthId: string) => {
    const isTarget =
      !isToolbox &&
      snap?.type === 'mouth' &&
      snap.targetBlockId === block.id &&
      (snap.branchId ?? '') === (brId ?? '');
    const insertAt = isTarget ? snap?.insertIndex ?? inner.length : -1;
    const rows: React.ReactNode[] = [];
    inner.forEach((child, i) => {
      if (marker && insertAt === i) rows.push(<InsertionMarker key="marker" shape={marker} />);
      rows.push(
        <BlockRow key={child.id} {...shared} block={child} isNested cIdx={i} parentBlockId={block.id} branchId={brId} />
      );
    });
    if (marker && isTarget && insertAt >= inner.length) rows.push(<InsertionMarker key="marker" shape={marker} />);

    return (
      <div data-sec="mouth" style={{ display: 'flex' }}>
        <div style={{ width: `${G.SPINE_WIDTH}px`, flexShrink: 0 }} />
        <div
          id={mouthId}
          data-mouth={isToolbox ? undefined : block.id}
          data-br={isToolbox ? undefined : brId ?? ''}
          style={{
            flex: '1 1 auto',
            contain: 'inline-size', // inner blocks may stick out; the arms keep their own width
            minHeight: `${G.EMPTY_MOUTH_HEIGHT}px`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
          }}
        >
          {rows}
        </div>
      </div>
    );
  };

  const armStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    height: `${G.ARM_HEIGHT}px`,
    padding: '0 10px',
    whiteSpace: 'nowrap',
    boxSizing: 'border-box',
  };

  const renderCHeader = () => {
    if (type === 'html_container') {
      const tag = block.varName || block.targetVarName || 'div';
      const hasAttrs = block.indexExpr !== undefined || block.targetIndexExpr !== undefined;
      return (
        <>
          <span>&lt;</span>
          <BlockTraceInput
            value={tag}
            targetValue={block.targetVarName}
            minChars={2}
            minWidthPx={24}
            onChange={(val) => onVarNameChange?.(val, block.id, parentBlockId, cIdx, branchId)}
          />
          {hasAttrs && (
            <BlockTraceInput
              value={block.indexExpr ?? ''}
              targetValue={block.targetIndexExpr}
              minChars={4}
              onChange={(val) => onIndexExprChange?.(val, block.id, parentBlockId, cIdx, branchId)}
            />
          )}
          <span>&gt;</span>
        </>
      );
    }
    if (type === 'css_rule') {
      return (
        <>
          <BlockTraceInput
            value={block.varName ?? ''}
            targetValue={block.targetVarName}
            minChars={2}
            minWidthPx={44}
            onChange={(val) => onVarNameChange?.(val, block.id, parentBlockId, cIdx, branchId)}
          />
          <span>&#123;</span>
        </>
      );
    }
    if (type === 'c_main') {
      return <span>int main(void) &#123;</span>;
    }
    if (type === 'c_for' || type === 'c_while') {
      const kw = type === 'c_for' ? 'for' : 'while';
      return (
        <>
          <span>{kw} (</span>
          <BlockTraceInput
            value={block.content ?? ''}
            targetValue={block.targetContent}
            minChars={6}
            onChange={(val) => onContentChange(val, block.id, parentBlockId, cIdx, branchId)}
          />
          <span>) &#123;</span>
        </>
      );
    }
    if (type === 'c_func') {
      const retType = block.methodName || 'void';
      return (
        <>
          <span style={{ opacity: 0.9, fontSize: '0.82rem' }}>{retType}</span>
          <BlockTraceInput
            value={block.varName ?? ''}
            targetValue={block.targetVarName}
            minChars={3}
            onChange={(val) => onVarNameChange?.(val, block.id, parentBlockId, cIdx, branchId)}
          />
          <span>(</span>
          <BlockTraceInput
            value={block.content ?? ''}
            targetValue={block.targetContent}
            minChars={2}
            minWidthPx={24}
            onChange={(val) => onContentChange(val, block.id, parentBlockId, cIdx, branchId)}
          />
          <span>) &#123;</span>
        </>
      );
    }
    if (type === 'js_for' || type === 'js_while') {
      const kw = type === 'js_for' ? 'for' : 'while';
      return (
        <>
          <span>{kw} (</span>
          <BlockTraceInput
            value={block.content ?? ''}
            targetValue={block.targetContent}
            minChars={6}
            onChange={(val) => onContentChange(val, block.id, parentBlockId, cIdx, branchId)}
          />
          <span>) &#123;</span>
        </>
      );
    }
    if (type === 'js_func') {
      return (
        <>
          <span>function</span>
          <BlockTraceInput
            value={block.varName ?? ''}
            targetValue={block.targetVarName}
            minChars={3}
            onChange={(val) => onVarNameChange?.(val, block.id, parentBlockId, cIdx, branchId)}
          />
          <span>(</span>
          <BlockTraceInput
            value={block.content ?? ''}
            targetValue={block.targetContent}
            minChars={2}
            minWidthPx={24}
            onChange={(val) => onContentChange(val, block.id, parentBlockId, cIdx, branchId)}
          />
          <span>) &#123;</span>
        </>
      );
    }
    if (type === 'for_range' || type === 'for_in') {
      return (
        <>
          <span>for</span>
          <BlockTraceInput
            value={block.varName ?? (block.targetVarName !== undefined ? '' : type === 'for_range' ? 'i' : 'item')}
            targetValue={block.targetVarName}
            onChange={(val) => onVarNameChange?.(val, block.id, parentBlockId, cIdx, branchId)}
          />
          <span>in</span>
          {renderArgSlot(type)}
          <span>:</span>
        </>
      );
    }
    if (type === 'while') {
      return (
        <>
          <span>while</span>
          <BlockTraceInput
            value={block.content ?? ''}
            targetValue={block.targetContent}
            onChange={(val) => onContentChange(val, block.id, parentBlockId, cIdx, branchId)}
          />
          <span>:</span>
        </>
      );
    }
    if (type === 'class') {
      return (
        <>
          <span>class</span>
          <span style={{ fontWeight: 900 }}>{block.varName || block.targetVarName || 'MyClass'}</span>
          {block.content !== undefined || block.targetContent !== undefined ? (
            <>
              <span>(</span>
              <BlockTraceInput
                value={block.content ?? ''}
                targetValue={block.targetContent}
                onChange={(val) => onContentChange(val, block.id, parentBlockId, cIdx, branchId)}
              />
              <span>):</span>
            </>
          ) : (
            <span>:</span>
          )}
        </>
      );
    }
    return (
      <>
        <span>def</span>
        <span style={{ fontWeight: 900 }}>{block.varName || block.targetVarName || 'my_func'}</span>
        <span>(</span>
        <BlockTraceInput
          value={block.content || ''}
          targetValue={block.targetContent}
          onChange={(val) => onContentChange(val, block.id, parentBlockId, cIdx, branchId)}
          height={isSlotArg ? '20px' : '24px'}
          padding={isSlotArg ? '0 5px' : '1px 6px'}
          borderRadius={isSlotArg ? '5px' : '6px'}
          minWidthPx={isSlotArg ? 20 : 22}
          fontSize={isSlotArg ? '0.82rem' : '0.88rem'}
        />
        <span>):</span>
      </>
    );
  };

  const renderBranchArm = (branch: IfBranch, brIdx: number) => {
    const condVal =
      branch.kind === 'except'
        ? branch.condition ?? ''
        : branch.condition !== undefined
          ? branch.condition
          : branch.targetCondition !== undefined
            ? ''
            : (type === 'c_if' || type === 'js_if')
              ? ''
              : 'False';

    if (type === 'js_if' || type === 'c_if') {
      const showCond = branch.kind === 'if' || branch.kind === 'elif';
      const label = branch.kind === 'if' ? 'if (' : branch.kind === 'elif' ? '} else if (' : '} else {';
      const canRemove = branch.kind !== 'if';
      return (
        <>
          <span>{label}</span>
          {showCond && (
            <>
              <BlockTraceInput
                value={condVal}
                targetValue={branch.kind === 'if' ? (branch.targetCondition ?? block.targetContent) : branch.targetCondition}
                onChange={(val) => onBranchConditionChange?.(block.id, branch.id, val)}
              />
              <span>) &#123;</span>
            </>
          )}
          {canRemove && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onRemoveBranch?.(block.id, branch.id);
              }}
              title="분기 삭제"
              style={{ ...deleteButtonStyle, width: '14px', height: '14px', marginLeft: 'auto', background: 'rgba(0, 0, 0, 0.35)' }}
            >
              ×
            </button>
          )}
        </>
      );
    }

    if (brIdx === 0) {
      return type === 'try' ? (
        <span>try:</span>
      ) : (
        <>
          <span>if</span>
          <BlockTraceInput
            value={condVal}
            targetValue={branch.targetCondition ?? block.targetContent}
            onChange={(val) => onBranchConditionChange?.(block.id, branch.id, val)}
          />
          <span>:</span>
        </>
      );
    }

    const showCondInput =
      branch.kind === 'elif' ||
      (branch.kind === 'except' && (branch.condition !== undefined || branch.targetCondition !== undefined));
    const canRemove = branch.kind !== 'if' && branch.kind !== 'try' && (type !== 'try' || branches.length > 2);

    return (
      <>
        <span>{branch.kind}</span>
        {showCondInput && (
          <BlockTraceInput
            value={condVal}
            targetValue={branch.targetCondition}
            onChange={(val) => onBranchConditionChange?.(block.id, branch.id, val)}
          />
        )}
        <span>:</span>
        {canRemove && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onRemoveBranch?.(block.id, branch.id);
            }}
            title={`${branch.kind} 가지 삭제`}
            style={{ ...deleteButtonStyle, width: '14px', height: '14px', marginLeft: 'auto', background: 'rgba(0, 0, 0, 0.35)' }}
          >
            ×
          </button>
        )}
      </>
    );
  };

  // ==========================================================================
  // Method block: filter the dropdown by the type of value it is attached to
  // ==========================================================================
  const renderMethodBody = () => {
    const targetBlock = findInTree(canvasBlocks, block.attachedToBlockId || parentBlockId);
    const byCategory = (...keys: string[]) =>
      methodCategories.filter((c) => keys.some((k) => c.category.includes(k)));
    let filteredCategories = methodCategories;
    let noMethodNotice: string | null = null;

    if (targetBlock) {
      const t = targetBlock.type;
      if (t === 'input' || t === 'str') {
        filteredCategories = byCategory('문자열', 'String');
      } else if (t === 'open') {
        filteredCategories = byCategory('파일', 'File');
      } else if (t === 'list' || t === 'sorted') {
        filteredCategories = byCategory('리스트', 'List');
      } else if (t === 'dict') {
        filteredCategories = byCategory('딕셔너리', 'Dictionary');
      } else if (t === 'set') {
        filteredCategories = byCategory('세트', 'Set');
      } else if (t === 'tuple') {
        filteredCategories = byCategory('리스트', 'List').map((cat) => ({
          ...cat,
          category: '튜플 (Tuple)',
          methods: cat.methods.filter((m) => m.name === 'count' || m.name === 'index'),
        }));
      } else if (t === 'variable') {
        const vContent = (targetBlock.content || '').trim();
        if (/^f?['"]/.test(vContent)) {
          filteredCategories = byCategory('문자열', 'String');
        } else if (/^\[/.test(vContent)) {
          filteredCategories = byCategory('리스트', 'List');
        } else if (/^\{.*:/.test(vContent)) {
          filteredCategories = byCategory('딕셔너리', 'Dictionary');
        } else if (/^\{/.test(vContent)) {
          filteredCategories = byCategory('세트', 'Set');
        } else if (vContent.includes('open(')) {
          filteredCategories = byCategory('파일', 'File');
        }
      } else if (t === 'method') {
        const prevM = targetBlock.methodName || '';
        if (['split', 'splitlines', 'keys', 'values', 'items', 'readlines'].includes(prevM)) {
          filteredCategories = byCategory('리스트', 'List');
        } else if (
          ['strip', 'lstrip', 'rstrip', 'join', 'upper', 'lower', 'replace', 'capitalize', 'title', 'swapcase', 'zfill', 'format', 'read', 'readline'].includes(prevM)
        ) {
          filteredCategories = byCategory('문자열', 'String');
        } else if (['append', 'sort', 'reverse', 'remove', 'clear', 'insert', 'extend', 'add', 'discard', 'write', 'close'].includes(prevM)) {
          filteredCategories = [];
          noMethodNotice = `.${prevM}()은 반환값이 없어 메서드를 연결할 수 없습니다`;
        }
      } else if (t !== 'call') {
        filteredCategories = [];
        noMethodNotice = `${t}()은(는) 메서드를 지원하지 않습니다`;
      }
    }

    return (
      <>
        <span style={{ fontSize: '0.95rem', fontWeight: 900, marginRight: '-1px' }}>.</span>
        {renderSelectPill(
          block.methodName || 'method',
          block.methodName || 'method',
          (v) => onMethodNameChange?.(block.id, v),
          noMethodNotice ? (
            <option value="method" disabled>{noMethodNotice}</option>
          ) : (
            <>
              <option value="method" hidden disabled style={{ display: 'none' }}>method</option>
              {filteredCategories.map((cat) => (
                <optgroup key={cat.category} label={cat.category}>
                  {cat.methods.map((m) => (
                    <option key={m.name} value={m.name} title={m.label}>
                      {m.name}
                    </option>
                  ))}
                </optgroup>
              ))}
            </>
          )
        )}
        <span>(</span>
        <BlockTraceInput
          value={block.content || ''}
          targetValue={block.targetContent}
          onChange={(val) => onContentChange(val, block.id, parentBlockId, cIdx, branchId)}
          height={isSlotArg ? '20px' : '24px'}
          padding={isSlotArg ? '0 5px' : '1px 6px'}
          borderRadius={isSlotArg ? '5px' : '6px'}
          minWidthPx={isSlotArg ? 20 : 22}
          fontSize={isSlotArg ? '0.82rem' : '0.88rem'}
        />
        <span>)</span>
      </>
    );
  };

  // ==========================================================================
  // Statement / reporter body (print, input, len, variable, list, comment ...)
  // ==========================================================================
  const renderStatementBody = () => {
    if (type === 'print' && (block.hasSep || block.hasEnd)) {
      return (
        <>
          <span>print(</span>
          {renderArgSlot('print')}
          {block.hasSep && (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '2px', marginLeft: '-2px' }}>
              <span>, sep=</span>
              <BlockTraceInput
                value={block.sepVal ?? ''}
                targetValue={block.targetSepVal}
                onChange={(val) => onPrintOptionChange?.(block.id, 'sep', val)}
                fontSize="0.88rem"
              />
            </span>
          )}
          {block.hasEnd && (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '2px', marginLeft: '-2px' }}>
              <span>, end=</span>
              <BlockTraceInput
                value={block.endVal ?? ''}
                targetValue={block.targetEndVal}
                onChange={(val) => onPrintOptionChange?.(block.id, 'end', val)}
                fontSize="0.88rem"
              />
            </span>
          )}
          <span>)</span>
        </>
      );
    }

    if (['print', 'input', 'open', 'range', 'map', 'sorted'].includes(type)) {
      return (
        <>
          <span>{type}(</span>
          {renderArgSlot(type)}
          <span>)</span>
        </>
      );
    }

    const changeType = (v: string) => onBlockTypeChange?.(block.id, v as BlockType);

    if (['type', 'int', 'float', 'str', 'bool', 'isinstance', 'ord', 'chr'].includes(type)) {
      return (
        <>
          {renderSelectPill(type, type, changeType, (
            <>
              <option value="type">type</option>
              <option value="int">int</option>
              <option value="float">float</option>
              <option value="str">str</option>
              <option value="bool">bool</option>
              <option value="isinstance">isinstance</option>
              <option value="ord">ord</option>
              <option value="chr">chr</option>
            </>
          ))}
          <span>(</span>
          {renderArgSlot(type)}
          <span>)</span>
        </>
      );
    }

    if (['math', 'len', 'round', 'abs', 'sum', 'min', 'max'].includes(type)) {
      return (
        <>
          {renderSelectPill(type, type, changeType, (
            <>
              <option value="math" hidden disabled style={{ display: 'none' }}>math</option>
              <option value="len">len</option>
              <option value="round">round</option>
              <option value="abs">abs</option>
              <option value="sum">sum</option>
              <option value="min">min</option>
              <option value="max">max</option>
            </>
          ))}
          <span>(</span>
          {renderArgSlot(type)}
          <span>)</span>
        </>
      );
    }

    if (['iter', 'enumerate', 'zip', 'all', 'any', 'reversed'].includes(type)) {
      return (
        <>
          {renderSelectPill(type, type, changeType, (
            <>
              <option value="iter">iter</option>
              <option value="enumerate">enumerate</option>
              <option value="zip">zip</option>
              <option value="all">all</option>
              <option value="any">any</option>
              <option value="reversed">reversed</option>
            </>
          ))}
          <span>(</span>
          {renderArgSlot(type)}
          <span>)</span>
        </>
      );
    }

    if (type === 'call') {
      return (
        <>
          <span style={{ fontWeight: 900 }}>{block.varName || block.targetVarName || 'my_func'}</span>
          <span>(</span>
          {renderArgSlot('call')}
          <span>)</span>
        </>
      );
    }

    if (type === 'variable') {
      const showAssign = !(
        isSlotArg ||
        block.isVarRef ||
        (Boolean(block.attachedMethodId) &&
          !(block.content || '').trim() &&
          !block.targetContent &&
          !block.argBlock &&
          (!block.assignOp || block.assignOp === '='))
      );
      const hasIndexSlot = block.indexExpr !== undefined || block.targetIndexExpr !== undefined;
      return (
        <>
          <span style={{ fontWeight: 900 }}>{block.varName || block.targetVarName || 'x'}</span>
          {hasIndexSlot && (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '2px', marginLeft: '-2px' }}>
              <span style={{ fontWeight: 900 }}>[</span>
              <BlockTraceInput
                value={block.indexExpr ?? ''}
                targetValue={block.targetIndexExpr}
                onChange={(val) => onIndexExprChange?.(val, block.id, parentBlockId, cIdx, branchId)}
                minChars={1}
                minWidthPx={0}
                padding="1px 5px"
                fontSize="0.86rem"
                borderRadius="5px"
              />
              <span style={{ fontWeight: 900 }}>]</span>
            </span>
          )}
          {showAssign && (
            <>
              <div
                onMouseDown={(e) => e.stopPropagation()}
                onPointerDown={(e) => e.stopPropagation()}
                title="클릭하여 대입 연산자 선택 (=, +=, -=, *=, /=, //=, %=, **=)"
                style={{
                  position: 'relative',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  height: '24px',
                  padding: '0 7px',
                  borderRadius: '5px',
                  background: 'rgba(0, 0, 0, 0.26)',
                  border: '1px solid rgba(255, 255, 255, 0.34)',
                  color: '#ffffff',
                  fontWeight: 800,
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.86rem',
                  cursor: 'pointer',
                  boxSizing: 'border-box',
                  userSelect: 'none',
                  lineHeight: 1,
                }}
              >
                <span>{block.assignOp || '='}</span>
                <select
                  tabIndex={-1}
                  value={block.assignOp || '='}
                  onMouseDown={(e) => e.stopPropagation()}
                  onPointerDown={(e) => e.stopPropagation()}
                  onChange={(e) => onAssignOpChange?.(block.id, e.target.value as AssignOperator)}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    opacity: 0,
                    cursor: 'pointer',
                    fontSize: '0.82rem',
                    color: '#0f172a',
                    background: '#ffffff',
                  }}
                >
                  <option value="=">=</option>
                  <option value="+=">+=</option>
                  <option value="-=">-=</option>
                  <option value="*=">*=</option>
                  <option value="/=">/=</option>
                  <option value="//=">//=</option>
                  <option value="%=">%=</option>
                  <option value="**=">**=</option>
                </select>
              </div>
              {renderArgSlot('variable', true)}
            </>
          )}
        </>
      );
    }

    if (type === 'return' || type === 'raise' || type === 'del') {
      return (
        <>
          <span>{type}</span>
          <BlockTraceInput
            value={block.content || ''}
            targetValue={block.targetContent}
            onChange={(val) => onContentChange(val, block.id, parentBlockId, cIdx, branchId)}
            fontSize="0.88rem"
          />
        </>
      );
    }

    if (type === 'html_doctype') {
      return <span>&lt;!DOCTYPE html&gt;</span>;
    }

    if (type === 'html_comment') {
      return (
        <>
          <span style={{ opacity: 0.75 }}>&lt;!--</span>
          <BlockTraceInput
            value={block.content || ''}
            targetValue={block.targetContent}
            allowAnyText={true}
            minChars={4}
            onChange={(val) => onContentChange(val, block.id, parentBlockId, cIdx, branchId)}
          />
          <span style={{ opacity: 0.75 }}>--&gt;</span>
        </>
      );
    }

    if (type === 'html_tag') {
      const tag = (block.varName || block.targetVarName || 'p').trim().toLowerCase();
      const hasAttrs = block.indexExpr !== undefined || block.targetIndexExpr !== undefined;
      const isVoid = ['br', 'hr', 'img', 'input', 'meta', 'link', 'source'].includes(tag);
      return (
        <>
          <span>&lt;</span>
          <BlockTraceInput
            value={block.varName ?? 'p'}
            targetValue={block.targetVarName}
            minChars={1}
            minWidthPx={20}
            padding="1px 5px"
            onChange={(val) => onVarNameChange?.(val, block.id, parentBlockId, cIdx, branchId)}
          />
          {hasAttrs && (
            <BlockTraceInput
              value={block.indexExpr ?? ''}
              targetValue={block.targetIndexExpr}
              minChars={4}
              onChange={(val) => onIndexExprChange?.(val, block.id, parentBlockId, cIdx, branchId)}
            />
          )}
          <span>&gt;</span>
          {!isVoid && (
            <>
              <BlockTraceInput
                value={block.content || ''}
                targetValue={block.targetContent}
                allowAnyText={true}
                minChars={3}
                onChange={(val) => onContentChange(val, block.id, parentBlockId, cIdx, branchId)}
              />
              <span>&lt;/{tag}&gt;</span>
            </>
          )}
        </>
      );
    }

    if (type === 'css_comment') {
      return (
        <>
          <span style={{ opacity: 0.75 }}>/*</span>
          <BlockTraceInput
            value={block.content || ''}
            targetValue={block.targetContent}
            allowAnyText={true}
            minChars={4}
            onChange={(val) => onContentChange(val, block.id, parentBlockId, cIdx, branchId)}
          />
          <span style={{ opacity: 0.75 }}>*/</span>
        </>
      );
    }

    if (type === 'css_decl') {
      return (
        <>
          <BlockTraceInput
            value={block.varName ?? ''}
            targetValue={block.targetVarName}
            minChars={4}
            onChange={(val) => onVarNameChange?.(val, block.id, parentBlockId, cIdx, branchId)}
          />
          <span>:</span>
          <BlockTraceInput
            value={block.content || ''}
            targetValue={block.targetContent}
            allowAnyText={true}
            minChars={3}
            onChange={(val) => onContentChange(val, block.id, parentBlockId, cIdx, branchId)}
          />
          <span>;</span>
        </>
      );
    }

    if (type === 'js_comment') {
      return (
        <>
          <span style={{ color: '#4ade80', fontWeight: 900, fontStyle: 'italic' }}>//</span>
          <BlockTraceInput
            value={block.content || ''}
            targetValue={block.targetContent}
            allowAnyText={true}
            minChars={4}
            onChange={(val) => onContentChange(val, block.id, parentBlockId, cIdx, branchId)}
          />
        </>
      );
    }

    if (type === 'js_log') {
      return (
        <>
          <span>console.log(</span>
          <BlockTraceInput
            value={block.content || ''}
            targetValue={block.targetContent}
            allowAnyText={true}
            minChars={3}
            onChange={(val) => onContentChange(val, block.id, parentBlockId, cIdx, branchId)}
          />
          <span>);</span>
        </>
      );
    }

    if (type === 'js_var') {
      const kind = block.methodName || 'const';
      return (
        <>
          <span style={{ opacity: 0.9, fontSize: '0.82rem' }}>{kind}</span>
          <BlockTraceInput
            value={block.varName ?? 'x'}
            targetValue={block.targetVarName}
            minChars={1}
            minWidthPx={24}
            onChange={(val) => onVarNameChange?.(val, block.id, parentBlockId, cIdx, branchId)}
          />
          <span>=</span>
          <BlockTraceInput
            value={block.content || ''}
            targetValue={block.targetContent}
            allowAnyText={true}
            minChars={2}
            onChange={(val) => onContentChange(val, block.id, parentBlockId, cIdx, branchId)}
          />
          <span>;</span>
        </>
      );
    }

    if (type === 'js_assign') {
      return (
        <>
          <BlockTraceInput
            value={block.varName ?? 'x'}
            targetValue={block.targetVarName}
            minChars={1}
            minWidthPx={24}
            onChange={(val) => onVarNameChange?.(val, block.id, parentBlockId, cIdx, branchId)}
          />
          <span>{block.assignOp || '='}</span>
          <BlockTraceInput
            value={block.content || ''}
            targetValue={block.targetContent}
            allowAnyText={true}
            minChars={2}
            onChange={(val) => onContentChange(val, block.id, parentBlockId, cIdx, branchId)}
          />
          <span>;</span>
        </>
      );
    }

    if (type === 'js_return') {
      return (
        <>
          <span>return</span>
          <BlockTraceInput
            value={block.content || ''}
            targetValue={block.targetContent}
            allowAnyText={true}
            minChars={2}
            onChange={(val) => onContentChange(val, block.id, parentBlockId, cIdx, branchId)}
          />
          <span>;</span>
        </>
      );
    }

    if (type === 'c_include') {
      return (
        <>
          <span>#include &lt;</span>
          <BlockTraceInput
            value={block.content || ''}
            targetValue={block.targetContent}
            allowAnyText={true}
            minChars={5}
            onChange={(val) => onContentChange(val, block.id, parentBlockId, cIdx, branchId)}
          />
          <span>&gt;</span>
        </>
      );
    }

    if (type === 'c_comment') {
      return (
        <>
          <span style={{ color: '#4ade80', fontWeight: 900, fontStyle: 'italic' }}>//</span>
          <BlockTraceInput
            value={block.content || ''}
            targetValue={block.targetContent}
            allowAnyText={true}
            minChars={4}
            onChange={(val) => onContentChange(val, block.id, parentBlockId, cIdx, branchId)}
          />
        </>
      );
    }

    if (type === 'c_printf' || type === 'c_scanf') {
      const fn = type === 'c_printf' ? 'printf' : 'scanf';
      return (
        <>
          <span>{fn}(</span>
          <BlockTraceInput
            value={block.content || ''}
            targetValue={block.targetContent}
            allowAnyText={true}
            minChars={4}
            onChange={(val) => onContentChange(val, block.id, parentBlockId, cIdx, branchId)}
          />
          <span>);</span>
        </>
      );
    }

    if (type === 'c_var') {
      const declType = block.methodName || 'int';
      const hasInit = block.content !== undefined || block.targetContent !== undefined;
      return (
        <>
          <span style={{ opacity: 0.9, fontSize: '0.82rem' }}>{declType}</span>
          <BlockTraceInput
            value={block.varName ?? 'x'}
            targetValue={block.targetVarName}
            minChars={1}
            minWidthPx={24}
            onChange={(val) => onVarNameChange?.(val, block.id, parentBlockId, cIdx, branchId)}
          />
          {hasInit && (
            <>
              <span>=</span>
              <BlockTraceInput
                value={block.content || ''}
                targetValue={block.targetContent}
                allowAnyText={true}
                minChars={2}
                onChange={(val) => onContentChange(val, block.id, parentBlockId, cIdx, branchId)}
              />
            </>
          )}
          <span>;</span>
        </>
      );
    }

    if (type === 'c_assign') {
      return (
        <>
          <BlockTraceInput
            value={block.varName ?? 'x'}
            targetValue={block.targetVarName}
            minChars={1}
            minWidthPx={24}
            onChange={(val) => onVarNameChange?.(val, block.id, parentBlockId, cIdx, branchId)}
          />
          <span>{block.assignOp || '='}</span>
          <BlockTraceInput
            value={block.content || ''}
            targetValue={block.targetContent}
            allowAnyText={true}
            minChars={2}
            onChange={(val) => onContentChange(val, block.id, parentBlockId, cIdx, branchId)}
          />
          <span>;</span>
        </>
      );
    }

    if (type === 'c_return') {
      const hasExpr = block.content !== undefined || block.targetContent !== undefined;
      return (
        <>
          <span>return</span>
          {hasExpr && (
            <BlockTraceInput
              value={block.content || ''}
              targetValue={block.targetContent}
              allowAnyText={true}
              minChars={1}
              minWidthPx={22}
              onChange={(val) => onContentChange(val, block.id, parentBlockId, cIdx, branchId)}
            />
          )}
          <span>;</span>
        </>
      );
    }

    if (type === 'js_stmt' || type === 'html_text' || type === 'css_stmt' || type === 'c_stmt') {
      return (
        <BlockTraceInput
          value={block.content || ''}
          targetValue={block.targetContent}
          allowAnyText={true}
          minChars={6}
          onChange={(val) => onContentChange(val, block.id, parentBlockId, cIdx, branchId)}
        />
      );
    }

    if (type === 'comment') {
      return (
        <>
          <span style={{ color: '#4ade80', fontWeight: 900, marginRight: '3px', fontStyle: 'italic', fontSize: '0.85rem' }}>#</span>
          <BlockTraceInput
            value={block.content || ''}
            targetValue={block.targetContent}
            allowAnyText={true}
            minChars={4}
            minWidthPx={90}
            background="#0f172a"
            color="#86efac"
            ghostColor="rgba(134, 239, 172, 0.38)"
            border="1px solid rgba(74, 222, 128, 0.35)"
            fontWeight={600}
            fontStyle="italic"
            fontSize="0.88rem"
            padding="1px 6px"
            onChange={(val) => onContentChange(val, block.id, parentBlockId, cIdx, branchId)}
          />
        </>
      );
    }

    if (type === 'break' || type === 'continue' || type === 'pass') {
      return <span>{type}</span>;
    }

    if ((type === 'list' || type === 'tuple' || type === 'set' || type === 'dict') && block.isVarRef) {
      return <span style={{ fontWeight: 900 }}>{block.varName || block.targetVarName || 'x'}</span>;
    }

    // Collections (list / tuple / set / dict) and any other value block
    const nameLabel = (block.varName !== undefined || block.targetVarName !== undefined) && (
      <>
        <span style={{ fontWeight: 900 }}>{block.varName || block.targetVarName}</span>
        <span>=</span>
      </>
    );

    if (type === 'dict') {
      return (
        <>
          {nameLabel}
          <span>&#123;</span>
          {block.dictPairs && block.dictPairs.length > 0 ? (
            <>
              {block.dictPairs.map((pair, idx) => (
                <div key={idx} style={{ display: 'inline-flex', alignItems: 'center', gap: '2px' }}>
                  {idx > 0 && <span style={{ fontWeight: 800, marginRight: '2px' }}>,</span>}
                  <BlockTraceInput
                    value={pair.key}
                    targetValue={block.targetDictPairs?.[idx]?.key}
                    onChange={(val) => onDictKeyChange?.(block.id, idx, val)}
                    borderRadius="5px"
                  />
                  <span>:</span>
                  <BlockTraceInput
                    value={pair.value}
                    targetValue={block.targetDictPairs?.[idx]?.value}
                    onChange={(val) => onDictValChange?.(block.id, idx, val)}
                    borderRadius="5px"
                  />
                  {block.dictPairs && block.dictPairs.length > 1 && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onRemoveDictPair?.(block.id, idx);
                      }}
                      title="쌍 제거"
                      style={deleteButtonStyle}
                    >
                      ×
                    </button>
                  )}
                </div>
              ))}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onAddDictPair?.(block.id);
                }}
                title="키:값 추가"
                style={addButtonStyle}
              >
                +
              </button>
            </>
          ) : (
            <BlockTraceInput
              value={block.content || ''}
              targetValue={block.targetContent}
              onChange={(val) => onContentChange(val, block.id, parentBlockId, cIdx, branchId)}
              fontSize="0.88rem"
            />
          )}
          <span>&#125;</span>
        </>
      );
    }

    const open = type === 'list' ? '[' : type === 'tuple' ? '(' : type === 'set' ? '{' : '';
    const close = type === 'list' ? ']' : type === 'tuple' ? ')' : type === 'set' ? '}' : '';

    if ((type === 'list' || type === 'tuple' || type === 'set') && block.items && block.items.length > 0) {
      return (
        <>
          {nameLabel}
          <span>{open}</span>
          {block.items.map((it, idx) => (
            <div key={idx} style={{ display: 'inline-flex', alignItems: 'center', gap: '2px' }}>
              {idx > 0 && <span style={{ fontWeight: 800, marginRight: '2px' }}>,</span>}
              <span
                style={{
                  position: 'relative',
                  display: 'inline-flex',
                  alignItems: 'center',
                  marginRight: block.items && block.items.length > 1 ? '4px' : undefined,
                }}
              >
                <BlockTraceInput
                  value={it}
                  targetValue={block.targetItems?.[idx]}
                  onChange={(val) => onItemChange?.(block.id, idx, val)}
                />
                {block.items && block.items.length > 1 && (
                  <button
                    onMouseDown={(e) => e.stopPropagation()}
                    onPointerDown={(e) => e.stopPropagation()}
                    onClick={(e) => {
                      e.stopPropagation();
                      onRemoveItem?.(block.id, idx);
                    }}
                    title="항목 제거"
                    style={{
                      ...deleteButtonStyle,
                      position: 'absolute',
                      top: '-5px',
                      right: '-5px',
                      zIndex: 5,
                      background: 'rgba(15, 23, 42, 0.85)',
                      border: '1px solid rgba(255, 255, 255, 0.45)',
                      lineHeight: 1,
                    }}
                  >
                    ×
                  </button>
                )}
              </span>
            </div>
          ))}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onAddItem?.(block.id);
            }}
            title="값 추가"
            style={addButtonStyle}
          >
            +
          </button>
          <span>{close}</span>
        </>
      );
    }

    return (
      <>
        {nameLabel}
        <span>{open}</span>
        <BlockTraceInput
          value={block.content || ''}
          targetValue={block.targetContent}
          onChange={(val) => onContentChange(val, block.id, parentBlockId, cIdx, branchId)}
          fontSize="0.88rem"
        />
        <span>{close}</span>
      </>
    );
  };

  // ==========================================================================
  // Layout per block kind (the outline itself is drawn by BlockOutline)
  // ==========================================================================
  let layoutStyle: React.CSSProperties;
  let body: React.ReactNode;

  if (type === 'start') {
    layoutStyle = {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '8px',
      minHeight: '40px',
      padding: '6px 14px 6px 12px',
      fontFamily: 'var(--font-sans)',
      fontSize: '0.82rem',
    };
    body = (
      <>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '20px',
            height: '20px',
            borderRadius: '50%',
            background: '#ffffff',
            color: '#15803d',
          }}
        >
          <Play size={11} fill="#15803d" style={{ marginLeft: '1px' }} />
        </div>
        <span style={{ fontWeight: 800, letterSpacing: '-0.3px', fontSize: '0.85rem' }}>실행</span>
        <span
          style={{
            fontSize: '0.68rem',
            padding: '1px 6px',
            borderRadius: '4px',
            background: 'rgba(255, 255, 255, 0.2)',
            fontWeight: 700,
          }}
        >
          Start
        </span>
      </>
    );
  } else if (isCBlock) {
    layoutStyle = {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'stretch',
      width: 'max-content',
      minWidth: '110px',
      fontSize: '0.90rem',
    };
    body = (
      <>
        {isBranchBlock ? (
          branches.map((branch, brIdx) => (
            <React.Fragment key={branch.id}>
              <div data-sec="arm" style={armStyle}>
                {renderBranchArm(branch, brIdx)}
              </div>
              {renderMouth(branch.innerBlocks || [], branch.id, `mouth-${block.id}-${branch.id}`)}
            </React.Fragment>
          ))
        ) : (
          <>
            <div data-sec="arm" style={{ ...armStyle, gap: type === 'for_range' ? '3px' : '4px' }}>
              {renderCHeader()}
            </div>
            {renderMouth(block.innerBlocks || [], undefined, `mouth-${block.id}`)}
          </>
        )}
        <div data-sec="arm" style={{ height: `${G.CLOSING_ARM_HEIGHT}px`, display: 'flex', alignItems: 'center', padding: '0 10px', fontSize: '0.82rem', opacity: 0.9 }}>
          {type === 'html_container'
            ? `</${block.varName || block.targetVarName || 'div'}>`
            : type === 'css_rule' ||
                type === 'js_if' ||
                type === 'js_for' ||
                type === 'js_while' ||
                type === 'js_func' ||
                type === 'c_main' ||
                type === 'c_if' ||
                type === 'c_for' ||
                type === 'c_while' ||
                type === 'c_func'
              ? '}'
              : null}
        </div>
      </>
    );
  } else if (type === 'method') {
    layoutStyle = {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '5px',
      minWidth: '52px',
      minHeight: `${isSlotArg ? G.SLOT_HEIGHT : G.STATEMENT_HEIGHT}px`,
      padding: '0 10px 0 12px',
      fontSize: isSlotArg ? '0.84rem' : '0.90rem',
    };
    body = renderMethodBody();
  } else {
    layoutStyle = {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: isSlotArg ? '2px' : '5px',
      minWidth: `${isSlotArg ? G.MIN_SLOT_WIDTH : G.MIN_STATEMENT_WIDTH}px`,
      minHeight: `${isSlotArg ? G.SLOT_HEIGHT : G.STATEMENT_HEIGHT}px`,
      padding: isSlotArg ? '2px 6px' : '0 14px',
      fontSize: isSlotArg ? '0.82rem' : '0.90rem',
      whiteSpace: 'nowrap',
    };
    body = renderStatementBody();
  }

  return (
    <div
      ref={rootRef}
      id={`block-${block.id}`}
      className="blk"
      data-sb={!isToolbox && isStackLevel ? block.id : undefined}
      data-head={!isToolbox && isStackLevel && isHead ? type : undefined}
      data-in={!isToolbox && isNested ? parentBlockId : undefined}
      data-br={!isToolbox && isNested ? branchId ?? '' : undefined}
      data-ix={!isToolbox && isNested ? cIdx : undefined}
      data-mh={!isToolbox && METHOD_HOST_TYPES.has(type) ? block.id : undefined}
      onPointerDown={handlePointerDown}
      onContextMenu={handleContextMenu}
      style={{
        ['--blk-bg' as string]: theme.bg, // plain-box fallback until the outline is measured
        position: 'relative',
        isolation: 'isolate',
        boxSizing: 'border-box',
        flexShrink: 0,
        color: '#ffffff',
        fontWeight: 800,
        fontFamily: 'var(--font-mono)',
        userSelect: 'none',
        cursor: 'grab',
        touchAction: isToolbox ? undefined : 'none',
        ...layoutStyle,
        ...debugStyle,
      }}
    >
      <BlockOutline pathRef={pathRef} fill={theme.bg} stroke={theme.border} />
      {body}
    </div>
  );
};
