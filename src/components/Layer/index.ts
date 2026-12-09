/**
 * Layer 组件 —— 使用 createLayerComponent 工厂生成（P2 覆盖主要图层，手写型图层见后续阶段）。
 */
import { createLayerComponent } from '../../utils/createComponent';
import type { Point } from '../../types';

export interface TileLayerOptions {
  transparentPng?: boolean; tileUrlTemplate?: string; zIndex?: number; copyright?: unknown;
  boundary?: string | string[]; opacity?: number; showRegion?: string; retry?: boolean; retryTime?: number; cacheSize?: number;
  tileLoadFunction?: (tile: HTMLImageElement, url: string) => void;
}
export interface NormalLayerOptions {
  visible?: boolean; opacity?: number; minZoom?: number; maxZoom?: number; zIndex?: number;
  enablePicked?: boolean; autoSelect?: boolean; popEvent?: boolean; isTop?: boolean; isLowText?: boolean;
  referCenter?: Point; pickWidth?: number; pickHeight?: number;
}
export interface GeoJSONLayerOptions {
  dataSource?: unknown; reference?: string;
  markerStyle?: unknown; polylineStyle?: unknown; polygonStyle?: unknown;
  minZoom?: number; maxZoom?: number; level?: number; visible?: boolean;
}
export interface DistrictLayerOptions {
  name?: string; adcode?: string; kind?: number; autoViewport?: boolean;
  strokeColor?: string; strokeWeight?: number; strokeOpacity?: number;
  fillColor?: string; fillOpacity?: number;
}
export interface CustomLayerOptions { databoxId?: string; geotableId?: string; q?: string; tags?: string; filter?: string; pointDensity?: number; }
export interface CanvasLayerOptions { zIndex?: number; paneName?: string; update?: Function; }

export type TileLayerProps = TileLayerOptions;
export type NormalLayerProps = NormalLayerOptions;
export type GeoJSONLayerProps = GeoJSONLayerOptions;
export type DistrictLayerProps = DistrictLayerOptions;
export type CustomLayerProps = CustomLayerOptions;
export type CanvasLayerProps = CanvasLayerOptions;

export const TileLayer = createLayerComponent<TileLayerProps>({ displayName: 'TileLayer', factory: (d, p) => d.createTileLayer(p) });
export const NormalLayer = createLayerComponent<NormalLayerProps>({ displayName: 'NormalLayer', factory: (d, p) => d.createNormalLayer(p) });
export const GeoJSONLayer = createLayerComponent<GeoJSONLayerProps>({ displayName: 'GeoJSONLayer', factory: (d, p) => d.createGeoJSONLayer(p) });
export const DistrictLayer = createLayerComponent<DistrictLayerProps>({ displayName: 'DistrictLayer', factory: (d, p) => d.createDistrictLayer(p) });
export const CustomLayer = createLayerComponent<CustomLayerProps>({ displayName: 'CustomLayer', factory: (d, p) => d.createCustomLayer(p) });
export const CanvasLayer = createLayerComponent<CanvasLayerProps>({ displayName: 'CanvasLayer', factory: (d, p) => d.createCanvasLayer(p) });
// TrafficLayer 为手写组件（colors/edge 需走 setColors/setEdge，构造函数不接受）
export { TrafficLayer } from './TrafficLayer';
export type { TrafficLayerOptions, TrafficLayerProps } from './TrafficLayer';

// ─── 高级瓦片图层（4.0+） ───
export interface RasterTileLayerOptions { url: string | ((x: number, y: number, z: number) => string); [k: string]: unknown; }
export interface WMSLayerOptions { url?: string; params?: Record<string, string>; [k: string]: unknown; }
export interface WMTSLayerOptions { url?: string; params?: Record<string, string>; [k: string]: unknown; }
export interface XYZLayerOptions { tileUrlTemplate?: string; [k: string]: unknown; }
export interface MVTLayerOptions { tileUrlTemplate?: string; [k: string]: unknown; }
export type RasterTileLayerProps = RasterTileLayerOptions;
export type WMSLayerProps = WMSLayerOptions;
export type WMTSLayerProps = WMTSLayerOptions;
export type XYZLayerProps = XYZLayerOptions;
export type MVTLayerProps = MVTLayerOptions;

export const RasterTileLayer = createLayerComponent<RasterTileLayerProps>({ displayName: 'RasterTileLayer', factory: (d, p) => d.createRasterTileLayer(p) });
export const WMSLayer = createLayerComponent<WMSLayerProps>({ displayName: 'WMSLayer', factory: (d, p) => d.createWMSLayer(p) });
export const WMTSLayer = createLayerComponent<WMTSLayerProps>({ displayName: 'WMTSLayer', factory: (d, p) => d.createWMTSLayer(p) });
export const XYZLayer = createLayerComponent<XYZLayerProps>({ displayName: 'XYZLayer', factory: (d, p) => d.createXYZLayer(p) });
export const MVTLayer = createLayerComponent<MVTLayerProps>({
  displayName: 'MVTLayer',
  factory: (d, p) => d.createMVTLayer(p),
  events: [
    { sdk: 'click', prop: 'onclick' }, { sdk: 'dblclick', prop: 'ondblclick' },
    { sdk: 'mousemove', prop: 'onmousemove' }, { sdk: 'mouseout', prop: 'onmouseout' },
  ],
});

