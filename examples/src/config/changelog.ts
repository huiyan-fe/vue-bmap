/**
 * examples 首页「更新日志」数据（对齐 react-bmap examples 的 config/changelog.ts）。
 * 版本内容取自 git tag 历史（v1.0.0 / v1.0.1）与其后累积的待发布改动。
 * 发版时把顶部「未发布」改成正式版本号 + 日期即可。
 */
export interface ChangelogEntry {
  version: string;
  date?: string;
  changes: string[];
}

export const CHANGELOG: ChangelogEntry[] = [
  {
    version: '1.0.7',
    date: '2026-12-09',
    changes: [
      'feat：PointLayer / PolylineLayer / PolygonLayer 支持要素编辑——editingId / editingStyle / editingOptions props，editstart / editend / vertexdragstart / vertexdragging / vertexdragend / vertexdel 事件，ref 提供 enableEditing / disableEditing / setFeatureStyle / getEditingId / getData',
      'test：三个可视化图层测试页补齐编辑操作（点击进入编辑 / 结束编辑 / 读取编辑后数据）；examples API 文档补齐（标注 v1.0.7 新增）',
      'fix：TextLayer 创建时先 setData 再挂载，避免文字图集重建导致描边外出现暗边',
    ],
  },
  {
    version: '1.0.6',
    date: '2026-11-19',
    changes: [
      'feat：新增数据可视化图层（4.0+）——HeatmapLayer 热力图（size/unit/gradient/weightField 等）、ClusterLayer 点聚合（clusterRadius/clusterIcon/singleStyle/updateRealTime 等，点击聚合点自动 fitView），均支持 setData 数据驱动与事件',
      'feat：新增数据可视化图层 PointLayer（shape/size/icon/锚点等）、PolylineLayer（strokeStyle/纹理贴线等）、PolygonLayer（填充/纹理填充等）、TextLayer（文案/碰撞剔除/锚点等）',
      'feat：新增数据可视化图层 BarLayer（3D 柱体，value 驱动柱高/多段堆叠）、FlyLineLayer（飞线动画，arc/path 模式）、TrackLine（轨迹播放，命令式 ref 提供 start/resume/pause/stop/setSpeed/getSpeed/setOptions/setAutoFollow/setFollowOptions，progress/statuschange 事件，movePoint 车辆图标，renderStage/isLinear/linearTexture）',
      'feat：BarLayer / ClusterLayer 支持 renderStage；TextLayer 的 color 支持函数按要素动态取色；三个图层均补齐 test 页与文档',
      'feat：新增数据可视化图层 WebGLCustomLayer（自定义着色器，attributes/uniforms/textures/draw 声明式 + ref 运行时 setter）、DeckglLayer（deck.gl 接入，宿主自备 window.deck）、ThreejsLayer（three.js 接入，宿主自备 window.THREE）；GeoJSONSource 静态工具（normalize/replaceGeometry/extractPoints/toLineStrings/toPolygons）',
      'feat：新增 useEBikeRoute（电动车路线，4.0+）；driver 提供 createEntity（数据实体，配合 MVTLayer 等）',
      '类型：新增 MapLabelStyle / StyleExpress / ParkingSpotOptions、TruckRouteResult/TruckRouteLine/TruckRoutePlan/TruckTrafficCondition、LocalSearchSearchOption，以及 VisualPickEvent / GraphEventMap / ViewAnimationEventMap / TrackLineEventMap 等事件映射类型',
      'test：新增 13 个可视化图层/服务测试页；examples 补齐导航、API 文档与示例',
    ],
  },
  {
    version: '1.0.5',
    date: '2026-11-18',
    changes: [
      'feat：所有带 panel 的服务 hook（useLocalSearch / useDrivingRoute / useWalkingRoute / useRidingRoute / useTransitRoute / useTruckRoute / useBusLineSearch / useAutocomplete）支持 renderOptions.panel 直接传 ref<HTMLElement>，元素就绪后自动生效，无需 reactive + onMounted 手动赋值',
      'fix：注入上下文错误提示区分场景——「不在 setup() 同步调用」（onMounted 的 await 之后 / 定时器 / 事件回调）与「不在 <BMapProvider>/<Map> 内」分别给出可定位的提示，不再一律提示“必须用在 Provider 内”',
      'fix：examples 示例中 panel 用法修正——原示例在 setup 中传未就绪元素（或 Ref 对象），与实际可用写法不符；补充「panel 只需空容器、搜索框/按钮需自己实现」说明',
      'test：新增 8 个服务 hook 的 panel Ref 接线自动化测试（假 driver 断言 renderOptions.panel 从无到元素）',
    ],
  },
  {
    version: '1.0.4',
    date: '2026-11-03',
    changes: [
      'fix：loader 改用静态 import 引入 @baidumap/jsapi-loader，消除动态 import() 在下游打包时生成的 split chunk（曾导致裸 specifier 模块解析失败、地图子树不渲染）',
      'fix：BMapProvider 加载失败提示不再误导——仅加载类错误（jsapi-loader 抛出）提示检查 ak/白名单/网络，其它错误（如模块解析 TypeError）原样透出',
    ],
  },
  {
    version: '1.0.3',
    date: '2026-10-14',
    changes: [
      'Map：新增 onHeadingChange / onTiltChange 事件（4.0+，朝向/倾斜变化回调）',
      'Map：enablePreferredLanguage prop 现已生效（建图时下发 + 运行时切换；此前声明了但未接线）',
      'fix：Circle 关闭编辑后几何被还原（圆“恢复”原位/原半径）——ctorOnly 开关触发重建时保留编辑后的 center/radius',
      'fix：MapMask 进场首帧闪烁——配置型覆盖物改为在首帧瓦片绘制前挂载（Marker 等 GL 覆盖物挂载时机不变）',
      '文档：examples API 文档对齐 Vue 实现——BMapProvider errorFallback 更正为 error 具名插槽，移除 Map.errorFallback / InfoWindow.visible / PlaceDetail.children 等 React 残留条目',
    ],
  },
  {
    version: '1.0.2',
    date: '2026-10-09',
    changes: [
      '对齐 react-bmap，补齐全部功能：新增 API 在示例站与组件说明中均标注「v1.0.2 新增」',
      '补齐全部 service composable：useLocalSearch / useDrivingRoute / useWalkingRoute / useRidingRoute / useTransitRoute / useTruckRoute / useBusLineSearch / useAutocomplete / useBoundary / useLocalCity / useConvertor / useGeolocation / usePlaceDetail / usePanoramaService',
      '新增逃生舱：RawOverlay / RawControl（及 useRawOverlay / useRawControl）、CustomControl / CustomOverlay，挂载任意原生 Overlay / Control 或自定义 DOM 内容',
      '新增 useMapStatus：订阅地图状态快照（center / zoom / bounds / size / heading / tilt）',
      '补齐长尾图层：FillLayer / LineLayer / DOMLayer / PointIconLayer / PointShapeLayer / ThreeLayer / PanoramaCoverageLayer / BaiduLayer / PixelLayer / FeatureLayer',
      '补齐长尾覆盖物：MapMask（任意多边形遮罩）/ SimpleInfoWindow / PlaceDetail / PlaceDetailPanel',
      '新增全景 Panorama / PanoramaLabel 与右键菜单 ContextMenu / MenuItem',
      'Map：新增 customArea prop（个性化生效区域，4.0+），内部先 setMapStyle 兜底再 setCustomArea，首帧同步下发',
      'useConvertor：translate 内部按 100 点自动分批、并发请求再按序合并，支持 >100 点',
      'useGeocoder：新增 getPoints / getLocations 并发批量方法（Promise、保序、失败位 null）',
      'test 工程复刻 react-bmap 全部功能页；examples 示例站补齐全部示例与更新日志',
      'fix：Map 受控 center/zoom 与拖拽/缩放交互打架导致乱晃、缩放时中心漂移',
      'fix：Map enable* 交互开关与 bounds 的初始值在建图时未应用',
      'fix：工厂组件布尔开关 prop 声明 type:Boolean，支持裸属性写法（如 is-open / enable-dragging）',
      'fix：TrafficLayer 改手写组件，colors/edge 走 setColors/setEdge（原走构造函数被静默忽略）；DOMLayer 增加 createDom 别名',
      'fix：CustomOverlay 进场定位漂移、MapMask points 多边形模式、GeoJSONLayer dataSource 透传、FillLayer 描边样式需重建才生效等',
    ],
  },
  {
    version: '1.0.1',
    date: '2026-09-22',
    changes: [
      '构建关闭 sourcemap，产物更干净',
    ],
  },
  {
    version: '1.0.0',
    date: '2026-09-22',
    changes: [
      'vue-bmap 首个正式版本：声明式 Vue 3 组件库，封装百度地图 JSAPI',
      '兼容 JSAPI 3.0（2D）与 4.0（WebGL），运行时能力矩阵探测、v3/v4 差异自动降级',
      '提供地图容器、覆盖物、控件、图层与地理编码等核心组件与 composable',
      '统一常量来源，修复句柄型 prop 的依赖比较',
    ],
  },
];
