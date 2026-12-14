# 大秦梦核 · 始皇喜羊羊御座（二稿）

DeepSeek V4.1 Flash 在同一道 Prompt 上的第二份答卷，2026-12-14 在独立空目录中生成。首轮作答《永夜宫 · 始皇投币》保留在 [`../deepseek-v4.1-flash/`](../deepseek-v4.1-flash/)，两稿没有共享代码或资产。

## 打开

直接访问本目录的 `index.html`，或在本机启动静态服务后打开：

```bash
python3 -m http.server 8765 --directory themes/qinshihuang-rocking-car/deepseek-v4.1-flash-dream-ride
# http://127.0.0.1:8765/
```

根目录的 `index.html` 与 `assets/` 为生产构建；`previews/` 保留 8 张实机画面 WebP，专题页与 README 分别引用其中几张。完整 Vite 工程、测试与美术设计文档位于 `source/`。换到本机或其它子路径后仍可直接运行，构建使用相对资源路径。

首次进入后轻触画面或点击右上「御乐」启动音乐（浏览器要求用户手势）。点击「胶片」会在当前机位启动真实路径追踪；再点「胶片」或按 `Esc` 返回实时场景。

## 与首轮的主要差异

- 根目录交付从单文件 HTML 改为可重建的 Vite 工程：源码、测试、构建产物完整分离。
- 新增真实路径追踪模式（`three-gpu-pathtracer@0.0.24`，MIS、6 次反弹、2×2 分块、渐进采样），退出时完整恢复实时场景。
- 始皇头部改为约 7 万三角面的连续参数化雕塑，加入真实眼裂、独立眼球与眼睑、78 根眉发、三层须髯、十二旒冕冠、组玉佩、佩剑与翘头履。
- 摇摇车加入 20 组五色 LED、三只变色点光源、旧注塑塑料与手写贴纸/告示；原创 16 小节 132 BPM 五声童谣与 LED 共用节拍。
- 场景加入月洞门、巨月与远山、平面反射地砖、GTAO、Bloom、体积光柱、浮尘与自研梦核调色。

## 实测结果（2026-12-14）

测试环境：macOS / Chromium（agent-browser）/ 本机 GPU / Node.js 24。

```text
npm test
12 tests, 0 failures

npm run build
✓ built — index.html + assets/index-*.js + assets/src-*.js + assets/index-*.css
```

浏览器实测覆盖：

- 1440 × 900 桌面与 390 × 844 竖屏加载、五个镜头切换；
- 音乐启停、拖拽 / 滚轮 / 双击复位、键盘 `1–5` / `M` / `F` / `R` / `Esc`；
- 胶片模式进入、路径追踪渐进显影、退出后实时画面恢复；
- 彩灯追逐、摇动与弹簧次级运动持续变化；控制台无致命错误；
- 根目录构建经子目录静态服务加载，相对资源全部返回 200。

`previews/desktop.webp`、`closeup.webp`、`wide.webp` 为 1440 × 900 浏览器截帧，`mobile.webp` 为 390 × 844，`film.webp` 为 1600 × 900 的路径追踪运行画面。

## 已知限制

- 这不是离线收敛的渲染器；实时画面使用 WebGL 2、GTAO、Bloom 与程序化环境光，路径追踪仅在「胶片」模式中启用，样本会随时间累加。
- 路径追踪模式对显卡有要求，设备吃力时会停留在实时画面；实时模式的帧率低于 34 fps 时会自动降低渲染分辨率。
- `three-gpu-pathtracer@0.0.24` 无法正确着色 `MeshPhysicalMaterial`，胶片模式会把可见物理材质临时替换为参数等价的 `MeshStandardMaterial`，因此清漆与丝绒光泽会与实时画面略有差异；退出时恢复。
- 人脸是程序化风格化雕塑而非扫描模型；所有贴图、音乐与贴纸都由源码生成，没有外部素材。
- 音乐与路径追踪都必须由用户操作触发；无头浏览器验证了状态、画面与交互，不替代主观听音或观感评价。

## 重建

```bash
cd source
npm install
npm test
npm run build
rsync -a dist/ ../
```

更完整的运行、操作与需求对应说明见本目录的 [README.md](README.md)。
