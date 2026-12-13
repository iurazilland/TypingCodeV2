import type { DomSimEvent, PracticeQuestion } from './practiceTypes';

const ORIG_ARRAY_JOIN = Array.prototype.join;
const ORIG_ARRAY_FROM = Array.from;
const ORIG_ARRAY_IS_ARRAY = Array.isArray;
const ORIG_STRING_TRIM = String.prototype.trim;
const ORIG_STRING_SPLIT = String.prototype.split as unknown as (this: string, sep: string) => string[];
const ORIG_DEFINE_PROP = Object.defineProperty;
const ORIG_OWN_KEYS = Reflect.ownKeys;
const ORIG_GET_DESCS = Object.getOwnPropertyDescriptors;
const ORIG_HAS_OWN = Object.prototype.hasOwnProperty;
const ORIG_OBJECT_KEYS = Object.keys;
const ORIG_OBJECT_ENTRIES = Object.entries;
const ORIG_JSON_STRINGIFY = JSON.stringify;
const ORIG_DATE_NOW = Date.now;
const ORIG_FN_CALL = Function.prototype.call;
const ORIG_WS_HAS = WeakSet.prototype.has;
const ORIG_WS_ADD = WeakSet.prototype.add;
const ORIG_WS_DEL = WeakSet.prototype.delete;

export interface JsExecResult {
  success: boolean;
  stdout: string;
  stderr: string;
  domSnapshot?: string;
  storageSnapshot?: Record<string, string>;
  errorTitle?: string;
  errorMessage?: string;
}

export interface JsExecOptions {
  domEvents?: DomSimEvent[];
  initialStorage?: Record<string, string>;
}

class MockClassList {
  private el: MockElement;
  constructor(el: MockElement) {
    this.el = el;
  }
  private getSet(): Set<string> {
    return new Set((this.el.className || '').split(/\s+/).filter(Boolean));
  }
  private commit(set: Set<string>) {
    this.el.className = Array.from(set).join(' ');
  }
  add(...tokens: string[]) {
    const s = this.getSet();
    tokens.forEach((t) => s.add(t));
    this.commit(s);
  }
  remove(...tokens: string[]) {
    const s = this.getSet();
    tokens.forEach((t) => s.delete(t));
    this.commit(s);
  }
  toggle(token: string, force?: boolean): boolean {
    const s = this.getSet();
    const shouldAdd = force !== undefined ? force : !s.has(token);
    if (shouldAdd) s.add(token);
    else s.delete(token);
    this.commit(s);
    return shouldAdd;
  }
  contains(token: string): boolean {
    return this.getSet().has(token);
  }
}

interface MockEvent {
  target: MockElement;
  currentTarget: MockElement | object;
  type: string;
  preventDefault: () => void;
  stopPropagation: () => void;
  stopImmediatePropagation: () => void;
  readonly defaultPrevented: boolean;
  [key: string]: unknown;
}

type MockEventListener = (evt: MockEvent) => void;
interface ListenerEntry {
  fn: MockEventListener;
  once: boolean;
}

class MockElement {
  tagName: string;
  id: string;
  className: string;
  attributes: Record<string, string>;
  style: Record<string, string>;
  private childNodes: Array<MockElement | string> = [];
  children: MockElement[] = [];
  parentNode: MockElement | null = null;
  listeners: Record<string, ListenerEntry[]> = {};
  _docListeners?: Record<string, ListenerEntry[]>;
  _ownerDoc?: object;
  _onUncaught?: (err: unknown) => void;
  private _value = '';
  private _hasExplicitValue = false;
  private _text = '';

  classList: MockClassList;

  constructor(tagName: string, attrs: Record<string, string> = {}, text = '') {
    this.tagName = tagName.toUpperCase();
    this.id = attrs.id || '';
    this.className = attrs.class || '';
    this.attributes = { ...attrs };
    this.style = this._initStyleObj();
    if (attrs.style) {
      this._applyStyleAttr(attrs.style);
    }
    this._text = text;
    if (text) this.childNodes.push(text);
    this._value = attrs.value ?? '';
    this._hasExplicitValue = 'value' in attrs;
    this.classList = new MockClassList(this);
  }

  get value(): string {
    if (this.tagName === 'TEXTAREA' && !this._hasExplicitValue) {
      return this.textContent;
    }
    if (this.tagName === 'SELECT' && !this._hasExplicitValue) {
      const opts = flattenElements(this).filter((el) => el.tagName === 'OPTION');
      const selOpt = opts.find((o) => 'selected' in o.attributes) ?? opts[0];
      return selOpt ? (selOpt.attributes.value ?? selOpt.textContent) : '';
    }
    return this._value;
  }

  set value(val: string) {
    const str = String(val ?? '');
    this._value = str;
    this._hasExplicitValue = true;
    if (this.tagName === 'SELECT') {
      const opts = flattenElements(this).filter((el) => el.tagName === 'OPTION');
      for (const o of opts) {
        const optVal = o.attributes.value ?? o.textContent;
        if (optVal === str) o.attributes.selected = '';
        else delete o.attributes.selected;
      }
    }
  }

  private _initStyleObj(): Record<string, string> {
    const obj: Record<string, string> = {};
    const toCamel = (prop: string) => String(prop || '').trim().replace(/-([a-z])/g, (_, c) => c.toUpperCase());
    Object.defineProperties(obj, {
      setProperty: {
        value: (prop: string, val: string) => { obj[toCamel(prop)] = String(val ?? ''); },
        enumerable: false,
        configurable: true,
      },
      getPropertyValue: {
        value: (prop: string) => obj[toCamel(prop)] ?? '',
        enumerable: false,
        configurable: true,
      },
      removeProperty: {
        value: (prop: string) => {
          const k = toCamel(prop);
          const prev = obj[k] ?? '';
          delete obj[k];
          return prev;
        },
        enumerable: false,
        configurable: true,
      },
      cssText: {
        get: () => this._serializeStyle(),
        set: (v: string) => { this._applyStyleAttr(String(v ?? '')); },
        enumerable: false,
        configurable: true,
      },
    });
    return obj;
  }

  private _clearStyleInPlace() {
    for (const k of ORIG_OBJECT_KEYS(this.style)) {
      delete this.style[k];
    }
  }

  private _applyStyleAttr(raw: string) {
    this._clearStyleInPlace();
    for (const part of String(raw || '').split(';')) {
      const colon = part.indexOf(':');
      if (colon === -1) continue;
      const k = part.slice(0, colon).trim().replace(/-([a-z])/g, (_, c) => c.toUpperCase());
      const v = part.slice(colon + 1).trim();
      if (k) this.style[k] = v;
    }
  }

  private _serializeStyle(): string {
    const entries = ORIG_OBJECT_ENTRIES(this.style).filter(([, v]) => v !== '' && v !== undefined && v !== null);
    if (entries.length === 0) return '';
    return entries
      .map(([k, v]) => `${k.replace(/[A-Z]/g, (m) => '-' + m.toLowerCase())}: ${v}`)
      .join('; ');
  }

  private _syncBoolAttr(name: string, val: boolean) {
    if (val) this.attributes[name] = '';
    else delete this.attributes[name];
  }

  get checked(): boolean {
    return 'checked' in this.attributes;
  }
  set checked(val: boolean) {
    this._syncBoolAttr('checked', Boolean(val));
  }

  get disabled(): boolean {
    return 'disabled' in this.attributes;
  }
  set disabled(val: boolean) {
    this._syncBoolAttr('disabled', Boolean(val));
  }

  get hidden(): boolean {
    return 'hidden' in this.attributes;
  }
  set hidden(val: boolean) {
    this._syncBoolAttr('hidden', Boolean(val));
  }

  get href(): string {
    return this.attributes.href ?? '';
  }
  set href(val: string) {
    this.setAttribute('href', String(val ?? ''));
  }

  get src(): string {
    return this.attributes.src ?? '';
  }
  set src(val: string) {
    this.setAttribute('src', String(val ?? ''));
  }

  get type(): string {
    return this.attributes.type ?? '';
  }
  set type(val: string) {
    this.setAttribute('type', String(val ?? ''));
  }

  get name(): string {
    return this.attributes.name ?? '';
  }
  set name(val: string) {
    this.setAttribute('name', String(val ?? ''));
  }

  get dataset(): Record<string, string | undefined> {
    const toAttr = (prop: string) =>
      'data-' + prop.replace(/[A-Z]/g, (m) => '-' + m.toLowerCase());
    return new Proxy({} as Record<string, string | undefined>, {
      get: (_t, prop) => (typeof prop === 'string' ? this.attributes[toAttr(prop)] : undefined),
      set: (_t, prop, val) => {
        if (typeof prop !== 'string') return false;
        this.attributes[toAttr(prop)] = String(val);
        return true;
      },
      deleteProperty: (_t, prop) => {
        if (typeof prop !== 'string') return false;
        delete this.attributes[toAttr(prop)];
        return true;
      },
      has: (_t, prop) => typeof prop === 'string' && toAttr(prop) in this.attributes,
      ownKeys: () =>
        Object.keys(this.attributes)
          .filter((k) => k.startsWith('data-'))
          .map((k) => k.slice(5).replace(/-([a-z])/g, (_, c) => c.toUpperCase())),
      getOwnPropertyDescriptor: (_t, prop) => {
        if (typeof prop !== 'string') return undefined;
        const attr = toAttr(prop);
        if (!(attr in this.attributes)) return undefined;
        return { enumerable: true, configurable: true, value: this.attributes[attr] };
      },
    });
  }

  get parentElement(): MockElement | null {
    return this.parentNode;
  }

  get firstElementChild(): MockElement | null {
    return this.children[0] ?? null;
  }

  get lastElementChild(): MockElement | null {
    return this.children[this.children.length - 1] ?? null;
  }

  get nextElementSibling(): MockElement | null {
    if (!this.parentNode) return null;
    const idx = this.parentNode.children.indexOf(this);
    return idx !== -1 && idx + 1 < this.parentNode.children.length ? this.parentNode.children[idx + 1] : null;
  }

  get previousElementSibling(): MockElement | null {
    if (!this.parentNode) return null;
    const idx = this.parentNode.children.indexOf(this);
    return idx > 0 ? this.parentNode.children[idx - 1] : null;
  }

  get textContent(): string {
    if (this.childNodes.length === 0) return this._text;
    return this.childNodes.map((n) => (typeof n === 'string' ? n : n.textContent)).join('');
  }

  set textContent(val: string) {
    for (const c of [...this.children]) c.parentNode = null;
    this.children = [];
    this.childNodes = [];
    this._text = String(val ?? '');
    if (this._text) this.childNodes.push(this._text);
  }

  get innerText(): string {
    return this.textContent.replace(/\s+/g, ' ').trim();
  }

  set innerText(val: string) {
    this.textContent = val;
  }

  get innerHTML(): string {
    if (this.childNodes.length === 0) return escapeHtmlText(this._text);
    return this.childNodes.map((n) => (typeof n === 'string' ? escapeHtmlText(n) : n.outerHTML)).join('');
  }

  set innerHTML(val: string) {
    for (const c of [...this.children]) c.parentNode = null;
    this.children = [];
    this.childNodes = [];
    this._text = '';
    const parsed = parseSimpleHtmlTree(String(val ?? ''));
    for (const node of parsed.getRawChildNodes()) {
      if (typeof node === 'string') {
        this.childNodes.push(node);
      } else {
        this.appendChild(node);
      }
    }
  }

  appendRawText(txt: string) {
    if (!txt) return;
    this.childNodes.push(txt);
    if (this.children.length === 0) {
      this._text += txt;
    }
  }

  getRawChildNodes(): Array<MockElement | string> {
    return [...this.childNodes];
  }

  get outerHTML(): string {
    const tag = this.tagName.toLowerCase();
    const attrs: string[] = [];
    if (this.id) attrs.push(`id="${escapeHtmlAttr(this.id)}"`);
    if (this.className) attrs.push(`class="${escapeHtmlAttr(this.className)}"`);
    const styleStr = this._serializeStyle();
    if (styleStr) attrs.push(`style="${escapeHtmlAttr(styleStr)}"`);
    for (const [k, v] of Object.entries(this.attributes)) {
      if (k !== 'id' && k !== 'class' && k !== 'style') attrs.push(`${k}="${escapeHtmlAttr(v)}"`);
    }
    const attrStr = attrs.length ? ' ' + attrs.join(' ') : '';
    if (MOCK_VOID_TAGS.has(tag)) return `<${tag}${attrStr}>`;
    return `<${tag}${attrStr}>${this.innerHTML}</${tag}>`;
  }

  removeChild(child: MockElement): MockElement {
    const cIdx = this.children.indexOf(child);
    const nIdx = this.childNodes.indexOf(child);
    if (cIdx === -1 && nIdx === -1) {
      throw new Error("NotFoundError: Failed to execute 'removeChild' on 'MockElement': The node to be removed is not a child of this node.");
    }
    if (cIdx !== -1) this.children.splice(cIdx, 1);
    if (nIdx !== -1) this.childNodes.splice(nIdx, 1);
    if (child.parentNode === this) child.parentNode = null;
    return child;
  }

  remove() {
    if (this.parentNode) {
      this.parentNode.removeChild(this);
    }
  }

  appendChild<T extends MockElement | { nodeType: 3; data: string }>(child: T): T {
    if ('nodeType' in child && child.nodeType === 3) {
      this.appendRawText(child.data);
      return child;
    }
    const el = child as MockElement;
    if (el.parentNode) {
      el.parentNode.removeChild(el);
    }
    el.parentNode = this;
    this.children.push(el);
    this.childNodes.push(el);
    return child;
  }

