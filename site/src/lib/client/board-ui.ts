/**
 * 週ページ: ボード（未対応 / 対応中 / 対応完了）と「過去の未対応」タブ
 *  - カードはサーバー側で描画済み（未対応列）。ここで localStorage のステータスに従って列へ移す
 *  - 設定・依存ファイルとの照合結果でハイライトする
 *  - 過去の未対応はブラウザから OSV.dev に問い合わせて作る（DOM は textContent で組み立てる）
 */

import { SEVERITY_RANK, type Severity } from "../../../../src/types/vuln.js";
import { safeUrl } from "../../../../src/shared/sanitize.js";
import { indexDeps, matchVuln, type MatchInput, type MatchResult } from "./match.js";
import { queryPast, type PastItem } from "./osv.js";
import { createCopyButton } from "./copy.js";
import { arrangeColumn } from "./order.js";
import { ChipSearch, createTag, matchesChips, syncTags, type Searchable, type TagKind } from "./chip-search.js";
import {
  STATUSES,
  STATUS_LABEL,
  loadDepHits,
  loadDeps,
  loadOrder,
  loadSettings,
  loadSnapshots,
  loadStatuses,
  migrateStatuses,
  recordDepHits,
  saveOrder,
  saveSnapshots,
  setStatus,
  type Status,
} from "./storage.js";

const base = document.body.dataset.base ?? "";
const cards = () => [...document.querySelectorAll<HTMLElement>(".vuln-card")];
const column = (s: Status) => document.querySelector<HTMLElement>(`[data-column="${s}"] .column-body`);

const LEVEL_STYLE: Record<number, { card: string[]; badge: string[]; label: string }> = {
  3: { card: ["ring-2", "ring-red-500", "bg-red-50"], badge: ["bg-red-600", "text-white"], label: "依存に該当" },
  2: { card: ["ring-2", "ring-amber-400"], badge: ["bg-amber-100", "text-amber-800"], label: "設定に一致" },
  1: { card: ["ring-1", "ring-sky-300"], badge: ["bg-sky-100", "text-sky-800"], label: "OS が一致" },
};
const ALL_LEVEL_CLASSES = Object.values(LEVEL_STYLE).flatMap((s) => [...s.card, ...s.badge]);

/** depsOnly: 依存ファイルに対象パッケージがある（影響範囲内、または判断できない）ものだけを表示する */
const filters = { matchedOnly: false, depsOnly: false, kevOnly: false, sev: new Set<string>() };
/** 過去の未対応タブの絞り込み（ホームとは別に持つ） */
const pastFilters = { sev: new Set<string>() };

const SEVERITY_KEYS = Object.keys(SEVERITY_RANK) as Severity[];

const boardPanel = () => document.querySelector<HTMLElement>('[data-panel="board"]');
const pastPanel = () => document.querySelector<HTMLElement>('[data-panel="past"]');
/** 検索欄の HTML が無ければ、入力欄だけを持つ見えない枠で代用する（初期化で落ちないように） */
function searchRoot(id: string): HTMLElement {
  const root = document.getElementById(id);
  if (root?.querySelector("input")) return root;
  const fallback = document.createElement("div");
  fallback.append(document.createElement("input"));
  return fallback;
}
const homeSearch = new ChipSearch(searchRoot("f-q"), () => applyFilters());
const pastSearch = new ChipSearch(searchRoot("past-q"), () => drawPast());

const lower = (xs: string[]) => xs.map((x) => x.toLowerCase());
const words = (s?: string) => (s ?? "").split(" ").filter(Boolean);

function searchableCard(card: HTMLElement): Searchable {
  const list = (s?: string) => lower((s ?? "").split("|").filter(Boolean));
  return {
    ids: lower(words(card.dataset.ids)),
    packages: words(card.dataset.pkgs),
    os: list(card.dataset.os),
    languages: list(card.dataset.langs),
    text: card.dataset.text ?? "",
  };
}

function parseMatch(card: HTMLElement): MatchInput | undefined {
  try {
    return JSON.parse(card.dataset.match ?? "") as MatchInput;
  } catch {
    return undefined;
  }
}

// ----------------------------------------------------------------
// ボード
// ----------------------------------------------------------------