// ─── 长尾图层（对齐 react-bmap） ───
export { PixelLayer } from './PixelLayer';
export type { PixelLayerOptions, PixelLayerProps } from './PixelLayer';
export { BaiduLayer } from './BaiduLayer';
export type { BaiduLayerOptions, BaiduLayerProps } from './BaiduLayer';
export { PanoramaCoverageLayer } from './PanoramaCoverageLayer';
export type { PanoramaCoverageLayerProps } from './PanoramaCoverageLayer';
export { FeatureLayer } from './FeatureLayer';
export type { FeatureLayerOptions, FeatureLayerProps } from './FeatureLayer';
export { DOMLayer } from './DOMLayer';
export type { DOMLayerOptions, DOMLayerProps } from './DOMLayer';
export { PointShapeLayer } from './PointShapeLayer';
export type { PointShapeStyle, PointShapeLayerOptions, PointShapeLayerProps } from './PointShapeLayer';
export { PointIconLayer } from './PointIconLayer';
export type { PointIconLayerEvent, PointIconStyle, PointIconLayerOptions, PointIconLayerProps } from './PointIconLayer';
export { FillLayer } from './FillLayer';
export type { FillStyleExpr, FillLayerStyle, FillLayerOptions, FillLayerEvent, FillLayerProps } from './FillLayer';
export { LineLayer } from './LineLayer';
export type { LineStyleExpr, LineLayerStyle, LineLayerOptions, LineLayerEvent, LineLayerProps } from './LineLayer';
export { ThreeLayer } from './ThreeLayer';
export type { ThreeObject, ThreeLayerInstance, ThreeLayerHook, ThreeLayerRef, ThreeLayerOptions, ThreeLayerProps } from './ThreeLayer';

// ─── 数据可视化图层（4.0+ Visualization） ───
export { HeatmapLayer } from './HeatmapLayer';
export type { HeatmapLayerOptions, HeatmapLayerProps } from './HeatmapLayer';
export { ClusterLayer } from './ClusterLayer';
export type { ClusterLayerOptions, ClusterLayerProps } from './ClusterLayer';
// 要素编辑（Point / Polyline / Polygon 共用）：props / 命令式句柄类型
export type { LayerEditingId, VisualLayerEditingProps, VisualLayerRef } from './editing';
export { PointLayer } from './PointLayer';
export type { PointLayerOptions, PointLayerProps } from './PointLayer';
export { PolylineLayer } from './PolylineLayer';
export type { PolylineLayerOptions, PolylineLayerProps } from './PolylineLayer';
export { PolygonLayer } from './PolygonLayer';
export type { PolygonLayerOptions, PolygonLayerProps } from './PolygonLayer';
export { TextLayer } from './TextLayer';
export type { TextLayerOptions, TextLayerProps } from './TextLayer';
export { BarLayer } from './BarLayer';
export type { BarLayerOptions, BarLayerProps } from './BarLayer';
export { FlyLineLayer } from './FlyLineLayer';
export type { FlyLineLayerOptions, FlyLineLayerProps } from './FlyLineLayer';
export { TrackLine } from './TrackLine';
export type { TrackLineOptions, TrackLineProps, TrackLineRef } from './TrackLine';

// ─── 外部库接入图层（4.0+ Visualization） ───
export { DeckglLayer } from './DeckglLayer';
export type { DeckglLayerOptions, DeckglLayerProps, DeckglLayerRef } from './DeckglLayer';
export { ThreejsLayer } from './ThreejsLayer';
export type {
  // 注：ThreeObject 与 ThreeLayer 同名同义（均为 any），已由上方 ThreeLayer 导出，这里不重复导出
  ThreejsLayerContext, ThreejsLayerHook,
  ThreejsLayerOptions, ThreejsLayerProps, ThreejsLayerRef,
} from './ThreejsLayer';
export { WebGLCustomLayer } from './WebGLCustomLayer';
export type {
  WebGLCustomLayerOptions, WebGLCustomLayerProps,
  WebGLCustomLayerContext, WebGLCustomLayerHook, WebGLCustomLayerRef,
} from './WebGLCustomLayer';
// GeoJSONSource：静态工具类（无组件形态），包装为 plain object 从 utils 再导出
export {
  GeoJSONSource, normalize, replaceGeometry, extractPoints, toLineStrings, toPolygons,
} from '../../utils/geojsonSource';
export type { GeoJSONSourceFeature, GeoJSONSourcePoints } from '../../utils/geojsonSource';