  append(...nodes: Array<MockElement | string | { nodeType: 3; data: string }>) {
    for (const node of nodes) {
      if (typeof node === 'string') {
        this.appendRawText(node);
      } else if ('nodeType' in node && node.nodeType === 3) {
        this.appendRawText(node.data);
      } else {
        this.appendChild(node as MockElement);
      }
    }
  }

  prepend(...nodes: Array<MockElement | string | { nodeType: 3; data: string }>) {
    let idx = 0;
    let elIdx = 0;
    for (const node of nodes) {
      if (typeof node === 'string' || ('nodeType' in node && node.nodeType === 3)) {
        const txt = typeof node === 'string' ? node : node.data;
        if (!txt) continue;
        this.childNodes.splice(idx++, 0, txt);
        if (this.children.length === 0) this._text = txt + this._text;
      } else {
        const el = node as MockElement;
        if (el.parentNode) el.parentNode.removeChild(el);
        el.parentNode = this;
        this.children.splice(elIdx++, 0, el);
        this.childNodes.splice(idx++, 0, el);
      }
    }
  }

  replaceChildren(...nodes: Array<MockElement | string | { nodeType: 3; data: string }>) {
    for (const c of [...this.children]) c.parentNode = null;
    this.children = [];
    this.childNodes = [];
    this._text = '';
    this.append(...nodes);
  }

  insertBefore<T extends MockElement | { nodeType: 3; data: string }>(newNode: T, refNode: MockElement | null): T {
    if (!refNode) return this.appendChild(newNode);
    if ((newNode as unknown) === refNode) return newNode;
    if ('nodeType' in newNode && newNode.nodeType === 3) {
      const refNodeIdx = this.childNodes.indexOf(refNode);
      if (refNodeIdx === -1) return this.appendChild(newNode);
      this.childNodes.splice(refNodeIdx, 0, newNode.data);
      return newNode;
    }
    const el = newNode as MockElement;
    if (el.parentNode) el.parentNode.removeChild(el);
    const refNodeIdx = this.childNodes.indexOf(refNode);
    const refChildIdx = this.children.indexOf(refNode);
    if (refNodeIdx === -1) return this.appendChild(newNode);
    el.parentNode = this;
    this.childNodes.splice(refNodeIdx, 0, el);
    this.children.splice(refChildIdx === -1 ? this.children.length : refChildIdx, 0, el);
    return newNode;
  }

  matches(sel: string): boolean {
    return matchSelector(this, sel);
  }

  closest(sel: string): MockElement | null {
    let cur: MockElement | null = this;
    while (cur) {
      if (matchSelector(cur, sel)) return cur;
      cur = cur.parentNode;
    }
    return null;
  }

  contains(other: unknown): boolean {
    if (!(other instanceof MockElement)) return false;
    let cur: MockElement | null = other;
    while (cur) {
      if (cur === this) return true;
      cur = cur.parentNode;
    }
    return false;
  }

  querySelector(sel: string): MockElement | null {
    return flattenElements(this).find((el) => matchSelector(el, sel)) || null;
  }

  querySelectorAll(sel: string): MockElement[] {
    return flattenElements(this).filter((el) => matchSelector(el, sel));
  }

  getElementsByClassName(cls: string): MockElement[] {
    const needed = cls.trim().split(/\s+/).filter(Boolean);
    if (needed.length === 0) return [];
    return flattenElements(this).filter((el) => needed.every((c) => el.classList.contains(c)));
  }

  getElementsByTagName(tag: string): MockElement[] {
    const lower = tag.trim().toLowerCase();
    return flattenElements(this).filter((el) => lower === '*' || el.tagName.toLowerCase() === lower);
  }

  setAttribute(name: string, val: string) {
    const clean = name.toLowerCase();
    if (clean === 'id') this.id = String(val);
    else if (clean === 'class') this.className = String(val);
    else if (clean === 'value') { this._value = String(val); this._hasExplicitValue = true; }
    else if (clean === 'style') this._applyStyleAttr(String(val));
    this.attributes[clean] = String(val);
  }

  getAttribute(name: string): string | null {
    const clean = name.toLowerCase();
    if (clean === 'id') return this.id || null;
    if (clean === 'class') return this.className || null;
    if (clean === 'value') return this.attributes.value ?? null;
    if (clean === 'style') {
      const s = this._serializeStyle();
      return s || null;
    }
    return this.attributes[clean] ?? null;
  }

  hasAttribute(name: string): boolean {
    const clean = name.toLowerCase();
    if (clean === 'id') return Boolean(this.id) || 'id' in this.attributes;
    if (clean === 'class') return Boolean(this.className) || 'class' in this.attributes;
    if (clean === 'style') return Boolean(this._serializeStyle()) || 'style' in this.attributes;
    return clean in this.attributes;
  }

  removeAttribute(name: string) {
    const clean = name.toLowerCase();
    delete this.attributes[clean];
    if (clean === 'id') this.id = '';
    else if (clean === 'class') this.className = '';
    else if (clean === 'value') { this._value = ''; this._hasExplicitValue = false; }
    else if (clean === 'style') this._clearStyleInPlace();
  }

  toggleAttribute(name: string, force?: boolean): boolean {
    const clean = name.toLowerCase();
    const shouldAdd = force !== undefined ? Boolean(force) : !this.hasAttribute(clean);
    if (shouldAdd) this.attributes[clean] = '';
    else this.removeAttribute(clean);
    return shouldAdd;
  }

  focus() {}
  blur() {}

  before(...nodes: Array<MockElement | string | { nodeType: 3; data: string }>) {
    if (!this.parentNode) return;
    for (const node of nodes) {
      const item = typeof node === 'string' ? { nodeType: 3 as const, data: node } : node;
      this.parentNode.insertBefore(item, this);
    }
  }

  after(...nodes: Array<MockElement | string | { nodeType: 3; data: string }>) {
    const parent = this.parentNode;
    if (!parent) return;
    const prepared: Array<MockElement | string> = [];
    for (const node of nodes) {
      if (typeof node === 'string' || ('nodeType' in node && node.nodeType === 3)) {
        const txt = typeof node === 'string' ? node : node.data;
        if (txt) prepared.push(txt);
      } else {
        const el = node as MockElement;
        if (el.parentNode) el.parentNode.removeChild(el);
        prepared.push(el);
      }
    }
    let nodeIdx = parent.childNodes.indexOf(this);
    let elIdx = parent.children.indexOf(this);
    if (nodeIdx === -1) return;
    for (const item of prepared) {
      nodeIdx++;
      if (typeof item === 'string') {
        parent.childNodes.splice(nodeIdx, 0, item);
      } else {
        item.parentNode = parent;
        parent.childNodes.splice(nodeIdx, 0, item);
        elIdx++;
        parent.children.splice(elIdx, 0, item);
      }
    }
  }

  replaceWith(...nodes: Array<MockElement | string | { nodeType: 3; data: string }>) {
    if (!this.parentNode) return;
    this.before(...nodes);
    this.remove();
  }

  cloneNode(deep = false): MockElement {
    const clonedAttrs: Record<string, string> = { ...this.attributes };
    if (this.id) clonedAttrs.id = this.id;
    else delete clonedAttrs.id;
    if (this.className) clonedAttrs.class = this.className;
    else delete clonedAttrs.class;
    const styleStr = this._serializeStyle();
    if (styleStr) clonedAttrs.style = styleStr;
    else delete clonedAttrs.style;
    const copy = new MockElement(this.tagName.toLowerCase(), clonedAttrs);
    copy._value = this._value;
    copy._hasExplicitValue = this._hasExplicitValue;
    copy._onUncaught = this._onUncaught;
    if (deep) {
      for (const n of this.childNodes) {
        if (typeof n === 'string') copy.appendRawText(n);
        else copy.appendChild(n.cloneNode(true));
      }
    }
    return copy;
  }

  onclick: ((evt: MockEvent) => void) | null = null;

  addEventListener(
    eventName: string,
    fn: MockEventListener,
    options?: boolean | { once?: boolean }
  ) {
    if (typeof fn !== 'function') return;
    if (!this.listeners[eventName]) this.listeners[eventName] = [];
    if (!this.listeners[eventName].some((e) => e.fn === fn)) {
      const once = typeof options === 'object' && options !== null && Boolean(options.once);
      this.listeners[eventName].push({ fn, once });
    }
  }

  removeEventListener(eventName: string, fn: MockEventListener) {
    const list = this.listeners[eventName];
    if (!list) return;
    const idx = list.findIndex((e) => e.fn === fn);
    if (idx !== -1) list.splice(idx, 1);
  }

  dispatchEvent(
    rawEvt: ({ type: string } & Record<string, unknown>) | string,
    onUncaught?: (err: unknown) => void
  ): boolean {
    const extra = typeof rawEvt === 'string' ? {} : rawEvt;
    const eventType = typeof rawEvt === 'string' ? rawEvt : rawEvt.type;
    const shouldBubble = typeof rawEvt === 'string' ? true : (rawEvt.bubbles !== false);
    const extraFields: Record<string, unknown> = { ...extra };
    if (typeof rawEvt !== 'string') {
      if ('detail' in rawEvt) extraFields.detail = rawEvt.detail;
      if ('key' in rawEvt) extraFields.key = rawEvt.key;
      if ('value' in rawEvt) extraFields.value = rawEvt.value;
    }
    let propagationStopped = false;
    let immediateStopped = false;
    let defaultPrevented = false;
    const makeEvt = (currentTarget: MockElement | object): MockEvent => ({
      ...extraFields,
      target: this,
      currentTarget,
      type: eventType,
      get defaultPrevented() { return defaultPrevented; },
      preventDefault: () => { defaultPrevented = true; },
      stopPropagation: () => { propagationStopped = true; },
      stopImmediatePropagation: () => { propagationStopped = true; immediateStopped = true; },
    });
    let root: MockElement = this;
    let cur: MockElement | null = this;
    let foundReporter: ((err: unknown) => void) | undefined = onUncaught ?? this._onUncaught;
    if (!foundReporter) {
      let walker: MockElement | null = this;
      while (walker) {
        if (walker._onUncaught) { foundReporter = walker._onUncaught; break; }
        walker = walker.parentNode;
      }
    }
    const safeInvoke = (fn: (...a: unknown[]) => unknown, thisArg: object, arg: MockEvent) => {
      try {
        fn.call(thisArg, arg);
      } catch (err) {
        if (foundReporter) foundReporter(err);
        else throw err;
      }
    };
    while (cur && !propagationStopped) {
      root = cur;
      const evt = makeEvt(cur);
      const onHandler = (cur as unknown as Record<string, unknown>)['on' + eventType];
      if (typeof onHandler === 'function') {
        safeInvoke(onHandler as (...a: unknown[]) => unknown, cur, evt);
        if (immediateStopped) break;
      }
      const list = cur.listeners[eventType] || [];
      for (const entry of [...list]) {
        if (entry.once) {
          const i2 = list.indexOf(entry);
          if (i2 !== -1) list.splice(i2, 1);
        }
        safeInvoke(entry.fn as (...a: unknown[]) => unknown, cur, evt);
        if (immediateStopped) break;
      }
      if (!shouldBubble) break;
      cur = cur.parentNode;
    }
    if (shouldBubble && !propagationStopped && !immediateStopped && root._docListeners?.[eventType]?.length) {
      const ownerDoc = root._ownerDoc ?? root;
      const docEvt = makeEvt(ownerDoc);
      const docList = root._docListeners[eventType];
      for (const entry of [...docList]) {
        if (entry.once) {
          const i2 = docList.indexOf(entry);
          if (i2 !== -1) docList.splice(i2, 1);
        }
        safeInvoke(entry.fn as (...a: unknown[]) => unknown, ownerDoc, docEvt);
        if (immediateStopped) break;
      }
    }
    return !defaultPrevented;
  }

  click() {
    if (this.disabled) return;
    const inputType = this.tagName === 'INPUT' ? this.type.toLowerCase() : '';
    const wasCheckedSelf = this.checked;
    const prevStates: Array<{ el: MockElement; wasChecked: boolean }> = [];
    if (inputType === 'checkbox') {
      prevStates.push({ el: this, wasChecked: this.checked });
      this.checked = !this.checked;
    } else if (inputType === 'radio') {
      if (this.name) {
        const myForm = this.closest('form');
        let topRoot: MockElement = this;
        while (topRoot.parentNode) topRoot = topRoot.parentNode;
        for (const el of flattenElements(topRoot)) {
          if (
            el.tagName === 'INPUT' &&
            el.type.toLowerCase() === 'radio' &&
            el.name === this.name &&
            el.closest('form') === myForm
          ) {
            prevStates.push({ el, wasChecked: el.checked });
            el.checked = false;
          }
        }
      } else {
        prevStates.push({ el: this, wasChecked: this.checked });
      }
      this.checked = true;
    }
    const notCancelled = this.dispatchEvent({ type: 'click' });
    if (!notCancelled && (inputType === 'checkbox' || inputType === 'radio')) {
      for (const s of prevStates) s.el.checked = s.wasChecked;
      return;
    }
    if (inputType === 'checkbox' || (inputType === 'radio' && !wasCheckedSelf)) {
      this.dispatchEvent({ type: 'input' });
      this.dispatchEvent({ type: 'change' });
    }
    if (notCancelled) {
      const isSubmitBtn = this.tagName === 'BUTTON' && (!this.type || this.type.toLowerCase() === 'submit');
      const isSubmitInput = this.tagName === 'INPUT' && inputType === 'submit';
      if (isSubmitBtn || isSubmitInput) {
        this.closest('form')?.dispatchEvent({ type: 'submit' });
      }
    }
  }
}