function evaluate() {
  const settings = loadSettings();
  const deps = loadDeps().deps;
  const depIndex = indexDeps(deps);
  const statuses = loadStatuses();
  const hits = loadDepHits();
  const newHits: string[] = [];
  let inDepsCount = 0;

  for (const card of cards()) {
    const uuid = card.dataset.uuid!;
    const input = parseMatch(card);
    const m: MatchResult = input ? matchVuln(input, settings, depIndex) : { level: 0, reasons: [], deps: [], depNames: [] };
    card.dataset.level = String(m.level);
    card.dataset.inDeps = m.depNames.length ? "1" : "";
    if (m.depNames.length) inDepsCount++;
    const labels = card.querySelector<HTMLElement>(".dep-labels");
    if (labels) {
      labels.replaceChildren(...m.depNames.map((n) => createTag("pkg", n, homeSearch.hasTag("pkg", n))));
      // 2 行目（OS・言語・パッケージ）は何も無ければ隠す
      const row = labels.closest<HTMLElement>(".tag-row");
      const empty = !row?.querySelector("[data-tag-kind]");
      row?.classList.toggle("hidden", empty);
      row?.classList.toggle("flex", !empty);
    }
    if (m.level === 3) newHits.push(uuid);

    card.classList.remove(...ALL_LEVEL_CLASSES);
    const badge = card.querySelector<HTMLElement>(".match-badge")!;
    badge.classList.remove(...ALL_LEVEL_CLASSES);
    const reason = card.querySelector<HTMLElement>(".match-reason")!;
    const style = LEVEL_STYLE[m.level];
    if (style) {
      card.classList.add(...style.card);
      badge.classList.add(...style.badge);
      badge.textContent = style.label;
      badge.classList.remove("hidden");
      reason.textContent = m.reasons.join(" / ") + (m.deps.some((d) => d.fixed) ? ` → ${[...new Set(m.deps.map((d) => d.fixed).filter(Boolean))].join(", ")} 以上に更新` : "");
      reason.classList.toggle("hidden", m.level < 2);
    } else {
      badge.classList.add("hidden");
      reason.classList.add("hidden");
    }

    const status = statuses[uuid]?.status ?? "todo";
    const gone = Boolean(hits[uuid]) && m.level < 3 && status !== "done";
    card.querySelector(".gone-badge")?.classList.toggle("hidden", !gone);
    card.querySelector<HTMLSelectElement>(".status-select")!.value = status;
    const col = column(status);
    if (col && card.parentElement !== col) col.appendChild(card);
  }
  recordDepHits(newHits);
  updateDepsFilter(deps.length > 0, inDepsCount);
  sortColumns();
  applyFilters();
}

/** 並び順: 危険度 → CVSS スコア（大きい順）→ 設定との一致度 → KEV */
function rank(card: HTMLElement): number[] {
  return [
    SEVERITY_RANK[(card.dataset.sev ?? "unknown") as Severity] ?? 0,
    Number(card.dataset.cvss ?? 0),
    Number(card.dataset.level ?? 0),
    card.dataset.kev ? 1 : 0,
  ];
}

/** 並び順の比較（a が先なら負） */
function compareCards(a: HTMLElement, b: HTMLElement): number {
  const ra = rank(a);
  const rb = rank(b);
  for (let i = 0; i < ra.length; i++) if (ra[i] !== rb[i]) return rb[i] - ra[i];
  return 0;
}

function sortColumns() {
  const order = loadOrder();
  for (const s of STATUSES) {
    const col = column(s);
    if (!col) continue;
    const list = [...col.querySelectorAll<HTMLElement>(".vuln-card")];
    // 自動の並び順に、手で置いた位置を重ねる（order.ts）
    const auto = [...list].sort(compareCards);
    const byUuid = new Map(list.map((c) => [c.dataset.uuid!, c]));
    const sorted = arrangeColumn(auto.map((c) => c.dataset.uuid!), order, s).map((u) => byUuid.get(u)!);
    // 並びが変わらなければ DOM を触らない（全カードの付け直しは再レイアウトが重い）
    if (sorted.every((c, i) => c === list[i])) continue;
    col.append(...sorted);
  }
}

