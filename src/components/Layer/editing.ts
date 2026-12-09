/**
 * 要素编辑 —— PointLayer / PolylineLayer / PolygonLayer 共用的编辑态管理。
 *
 * SDK 图层的编辑能力（enableEditing / disableEditing / setFeatureStyle）是命令式的，
 * 组件只负责把 raw 和 props 给进来，切要素"先清旧高亮再开新"的顺序收在这里，
 * 避免三个图层各写一遍还写歪。
 */
import { stableStringify } from '../../utils/stableStringify';

/** 要素 id：SDK 支持 string | number | { id } 三种形态 */
export type LayerEditingId = string | number | { id: string | number };

/** 归一化成可比较的原始 id（{ id } 取 id） */
function normalizeId(id: LayerEditingId | null | undefined): string | number | null {
  if (id === null || id === undefined) return null;
  if (typeof id === 'object') return id.id ?? null;
  return id;
}

/** 编辑相关 props（Point / Polyline / Polygon 图层支持） */
export interface VisualLayerEditingProps {
  /** 要编辑的要素 id（GeoJSON feature.id）；传 null / undefined 结束编辑 */
  editingId?: LayerEditingId | null;
  /** 编辑中要素的高亮样式，内部调用 setFeatureStyle，结束编辑时清除 */
  editingStyle?: Record<string, unknown> | null;
  /** enableEditing 第二参，如 { handleStyle: { size, midSize, fillColor, strokeColor, strokeWeight } } */
  editingOptions?: Record<string, unknown>;
}

/** 可视化图层的命令式句柄（组件 expose） */
export interface VisualLayerRef {
  /** 原生图层实例（BMap.PointLayer 等） */
  getRaw(): unknown;
  /** 进入编辑：id 为 GeoJSON 要素 id，options 透传给 SDK（如 { handleStyle }） */
  enableEditing(id: LayerEditingId, options?: Record<string, unknown>): void;
  /** 退出编辑 */
  disableEditing(): void;
  /** 按 id 设置要素样式；style 传 null 恢复原样式 */
  setFeatureStyle(id: LayerEditingId, style: Record<string, unknown> | null): void;
  /** 当前处于编辑中的要素 id */
  getEditingId(): LayerEditingId | null;
  /** 图层当前数据（编辑结果已写回） */
  getData(): unknown;
}

export interface LayerEditingController {
  /** 按当前 props.editingId 同步编辑态（首次创建 / 图层重建后调用） */
  apply(props: VisualLayerEditingProps): void;
  /** editingStyle 变化：更新当前编辑要素的高亮 */
  syncStyle(props: VisualLayerEditingProps): void;
  /** editingOptions 变化：SDK 没有更新接口，重开一次编辑生效 */
  syncOptions(props: VisualLayerEditingProps): void;
  /** 退出编辑并清理（图层重建 / 卸载前） */
  dispose(): void;
  enableEditing(id: LayerEditingId, options?: Record<string, unknown>): void;
  disableEditing(): void;
  setFeatureStyle(id: LayerEditingId, style: Record<string, unknown> | null): void;
  getEditingId(): LayerEditingId | null;
}

/** rawOf：返回当前原生图层实例（图层未创建 / 已销毁时返回 null） */
export function createLayerEditing(rawOf: () => any): LayerEditingController {
  let editingId: LayerEditingId | null = null;
  let optionsKey: string | null = null;

  /** 退出编辑：清掉组件加的高亮并关闭编辑态 */
  const clear = (id: LayerEditingId | null) => {
    if (id === null) return;
    const raw = rawOf();
    if (!raw) return;
    try { raw.setFeatureStyle?.(id, null); } catch { /* ignore */ }
    try { raw.disableEditing?.(); } catch { /* ignore */ }
  };

  /** 进入编辑：先按 editingStyle 高亮，再 enableEditing(id, editingOptions) */
  const enter = (id: LayerEditingId, props: VisualLayerEditingProps) => {
    const raw = rawOf();
    if (!raw) return;
    if (props.editingStyle) {
      try { raw.setFeatureStyle?.(id, props.editingStyle); } catch { /* ignore */ }
    }
    try { raw.enableEditing?.(id, props.editingOptions); } catch { /* ignore */ }
    editingId = id;
    optionsKey = stableStringify(props.editingOptions);
  };

  return {
    apply(props) {
      const next = normalizeId(props.editingId);
      if (next === editingId) return;
      clear(editingId);
      editingId = null;
      if (next !== null) enter(next, props);
    },
    syncStyle(props) {
      if (editingId === null) return;
      const raw = rawOf();
      if (!raw) return;
      try { raw.setFeatureStyle?.(editingId, props.editingStyle ?? null); } catch { /* ignore */ }
    },
    syncOptions(props) {
      if (editingId === null) return;
      const key = stableStringify(props.editingOptions);
      if (key === optionsKey) return;
      const raw = rawOf();
      if (!raw) return;
      try { raw.disableEditing?.(); } catch { /* ignore */ }
      try { raw.enableEditing?.(editingId, props.editingOptions); } catch { /* ignore */ }
      optionsKey = key;
    },
    dispose() {
      clear(editingId);
      editingId = null;
      optionsKey = null;
    },
    enableEditing(id, options) {
      const raw = rawOf();
      if (!raw) return;
      const normalized = normalizeId(id);
      if (normalized === null) return;
      try { raw.enableEditing?.(normalized, options); } catch { /* ignore */ }
      editingId = normalized;
      optionsKey = stableStringify(options);
    },
    disableEditing() {
      clear(editingId);
      editingId = null;
    },
    setFeatureStyle(id, style) {
      const raw = rawOf();
      if (!raw) return;
      try { raw.setFeatureStyle?.(id, style); } catch { /* ignore */ }
    },
    getEditingId() {
      return editingId;
    },
  };
}
