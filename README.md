# xiaodou-pet

可嵌入任意网页、React/Vue/Next 应用或浏览器插件的**小豆桌面宠物**（Xiaodou Companion）npm 包。

- **零外部运行时依赖**：不依赖 Tailwind / Lucide / Three.js，无需运行时外网请求。
- **Retina 480×600 高清渲染**：
  - 待机态使用 3 层 WebP + WebGL1 2.5D 转头与附近光标四层眼球跟随着色器（带 2D 降级）。
  - 动作流打包为单条预乘 RGB+Alpha H.264 视频流，使用 WebCodecs 按需 GOP 分片解码 + 2048×2048 GPU Slab LRU 纹理池（并内置 `<video>` 降级路径）。
- **无侵入透明覆盖层**：默认挂载为 `pointer-events: none` 全屏层，仅角色命中区与悬停操作栏响应交互，不拦截宿主页面点击。
- **完整交互与 AI Agent 联动**：拖拽拎起、重力下落缓冲、左右贴边探头、自定义选择器（如 `[data-composer-card]`）顶边停靠、双主题自适应正圆侧栏，以及自然低频的 AI Agent 状态联动（`setAgentState`）。

## 安装与引入

```bash
npm install xiaodou-pet
```

### ESM / Vite / Webpack / React / Vue

```js
import { createXiaodouPet } from 'xiaodou-pet';

const pet = createXiaodouPet({
  scale: 0.62,
  sound: false,
  autoRoam: true,
  hoverBarLayout: 'sides',
  theme: 'light',
  dockTargetSelector: '[data-composer-card]', // 可选：拖拽靠近目标元素顶边时自动停靠
});

// 触发动作 / 对话 / Agent 状态联动
pet.play('wave');
pet.say('今天也要元气满满 ✨');
pet.setAgentState('working', { message: '认真处理中…' });

// 卸载并释放 WebGL / WebCodecs / 显存
pet.destroy();
```

### 原生 HTML `<script>`（UMD）

```html
<script src="./dist/xiaodou-pet.js"></script>
<script>
  var pet = window.XiaodouPet.createXiaodouPet({ scale: 0.62 });
</script>
```

## API

### `createXiaodouPet(options)` / `new XiaodouPet(options)`

常用配置项（均可选）：

| 参数 | 默认值 | 说明 |
| --- | --- | --- |
| `container` | `document.body` | 挂载容器（非 `body` 时自动切换为 `position: absolute`） |
| `scale` | `0.62` | 相对视口的缩放倍率 |
| `groundMode` | `'bottom'` | `'bottom'`（贴近底部）或 `'center'`（居中舞台） |
| `bottomOffset` | `8` | 底部留白像素 |
| `initialX` | `'right'` | `'right' \| 'center' \| 'left' \| number` |
| `zIndex` | `2147483000` | 覆盖层层级 |
| `sound` | `false` | Web Audio 合成音效开关 |
| `autoRoam` | `true` | 空闲自主散步/思考/比心/办公/入睡 |
| `reducedMotion` | `false` | 减少动态效果模式 |
| `showHoverBar` | `true` | 悬停角色时显示快捷动作条 |
| `hoverBarLayout` | `'bottom'` | `'bottom'`（底部胶囊）或 `'sides'`（左右弧形正圆图标栏） |
| `theme` | `'dark'` | `'dark' \| 'light'`（悬停栏与气泡双主题适配） |
| `lang` | `'auto'` | `'auto' \| 'zh' \| 'en'` |
| `keyboardControls` | `false` | 是否启用全局快捷键（默认关闭以免冲突） |
| `dockTargetSelector` | `null` | 拖拽靠近匹配元素顶边时自动吸附站立 |
| `edgeSnap` | `true` | 是否允许拖到屏幕左右边缘贴边探头 |
| `gazeRadius` | `420` | 附近视线追踪有效半径（舞台坐标单位） |
| `agentOrganic` | `true` | 是否启用概率与冷却控制，避免 AI 频繁触发显得机械 |
| `onStateChange` | `null` | 状态变化回调 `(state) => void` |

实例方法：
- `mount()` / `unmount()` / `destroy()`
- `play(actionKey)`：`idle` / `wave` / `walk` / `jump` / `think` / `talk` / `love` / `success` / `work` / `sleep` / `peek`
- `say(text, durationMs)`
- `walkTo(x)` / `dock('left' | 'right', y)` / `undock()` / `perch(offsetRatio)` / `resetPosition()`
- `setAgentState(phase, meta)`：`idle` / `thinking` / `working` / `streaming` / `waiting` / `retry` / `success` / `error` / `aborted`
- `reactTyping(combo)` / `reactSend()` / `preview()`
- `setOptions(patch)` / `getState()`

## 兼容性说明

内置动作视频流采用 H.264 High Profile（`avc1.64001f`）编码，在支持 H.264 的现代桌面与移动端浏览器及 WebView 中可直接通过 WebCodecs 或 `<video>` 解码运行；若运行环境缺少 H.264 解码器，待机 2.5D 形象仍可正常显示。