/** 列の件数（表示中のカードだけ数える） */
function updateColumnCounts() {
  for (const s of STATUSES) {
    const el = document.querySelector(`[data-column="${s}"] .column-count`);
    if (el) el.textContent = String(column(s)?.querySelectorAll(".vuln-card:not(.hidden)").length ?? 0);
  }
}

function applyFilters() {
  const chips = homeSearch.active();
  for (const card of cards()) {
    const ok =
      (!filters.matchedOnly || Number(card.dataset.level) > 0) &&
      (!filters.depsOnly || card.dataset.inDeps === "1") &&
      (!filters.kevOnly || card.dataset.kev === "1") &&
      (filters.sev.size === 0 || filters.sev.has(card.dataset.sev ?? "")) &&
      matchesChips(chips, searchableCard(card));
    if (card.classList.contains("hidden") === ok) card.classList.toggle("hidden", !ok);
  }
  updateColumnCounts();
  const panel = boardPanel();
  if (panel) syncTags(panel, homeSearch);
}

/** 依存ファイルを読み込んでいるときだけ「依存しているライブラリのみ表示」を出す。読み込んでいなければ無効にする */
function updateDepsFilter(hasDeps: boolean, shown: number) {
  const wrap = document.getElementById("f-deps-wrap");
  const box = document.getElementById("f-deps") as HTMLInputElement | null;
  const count = document.getElementById("f-deps-count");
  wrap?.classList.toggle("hidden", !hasDeps);
  if (!hasDeps && box) {
    box.checked = false;
    filters.depsOnly = false;
  }
  if (count) count.textContent = `（${shown} 件）`;
}

/** 直前のカード（無ければ null） */
function prevCard(card: HTMLElement): HTMLElement | null {
  let el = card.previousElementSibling;
  while (el && !el.classList.contains("vuln-card")) el = el.previousElementSibling;
  return el as HTMLElement | null;
}

/**
 * 1 枚だけ列を移す。照合結果は列に関係しないので、全カードの照合・並べ替えはやり直さない
 * （以前は evaluate() で全件をやり直していて、1 回の移動に 0.5 秒以上かかっていた）
 *
 * @param before この前に入れる（null は列の最後、"top" は列の先頭）。置いた位置は保存して、再読み込みしても残す
 */
function move(card: HTMLElement, status: Status, before: HTMLElement | null | "top") {
  const col = column(status);
  if (!col) return;
  const uuid = card.dataset.uuid!;
  const order = loadOrder();

  // このカードの直後に置いていたカードは、このカードの直前（無ければ列の先頭）の直後に付け替える
  const oldStatus = (card.closest<HTMLElement>("[data-column]")?.dataset.column ?? "todo") as Status;
  const oldPrev = prevCard(card)?.dataset.uuid ?? null;
  for (const e of Object.values(order)) if (e.after === uuid && e.status === oldStatus) e.after = oldPrev;

  setStatus(uuid, status);
  card.querySelector<HTMLSelectElement>(".status-select")!.value = status;
  const hits = loadDepHits();
  const gone = Boolean(hits[uuid]) && Number(card.dataset.level) < 3 && status !== "done";
  card.querySelector(".gone-badge")?.classList.toggle("hidden", !gone);

  if (before === "top") col.insertBefore(card, col.querySelector(".vuln-card"));
  else if (before && before !== card) col.insertBefore(card, before);
  else if (!before) col.appendChild(card);
  order[uuid] = { status, after: prevCard(card)?.dataset.uuid ?? null, at: new Date().toISOString() };
  saveOrder(order);
  updateColumnCounts();
}

/** ドラッグ中の位置（clientY）に入れるときの「この前に入れる」カード。null は列の最後 */
function dropTarget(col: HTMLElement, y: number, dragging: HTMLElement | undefined): HTMLElement | null {
  for (const c of col.querySelectorAll<HTMLElement>(".vuln-card:not(.hidden)")) {
    if (c === dragging) continue;
    const r = c.getBoundingClientRect();
    if (y < r.top + r.height / 2) return c;
  }
  return null;
}