const MOCK_VOID_TAGS = new Set([
  'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr',
]);

function escapeHtmlText(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function escapeHtmlAttr(s: string): string {
  return escapeHtmlText(s).replace(/"/g, '&quot;');
}

function decodeBasicEntities(s: string): string {
  return s
    .replace(/&nbsp;/g, '\u00a0')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&');
}

function parseSimpleHtmlTree(html: string): MockElement {
  const root = new MockElement('body', {});
  const stack: MockElement[] = [root];
  const tokenRe = /<!--[\s\S]*?-->|<![^>]*>|<\/?([A-Za-z][A-Za-z0-9-]*)([^>]*)>|([^<]+)/g;
  let m: RegExpExecArray | null;
  while ((m = tokenRe.exec(html || '')) !== null) {
    const full = m[0];
    if (full.startsWith('<!--') || full.startsWith('<!')) {
      continue;
    }
    if (m[3]) {
      stack[stack.length - 1].appendRawText(decodeBasicEntities(m[3]));
      continue;
    }
    const tag = m[1].toLowerCase();
    const attrStr = m[2] || '';
    if (full.startsWith('</')) {
      for (let s = stack.length - 1; s >= 1; s--) {
        if (stack[s].tagName.toLowerCase() === tag) {
          stack.length = s;
          break;
        }
      }
    } else {
      const attrs: Record<string, string> = {};
      const attrRe = /([A-Za-z_:][A-Za-z0-9_.:-]*)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
      let am: RegExpExecArray | null;
      while ((am = attrRe.exec(attrStr)) !== null) {
        attrs[am[1].toLowerCase()] = decodeBasicEntities(am[2] ?? am[3] ?? am[4] ?? '');
      }
      const el = new MockElement(tag, attrs);
      stack[stack.length - 1].appendChild(el);
      if (!MOCK_VOID_TAGS.has(tag) && !attrStr.trim().endsWith('/')) {
        stack.push(el);
      }
    }
  }
  return root;
}

function matchSimpleCompound(el: MockElement, compound: string): boolean {
  let rest = compound.trim();
  if (!rest) return false;

  // Extract attribute selectors like [type="text"] or [title="a b"] before scanning classes/pseudos
  const attrMatches: Array<{ name: string; val?: string }> = [];
  rest = rest.replace(/\[([A-Za-z_:][A-Za-z0-9_.:-]*)(?:=(?:"([^"]*)"|'([^']*)'|([^\]]+)))?\]/g, (_, k, q1, q2, uq) => {
    attrMatches.push({ name: k.toLowerCase(), val: q1 ?? q2 ?? uq });
    return '';
  });

  // Extract supported pseudo-classes
  const pseudos: string[] = [];
  rest = rest.replace(/:([a-zA-Z-]+)(?:\([^)]*\))?/g, (full, name: string) => {
    const low = name.toLowerCase();
    if (!['checked', 'disabled', 'first-child', 'last-child'].includes(low)) {
      throw new Error(`Unsupported selector: ${compound}`);
    }
    pseudos.push(low);
    return '';
  });

  if (/[:>+~[\]]/.test(rest)) {
    throw new Error(`Unsupported selector: ${compound}`);
  }

  let cursor = 0;
  let tagPart = '';
  while (cursor < rest.length && rest[cursor] !== '.' && rest[cursor] !== '#') {
    tagPart += rest[cursor++];
  }
  if (tagPart && tagPart !== '*') {
    if (tagPart.includes('*')) {
      throw new Error(`Unsupported selector: ${compound}`);
    }
    if (el.tagName.toLowerCase() !== tagPart.toLowerCase()) {
      return false;
    }
  }

  while (cursor < rest.length) {
    const kind = rest[cursor++];
    const start = cursor;
    while (cursor < rest.length && rest[cursor] !== '.' && rest[cursor] !== '#') cursor++;
    const ident = rest.slice(start, cursor);
    if (!ident) throw new Error(`Unsupported selector: ${compound}`);
    if (kind === '#') {
      if (el.id !== ident) return false;
    } else if (kind === '.') {
      if (!el.classList.contains(ident)) return false;
    }
  }

  for (const attr of attrMatches) {
    const actual = el.getAttribute(attr.name);
    if (actual === null) return false;
    if (attr.val !== undefined && actual !== attr.val) return false;
  }

  for (const pseudo of pseudos) {
    if (pseudo === 'checked' && !el.checked) return false;
    if (pseudo === 'disabled' && !el.disabled) return false;
    if (pseudo === 'first-child') {
      if (!el.parentNode || el.parentNode.children[0] !== el) return false;
    }
    if (pseudo === 'last-child') {
      if (!el.parentNode || el.parentNode.children[el.parentNode.children.length - 1] !== el) return false;
    }
  }
  return true;
}

function splitSelectorGroups(sel: string): string[] {
  const groups: string[] = [];
  let cur = '';
  let bracket = 0;
  let q: '"' | "'" | null = null;
  for (let i = 0; i < sel.length; i++) {
    const ch = sel[i];
    if (q) {
      cur += ch;
      if (ch === '\\' && i + 1 < sel.length) cur += sel[++i];
      else if (ch === q) q = null;
      continue;
    }
    if (ch === '"' || ch === "'") { q = ch; cur += ch; continue; }
    if (ch === '[') bracket++;
    else if (ch === ']' && bracket > 0) bracket--;
    if (ch === ',' && bracket === 0) {
      if (cur.trim()) groups.push(cur.trim());
      cur = '';
      continue;
    }
    cur += ch;
  }
  if (cur.trim()) groups.push(cur.trim());
  return groups;
}

function tokenizeCombinatorChain(group: string): Array<{ comb: ' ' | '>'; compound: string }> {
  const steps: Array<{ comb: ' ' | '>'; compound: string }> = [];
  let cur = '';
  let pendingComb: ' ' | '>' = ' ';
  let bracket = 0;
  let paren = 0;
  let q: '"' | "'" | null = null;
  for (let i = 0; i < group.length; i++) {
    const ch = group[i];
    if (q) {
      cur += ch;
      if (ch === '\\' && i + 1 < group.length) cur += group[++i];
      else if (ch === q) q = null;
      continue;
    }
    if (ch === '"' || ch === "'") { q = ch; cur += ch; continue; }
    if (ch === '[') { bracket++; cur += ch; continue; }
    if (ch === ']' && bracket > 0) { bracket--; cur += ch; continue; }
    if (ch === '(') { paren++; cur += ch; continue; }
    if (ch === ')' && paren > 0) { paren--; cur += ch; continue; }
    if (bracket === 0 && paren === 0) {
      if (ch === '+' || ch === '~') {
        throw new Error(`Unsupported selector combinator: ${group}`);
      }
      if (ch === '>') {
        if (cur.trim()) {
          steps.push({ comb: pendingComb, compound: cur.trim() });
          cur = '';
        }
        pendingComb = '>';
        continue;
      }
      if (/\s/.test(ch)) {
        if (cur.trim()) {
          steps.push({ comb: pendingComb, compound: cur.trim() });
          cur = '';
          pendingComb = ' ';
        }
        continue;
      }
    }
    cur += ch;
  }
  if (cur.trim()) steps.push({ comb: pendingComb, compound: cur.trim() });
  return steps;
}

function matchStepsFrom(
  steps: Array<{ comb: ' ' | '>'; compound: string }>,
  el: MockElement | null,
  stepIdx: number
): boolean {
  if (stepIdx < 0) return true;
  if (!el) return false;
  if (!matchSimpleCompound(el, steps[stepIdx].compound)) return false;
  if (stepIdx === 0) return true;
  if (steps[stepIdx].comb === '>') {
    return matchStepsFrom(steps, el.parentNode, stepIdx - 1);
  }
  let anc = el.parentNode;
  while (anc) {
    if (matchStepsFrom(steps, anc, stepIdx - 1)) return true;
    anc = anc.parentNode;
  }
  return false;
}

function matchSelector(el: MockElement, sel: string): boolean {
  const clean = sel.trim();
  if (!clean) return false;

  const groups = splitSelectorGroups(clean);
  for (const group of groups) {
    const steps = tokenizeCombinatorChain(group);
    if (steps.length === 0) continue;
    if (matchStepsFrom(steps, el, steps.length - 1)) return true;
  }
  return false;
}

function flattenElements(root: MockElement): MockElement[] {
  const out: MockElement[] = [];
  for (const child of root.children) {
    out.push(child);
    out.push(...flattenElements(child));
  }
  return out;
}

function formatJsVal(v: unknown, seen = new WeakSet<object>()): string {
  if (v === null) return 'null';
  if (v === undefined) return 'undefined';
  if (typeof v === 'string') return v;
  if (typeof v === 'number') return Object.is(v, -0) ? '-0' : String(v);
  if (typeof v === 'boolean' || typeof v === 'bigint') return String(v);
  if (typeof v === 'function') return `[Function: ${v.name || 'anonymous'}]`;
  if (v instanceof Error) return `${v.name}: ${v.message}`;
  if (v instanceof Date) return v.toString();
  if (v instanceof MockElement) {
    const tag = v.tagName.toLowerCase();
    const attrs: string[] = [];
    if (v.id) attrs.push(`id="${v.id}"`);
    if (v.className) attrs.push(`class="${v.className}"`);
    return `<${tag}${attrs.length ? ' ' + attrs.join(' ') : ''}>`;
  }
  if (typeof v === 'object') {
    const obj = v as object;
    if (ORIG_FN_CALL.call(ORIG_WS_HAS, seen, obj)) return '[Circular]';
    ORIG_FN_CALL.call(ORIG_WS_ADD, seen, obj);
    if (ORIG_ARRAY_IS_ARRAY(v)) {
      const items: string[] = [];
      for (let idx = 0; idx < v.length; idx++) {
        if (!(idx in v)) items.push('<empty>');
        else {
          const el = v[idx];
          items.push(typeof el === 'string' ? ORIG_JSON_STRINGIFY(el) : formatJsVal(el, seen));
        }
      }
      ORIG_FN_CALL.call(ORIG_WS_DEL, seen, obj);
      return `[${ORIG_ARRAY_JOIN.call(items, ',')}]`;
    }
    if (v instanceof Set) {
      const items = ORIG_ARRAY_FROM(v).map((el) => (typeof el === 'string' ? ORIG_JSON_STRINGIFY(el) : formatJsVal(el, seen)));
      ORIG_FN_CALL.call(ORIG_WS_DEL, seen, obj);
      return `Set(${v.size}) {${ORIG_ARRAY_JOIN.call(items, ', ')}}`;
    }
    if (v instanceof Map) {
      const entries = ORIG_ARRAY_FROM(v.entries()).map(
        ([k, val]) => `${typeof k === 'string' ? ORIG_JSON_STRINGIFY(k) : formatJsVal(k, seen)} => ${typeof val === 'string' ? ORIG_JSON_STRINGIFY(val) : formatJsVal(val, seen)}`
      );
      ORIG_FN_CALL.call(ORIG_WS_DEL, seen, obj);
      return `Map(${v.size}) {${ORIG_ARRAY_JOIN.call(entries, ', ')}}`;
    }
    if (obj && typeof (obj as { _promiseSummary?: () => string })._promiseSummary === 'function') {
      ORIG_FN_CALL.call(ORIG_WS_DEL, seen, obj);
      return (obj as { _promiseSummary: () => string })._promiseSummary();
    }
    const keys = ORIG_OBJECT_KEYS(obj);
    const props = keys.map((k) => {
      const val = (obj as Record<string, unknown>)[k];
      return `${ORIG_JSON_STRINGIFY(k)}:${typeof val === 'string' ? ORIG_JSON_STRINGIFY(val) : formatJsVal(val, seen)}`;
    });
    ORIG_FN_CALL.call(ORIG_WS_DEL, seen, obj);
    return `{${ORIG_ARRAY_JOIN.call(props, ',')}}`;
  }
  return String(v);
}

function formatConsoleArgs(args: unknown[]): string {
  if (args.length === 0) return '';
  if (typeof args[0] === 'string' && /%[sdifoO]/.test(args[0]) && args.length > 1) {
    let idx = 1;
    const formatted = args[0].replace(/%([sdifoO%])/g, (m, spec) => {
      if (spec === '%') return '%';
      if (idx >= args.length) return m;
      const val = args[idx++];
      if (spec === 's') return formatJsVal(val);
      if (spec === 'd' || spec === 'i') return String(parseInt(String(val), 10));
      if (spec === 'f') return String(Number(val));
      return formatJsVal(val);
    });
    const rest = args.slice(idx).map((a) => formatJsVal(a));
    return rest.length ? `${formatted} ${rest.join(' ')}` : formatted;
  }
  return args.map((a) => formatJsVal(a)).join(' ');
}

const REGEX_PREV_KEYWORDS = new Set([
  'return', 'case', 'throw', 'typeof', 'void', 'delete', 'in', 'of', 'instanceof', 'new', 'else', 'do', 'yield', 'await',
]);

/**
 * Instruments loop bodies cleanly so accidental infinite loops terminate safely without freezing the UI.
 */
function instrumentLoopGuard(code: string, guardFnName: string): string {
  const insertions: Array<{ pos: number; text: string }> = [];
  const headerRewrites: Array<{ start: number; end: number; text: string }> = [];
  let i = 0;
  let inQuote: '"' | "'" | null = null;
  let inLineComment = false;
  let inBlockComment = false;
  const tplDepthStack: number[] = [];
  let lastSigChar = '';
  let lastSigWord = '';

  const skipWsAndComments = (pos: number): number => {
    let p = pos;
    while (p < code.length) {
      if (/\s/.test(code[p])) {
        p++;
      } else if (code.startsWith('//', p)) {
        const nl = code.indexOf('\n', p + 2);
        p = nl === -1 ? code.length : nl + 1;
      } else if (code.startsWith('/*', p)) {
        const end = code.indexOf('*/', p + 2);
        p = end === -1 ? code.length : end + 2;
      } else {
        break;
      }
    }
    return p;
  };

  const canStartRegex = (lc: string, lw: string) =>
    lc === '' ||
    (lc !== '++' && lc !== '--' && '(=,:![!&|?{;~+-*%^<>'.includes(lc)) ||
    REGEX_PREV_KEYWORDS.has(lw);

  const skipRegexLiteral = (pos: number): number => {
    let p = pos + 1;
    let inClass = false;
    while (p < code.length) {
      const c = code[p];
      if (c === '\\') { p += 2; continue; }
      if (c === '[') inClass = true;
      else if (c === ']' && inClass) inClass = false;
      else if (c === '/' && !inClass) {
        p++;
        while (p < code.length && /[a-z]/i.test(code[p])) p++;
        return p;
      } else if (c === '\n') {
        return pos + 1;
      }
      p++;
    }
    return code.length;
  };

  const scanTemplateString = (pos: number): number => {
    let p = pos;
    while (p < code.length) {
      const c = code[p];
      if (c === '\\') { p += 2; continue; }
      if (c === '`') { lastSigChar = '`'; lastSigWord = ''; return p + 1; }
      if (c === '$' && code[p + 1] === '{') {
        tplDepthStack.push(0);
        lastSigChar = '{';
        lastSigWord = '';
        return p + 2;
      }
      p++;
    }
    return code.length;
  };

  const scanBalancedParens = (openIdx: number): number => {
    let p = openIdx + 1;
    let paren = 1;
    let pq: '"' | "'" | null = null;
    const tStk: number[] = [];
    let pLastSig = '(';
    let pLastWord = '';
    while (p < code.length && paren > 0) {
      const pc = code[p];
      if (pq) {
        if (pc === '\\') { p += 2; continue; }
        if (pc === pq) { pq = null; pLastSig = pc; pLastWord = ''; }
        p++;
        continue;
      }
      if (code.startsWith('//', p)) {
        const nl = code.indexOf('\n', p + 2);
        p = nl === -1 ? code.length : nl + 1;
        continue;
      }
      if (code.startsWith('/*', p)) {
        const end = code.indexOf('*/', p + 2);
        p = end === -1 ? code.length : end + 2;
        continue;
      }
      if (pc === '/' && canStartRegex(pLastSig, pLastWord)) {
        p = skipRegexLiteral(p);
        pLastSig = '/';
        pLastWord = '';
        continue;
      }
      if (pc === '"' || pc === "'") { pq = pc; p++; continue; }
      if (pc === '`') {
        p++;
        while (p < code.length) {
          if (code[p] === '\\') { p += 2; continue; }
          if (code[p] === '`') { p++; break; }
          if (code[p] === '$' && code[p + 1] === '{') { tStk.push(0); p += 2; break; }
          p++;
        }
        pLastSig = '`';
        pLastWord = '';
        continue;
      }
      if (tStk.length > 0) {
        if (pc === '{') tStk[tStk.length - 1]++;
        else if (pc === '}') {
          if (tStk[tStk.length - 1] === 0) {
            tStk.pop();
            p++;
            while (p < code.length) {
              if (code[p] === '\\') { p += 2; continue; }
              if (code[p] === '`') { p++; break; }
              if (code[p] === '$' && code[p + 1] === '{') { tStk.push(0); p += 2; break; }
              p++;
            }
            pLastSig = '`';
            pLastWord = '';
            continue;
          }
          tStk[tStk.length - 1]--;
        }
        p++;
        continue;
      }
      if (code.startsWith('++', p) || code.startsWith('--', p)) {
        pLastSig = code.slice(p, p + 2);
        pLastWord = '';
        p += 2;
        continue;
      }
      if (/[A-Za-z_$]/.test(pc)) {
        const prevC = p > 0 ? code[p - 1] : '';
        let wEnd = p + 1;
        while (wEnd < code.length && /[A-Za-z0-9_$]/.test(code[wEnd])) wEnd++;
        pLastWord = prevC === '.' ? '' : code.slice(p, wEnd);
        pLastSig = code[wEnd - 1];
        p = wEnd;
        continue;
      }
      if (pc === '(') paren++;
      else if (pc === ')') {
        paren--;
        if (paren === 0) return p;
      }
      if (!/\s/.test(pc)) { pLastSig = pc; pLastWord = ''; }
      p++;
    }
    return code.length - 1;
  };

  const splitTopLevelForHeader = (inner: string): string[] | null => {
    const parts: string[] = [];
    let cur = '';
    let p = 0, b = 0, c = 0;
    let q: '"' | "'" | null = null;
    const tStk: number[] = [];
    for (let k = 0; k < inner.length; k++) {
      const ch = inner[k];
      if (q) {
        cur += ch;
        if (ch === '\\' && k + 1 < inner.length) { cur += inner[++k]; continue; }
        if (ch === q) q = null;
        continue;
      }
      if (ch === '"' || ch === "'") { q = ch; cur += ch; continue; }
      if (ch === '`') {
        cur += ch;
        k++;
        while (k < inner.length) {
          cur += inner[k];
          if (inner[k] === '\\' && k + 1 < inner.length) { cur += inner[++k]; k++; continue; }
          if (inner[k] === '`') break;
          if (inner[k] === '$' && inner[k + 1] === '{') { cur += '{'; tStk.push(0); k += 2; break; }
          k++;
        }
        continue;
      }
      if (tStk.length > 0) {
        cur += ch;
        if (ch === '{') tStk[tStk.length - 1]++;
        else if (ch === '}') {
          if (tStk[tStk.length - 1] === 0) {
            tStk.pop();
            k++;
            while (k < inner.length) {
              cur += inner[k];
              if (inner[k] === '\\' && k + 1 < inner.length) { cur += inner[++k]; k++; continue; }
              if (inner[k] === '`') break;
              if (inner[k] === '$' && inner[k + 1] === '{') { cur += '{'; tStk.push(0); k += 2; break; }
              k++;
            }
          } else {
            tStk[tStk.length - 1]--;
          }
        }
        continue;
      }
      if (ch === '(') p++;
      else if (ch === ')') p--;
      else if (ch === '[') b++;
      else if (ch === ']') b--;
      else if (ch === '{') c++;
      else if (ch === '}') c--;
      if (ch === ';' && p === 0 && b === 0 && c === 0) {
        parts.push(cur);
        cur = '';
        continue;
      }
      cur += ch;
    }
    parts.push(cur);
    return parts.length === 3 ? parts : null;
  };

  const scanHeaderParensPos = (openP: number): number => scanBalancedParens(openP);

  const readIdentAt = (pos: number): { word: string; end: number } | null => {
    const start = skipWsAndComments(pos);
    if (start >= code.length || !/[A-Za-z_$]/.test(code[start])) return null;
    let end = start + 1;
    while (end < code.length && /[A-Za-z0-9_$]/.test(code[end])) end++;
    return { word: code.slice(start, end), end };
  };

  const scanBlockBodyEnd = (openBracePos: number): number => {
    let d = 1;
    let p = openBracePos + 1;
    let bq: '"' | "'" | null = null;
    const btStk: number[] = [];
    let bLs = '{';
    let bLw = '';
    while (p < code.length && d > 0) {
      const c2 = code[p];
      if (bq) {
        if (c2 === '\\' && p + 1 < code.length) { p += 2; continue; }
        if (c2 === bq) { bq = null; bLs = c2; bLw = ''; }
        p++; continue;
      }
      if (code.startsWith('//', p)) {
        const nl = code.indexOf('\n', p + 2);
        p = nl === -1 ? code.length : nl + 1; continue;
      }
      if (code.startsWith('/*', p)) {
        const end = code.indexOf('*/', p + 2);
        p = end === -1 ? code.length : end + 2; continue;
      }
      if (c2 === '/' && canStartRegex(bLs, bLw)) {
        p = skipRegexLiteral(p); bLs = '/'; bLw = ''; continue;
      }
      if (c2 === '"' || c2 === "'") { bq = c2; p++; continue; }
      if (c2 === '`') {
        p++;
        while (p < code.length) {
          if (code[p] === '\\') { p += 2; continue; }
          if (code[p] === '`') { p++; break; }
          if (code[p] === '$' && code[p + 1] === '{') { btStk.push(0); p += 2; break; }
          p++;
        }
        bLs = '`'; bLw = ''; continue;
      }
      if (btStk.length > 0) {
        if (c2 === '{') btStk[btStk.length - 1]++;
        else if (c2 === '}') {
          if (btStk[btStk.length - 1] === 0) {
            btStk.pop();
            p++;
            while (p < code.length) {
              if (code[p] === '\\') { p += 2; continue; }
              if (code[p] === '`') { p++; break; }
              if (code[p] === '$' && code[p + 1] === '{') { btStk.push(0); p += 2; break; }
              p++;
            }
          } else {
            btStk[btStk.length - 1]--;
          }
        }
        p++; continue;
      }
      if (code.startsWith('++', p) || code.startsWith('--', p)) {
        bLs = code.slice(p, p + 2); bLw = ''; p += 2; continue;
      }
      if (/[A-Za-z_$]/.test(c2)) {
        const prevC = p > 0 ? code[p - 1] : '';
        let wEnd = p + 1;
        while (wEnd < code.length && /[A-Za-z0-9_$]/.test(code[wEnd])) wEnd++;
        bLw = prevC === '.' ? '' : code.slice(p, wEnd);
        bLs = code[wEnd - 1];
        p = wEnd; continue;
      }
      if (c2 === '{') d++;
      else if (c2 === '}') { d--; if (d === 0) return p + 1; }
      if (!/\s/.test(c2)) { bLs = c2; bLw = ''; }
      p++;
    }
    return code.length;
  };

  const scanSingleStatementEnd = (startPos: number): number => {
    const head = readIdentAt(startPos);
    if (head) {
      if (head.word === 'if') {
        const openP = skipWsAndComments(head.end);
        if (code[openP] === '(') {
          const closeP = scanHeaderParensPos(openP);
          let end = scanSingleStatementEnd(skipWsAndComments(closeP + 1));
          let nextKw = readIdentAt(end);
          while (nextKw && nextKw.word === 'else') {
            end = scanSingleStatementEnd(skipWsAndComments(nextKw.end));
            nextKw = readIdentAt(end);
          }
          return end;
        }
      } else if (head.word === 'for' || head.word === 'while') {
        let p = skipWsAndComments(head.end);
        if (head.word === 'for' && code.slice(p, p + 5) === 'await' && /[\s(]/.test(code[p + 5] || '')) {
          p = skipWsAndComments(p + 5);
        }
        if (code[p] === '(') {
          const closeP = scanHeaderParensPos(p);
          return scanSingleStatementEnd(skipWsAndComments(closeP + 1));
        }
      } else if (head.word === 'try') {
        const openB = skipWsAndComments(head.end);
        if (code[openB] === '{') {
          let end = scanBlockBodyEnd(openB);
          let nextKw = readIdentAt(end);
          while (nextKw && (nextKw.word === 'catch' || nextKw.word === 'finally')) {
            let p = skipWsAndComments(nextKw.end);
            if (nextKw.word === 'catch' && code[p] === '(') {
              p = skipWsAndComments(scanHeaderParensPos(p) + 1);
            }
            if (code[p] === '{') {
              end = scanBlockBodyEnd(p);
              nextKw = readIdentAt(end);
            } else {
              break;
            }
          }
          return end;
        }
      } else if (head.word === 'do') {
        let end = scanSingleStatementEnd(skipWsAndComments(head.end));
        const nextKw = readIdentAt(end);
        if (nextKw && nextKw.word === 'while') {
          const openP = skipWsAndComments(nextKw.end);
          if (code[openP] === '(') {
            const closeP = scanHeaderParensPos(openP);
            const after = skipWsAndComments(closeP + 1);
            return code[after] === ';' ? after + 1 : closeP + 1;
          }
        }
        return end;
      }
    }

    if (code[startPos] === '{') {
      return scanBlockBodyEnd(startPos);
    }

    let sIdx = startPos;
    let sq: '"' | "'" | null = null;
    const stStk: number[] = [];
    let sLastSig = '';
    let sLastWord = '';
    let sp = 0, sb = 0, sc = 0;
    while (sIdx < code.length) {
      const c2 = code[sIdx];
      if (sq) {
        if (c2 === '\\' && sIdx + 1 < code.length) { sIdx += 2; continue; }
        if (c2 === sq) { sq = null; sLastSig = c2; sLastWord = ''; }
        sIdx++; continue;
      }
      if (code.startsWith('//', sIdx)) {
        const nl = code.indexOf('\n', sIdx + 2);
        return nl === -1 ? code.length : nl;
      }
      if (code.startsWith('/*', sIdx)) {
        const end = code.indexOf('*/', sIdx + 2);
        sIdx = end === -1 ? code.length : end + 2;
        continue;
      }
      if (c2 === '/' && canStartRegex(sLastSig, sLastWord)) {
        sIdx = skipRegexLiteral(sIdx);
        sLastSig = '/'; sLastWord = '';
        continue;
      }
      if (c2 === '"' || c2 === "'") { sq = c2; sIdx++; continue; }
      if (c2 === '`') {
        sIdx++;
        while (sIdx < code.length) {
          if (code[sIdx] === '\\') { sIdx += 2; continue; }
          if (code[sIdx] === '`') { sIdx++; break; }
          if (code[sIdx] === '$' && code[sIdx + 1] === '{') { stStk.push(0); sIdx += 2; break; }
          sIdx++;
        }
        sLastSig = '`'; sLastWord = ''; continue;
      }
      if (stStk.length > 0) {
        if (c2 === '{') stStk[stStk.length - 1]++;
        else if (c2 === '}') {
          if (stStk[stStk.length - 1] === 0) {
            stStk.pop();
            sIdx++;
            while (sIdx < code.length) {
              if (code[sIdx] === '\\') { sIdx += 2; continue; }
              if (code[sIdx] === '`') { sIdx++; break; }
              if (code[sIdx] === '$' && code[sIdx + 1] === '{') { stStk.push(0); sIdx += 2; break; }
              sIdx++;
            }
          } else {
            stStk[stStk.length - 1]--;
          }
        }
        sIdx++; continue;
      }
      if (c2 === '(') sp++;
      else if (c2 === ')') sp = Math.max(0, sp - 1);
      else if (c2 === '[') sb++;
      else if (c2 === ']') sb = Math.max(0, sb - 1);
      else if (c2 === '{') sc++;
      else if (c2 === '}') {
        if (sc > 0) sc--;
        else if (sp === 0 && sb === 0) return sIdx;
      }
      if (sp === 0 && sb === 0 && sc === 0) {
        if (c2 === ';') return sIdx + 1;
        if (c2 === '\n' && code.slice(startPos, sIdx).trim().length > 0) {
          const prevOpCont =
            sLastSig !== '++' &&
            sLastSig !== '--' &&
            ['=', ',', '?', ':', '+', '-', '*', '/', '%', '<', '>', '&', '|'].includes(sLastSig);
          const nextPos = skipWsAndComments(sIdx + 1);
          const nextRest = code.slice(nextPos);
          const nextStartsCont = /^(\.\.\.|\?\?|\?(?!\.)|:|&&|\|\||\.(?!\d)|(?![+-]{2}|\/\*|\/\/)[*/%+-])/.test(nextRest);
          if (!prevOpCont && !nextStartsCont) return sIdx;
        }
      }
      if (code.startsWith('++', sIdx) || code.startsWith('--', sIdx)) {
        sLastSig = code.slice(sIdx, sIdx + 2); sLastWord = ''; sIdx += 2; continue;
      }
      if (/[A-Za-z_$]/.test(c2)) {
        const prevC = sIdx > 0 ? code[sIdx - 1] : '';
        let wEnd = sIdx + 1;
        while (wEnd < code.length && /[A-Za-z0-9_$]/.test(code[wEnd])) wEnd++;
        sLastWord = prevC === '.' ? '' : code.slice(sIdx, wEnd);
        sLastSig = code[wEnd - 1];
        sIdx = wEnd;
        continue;
      }
      if (!/\s/.test(c2)) { sLastSig = c2; sLastWord = ''; }
      sIdx++;
    }
    return code.length;
  };

  while (i < code.length) {
    const ch = code[i];
    if (inLineComment) { if (ch === '\n') inLineComment = false; i++; continue; }
    if (inBlockComment) {
      if (ch === '*' && code[i + 1] === '/') { i += 2; inBlockComment = false; continue; }
      i++; continue;
    }
    if (inQuote) {
      if (ch === '\\' && i + 1 < code.length) { i += 2; continue; }
      if (ch === inQuote) inQuote = null;
      i++; continue;
    }
    if (code.startsWith('//', i)) { inLineComment = true; i += 2; continue; }
    if (code.startsWith('/*', i)) { inBlockComment = true; i += 2; continue; }
    if (ch === '/' && canStartRegex(lastSigChar, lastSigWord)) {
      i = skipRegexLiteral(i);
      lastSigChar = '/';
      lastSigWord = '';
      continue;
    }
    if (ch === '`') { i = scanTemplateString(i + 1); continue; }
    if (ch === '"' || ch === "'") { inQuote = ch; lastSigChar = ch; lastSigWord = ''; i++; continue; }
    if (ch === '{') {
      if (tplDepthStack.length > 0) tplDepthStack[tplDepthStack.length - 1]++;
      lastSigChar = '{';
      lastSigWord = '';
      i++;
      continue;
    }
    if (ch === '}') {
      if (tplDepthStack.length > 0) {
        if (tplDepthStack[tplDepthStack.length - 1] === 0) {
          tplDepthStack.pop();
          i = scanTemplateString(i + 1);
          continue;
        }
        tplDepthStack[tplDepthStack.length - 1]--;
      }
      lastSigChar = '}';
      lastSigWord = '';
      i++;
      continue;
    }

    if (/[A-Za-z_$]/.test(ch)) {
      const prevChar = i > 0 ? code[i - 1] : '';
      let j = i + 1;
      while (j < code.length && /[A-Za-z0-9_$]/.test(code[j])) j++;
      const word = code.slice(i, j);
      if (prevChar !== '.' && (word === 'for' || word === 'while')) {
        let p = skipWsAndComments(j);
        if (word === 'for' && code.slice(p, p + 5) === 'await' && /[\s(]/.test(code[p + 5] || '')) {
          p = skipWsAndComments(p + 5);
        }
        if (code[p] === '(') {
          const closeP = scanBalancedParens(p);
          const headerInner = code.slice(p + 1, closeP);
          if (word === 'while') {
            const guardedHeader = instrumentLoopGuard(headerInner, guardFnName);
            headerRewrites.push({
              start: p + 1,
              end: closeP,
              text: `${guardFnName}(), (${guardedHeader})`,
            });
            lastSigChar = ')';
            lastSigWord = '';
            i = closeP + 1;
            continue;
          } else {
            const forParts = splitTopLevelForHeader(headerInner);
            if (forParts) {
              const initG = instrumentLoopGuard(forParts[0], guardFnName);
              const condRaw = forParts[1].trim();
              const condG = condRaw ? instrumentLoopGuard(condRaw, guardFnName) : '';
              const stepG = instrumentLoopGuard(forParts[2], guardFnName);
              const guardedCond = condG ? `(${guardFnName}(), (${condG}))` : `(${guardFnName}(), true)`;
              headerRewrites.push({
                start: p + 1,
                end: closeP,
                text: `${initG}; ${guardedCond}; ${stepG}`,
              });
              lastSigChar = ')';
              lastSigWord = '';
              i = closeP + 1;
              continue;
            } else {
              const afterHeader = skipWsAndComments(closeP + 1);
              if (code[afterHeader] === '{') {
                insertions.push({ pos: afterHeader + 1, text: `${guardFnName}();` });
              } else if (code[afterHeader] === ';') {
                headerRewrites.push({ start: afterHeader, end: afterHeader + 1, text: `{${guardFnName}();}` });
              } else if (afterHeader < code.length) {
                const stmtEnd = scanSingleStatementEnd(afterHeader);
                if (stmtEnd > afterHeader && code.slice(afterHeader, stmtEnd).trim()) {
                  insertions.push({ pos: afterHeader, text: `{${guardFnName}(); ` });
                  insertions.push({ pos: stmtEnd, text: '}' });
                }
              }
            }
          }
        }
      }
      lastSigChar = word[word.length - 1];
      lastSigWord = prevChar === '.' ? '' : word;
      i = j;
      continue;
    }
    if (code.startsWith('++', i) || code.startsWith('--', i)) {
      lastSigChar = code.slice(i, i + 2);
      lastSigWord = '';
      i += 2;
      continue;
    }
    if (!/\s/.test(ch)) {
      lastSigChar = ch;
      lastSigWord = '';
    }
    i++;
  }

  const allEdits = [
    ...headerRewrites.map((r) => ({ start: r.start, end: r.end, text: r.text })),
    ...insertions.map((ins) => ({ start: ins.pos, end: ins.pos, text: ins.text })),
  ].sort((a, b) => b.start - a.start);

  let out = code;
  for (const e of allEdits) {
    out = out.slice(0, e.start) + e.text + out.slice(e.end);
  }
  return out;
}

function containsUnsupportedAsyncSyntax(code: string): boolean {
  let q: '"' | "'" | null = null;
  let lastSig = '';
  let lastWord = '';
  const tStk: number[] = [];
  const REGEX_KW = new Set(['return', 'case', 'throw', 'typeof', 'void', 'delete', 'in', 'of', 'instanceof', 'new', 'else', 'do', 'yield', 'await']);
  for (let i = 0; i < code.length; i++) {
    const ch = code[i];
    if (q) {
      if (ch === '\\') { i++; continue; }
      if (ch === q) { q = null; lastSig = ch; lastWord = ''; }
      continue;
    }
    if (code.startsWith('//', i)) {
      const nl = code.indexOf('\n', i + 2);
      i = nl === -1 ? code.length : nl;
      continue;
    }
    if (code.startsWith('/*', i)) {
      const end = code.indexOf('*/', i + 2);
      i = end === -1 ? code.length : end + 1;
      continue;
    }
    if (ch === '/' && (lastSig === '' || (lastSig !== '++' && lastSig !== '--' && '(=,:![!&|?{;~+-*%^<>'.includes(lastSig)) || REGEX_KW.has(lastWord))) {
      i++;
      let inCls = false;
      while (i < code.length) {
        if (code[i] === '\\') { i += 2; continue; }
        if (code[i] === '[') inCls = true;
        else if (code[i] === ']' && inCls) inCls = false;
        else if (code[i] === '/' && !inCls) break;
        else if (code[i] === '\n') break;
        i++;
      }
      lastSig = '/'; lastWord = '';
      continue;
    }
    if (ch === '"' || ch === "'") { q = ch; continue; }
    if (ch === '`') {
      i++;
      while (i < code.length) {
        if (code[i] === '\\') { i += 2; continue; }
        if (code[i] === '`') break;
        if (code[i] === '$' && code[i + 1] === '{') { tStk.push(0); i++; break; }
        i++;
      }
      lastSig = '`'; lastWord = ''; continue;
    }
    if (tStk.length > 0 && (ch === '{' || ch === '}')) {
      if (ch === '{') {
        tStk[tStk.length - 1]++;
        lastSig = '{'; lastWord = '';
      } else if (tStk[tStk.length - 1] === 0) {
        tStk.pop();
        i++;
        while (i < code.length) {
          if (code[i] === '\\') { i += 2; continue; }
          if (code[i] === '`') break;
          if (code[i] === '$' && code[i + 1] === '{') { tStk.push(0); i++; break; }
          i++;
        }
        lastSig = '`'; lastWord = '';
      } else {
        tStk[tStk.length - 1]--;
        lastSig = '}'; lastWord = '';
      }
      continue;
    }
    if (/[A-Za-z_$]/.test(ch)) {
      const prevC = i > 0 ? code[i - 1] : '';
      let j = i + 1;
      while (j < code.length && /[A-Za-z0-9_$]/.test(code[j])) j++;
      const w = code.slice(i, j);
      if (prevC !== '.') {
        if (w === 'await') return true;
        if (w === 'import') {
          let k = j;
          while (k < code.length && /\s/.test(code[k])) k++;
          if (code[k] === '(') return true;
        }
        if (w === 'async') {
          let k = j;
          while (k < code.length && /\s/.test(code[k])) k++;
          if (code[k] !== ':' && code[k] !== '=' && code[k] !== ',' && code[k] !== ')' && code[k] !== ';') {
            return true;
          }
        }
      }
      lastWord = prevC === '.' ? '' : w;
      lastSig = code[j - 1];
      i = j - 1;
      continue;
    }
    if (code.startsWith('++', i) || code.startsWith('--', i)) {
      lastSig = code.slice(i, i + 2); lastWord = ''; i++; continue;
    }
    if (!/\s/.test(ch)) { lastSig = ch; lastWord = ''; }
  }
  return false;
}

function serializeStableDom(node: MockElement): string {
  const serializeChild = (el: MockElement): string => {
    const tag = el.tagName.toLowerCase();
    const attrMap: Record<string, string> = {};
    for (const [k, v] of ORIG_OBJECT_ENTRIES(el.attributes)) {
      if (k === 'class' || k === 'id') continue;
      attrMap[k] = String(v);
    }
    if (el.id) {
      attrMap['id'] = String(el.id);
    }
    const cls = ORIG_STRING_TRIM.call(String(el.className || ''))
      .split(/\s+/)
      .filter(Boolean)
      .sort()
      .join(' ');
    if (cls) {
      attrMap['class'] = cls;
    }
    const styleEntries = ORIG_OBJECT_ENTRIES(el.style)
      .filter(([, v]) => v !== '' && v !== undefined && v !== null)
      .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
      .map(([k, v]) => `${k}:${String(v).trim()}`);
    if (styleEntries.length > 0) {
      attrMap['style'] = styleEntries.join(';');
    }
    if (tag === 'input' || tag === 'textarea' || tag === 'select') {
      attrMap['__value'] = String(el.value ?? '');
    }
    if (el.checked) {
      attrMap['__checked'] = 'true';
    }
    if (el.disabled) {
      attrMap['__disabled'] = 'true';
    }
    const sortedAttrs = ORIG_OBJECT_KEYS(attrMap)
      .sort()
      .map((k) => `${k}=${ORIG_JSON_STRINGIFY(attrMap[k])}`)
      .join(' ');
    const open = sortedAttrs ? `<${tag} ${sortedAttrs}>` : `<${tag}>`;
    if (el.children.length === 0) {
      const txt = ORIG_STRING_TRIM.call(el.textContent || '');
      return `${open}${txt}</${tag}>`;
    }
    const inner = el.children.map((ch) => serializeChild(ch)).join('');
    return `${open}${inner}</${tag}>`;
  };
  return serializeChild(node);
}

/**
 * Executes beginner JavaScript locally in 0ms with console capture and lightweight mock DOM APIs.
 */
export function evaluateJsLocally(
  code: string,
  starterDomHtml = '',
  stdinText = '',
  options?: JsExecOptions
): JsExecResult {
  const cleanCode = ORIG_STRING_TRIM.call(code || '');
  if (!cleanCode) {
    return {
      success: false,
      stdout: '',
      stderr: 'Empty JavaScript code.',
      errorTitle: '코드가 비어 있습니다',
      errorMessage: '실행할 JavaScript 코드를 먼저 작성해주세요.',
    };
  }
  if (containsUnsupportedAsyncSyntax(cleanCode)) {
    return {
      success: false,
      stdout: '',
      stderr: 'async/await is not supported in JS Basic synchronous sandbox.',
      errorTitle: '지원되지 않는 비동기 문법',
      errorMessage: '기초 과정에서는 async/await 문법을 지원하지 않습니다. 일반 함수나 setTimeout을 사용해보세요.',
    };
  }

  const logs: string[] = [];
  const stdinLines = ORIG_STRING_SPLIT.call((stdinText || '').replace(/\r\n/g, '\n'), '\n');
  let stdinCursor = 0;

  const domRoot = parseSimpleHtmlTree(starterDomHtml);
  const docListeners: Record<string, ListenerEntry[]> = {};
  const storageMap = new Map<string, string>(
    options?.initialStorage ? ORIG_OBJECT_ENTRIES(options.initialStorage).map(([k, v]) => [String(k), String(v)]) : []
  );
  const mockLocalStorage = {
    get length() {
      return storageMap.size;
    },
    getItem(key: string): string | null {
      const k = String(key);
      return storageMap.has(k) ? (storageMap.get(k) ?? null) : null;
    },
    setItem(key: string, value: string): void {
      storageMap.set(String(key), String(value));
    },
    removeItem(key: string): void {
      storageMap.delete(String(key));
    },
    clear(): void {
      storageMap.clear();
    },
    key(idx: number): string | null {
      const keys = ORIG_ARRAY_FROM(storageMap.keys());
      return idx >= 0 && idx < keys.length ? keys[idx] : null;
    },
  };
  let ticks = 0;
  let guardTripped = false;
  let uncaughtRuntimeError: unknown = null;
  let hasUncaughtRuntimeError = false;
  const recordUncaught = (err: unknown) => {
    if (!hasUncaughtRuntimeError) {
      hasUncaughtRuntimeError = true;
      uncaughtRuntimeError = err;
    }
  };
  const mockDocument = {
    body: domRoot,
    head: new MockElement('head'),
    title: '',
    documentElement: new MockElement('html'),
    onDOMContentLoaded: null as ((evt: MockEvent) => void) | null,
    getElementById(id: string) {
      return flattenElements(domRoot).find((el) => el.id === id) || null;
    },
    querySelector(sel: string) {
      return [domRoot, ...flattenElements(domRoot)].find((el) => matchSelector(el, sel)) || null;
    },
    querySelectorAll(sel: string) {
      return [domRoot, ...flattenElements(domRoot)].filter((el) => matchSelector(el, sel));
    },
    getElementsByClassName(cls: string) {
      return domRoot.getElementsByClassName(cls);
    },
    getElementsByTagName(tag: string) {
      return domRoot.getElementsByTagName(tag);
    },
    createElement(tag: string) {
      const created = new MockElement(tag);
      created._onUncaught = recordUncaught;
      return created;
    },
    createTextNode(txt: string) {
      return { nodeType: 3 as const, data: String(txt ?? '') };
    },
    addEventListener(eventName: string, fn: MockEventListener, options?: boolean | { once?: boolean }) {
      if (typeof fn !== 'function') return;
      if (!docListeners[eventName]) docListeners[eventName] = [];
      if (!docListeners[eventName].some((e) => e.fn === fn)) {
        const once = typeof options === 'object' && options !== null && Boolean(options.once);
        docListeners[eventName].push({ fn, once });
      }
    },
    removeEventListener(eventName: string, fn: MockEventListener) {
      const list = docListeners[eventName];
      if (!list) return;
      const idx = list.findIndex((e) => e.fn === fn);
      if (idx !== -1) list.splice(idx, 1);
    },
  };
  domRoot._docListeners = docListeners;
  domRoot._ownerDoc = mockDocument;
  domRoot._onUncaught = recordUncaught;
  mockDocument.head._onUncaught = recordUncaught;
  mockDocument.documentElement._onUncaught = recordUncaught;

  const startedAt = ORIG_DATE_NOW();
  const guardFnName = `__t_${Math.random().toString(36).slice(2, 9)}`;
  const tickGuard = () => {
    ticks++;
    if (ticks > 1000000 || ORIG_DATE_NOW() - startedAt > 1000) {
      guardTripped = true;
      throw new Error('Infinite loop limit exceeded');
    }
  };

  const logFn = (...args: unknown[]) => logs.push(formatConsoleArgs(args));
  const mockConsole = {
    log: logFn,
    info: logFn,
    warn: logFn,
    error: logFn,
    table: logFn,
    dir: logFn,
  };

  interface TimerEntry {
    id: number;
    runAt: number;
    seq: number;
    interval?: number;
    cb: (...a: unknown[]) => void;
    args: unknown[];
  }
  const timerQueue: TimerEntry[] = [];
  const activeTimerIds = new Set<number>();
  const microtaskQueue: Array<() => void> = [];
  let nextTimerId = 1;
  let nextTimerSeq = 1;
  let virtualTime = 0;

  const scheduleTimer = (cb: unknown, delayMs: unknown, isInterval: boolean, args: unknown[]) => {
    if (typeof cb !== 'function') return 0;
    const delay = Math.max(0, Number(delayMs) || 0);
    const id = nextTimerId++;
    activeTimerIds.add(id);
    timerQueue.push({
      id,
      runAt: virtualTime + delay,
      seq: nextTimerSeq++,
      interval: isInterval ? Math.max(1, delay) : undefined,
      cb: cb as (...a: unknown[]) => void,
      args,
    });
    return id;
  };
  const mockSetTimeout = (cb: unknown, delay?: unknown, ...args: unknown[]) =>
    scheduleTimer(cb, delay, false, args);
  const mockSetInterval = (cb: unknown, delay?: unknown, ...args: unknown[]) =>
    scheduleTimer(cb, delay, true, args);
  const mockClearTimer = (id: number) => {
    activeTimerIds.delete(id);
  };
  const mockQueueMicrotask = (cb: unknown) => {
    if (typeof cb === 'function') microtaskQueue.push(cb as () => void);
  };
  const mockRaf = (cb: unknown) =>
    scheduleTimer(cb, 16, false, [virtualTime + 16]);
  const drainMicrotasks = () => {
    while (microtaskQueue.length > 0) {
      tickGuard();
      const job = microtaskQueue.shift()!;
      job();
    }
  };

  // Synchronous Promise shim so promise chains execute deterministically before evaluateJsLocally returns
  const unhandledRejections = new Set<MockPromise<unknown>>();
  class MockPromise<T = unknown> {
    private _state: 'pending' | 'fulfilled' | 'rejected' = 'pending';
    private _val: unknown = undefined;
    private _handlers: Array<{ onF?: (v: unknown) => unknown; onR?: (e: unknown) => unknown; res: (v: unknown) => void; rej: (e: unknown) => void }> = [];
    private _handled = false;

    constructor(executor: (resolve: (v: T) => void, reject: (e?: unknown) => void) => void) {
      ORIG_DEFINE_PROP(this, '_promiseSummary', {
        value: () =>
          this._state === 'pending'
            ? 'Promise { <pending> }'
            : `Promise { ${this._state === 'rejected' ? '<rejected> ' : ''}${formatJsVal(this._val)} }`,
        enumerable: false,
      });
      const resolve = (v: T) => {
        if (this._state !== 'pending') return;
        if (v && typeof (v as unknown as { then?: unknown }).then === 'function') {
          (v as unknown as { then: (f: (x: T) => void, r: (e: unknown) => void) => void }).then(resolve, reject);
          return;
        }
        this._state = 'fulfilled';
        this._val = v;
        this._flush();
      };
      const reject = (e?: unknown) => {
        if (this._state !== 'pending') return;
        this._state = 'rejected';
        this._val = e;
        if (!this._handled) unhandledRejections.add(this);
        this._flush();
      };
      try {
        executor(resolve, reject);
      } catch (err) {
        reject(err);
      }
    }

    private _flush() {
      const q = this._handlers.splice(0);
      if (q.length > 0) {
        this._handled = true;
        unhandledRejections.delete(this);
      }
      for (const h of q) {
        mockQueueMicrotask(() => {
          try {
            if (this._state === 'fulfilled') {
              h.res(h.onF ? h.onF(this._val) : this._val);
            } else {
              if (h.onR) h.res(h.onR(this._val));
              else h.rej(this._val);
            }
          } catch (err) {
            h.rej(err);
          }
        });
      }
    }

    getUnhandledReason(): unknown {
      return this._val;
    }

    then(onF?: (v: unknown) => unknown, onR?: (e: unknown) => unknown) {
      this._handled = true;
      unhandledRejections.delete(this);
      return new MockPromise((res, rej) => {
        this._handlers.push({ onF, onR, res, rej });
        if (this._state !== 'pending') this._flush();
      });
    }

    catch(onR?: (e: unknown) => unknown) {
      return this.then(undefined, onR);
    }

    finally(onDone?: () => void) {
      return this.then(
        (v) => { if (onDone) onDone(); return v; },
        (e) => { if (onDone) onDone(); throw e; }
      );
    }

    static resolve<V>(v?: V) {
      return new MockPromise<V | undefined>((res) => res(v));
    }
    static reject(e?: unknown) {
      return new MockPromise((_, rej) => rej(e));
    }
    static all(items: Iterable<unknown>) {
      const arr = Array.from(items);
      if (arr.length === 0) return MockPromise.resolve([]);
      return new MockPromise((res, rej) => {
        const out = new Array(arr.length);
        let done = 0;
        arr.forEach((it, idx) => {
          MockPromise.resolve(it).then((v) => {
            out[idx] = v;
            if (++done === arr.length) res(out);
          }, rej);
        });
      });
    }
    static race(items: Iterable<unknown>) {
      return new MockPromise((res, rej) => {
        for (const it of Array.from(items)) {
          MockPromise.resolve(it).then(res, rej);
        }
      });
    }
    static allSettled(items: Iterable<unknown>) {
      const arr = Array.from(items);
      if (arr.length === 0) return MockPromise.resolve([]);
      return new MockPromise((res) => {
        const out = new Array(arr.length);
        let done = 0;
        arr.forEach((it, idx) => {
          MockPromise.resolve(it).then(
            (value) => {
              out[idx] = { status: 'fulfilled', value };
              if (++done === arr.length) res(out);
            },
            (reason) => {
              out[idx] = { status: 'rejected', reason };
              if (++done === arr.length) res(out);
            }
          );
        });
      });
    }
    static any(items: Iterable<unknown>) {
      const arr = Array.from(items);
      if (arr.length === 0) return MockPromise.reject(new Error('AggregateError: All promises were rejected'));
      return new MockPromise((res, rej) => {
        const errors = new Array(arr.length);
        let rejected = 0;
        arr.forEach((it, idx) => {
          MockPromise.resolve(it).then(
            res,
            (err) => {
              errors[idx] = err;
              if (++rejected === arr.length) rej(new Error(`AggregateError: All promises were rejected`));
            }
          );
        });
      });
    }
  }

  const mockPrompt = () => (stdinCursor < stdinLines.length ? stdinLines[stdinCursor++] : '');
  const noopUi = () => {};
  const mockConfirm = () => false;

  const mockWindow = {
    document: mockDocument,
    console: mockConsole,
    alert: noopUi,
    confirm: mockConfirm,
    prompt: mockPrompt,
    setTimeout: mockSetTimeout,
    clearTimeout: mockClearTimer,
    setInterval: mockSetInterval,
    clearInterval: mockClearTimer,
    queueMicrotask: mockQueueMicrotask,
    requestAnimationFrame: mockRaf,
    cancelAnimationFrame: mockClearTimer,
    Promise: MockPromise,
    onload: null as ((evt: MockEvent) => void) | null,
    addEventListener(eventName: string, fn: MockEventListener, options?: boolean | { once?: boolean }) {
      mockDocument.addEventListener(eventName, fn, options);
    },
    removeEventListener(eventName: string, fn: MockEventListener) {
      mockDocument.removeEventListener(eventName, fn);
    },
  };

  const lockFnConstructors = () => {
    const builtinProtos: object[] = [
      Object.prototype,
      Array.prototype,
      String.prototype,
      Function.prototype,
      Number.prototype,
      Boolean.prototype,
      RegExp.prototype,
      Map.prototype,
      Set.prototype,
      WeakSet.prototype,
      Date.prototype,
      Error.prototype,
      Promise.prototype,
      Object,
      Array,
      JSON,
      Math,
      Number,
      String,
      Reflect,
    ];
    const builtinSnapshots = builtinProtos.map((proto) => ({
      proto,
      descs: ORIG_GET_DESCS(proto),
    }));
    const disabledCtor = () => {
      throw new Error('Dynamic code construction is disabled in sandbox');
    };
    const targets: Array<{ proto: object; desc: PropertyDescriptor | undefined }> = [];
    const protos: object[] = [Function.prototype];
    try {
      const AsyncFn = (async function () {}).constructor;
      if (AsyncFn?.prototype) protos.push(AsyncFn.prototype);
    } catch { /* ignore */ }
    try {
      const GenFn = (function* () {}).constructor;
      if (GenFn?.prototype) protos.push(GenFn.prototype);
    } catch { /* ignore */ }
    try {
      const AsyncGenFn = (async function* () {}).constructor;
      if (AsyncGenFn?.prototype) protos.push(AsyncGenFn.prototype);
    } catch { /* ignore */ }
    for (const proto of protos) {
      const desc = Object.getOwnPropertyDescriptor(proto, 'constructor');
      if (!desc || desc.configurable) {
        targets.push({ proto, desc });
        try {
          ORIG_DEFINE_PROP(proto, 'constructor', { value: disabledCtor, configurable: true, writable: true });
        } catch { /* ignore */ }
      }
    }
    return () => {
      for (const { proto, descs } of builtinSnapshots) {
        for (const key of ORIG_OWN_KEYS(proto)) {
          if (!ORIG_FN_CALL.call(ORIG_HAS_OWN, descs, key)) {
            try { delete (proto as Record<PropertyKey, unknown>)[key]; } catch { /* ignore */ }
          }
        }
        for (const key of ORIG_OWN_KEYS(descs)) {
          try {
            ORIG_DEFINE_PROP(proto, key, (descs as Record<PropertyKey, PropertyDescriptor>)[key]);
          } catch { /* ignore */ }
        }
      }
      for (const { proto, desc } of targets) {
        try {
          if (desc) ORIG_DEFINE_PROP(proto, 'constructor', desc);
        } catch { /* ignore */ }
      }
    };
  };

  try {
    const guarded = instrumentLoopGuard(cleanCode, guardFnName);
    const fn = new Function(
      'console',
      'document',
      guardFnName,
      'setTimeout',
      'clearTimeout',
      'setInterval',
      'clearInterval',
      'queueMicrotask',
      'requestAnimationFrame',
      'cancelAnimationFrame',
      'Promise',
      'alert',
      'confirm',
      'prompt',
      'window',
      'globalThis',
      'self',
      'top',
      'parent',
      'frames',
      'fetch',
      'XMLHttpRequest',
      'Function',
      'eval',
      'localStorage',
      'sessionStorage',
      'location',
      'history',
      'Image',
      'Audio',
      'Option',
      'DOMParser',
      'navigator',
      'WebSocket',
      'EventSource',
      'Worker',
      'indexedDB',
      'caches',
      `return (function () {\n"use strict";\n${guarded}\n}).call(this);`
    );
    const unlockCtors = lockFnConstructors();
    try {
      fn.call(
        mockWindow,
        mockConsole,
        mockDocument,
        tickGuard,
        mockSetTimeout,
        mockClearTimer,
        mockSetInterval,
        mockClearTimer,
        mockQueueMicrotask,
        mockRaf,
        mockClearTimer,
        MockPromise,
        noopUi,
        mockConfirm,
        mockPrompt,
        mockWindow,
        mockWindow,
        mockWindow,
        undefined, // top
        undefined, // parent
        undefined, // frames
        undefined, // fetch
        undefined, // XMLHttpRequest
        undefined, // Function
        undefined, // eval
        mockLocalStorage, // localStorage
        undefined, // sessionStorage
        undefined, // location
        undefined, // history
        undefined, // Image
        undefined, // Audio
        undefined, // Option
        undefined, // DOMParser
        undefined, // navigator
        undefined, // WebSocket
        undefined, // EventSource
        undefined, // Worker
        undefined, // indexedDB
        undefined // caches
      );

      drainMicrotasks();

      const makeDocEvt = (type: string): MockEvent => ({
        target: domRoot,
        currentTarget: mockDocument,
        type,
        defaultPrevented: false,
        preventDefault: () => {},
        stopPropagation: () => {},
        stopImmediatePropagation: () => {},
      });
      const dclList = docListeners['DOMContentLoaded'] || [];
      for (const entry of [...dclList]) {
        if (entry.once) {
          const idx = dclList.indexOf(entry);
          if (idx !== -1) dclList.splice(idx, 1);
        }
        tickGuard();
        try {
          entry.fn.call(mockDocument, makeDocEvt('DOMContentLoaded'));
        } catch (err) {
          recordUncaught(err);
        }
      }
      if (typeof mockWindow.onload === 'function') {
        tickGuard();
        try {
          mockWindow.onload.call(mockWindow, makeDocEvt('load'));
        } catch (err) {
          recordUncaught(err);
        }
      }
      const loadList = docListeners['load'] || [];
      for (const entry of [...loadList]) {
        if (entry.once) {
          const idx = loadList.indexOf(entry);
          if (idx !== -1) loadList.splice(idx, 1);
        }
        tickGuard();
        try {
          entry.fn.call(mockDocument, makeDocEvt('load'));
        } catch (err) {
          recordUncaught(err);
        }
      }
      drainMicrotasks();

      // Replay optional DOM simulation events (used by web-interactive grading)
      if (options?.domEvents && options.domEvents.length > 0) {
        for (const simEv of options.domEvents) {
          tickGuard();
          try {
            if (simEv.selector) {
              const targetEl = mockDocument.querySelector(simEv.selector);
              if (targetEl) {
                if (simEv.value !== undefined) targetEl.value = simEv.value;
                if (simEv.checked !== undefined) targetEl.checked = simEv.checked;
                if (simEv.type === 'click') {
                  targetEl.click();
                } else {
                  targetEl.dispatchEvent({ type: simEv.type, key: simEv.key });
                }
              }
            } else {
              const listeners = docListeners[simEv.type] || [];
              let docPrevented = false;
              const docEvt: MockEvent = {
                target: domRoot,
                currentTarget: mockDocument,
                type: simEv.type,
                key: simEv.key,
                get defaultPrevented() {
                  return docPrevented;
                },
                preventDefault() {
                  docPrevented = true;
                },
                stopPropagation() {},
                stopImmediatePropagation() {},
              };
              for (const entry of [...listeners]) {
                if (entry.once) {
                  const idx = listeners.indexOf(entry);
                  if (idx !== -1) listeners.splice(idx, 1);
                }
                tickGuard();
                entry.fn.call(mockDocument, docEvt);
              }
            }
          } catch (err) {
            recordUncaught(err);
          }
          drainMicrotasks();
        }
      }

      let timerFlushes = 0;
      while (timerQueue.length > 0) {
        timerQueue.sort((a, b) => (a.runAt !== b.runAt ? a.runAt - b.runAt : a.seq - b.seq));
        const next = timerQueue.shift()!;
        if (!activeTimerIds.has(next.id)) continue;
        if (++timerFlushes > 200) {
          throw new Error('Timer queue limit exceeded (> 200 callbacks)');
        }
        virtualTime = next.runAt;
        tickGuard();
        try {
          next.cb(...next.args);
        } catch (err) {
          recordUncaught(err);
        }
        drainMicrotasks();
        if (next.interval !== undefined && activeTimerIds.has(next.id)) {
          timerQueue.push({
            ...next,
            runAt: virtualTime + next.interval,
            seq: nextTimerSeq++,
          });
        } else {
          activeTimerIds.delete(next.id);
        }
      }
      if (!hasUncaughtRuntimeError && unhandledRejections.size > 0) {
        const firstRej = unhandledRejections.values().next().value as MockPromise<unknown>;
        const reason = firstRej.getUnhandledReason();
        throw new Error(`Uncaught (in promise) ${reason instanceof Error ? reason.message : String(reason)}`);
      }
      if (hasUncaughtRuntimeError) {
        throw uncaughtRuntimeError instanceof Error
          ? uncaughtRuntimeError
          : new Error(String(uncaughtRuntimeError));
      }
    } finally {
      unlockCtors();
    }

    if (guardTripped) {
      return {
        success: false,
        stdout: ORIG_ARRAY_JOIN.call(logs, '\n'),
        stderr: 'Infinite loop limit exceeded',
        errorTitle: '실행 시간 초과',
        errorMessage: '무한 루프 제한을 초과했습니다.',
      };
    }

    const sortedStorage: Record<string, string> = {};
    for (const k of ORIG_ARRAY_FROM(storageMap.keys()).sort()) {
      sortedStorage[k] = storageMap.get(k) ?? '';
    }

    return {
      success: true,
      stdout: ORIG_ARRAY_JOIN.call(logs, '\n'),
      stderr: '',
      domSnapshot: serializeStableDom(domRoot),
      storageSnapshot: sortedStorage,
    };
  } catch (err) {
    if (guardTripped) {
      return {
        success: false,
        stdout: ORIG_ARRAY_JOIN.call(logs, '\n'),
        stderr: 'Infinite loop limit exceeded',
        errorTitle: '실행 시간 초과',
        errorMessage: '무한 루프 제한을 초과했습니다.',
      };
    }
    let rawMsg = 'Uncaught exception (non-printable value)';
    try {
      rawMsg = err instanceof Error ? String(err.message) : String(err);
    } catch {
      rawMsg = 'Uncaught exception (non-printable value)';
    }
    let isRefErr = false;
    try {
      isRefErr = err instanceof ReferenceError && /is not defined/.test(rawMsg);
    } catch {
      isRefErr = false;
    }
    const friendlyMsg = isRefErr
      ? `${rawMsg} (변수를 선언할 때 let 또는 const를 사용했는지 확인해보세요)`
      : rawMsg;
    return {
      success: false,
      stdout: ORIG_ARRAY_JOIN.call(logs, '\n'),
      stderr: rawMsg,
      errorTitle: 'JavaScript 실행 오류',
      errorMessage: friendlyMsg,
    };
  }
}

function normalizeJsTokens(code: string): string {
  const src = code || '';
  let out = '';
  let i = 0;
  let lastSig = '';
  while (i < src.length) {
    const ch = src[i];
    if (src.startsWith('//', i)) {
      const nl = src.indexOf('\n', i + 2);
      i = nl === -1 ? src.length : nl + 1;
      continue;
    }
    if (src.startsWith('/*', i)) {
      const end = src.indexOf('*/', i + 2);
      i = end === -1 ? src.length : end + 2;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === '`') {
      const q = ch;
      let s = q;
      i++;
      while (i < src.length) {
        const c = src[i];
        s += c;
        if (c === '\\' && i + 1 < src.length) { s += src[++i]; i++; continue; }
        if (c === q) { i++; break; }
        i++;
      }
      out += s;
      lastSig = q;
      continue;
    }
    if (
      ch === '/' &&
      (lastSig === '' ||
        (lastSig !== '++' && lastSig !== '--' && '(=,:![!&|?{;~+-*%^<>'.includes(lastSig)))
    ) {
      let s = '/';
      i++;
      let inCls = false;
      while (i < src.length) {
        const c = src[i];
        s += c;
        if (c === '\\' && i + 1 < src.length) { s += src[++i]; i++; continue; }
        if (c === '[') inCls = true;
        else if (c === ']' && inCls) inCls = false;
        else if (c === '/' && !inCls) { i++; break; }
        i++;
      }
      out += s;
      lastSig = '/';
      continue;
    }
    if (src.startsWith('++', i) || src.startsWith('--', i)) {
      const op = src.slice(i, i + 2);
      out += op;
      lastSig = op;
      i += 2;
      continue;
    }
    if (ch === ';' || /\s/.test(ch)) {
      i++;
      continue;
    }
    out += ch;
    lastSig = ch;
    i++;
  }
  return out;
}

export function evaluateJsSubmission(
  userCode: string,
  question: PracticeQuestion,
  isEn: boolean
): {
  passed: boolean;
  stdout: string;
  stderr: string;
  errorTitle?: string;
  errorMessage?: string;
} {
  const starterDom = question.starterCode || '';

  const normalizeEndLines = (s: string) => {
    const lines = ORIG_STRING_SPLIT.call((s || '').replace(/\r\n/g, '\n'), '\n');
    const trimmed = lines.map((l) => l.trimEnd());
    return ORIG_STRING_TRIM.call(ORIG_ARRAY_JOIN.call(trimmed, '\n'));
  };

  if ((question.kind === 'fill_blank' || question.kind === 'one_line') && question.templateCode && question.templateCode.includes('§')) {
    const normSkel = (s: string) => s.replace(/\s+/g, '').replace(/'/g, '"');
    const tplLines = question.templateCode.split('\n').map((l) => l.trim()).filter(Boolean);
    const usrLines = userCode.split('\n').map((l) => l.trim()).filter(Boolean);
    if (usrLines.length !== tplLines.length) {
      return {
        passed: false,
        stdout: '',
        stderr: '',
        errorTitle: isEn ? 'Check Code Line Count' : '코드 줄 수를 확인해주세요',
        errorMessage: isEn
          ? 'Keep the template structure unchanged and only fill in the blanks.'
          : '주어진 템플릿 줄 구성을 유지한 채 빈칸만 채워주세요.',
      };
    }
    const tgtLines = (question.targetCode || '').split('\n').map((l) => l.trim()).filter(Boolean);
    const isBalancedSnippet = (s: string) => {
      let p = 0, b = 0, c = 0;
      let q: '"' | "'" | '`' | null = null;
      for (let idx = 0; idx < s.length; idx++) {
        const ch = s[idx];
        if (q) {
          if (ch === '\\') { idx++; continue; }
          if (ch === q) q = null;
          continue;
        }
        if (ch === '"' || ch === "'" || ch === '`') { q = ch; continue; }
        if (ch === '(') p++;
        else if (ch === ')') { if (--p < 0) return false; }
        else if (ch === '[') b++;
        else if (ch === ']') { if (--b < 0) return false; }
        else if (ch === '{') c++;
        else if (ch === '}') { if (--c < 0) return false; }
      }
      return !q && p === 0 && b === 0 && c === 0;
    };
    const extractCaptureTokens = (snippet: string) => {
      const idents = new Map<string, number>();
      const ops = new Map<string, number>();
      const bump = (m: Map<string, number>, k: string) => m.set(k, (m.get(k) || 0) + 1);
      let k = 0;
      const scanInner = (s: string) => {
        let j = 0;
        while (j < s.length) {
          const ch = s[j];
          if (ch === '"' || ch === "'" || ch === '`') {
            j++;
            while (j < s.length) {
              if (s[j] === '\\') { j += 2; continue; }
              if (ch === '`' && s[j] === '$' && s[j + 1] === '{') {
                j += 2;
                let d = 1;
                const start = j;
                while (j < s.length && d > 0) {
                  if (s[j] === '{') d++;
                  else if (s[j] === '}') d--;
                  if (d > 0) j++;
                }
                scanInner(s.slice(start, j));
                j++;
                continue;
              }
              if (s[j] === ch) { j++; break; }
              j++;
            }
            continue;
          }
          if (/[A-Za-z_$]/.test(ch)) {
            let e = j + 1;
            while (e < s.length && /[A-Za-z0-9_$]/.test(s[e])) e++;
            bump(idents, s.slice(j, e));
            j = e;
            continue;
          }
          const tri = s.slice(j, j + 3);
          if (tri === '===' || tri === '!==') { bump(ops, tri); j += 3; continue; }
          const duo = s.slice(j, j + 2);
          if (['==', '!=', '<=', '>=', '=>', '&&', '||', '??', '++', '--', '+=', '-=', '*=', '/=', '%='].includes(duo)) {
            bump(ops, duo); j += 2; continue;
          }
          if ('+-*/%<>!?:='.includes(ch)) {
            bump(ops, ch);
          }
          j++;
        }
      };
      void k;
      scanInner(snippet);
      return { idents, ops };
    };
    for (let i = 0; i < tplLines.length; i++) {
      const tplLine = tplLines[i];
      const usrNorm = normSkel(usrLines[i]);
      if (!tplLine.includes('§')) {
        if (usrNorm !== normSkel(tplLine)) {
          return {
            passed: false,
            stdout: '',
            stderr: '',
            errorTitle: isEn ? 'Check Existing Lines' : '기존 코드 줄을 확인해주세요',
            errorMessage: isEn
              ? 'Keep existing JavaScript lines unchanged and only complete the blanks.'
              : '빈칸이 아닌 기존 줄은 수정하지 말고 빈칸만 채워주세요.',
          };
        }
      } else {
        const normTpl = normSkel(tplLine);
        const parts = normTpl.split(/(§+)/);
        const patternStr =
          '^' +
          parts
            .map((p) => (/^§+$/.test(p) ? '(.+?)' : p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')))
            .join('') +
          '$';
        const re = new RegExp(patternStr);
        const usrMatch = usrNorm.match(re);
        if (!usrMatch) {
          return {
            passed: false,
            stdout: '',
            stderr: '',
            errorTitle: isEn ? 'Check Blank Template' : '빈칸 외 코드를 확인해주세요',
            errorMessage: isEn
              ? 'Keep the surrounding code on the blank line intact.'
              : '빈칸이 있는 줄의 고정 코드는 그대로 둔 채 빈칸만 채워주세요.',
          };
        }
        const tgtNorm = normSkel(tgtLines[i] || '');
        const tgtMatch = tgtNorm ? tgtNorm.match(re) : null;
        for (let g = 1; g < usrMatch.length; g++) {
          const usrCap = usrMatch[g] || '';
          const tgtCap = tgtMatch?.[g] || '';
          const semiDelta = (usrCap.match(/;/g) || []).length - (tgtCap.match(/;/g) || []).length;
          const hasInjectionToken =
            semiDelta > 0 ||
            (usrCap.includes('//') && !tgtCap.includes('//')) ||
            (usrCap.includes('/*') && !tgtCap.includes('/*'));
          if (hasInjectionToken || (tgtCap && isBalancedSnippet(tgtCap) && !isBalancedSnippet(usrCap))) {
            return {
              passed: false,
              stdout: '',
              stderr: '',
              errorTitle: isEn ? 'Check Blank Value' : '빈칸 입력을 확인해주세요',
              errorMessage: isEn
                ? 'Fill only the missing expression without injecting extra statements.'
                : '추가 문장이나 괄호 불일치 없이 알맞은 값만 입력해주세요.',
            };
          }
          if (tgtCap) {
            const countTopCommas = (s: string) => {
              let c = 0, p = 0, b = 0, br = 0;
              let q: '"' | "'" | '`' | null = null;
              for (let x = 0; x < s.length; x++) {
                const ch2 = s[x];
                if (q) { if (ch2 === '\\') { x++; continue; } if (ch2 === q) q = null; continue; }
                if (ch2 === '"' || ch2 === "'" || ch2 === '`') { q = ch2; continue; }
                if (ch2 === '(') p++; else if (ch2 === ')' && p > 0) p--;
                else if (ch2 === '[') b++; else if (ch2 === ']' && b > 0) b--;
                else if (ch2 === '{') br++; else if (ch2 === '}' && br > 0) br--;
                else if (ch2 === ',' && p === 0 && b === 0 && br === 0) c++;
              }
              return c;
            };
            const tgtToks = extractCaptureTokens(tgtCap);
            const usrToks = extractCaptureTokens(usrCap);
            const sameIdents =
              usrToks.idents.size === tgtToks.idents.size &&
              Array.from(tgtToks.idents.entries()).every(([id, cnt]) => usrToks.idents.get(id) === cnt);
            const sameOps =
              usrToks.ops.size === tgtToks.ops.size &&
              Array.from(tgtToks.ops.entries()).every(([op, cnt]) => usrToks.ops.get(op) === cnt);
            const extraComma = countTopCommas(usrCap) > countTopCommas(tgtCap);
            if (!sameIdents || !sameOps || extraComma) {
              return {
                passed: false,
                stdout: '',
                stderr: '',
                errorTitle: isEn ? 'Use Expected Expression' : '요구된 식을 입력해주세요',
                errorMessage: isEn
                  ? 'Write the expression using the variables and operators taught in this step rather than a hardcoded output.'
                  : '출력 결과값을 직접 쓰지 말고 학습한 변수와 연산을 사용해 식을 완성해주세요.',
              };
            }
          }
        }
      }
    }
  }

  if (question.kind === 'fix_bug' && question.templateCode) {
    if (
      normalizeJsTokens(userCode) === normalizeJsTokens(question.templateCode) &&
      normalizeJsTokens(question.templateCode) !== normalizeJsTokens(question.targetCode || '')
    ) {
      return {
        passed: false,
        stdout: '',
        stderr: '',
        errorTitle: isEn ? 'Bug Not Fixed Yet' : '틀린 곳이 수정되지 않았습니다',
        errorMessage: isEn ? 'Fix the bug before running.' : '잘못된 코드를 찾아 수정한 뒤 실행해보세요.',
      };
    }

    const stripTrailingEmpty = (s: string) => s.replace(/\r\n/g, '\n').replace(/\n+$/, '').split('\n');
    const tplRaw = stripTrailingEmpty(question.templateCode);
    const usrRaw = stripTrailingEmpty(userCode);
    const tgtRaw = stripTrailingEmpty(question.targetCode || '');
    if (usrRaw.length !== tplRaw.length || tgtRaw.length !== tplRaw.length) {
      return {
        passed: false,
        stdout: '',
        stderr: '',
        errorTitle: isEn ? 'Keep Structure Intact' : '코드 줄 수를 유지해주세요',
        errorMessage: isEn ? 'Fix only the buggy line without adding or deleting lines.' : '줄을 추가하거나 삭제하지 말고 틀린 부분만 수정해주세요.',
      };
    }

    const expectedDiffIndices = new Set<number>();
    const userDiffIndices = new Set<number>();
    for (let i = 0; i < tplRaw.length; i++) {
      if (normalizeJsTokens(tplRaw[i]) !== normalizeJsTokens(tgtRaw[i])) {
        expectedDiffIndices.add(i);
      }
      if (normalizeJsTokens(usrRaw[i]) !== normalizeJsTokens(tplRaw[i])) {
        userDiffIndices.add(i);
        if (usrRaw[i].length !== tgtRaw[i].length) {
          return {
            passed: false,
            stdout: '',
            stderr: '',
            errorTitle: isEn ? 'Check Modified Line' : '수정한 줄 길이를 확인해주세요',
            errorMessage: isEn ? 'Fix only the buggy token in that line.' : '해당 줄의 틀린 부분만 알맞은 길이로 수정해주세요.',
          };
        }
      }
    }
    if (
      userDiffIndices.size > expectedDiffIndices.size ||
      Array.from(userDiffIndices).some((idx) => !expectedDiffIndices.has(idx))
    ) {
      return {
        passed: false,
        stdout: '',
        stderr: '',
        errorTitle: isEn ? 'Wrong Line Modified' : '수정한 줄 위치를 확인해주세요',
        errorMessage: isEn ? 'Fix only the buggy lines without rewriting other lines.' : '정상적인 줄은 건드리지 말고 틀린 곳이 있는 줄만 수정해주세요.',
      };
    }
    for (const idx of Array.from(userDiffIndices)) {
      const usrCmts = (usrRaw[idx].match(/\/\/|\/\*/g) || []).length;
      const tgtCmts = (tgtRaw[idx].match(/\/\/|\/\*/g) || []).length;
      if (usrCmts > tgtCmts || normalizeJsTokens(usrRaw[idx]) !== normalizeJsTokens(tgtRaw[idx])) {
        return {
          passed: false,
          stdout: '',
          stderr: '',
          errorTitle: isEn ? 'Check Bug Fix' : '수정 내용을 확인해주세요',
          errorMessage: isEn ? 'Fix the bug properly using the intended syntax rather than hardcoding.' : '결과값을 직접 넣지 말고 올바른 문법으로 틀린 곳을 고쳐주세요.',
        };
      }
    }
  }

  const cases =
    question.testCases && question.testCases.length > 0
      ? question.testCases
      : [{ id: 1, input: '', expectedOutput: question.expectedOutput ?? '' }];

  let lastStdout = '';
  for (const tc of cases) {
    const execOpts: JsExecOptions | undefined =
      (tc.domEvents && tc.domEvents.length > 0) || tc.initialStorage
        ? { domEvents: tc.domEvents, initialStorage: tc.initialStorage }
        : undefined;
    const execRes = evaluateJsLocally(userCode, starterDom, tc.input ?? '', execOpts);
    if (!execRes.success) {
      return {
        passed: false,
        stdout: execRes.stdout,
        stderr: execRes.stderr,
        errorTitle: execRes.errorTitle,
        errorMessage: execRes.errorMessage,
      };
    }
    lastStdout = execRes.stdout;

    if (execOpts && question.targetCode) {
      const targetRes = evaluateJsLocally(question.targetCode, starterDom, tc.input ?? '', execOpts);
      if (targetRes.success) {
        if (execRes.domSnapshot !== targetRes.domSnapshot) {
          return {
            passed: false,
            stdout: execRes.stdout,
            stderr: '',
            errorTitle: isEn ? 'DOM State Does Not Match Target' : '화면(DOM) 동작 결과가 목표와 다릅니다',
            errorMessage: isEn
              ? 'Triggering the UI event did not produce the expected DOM text, classes, or attributes.'
              : '클릭·입력 이벤트를 실행했을 때 화면의 텍스트·클래스·속성 변화가 목표와 일치하지 않습니다.',
          };
        }
        const actualStorage = ORIG_JSON_STRINGIFY(execRes.storageSnapshot || {});
        const targetStorage = ORIG_JSON_STRINGIFY(targetRes.storageSnapshot || {});
        if (actualStorage !== targetStorage) {
          return {
            passed: false,
            stdout: execRes.stdout,
            stderr: '',
            errorTitle: isEn ? 'Saved Storage Does Not Match' : 'localStorage 저장 값이 목표와 다릅니다',
            errorMessage: isEn
              ? `Expected storage: ${targetStorage}\nGot: ${actualStorage}`
              : `기대 저장값: ${targetStorage} / 실제 저장값: ${actualStorage}`,
          };
        }
      }
    }

    const actual = normalizeEndLines(execRes.stdout);
    const expected = normalizeEndLines(tc.expectedOutput ?? '');
    if (expected || !execOpts) {
      if (actual !== expected) {
        return {
          passed: false,
          stdout: execRes.stdout,
          stderr: '',
          errorTitle: isEn ? 'Output Does Not Match Expected' : '출력 결과가 기대값과 다릅니다',
          errorMessage: isEn
            ? `Expected:\n${expected}\nGot:\n${actual || '(empty)'}`
            : `기대 출력: ${expected || '(없음)'} / 실제 출력: ${actual || '(없음)'}`,
        };
      }
    }
  }

  return {
    passed: true,
    stdout: lastStdout,
    stderr: '',
  };
}
