/**
 * 列の並び順（手で置いた位置 + 自動の並び順）
 *
 *   - 手で置いたカードは「どのカードの直後か（after）」を覚えておき、そこに入れる（after が null なら列の先頭）
 *   - それ以外のカードは自動の並び順（危険度 → CVSS → 一致度 → KEV）。後から増えたカードもこちら
 *   - 直後に置いたはずのカードが同じ列に無ければ（別の列へ移ったなど）、自動の並び順の位置に入れる
 *
 * DOM に触らない純粋な関数にして、テストできるようにしている
 */

import type { OrderEntry, Status } from "./storage.js";

/**
 * @param autoSorted 列のカードの uuid（自動の並び順に並べたもの）
 * @param order      手で置いた位置
 * @param status     この列
 * @returns 表示する順の uuid
 */
export function arrangeColumn(autoSorted: string[], order: Record<string, OrderEntry>, status: Status): string[] {
  const present = new Set(autoSorted);
  const placed = autoSorted.filter((u) => order[u]?.status === status);
  const placedSet = new Set(placed);
  const result = autoSorted.filter((u) => !placedSet.has(u));

  // 置いた日時の古い順に入れる（後から置いたものほど、その時の見た目どおりになる）
  let pending = [...placed].sort((a, b) => order[a].at.localeCompare(order[b].at));
  // 直後のカードがまだ入っていないもの（置いたカードの後ろに置いたカード）は、次の周回で入れる
  while (pending.length) {
    const next: string[] = [];
    for (const u of pending) {
      const after = order[u].after;
      if (after === null) result.unshift(u);
      else if (result.includes(after)) result.splice(result.indexOf(after) + 1, 0, u);
      else if (present.has(after) && placedSet.has(after) && pending.includes(after)) next.push(u);
      else insertAuto(result, u, autoSorted); // 直後のカードがこの列に無い
    }
    if (next.length === pending.length) {
      // 互いを指していて入れられない（壊れたデータ）→ 自動の並び順で入れる
      for (const u of next) insertAuto(result, u, autoSorted);
      break;
    }
    pending = next;
  }
  return result;
}

/** 自動の並び順で自分より後ろのカードのうち、いちばん前にあるものの前に入れる */
function insertAuto(result: string[], u: string, autoSorted: string[]) {
  const rank = autoSorted.indexOf(u);
  const i = result.findIndex((x) => autoSorted.indexOf(x) > rank);
  if (i < 0) result.push(u);
  else result.splice(i, 0, u);
}