/** 入る位置を示す線（1 本だけ使い回す） */
const dropLine = document.createElement("div");
dropLine.className = "drop-line pointer-events-none -my-1 h-1 rounded-full bg-brand-500";


function initBoard() {
  document.addEventListener("change", (e) => {
    const sel = e.target as HTMLElement;
    if (sel instanceof HTMLSelectElement && sel.classList.contains("status-select")) {
      const card = sel.closest<HTMLElement>(".vuln-card");
      // 選択肢で移したときは、移動先の列の先頭に入れる
      if (card && STATUSES.includes(sel.value as Status)) move(card, sel.value as Status, "top");
    }
  });

  // ドラッグ & ドロップ: カードの枠と ⋮⋮（中身 .card-body の外側）を掴んだときだけドラッグできる
  // pointerdown はマウス・タッチ・ペン共通（mousedown だけだとタッチで掴めない）
  let grabbed: HTMLElement | undefined;
  document.addEventListener("pointerdown", (e) => {
    const target = e.target as Element | null;
    const card = target?.closest?.<HTMLElement>(".vuln-card");
    if (!card) return;
    card.draggable = !target?.closest(".card-body");
    grabbed = card;
  });
  // 離したら掴んだカードだけ戻す（全カードは触らない）
  document.addEventListener("pointerup", () => {
    if (grabbed) grabbed.draggable = false;
    grabbed = undefined;
  });
  let dragging: HTMLElement | undefined;
  document.addEventListener("dragstart", (e) => {
    const card = (e.target as HTMLElement).closest?.<HTMLElement>(".vuln-card");
    dragging = card ?? undefined;
    if (card && e.dataTransfer) {
      e.dataTransfer.setData("text/plain", card.dataset.uuid!);
      e.dataTransfer.effectAllowed = "move";
      card.classList.add("opacity-50");
    }
  });
  document.addEventListener("dragend", (e) => {
    const card = e.target as HTMLElement;
    card.classList?.remove("opacity-50");
    if (card.classList?.contains("vuln-card")) card.draggable = false;
    dragging = undefined;
    dropLine.remove();
    document.querySelectorAll("[data-column]").forEach((c) => c.classList.remove("bg-brand-50"));
  });
  for (const s of STATUSES) {
    const col = document.querySelector<HTMLElement>(`[data-column="${s}"]`);
    if (!col) continue;
    const body = col.querySelector<HTMLElement>(".column-body");
    if (!body) continue;
    col.addEventListener("dragover", (e) => {
      e.preventDefault();
      col.classList.add("bg-brand-50");
      // 離すと入る位置に線を出す
      const before = dropTarget(body, e.clientY, dragging);
      if (dropLine.parentElement !== body || dropLine.nextElementSibling !== before) body.insertBefore(dropLine, before);
    });
    col.addEventListener("dragleave", (e) => {
      if (col.contains(e.relatedTarget as Node | null)) return; // 列の中で子要素をまたいだだけ
      col.classList.remove("bg-brand-50");
      if (dropLine.parentElement === body) dropLine.remove();
    });
    col.addEventListener("drop", (e) => {
      e.preventDefault();
      col.classList.remove("bg-brand-50");
      dropLine.remove();
      const uuid = e.dataTransfer?.getData("text/plain");
      const card = cards().find((c) => c.dataset.uuid === uuid);
      // 離した位置にそのまま入れる
      if (card) move(card, s, dropTarget(body, e.clientY, card));
    });
  }

  // 絞り込み
  const byId = <T extends HTMLElement>(id: string) => document.getElementById(id) as T | null;
  byId<HTMLInputElement>("f-matched")?.addEventListener("change", (e) => ((filters.matchedOnly = (e.target as HTMLInputElement).checked), applyFilters()));
  byId<HTMLInputElement>("f-deps")?.addEventListener("change", (e) => ((filters.depsOnly = (e.target as HTMLInputElement).checked), applyFilters()));
  byId<HTMLInputElement>("f-kev")?.addEventListener("change", (e) => ((filters.kevOnly = (e.target as HTMLInputElement).checked), applyFilters()));
  document.querySelectorAll<HTMLButtonElement>("[data-sev-filter]").forEach((b) =>
    b.addEventListener("click", () => {
      const s = b.dataset.sevFilter!;
      filters.sev.has(s) ? filters.sev.delete(s) : filters.sev.add(s);
      b.classList.toggle("ring-2", filters.sev.has(s));
      b.classList.toggle("ring-brand-500", filters.sev.has(s));
      applyFilters();
    }),
  );

  // カードの危険度: そのパネルのツールバーの危険度ボタンを押したのと同じにする（連動）
  document.addEventListener("click", (e) => {
    const badge = (e.target as Element | null)?.closest?.<HTMLElement>("[data-sev-toggle]");
    if (!badge) return;
    const sev = badge.dataset.sevToggle ?? "";
    if (!(SEVERITY_KEYS as readonly string[]).includes(sev)) return; // 想定外の値はセレクタに入れない
    const past = badge.closest<HTMLElement>("[data-panel]")?.dataset.panel === "past";
    document.querySelector<HTMLButtonElement>(past ? `[data-past-sev-filter="${sev}"]` : `[data-sev-filter="${sev}"]`)?.click();
  });

  // カードのタグ（OS・言語・パッケージ）: そのパネルの検索欄に追加 / 外す
  document.addEventListener("click", (e) => {
    const tag = (e.target as Element | null)?.closest?.<HTMLElement>("[data-tag-kind]");
    if (!tag) return;
    const panel = tag.closest<HTMLElement>("[data-panel]")?.dataset.panel;
    (panel === "past" ? pastSearch : homeSearch).toggleTag(tag.dataset.tagKind as TagKind, tag.dataset.tagValue!);
  });
}

