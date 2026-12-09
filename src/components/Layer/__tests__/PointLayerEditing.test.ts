/**
 * PointLayer / PolylineLayer / PolygonLayer 的要素编辑（editingId / editingStyle / editend / expose）测试。
 *
 * 组件必须挂在 <Map> 下才能拿到 MAP_KEY，这里用最小宿主组件 provide 一个就绪的 map 上下文，
 * driver 用最小替身（只关心图层创建、事件和 raw 上的编辑方法）。
 */
import { describe, it, expect, vi } from 'vitest';
import { createApp, h, nextTick, provide, reactive, ref, shallowRef } from 'vue';
import { MAP_KEY } from '../../../context';
import { PointLayer } from '../PointLayer';

interface RawLayer {
  setFeatureStyle: ReturnType<typeof vi.fn>;
  enableEditing: ReturnType<typeof vi.fn>;
  disableEditing: ReturnType<typeof vi.fn>;
  getData: ReturnType<typeof vi.fn>;
}

function makeDriver() {
  const raws: RawLayer[] = [];
  const listeners: Record<string, Array<(e?: unknown) => void>> = {};
  const driver = {
    createPointLayer: vi.fn(() => {
      const raw: RawLayer = {
        setFeatureStyle: vi.fn(),
        enableEditing: vi.fn(),
        disableEditing: vi.fn(),
        getData: vi.fn(() => ({ tag: 'data' })),
      };
      raws.push(raw);
      return { __brand: 'LayerHandle', kind: 'custom', raw };
    }),
    addLayer: vi.fn(),
    removeLayer: vi.fn(),
    addEventListener: vi.fn((_target: unknown, type: string, cb: (e?: unknown) => void) => {
      (listeners[type] ??= []).push(cb);
      return () => {
        const arr = listeners[type] ?? [];
        const i = arr.indexOf(cb);
        if (i >= 0) arr.splice(i, 1);
      };
    }),
    __emit: (type: string, e?: unknown) => (listeners[type] ?? []).slice().forEach((cb) => cb(e)),
    __raws: raws,
  };
  return driver;
}

function mountPointLayer(initial: Record<string, unknown> = {}) {
  const driver = makeDriver();
  const mapCtx = shallowRef({ map: { __brand: 'MapHandle', raw: {} }, driver } as any);
  const props = reactive<Record<string, any>>({ data: { type: 'FeatureCollection', features: [] }, ...initial });
  const layerRef = ref<any>(null);
  const root = document.createElement('div');

  const app = createApp({
    setup() {
      provide(MAP_KEY, mapCtx);
      return () => h(PointLayer as any, { ...props, ref: layerRef });
    },
  });
  app.mount(root);

  return { app, props, driver, layerRef, root };
}

describe('vue-bmap 可视化图层编辑', () => {
  it('editingId 变化时切换编辑要素，并清掉旧要素高亮', async () => {
    const { props, driver } = mountPointLayer({ editingId: 'p1', editingStyle: { fillColor: '#ff7a00' } });
    const raw = driver.__raws[0];
    expect(raw.setFeatureStyle).toHaveBeenCalledWith('p1', { fillColor: '#ff7a00' });
    expect(raw.enableEditing).toHaveBeenCalledWith('p1', undefined);

    props.editingId = 'p2';
    await nextTick();
    expect(raw.setFeatureStyle).toHaveBeenCalledWith('p1', null);
    expect(raw.disableEditing).toHaveBeenCalledTimes(1);
    expect(raw.enableEditing).toHaveBeenLastCalledWith('p2', undefined);

    props.editingId = null;
    await nextTick();
    expect(raw.disableEditing).toHaveBeenCalledTimes(2);
  });

  it('图层重建后按最新 editingId 恢复编辑态', async () => {
    const { props, driver } = mountPointLayer({ editingId: 'p1' });
    expect(driver.__raws[0].enableEditing).toHaveBeenCalledWith('p1', undefined);

    // size 在构造项里 → 重建图层
    props.size = 24;
    await nextTick();
    expect(driver.__raws.length).toBe(2);
    expect(driver.__raws[1].enableEditing).toHaveBeenCalledWith('p1', undefined);
  });

  it('editstart / editend 透出到 onEditStart / onEditEnd', async () => {
    const onEditStart = vi.fn();
    const onEditEnd = vi.fn();
    const { driver } = mountPointLayer({ editingId: 'p1', onEditStart, onEditEnd });

    const e = { type: 'editend', value: { id: 'p1' } };
    driver.__emit('editstart', e);
    driver.__emit('editend', e);
    expect(onEditStart).toHaveBeenCalledWith(e);
    expect(onEditEnd).toHaveBeenCalledWith(e);
  });

  it('ref 句柄可命令式开关编辑、取当前编辑 id 与数据', async () => {
    const { driver, layerRef } = mountPointLayer();
    const raw = driver.__raws[0];

    layerRef.value.enableEditing('p1', { handleStyle: { size: 10 } });
    expect(raw.enableEditing).toHaveBeenCalledWith('p1', { handleStyle: { size: 10 } });
    expect(layerRef.value.getEditingId()).toBe('p1');

    layerRef.value.setFeatureStyle('p1', { size: 20 });
    expect(raw.setFeatureStyle).toHaveBeenCalledWith('p1', { size: 20 });

    layerRef.value.disableEditing();
    expect(raw.disableEditing).toHaveBeenCalledTimes(1);
    expect(layerRef.value.getEditingId()).toBeNull();
    expect(layerRef.value.getData()).toEqual({ tag: 'data' });
  });

  it('卸载时退出编辑并移除图层', () => {
    const { app, driver } = mountPointLayer({ editingId: 'p1' });
    app.unmount();
    expect(driver.__raws[0].disableEditing).toHaveBeenCalledTimes(1);
    expect(driver.removeLayer).toHaveBeenCalled();
  });
});
