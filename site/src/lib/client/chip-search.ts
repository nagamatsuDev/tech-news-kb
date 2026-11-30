/**
 * ラベル式の検索欄（ホームのボードと「過去の未対応」で 1 つずつ使う。状態は別々）
 *
 *   - 入力はフォーカスが外れた・Enter・最後の入力から 2 秒たったときにラベルになる（スペース区切りで 1 語 1 ラベル）
 *   - ラベルの種類と判定（ラベルどうしは OR）
 *       pkg / os / lang … カードのタグ（3 行目のパッケージ・OS・言語）から追加。それぞれの完全一致
 *       id      … 手入力の CVE / GHSA の ID。ID の完全一致
 *       partial … 手入力のそれ以外。カード本文の部分一致
 *   - 完全一致は黒枠・白背景、部分一致は枠なし・グレー背景（枠を含めて同じサイズ）
 */

/** カードのタグの種類 */
export type TagKind = "pkg" | "os" | "lang";
export type ChipKind = TagKind | "id" | "partial";
export interface Chip {
  kind: ChipKind;
  /** 照合に使う値（小文字） */
  value: string;
  /** 表示する文字（タグから追加したときは元の表記） */
  label?: string;
}

/** 照合に使うカードの情報（すべて小文字） */
export interface Searchable {
  ids: string[];
  packages: string[];
  os?: string[];
  languages?: string[];
  text: string;
}

const COMMIT_DELAY_MS = 2000;

/** CVE- / GHSA- で始まる語は、途中まででも ID の完全一致として扱う */
const ID_PREFIX = /^(cve|ghsa)-/i;

export function classifyToken(token: string): Chip {
  return { kind: ID_PREFIX.test(token) ? "id" : "partial", value: token.toLowerCase(), label: token };
}

export function tokenize(text: string): Chip[] {
  return text.split(/\s+/).filter(Boolean).map(classifyToken);
}

export function matchesChip(chip: Chip, s: Searchable): boolean {
  if (chip.kind === "pkg") return s.packages.includes(chip.value);
  if (chip.kind === "os") return (s.os ?? []).includes(chip.value);
  if (chip.kind === "lang") return (s.languages ?? []).includes(chip.value);
  if (chip.kind === "id") return s.ids.includes(chip.value);
  return s.text.includes(chip.value);
}

/** ラベルが 1 つも無ければすべて通す。あれば OR */
export function matchesChips(chips: Chip[], s: Searchable): boolean {
  return chips.length === 0 || chips.some((c) => matchesChip(c, s));
}

const sameChip = (a: Chip, b: Chip) => a.kind === b.kind && a.value === b.value;

const CHIP_BASE = "inline-flex items-center gap-0.5 rounded border px-1.5 py-0.5 text-xs leading-4 text-gray-900";
const CHIP_STYLE: Record<ChipKind, string> = {
  pkg: "border-gray-900 bg-white font-mono",
  os: "border-gray-900 bg-white",
  lang: "border-gray-900 bg-white",
  id: "border-gray-900 bg-white font-mono",
  partial: "border-transparent bg-gray-200",
};

export class ChipSearch {
  private chips: Chip[] = [];
  private timer: ReturnType<typeof setTimeout> | undefined;
  private readonly list: HTMLElement;
  private readonly input: HTMLInputElement;