// ----------------------------------------------------------------
// 過去の未対応タブ
// ----------------------------------------------------------------

let idIndex: Record<string, string> | undefined;
async function loadIdIndex(): Promise<Record<string, string>> {
  if (idIndex) return idIndex;
  try {
    const res = await fetch(`${base}/ids.json`);
    const data = await res.json();
    idIndex = data && typeof data.ids === "object" ? (data.ids as Record<string, string>) : {};
  } catch {
    idIndex = {};
  }
  return idIndex;
}

function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls = "", text?: string): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}

const SEV_BADGE: Record<Severity, string> = {
  critical: "bg-red-600 text-white",
  high: "bg-orange-500 text-white",
  medium: "bg-amber-400 text-amber-950",
  low: "bg-emerald-600 text-white",
  unknown: "bg-gray-300 text-gray-800",
};

function renderPastItem(item: PastItem, status: Status, gone: boolean): HTMLElement {
  const card = el("article", "rounded-lg border border-gray-200 bg-white p-3 text-sm shadow-sm");
  if (!gone) card.classList.add("ring-2", "ring-red-500", "bg-red-50");
  const top = el("div", "flex flex-wrap items-center gap-1");
  const sev = item.severity in SEV_BADGE ? item.severity : "unknown";
  const sevBtn = el(
    "button",
    `cursor-pointer rounded px-1.5 py-0.5 text-xs font-semibold hover:brightness-90 ${SEV_BADGE[sev]}`,
    `${sev === "unknown" ? "未評価" : sev[0].toUpperCase() + sev.slice(1)}${item.cvssScore ? ` ${item.cvssScore.toFixed(1)}` : ""}`,
  );
  sevBtn.type = "button";
  sevBtn.dataset.sevToggle = sev;
  sevBtn.title = "クリックでこの危険度に絞り込み";
  top.append(sevBtn);
  top.append(el("span", gone ? "rounded bg-gray-100 px-1.5 py-0.5 text-xs text-gray-600" : "rounded bg-red-600 px-1.5 py-0.5 text-xs font-semibold text-white", gone ? "依存から外れた" : "依存に該当"));
  if (item.published) top.append(el("span", "ml-auto text-xs text-gray-400", item.published.slice(0, 10)));
  card.append(top);
  // ID（2 行目。先頭の ID と別名）
  if (item.ids.length) {
    const idRow = el("div", "mt-1 flex flex-wrap items-center gap-1");
    idRow.append(createCopyButton(item.ids[0]));
    if (item.ids.length > 1) idRow.append(el("span", "text-xs text-gray-400", "別名:"), ...item.ids.slice(1).map(createCopyButton));
    card.append(idRow);
  }
  // ライブラリ名（3 行目）
  const names = [...new Set(item.deps.map((d) => d.name))];
  if (names.length) {
    const labels = el("div", "mt-1 flex flex-wrap gap-1");
    labels.append(...names.map((n) => createTag("pkg", n, pastSearch.hasTag("pkg", n))));
    card.append(labels);
  }
  card.append(el("p", "mt-1.5 font-medium text-gray-900", item.title));

  const depLine = el("p", "mt-1 text-xs text-gray-600");
  depLine.textContent = item.deps
    .map((d) => `${d.name}@${d.version}${d.fixed ? ` → ${d.fixed} 以上に更新` : "（修正版なし）"}${d.dev ? " [dev]" : ""}${d.approximate ? " [推定]" : ""}`)
    .join(" / ");
  card.append(depLine);

  const links = el("ul", "mt-2 flex flex-wrap gap-x-3 gap-y-0.5 text-xs");
  for (const l of item.links) {
    const u = safeUrl(l.url); // キャッシュ・スナップショットは改ざんされうるので描画直前に再検証
    if (!u) continue;
    const li = el("li");
    const a = el("a", "text-brand-700 hover:underline", l.label);
    a.href = u.href;
    a.target = "_blank";
    a.rel = "noopener noreferrer nofollow";
    a.referrerPolicy = "no-referrer";
    li.append(a, el("span", "text-gray-400", ` — ${u.host}`));
    links.append(li);
  }
  card.append(links);

  const label = el("label", "mt-2 flex items-center gap-1 text-xs text-gray-500", "ステータス ");
  const select = el("select", "rounded border border-gray-200 bg-white px-1 py-0.5 text-xs");
  for (const s of STATUSES) {
    const o = el("option", "", STATUS_LABEL[s]);
    o.value = s;
    select.append(o);
  }
  select.value = status;
  select.addEventListener("change", () => {
    if (!STATUSES.includes(select.value as Status)) return;
    setStatus(item.uuid, select.value as Status, item.provisional ? item.ids : undefined);
    void renderPast(false);
  });
  label.append(select);
  card.append(label);
  return card;
}

