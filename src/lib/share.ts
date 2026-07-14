import type { Dish, Menu, MenuDish } from '@/data/types';
import { DISHES } from '@/data/dishes';

/**
 * 分享数据编码：只编码菜单 ID、日期与菜品 ID 列表。
 * 由于 DISHES 为静态数据，Share 页面可通过 dishId 反查完整菜品信息。
 * 这样生成的 URL 足够短，可被 QR 码编码（避免 "Data too long" 错误）。
 */
export function encodeShareData(menu: Menu, _dishes: Dish[]): string {
  const payload = {
    i: menu.id,
    d: menu.date,
    m: menu.items.map((it) => ({ id: it.dishId, t: it.mealType })),
  };
  const json = JSON.stringify(payload);
  // 处理 Unicode（中文）的 Base64 编码
  return btoa(unescape(encodeURIComponent(json)));
}

export interface SharePayload {
  id: string;
  date: string;
  items: MenuDish[];
  dishes: Dish[];
}

export function decodeShareData(token: string): SharePayload | null {
  try {
    const json = decodeURIComponent(escape(atob(token)));
    const payload = JSON.parse(json);
    const items: MenuDish[] = (payload.m || []).map(
      (m: { id: string; t: MenuDish['mealType'] }) => ({
        dishId: m.id,
        mealType: m.t,
      }),
    );
    // 根据 items 中的 dishId 从静态 DISHES 重建完整菜品数据
    const dishIds = new Set(items.map((i) => i.dishId));
    const dishes = DISHES.filter((d) => dishIds.has(d.id));
    return {
      id: payload.i,
      date: payload.d,
      items,
      dishes,
    };
  } catch {
    return null;
  }
}