  /**
   * @param root   検索欄の枠（中に input を 1 つ置いておく）
   * @param onChange ラベルまたは入力中の文字が変わったとき
   */
  constructor(
    root: HTMLElement,
    private readonly onChange: () => void,
  ) {
    this.input = root.querySelector("input")!;
    this.list = document.createElement("span");
    this.list.className = "contents";
    root.insertBefore(this.list, this.input);
    root.addEventListener("click", (e) => {
      if (e.target === root) this.input.focus();
    });

    this.input.addEventListener("input", () => {
      clearTimeout(this.timer);
      this.timer = setTimeout(() => this.commit(), COMMIT_DELAY_MS);
      this.onChange();
    });
    this.input.addEventListener("blur", () => this.commit());
    this.input.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.isComposing) {
        e.preventDefault();
        this.commit();
      } else if (e.key === "Backspace" && this.input.value === "" && this.chips.length) {
        this.remove(this.chips[this.chips.length - 1]);
      }
    });
  }

  /** 確定済みのラベル + 入力中の語（入力中も同じルールで絞り込む） */
  active(): Chip[] {
    return [...this.chips, ...tokenize(this.input.value)];
  }

  hasTag(kind: TagKind, value: string): boolean {
    return this.chips.some((c) => c.kind === kind && c.value === value.toLowerCase());
  }

  /** カードのタグを押したとき: 無ければ追加、あれば外す */
  toggleTag(kind: TagKind, value: string) {
    const chip: Chip = { kind, value: value.toLowerCase(), label: value };
    if (this.hasTag(kind, value)) this.remove(chip);
    else this.add([chip]);
  }

  private commit() {
    clearTimeout(this.timer);
    const chips = tokenize(this.input.value);
    this.input.value = "";
    if (chips.length) this.add(chips);
  }

  private add(chips: Chip[]) {
    for (const c of chips) if (!this.chips.some((x) => sameChip(x, c))) this.chips.push(c);
    this.render();
  }

  private remove(chip: Chip) {
    this.chips = this.chips.filter((c) => !sameChip(c, chip));
    this.render();
  }

  private render() {
    this.list.replaceChildren(
      ...this.chips.map((c) => {
        const el = document.createElement("span");
        el.className = `${CHIP_BASE} ${CHIP_STYLE[c.kind]}`;
        el.title = c.kind === "partial" ? "部分一致" : "完全一致";
        const label = document.createElement("span");
        label.textContent = c.label ?? c.value;
        const x = document.createElement("button");
        x.type = "button";
        x.className = "ml-0.5 cursor-pointer text-gray-500 hover:text-gray-900";
        x.textContent = "×";
        x.setAttribute("aria-label", `${c.label ?? c.value} を外す`);
        x.addEventListener("click", (e) => {
          e.stopPropagation();
          this.remove(c);
        });
        el.append(label, x);
        return el;
      }),
    );
    this.onChange();
  }
}

/** タグの見た目（種類ごとの色。選択中は黒） */
const TAG_STYLE: Record<TagKind, string> = {
  pkg: "border-gray-300 bg-white font-mono text-gray-700",
  os: "border-transparent bg-slate-100 text-slate-700",
  lang: "border-transparent bg-violet-50 text-violet-700",
};
const TAG_TITLE: Record<TagKind, string> = { pkg: "このライブラリ", os: "この OS", lang: "この言語" };

/** カードの 3 行目のタグ（OS・言語・パッケージ）。押すと検索欄に追加 / 外す */
export function createTag(kind: TagKind, value: string, selected: boolean): HTMLButtonElement {
  const b = document.createElement("button");
  b.type = "button";
  b.dataset.tagKind = kind;
  b.dataset.tagValue = value;
  b.textContent = value;
  styleTag(b, selected);
  return b;
}

export function styleTag(b: HTMLElement, selected: boolean) {
  // 状態が変わらないタグは触らない（入力のたびに全タグの class を書き直すと重い）
  if (b.dataset.styled === String(selected)) return;
  b.dataset.styled = String(selected);
  const kind = b.dataset.tagKind as TagKind;
  b.className = `cursor-pointer rounded border px-1.5 py-0.5 text-xs leading-4 hover:border-gray-900 ${
    selected ? `border-gray-900 bg-gray-900 text-white${kind === "pkg" ? " font-mono" : ""}` : TAG_STYLE[kind]
  }`;
  b.title = `クリックで${TAG_TITLE[kind]}に絞り込み`;
  b.setAttribute("aria-pressed", String(selected));
}

/** パネル内のタグの選択状態を検索欄に合わせる */
export function syncTags(scope: ParentNode, search: ChipSearch) {
  scope
    .querySelectorAll<HTMLElement>("[data-tag-kind]")
    .forEach((b) => styleTag(b, search.hasTag(b.dataset.tagKind as TagKind, b.dataset.tagValue!)));
}