let pastItems: PastItem[] | undefined;
/** 絞り込み前の行（drawPast で絞り込んで描く） */
let pastRows: { item: PastItem; status: Status; gone: boolean }[] = [];

function searchablePast(item: PastItem): Searchable {
  const names = item.deps.map((d) => d.name);
  return { ids: lower(item.ids), packages: lower(names), text: [...item.ids, item.title, ...names].join(" ").toLowerCase() };
}

/** 過去の未対応を絞り込んで描く（重要度・検索欄） */
function drawPast() {
  const list = document.getElementById("past-list");
  if (!list) return;
  const chips = pastSearch.active();
  const sevCounts: Record<string, number> = {};
  const shown = pastRows.filter((r) => {
    if (!matchesChips(chips, searchablePast(r.item))) return false;
    sevCounts[r.item.severity] = (sevCounts[r.item.severity] ?? 0) + 1;
    return pastFilters.sev.size === 0 || pastFilters.sev.has(r.item.severity);
  });
  list.replaceChildren(...shown.map((r) => renderPastItem(r.item, r.status, r.gone)));
  document.querySelectorAll<HTMLElement>("[data-past-sev-filter]").forEach((b) => {
    const c = b.querySelector(".past-sev-count");
    if (c) c.textContent = String(sevCounts[b.dataset.pastSevFilter!] ?? 0);
  });
  const msg = document.getElementById("past-message");
  if (msg && pastRows.length && !shown.length) msg.textContent = "絞り込みに一致するものはありません。";
  else if (msg && pastRows.length) msg.textContent = "";
  const panel = pastPanel();
  if (panel) syncTags(panel, pastSearch);
}

