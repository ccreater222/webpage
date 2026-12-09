# 帝囿 · The Imperial Playground

独立同题 3D 实现：**Kimi K3.1 Pro**。场景、人物、建筑、纹样与声音均由本目录源码生成；没有使用现成模型、贴图或音频文件。

## 运行

需要联网加载 Three.js `0.170.0` 及官方附加模块（jsDelivr CDN）。需要支持 WebGL 2 的现代浏览器；首次载入与硬件速度有关。

```bash
cd <本目录>
python3 -m http.server 8765 --bind 127.0.0.1
```

打开 `http://127.0.0.1:8765/`。网页主体在 `index.html`，无构建步骤。请通过 HTTP 访问，不建议使用 `file://`，因为浏览器会限制模块加载。若 CDN 不可用，场景不能离线启动。

## 交互

- 拖拽旋转，滚轮/双指缩放；方向键也可旋转镜头。
- `V` 或“近观帝王”循环切换大殿、特写、初始视角；`R` 归位。
- `Space` 暂停/继续机械、人物、彩灯和音乐时间轴。
- `M` 或“入梦有声”开关 Web Audio 八音盒及机械底噪。因浏览器自动播放政策，必须点击或按键后启动。
- “梦境”切换 GTAO、Bloom 与胶片效果；`H` 隐藏/恢复界面。
- 尊重系统减少动态效果偏好：该偏好开启时，初始为暂停。

## 文件

- `index.html`：完整场景、CSS 界面、程序化几何与 Canvas 纹理、灯光、后期、音频及交互。
- `dream-core.js`：无图形依赖的弹簧摇摆、人物二阶跟随、彩灯函数与旋律调度库。浏览器加载用 `dream-core.mjs`。
- `DESIGN.md`：创作与实现设计。
- `tests.mjs`：零依赖 Node 单元及静态契约测试。
- `verify-browser.sh`：调用 `agent-browser` 的浏览器回归检查。
- `previews/desktop.webp`、`previews/mobile.webp`、`previews/close.webp`：真实 Chromium 场景截图。

核心库也提供 CLI：

```bash
node dream-core.js motion --steps 5 --json
node dream-core.js melody --seconds 2 --json
node tests.mjs
```

## 技术栈

- Three.js / WebGL 2，OrbitControls，RoundedBoxGeometry。
- MeshStandard / MeshPhysical PBR，程序化石砖、青铜、织物、皮肤及磨花塑料纹理，环境反射与局部动态光。
- ACES Filmic 色调映射，PCF 柔影，GTAO 环境光遮蔽，UnrealBloom，颗粒、暗角及雾。
- 阻尼弹簧驱动与多频传动扰动，人物骨盆/躯干分层滞后；逐灯泡非均匀追逐闪烁。
- Web Audio 振荡器、包络和滤波器合成原创五声音阶童谣与机械声。

## 实测（2026-12-09，Asia/Shanghai）

- `node tests.mjs`：4/4 通过，覆盖非线性运动、人物滞后、旋律音域/循环与页面必需接口。模块 JavaScript 已通过 `node --check`。
- `python3 -m http.server 8765 --bind 127.0.0.1` 实际启动，HTTP 页面和本地模块均成功返回。
- 独立 `agent-browser` Chromium 会话完成桌面 1440×1000、手机 430×932 和人物特写实测。
- 浏览器数据：1392 个 Mesh、约 597216 个三角面；页面就绪，无运行时或控制台异常。
- 暂停实测：`timeStable / angleStable / riderStable` 都为 `true`。
- 音频实测：点击后 `AudioContext.state === "running"`，再次点击关闭；已检查音频图与状态，未做人耳听音或录音分析。
- 镜头拖拽实测：相机坐标由 `[6.9,4.9,9.7]` 变为约 `[-0.009,6.237,10.895]`；预设切换和归位正常。
- 修复了动态脚本 CommonJS 分支导致的加载失败、加载遮罩拦截按钮、移动端主体裁切及羊脸装饰遮挡。

浏览器回归（需先启动 HTTP 服务，并安装 `agent-browser`）：

```bash
./verify-browser.sh http://127.0.0.1:8765/
```

## 已知限制

- 这是约 60 万面的程序化、风格化高精度场景，不是扫描级/影视级写实人物；面部、毛发和服装由细分几何、纹理与曲线模拟，没有骨骼绑定或布料求解。
- 使用实时 PBR + GTAO，而非真正的路径追踪；金属、皮肤与织物效果受浏览器实时光照近似限制。
- 宫殿是秦代意象的艺术化表达，并非考古复原；人物为虚构艺术形象。
- 当前以场景丰富度优先，几何没有实例化合批。集成显卡或旧手机可能较低帧率，可用“梦境”关闭重后期。
- 竖屏采用更远的专用初始镜头；窗口从桌面缩到竖屏时保留用户视角，可点“归位”恢复。
- 无 CDN 离线副本，未做 Safari、Firefox、低端 Android 或扬声器主观听感验证。