async function renderPast(refetch: boolean, force = false) {
  const list = document.getElementById("past-list");
  const msg = document.getElementById("past-message");
  const count = document.getElementById("past-count");
  if (!list || !msg) return;
  const deps = loadDeps().deps;
  if (deps.length === 0) {
    pastRows = [];
    list.replaceChildren();
    msg.textContent = "右上の「設定」で package.json などの依存ファイルを読み込むと、過去の脆弱性も照合します。";
    if (count) count.textContent = "";
    return;
  }

  if (refetch || !pastItems) {
    msg.textContent = "OSV.dev で照合しています…";
    try {
      const ids = await loadIdIndex();
      migrateStatuses(ids);
      pastItems = await queryPast(deps, ids, force);
    } catch (err) {
      msg.textContent = `照合できませんでした（${err instanceof Error ? err.message : err}）。時間をおいて再照合してください。`;
      return;
    }
  }

  const thisWeek = new Set(cards().map((c) => c.dataset.uuid));
  const statuses = loadStatuses();
  const showDone = (document.getElementById("past-show-done") as HTMLInputElement | null)?.checked ?? false;
  const current = new Map(pastItems.map((i) => [i.uuid, i]));
  saveSnapshots(pastItems);
  recordDepHits(pastItems.map((i) => i.uuid));
  const snapshots = loadSnapshots<PastItem>();

  const rows: { item: PastItem; status: Status; gone: boolean }[] = [];
  for (const [uuid, item] of Object.entries({ ...snapshots, ...Object.fromEntries(current) })) {
    if (thisWeek.has(uuid)) continue; // 今週分はボードに出ている
    const status = statuses[uuid]?.status ?? "todo";
    if (status === "done" && !showDone) continue;
    rows.push({ item, status, gone: !current.has(uuid) });
  }
  // 危険度 → CVSS（大きい順）。依存から外れたものは最後
  rows.sort(
    (a, b) =>
      Number(a.gone) - Number(b.gone) ||
      (SEVERITY_RANK[b.item.severity] ?? 0) - (SEVERITY_RANK[a.item.severity] ?? 0) ||
      (b.item.cvssScore ?? 0) - (a.item.cvssScore ?? 0),
  );
  pastRows = rows;
  const open = rows.filter((r) => r.status !== "done").length;
  if (count) count.textContent = open ? `（${open}）` : "";
  msg.textContent = rows.length ? "" : "過去の脆弱性で、未対応のものはありません。";
  drawPast();
}

function initTabs() {
  const tabs = document.querySelectorAll<HTMLButtonElement>("[data-tab]");
  const show = (name: string) => {
    tabs.forEach((t) => {
      const active = t.dataset.tab === name;
      t.setAttribute("aria-selected", String(active));
      t.classList.toggle("border-gray-900", active);
      t.classList.toggle("text-gray-900", active);
      t.classList.toggle("border-transparent", !active);
      t.classList.toggle("text-gray-500", !active);
    });
    document.querySelectorAll<HTMLElement>("[data-panel]").forEach((p) => p.classList.toggle("hidden", p.dataset.panel !== name));
    if (name === "past") void renderPast(false);
    history.replaceState(null, "", name === "past" ? "#past" : location.pathname + location.search);
  };
  tabs.forEach((t) => t.addEventListener("click", () => show(t.dataset.tab!)));
  document.getElementById("past-refresh")?.addEventListener("click", () => void renderPast(true, true));
  document.getElementById("past-show-done")?.addEventListener("change", () => void renderPast(false));
  document.querySelectorAll<HTMLButtonElement>("[data-past-sev-filter]").forEach((b) =>
    b.addEventListener("click", () => {
      const s = b.dataset.pastSevFilter!;
      pastFilters.sev.has(s) ? pastFilters.sev.delete(s) : pastFilters.sev.add(s);
      b.classList.toggle("ring-2", pastFilters.sev.has(s));
      b.classList.toggle("ring-brand-500", pastFilters.sev.has(s));
      drawPast();
    }),
  );
  if (location.hash === "#past") show("past");
  else void renderPast(false); // タブの件数表示のため裏で照合（1 日キャッシュ）
}

// ----------------------------------------------------------------

initBoard();
initTabs();
evaluate();
window.addEventListener("vulnkb:changed", () => {
  pastItems = undefined;
  evaluate();
  void renderPast(true);
});
// 別タブでの変更を反映
window.addEventListener("storage", (e) => {
  if (e.key?.startsWith("vulnkb:")) {
    evaluate();
    void renderPast(false);
  }
});
