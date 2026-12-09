# 永夜宫 · 始皇投币

一个可直接运行的 Three.js 实时 3D 场景：秦始皇帝乘坐发着五色灯光的喜羊羊儿童摇摇车，置于中式梦核风格的秦宫正殿。秦宫、人物、摇摇车、材质纹理、音乐与音效均由本目录源码独立生成，没有下载任何现成模型、贴图或音频。

## 运行

要求：Node.js 18+，浏览器支持 WebGL 2，能够访问 unpkg CDN（仅加载固定版本的 Three.js 代码）。

```bash
npm run serve
# 打开 http://127.0.0.1:4173/index.html
```

也可以直接使用任意静态服务器：

```bash
python3 -m http.server 4173
```

不要用 `file://` 直接打开。首次进入后点击“投币开摇”才会启动 Web Audio（浏览器自动播放限制）。

### 操作

- 鼠标/触摸拖动：环视
- 滚轮/双指：推近、拉远
- `声音`：开/关合成音乐与机械音
- `归位`：恢复初始镜头
- `画质`：在 SSAO+Bloom 高画质、均衡、省电之间切换
- `全屏`：进入/退出全屏
- 键盘：`Space` 开声音/静音，`R` 重置镜头

## 交付内容

| 路径 | 作用 |
| --- | --- |
| `index.html` | 最终单文件交付；内联全部场景源码与样式，仅从 CDN 引入 Three.js |
| `src/app.js` | 可维护的场景源码：宫殿、秦始皇、摇摇车、材质、动画、音频、后期 |
| `src/styles.css` | 开场票券、HUD、梦核叠层与移动端样式 |
| `src/index.template.html` | 单文件构建模板 |
| `tools/build.mjs` | 将 `src/app.js` 与样式内联为根目录 `index.html` |
| `tools/serve.mjs` | 本地静态 HTTP 服务 |
| `tools/render-cli.mjs` | 浏览器渲染 CLI，支持截图、诊断 JSON、机位覆盖 |
| `tests/scene.test.mjs` | 静态契约 + Chromium 桌面端真实运行测试；移动端由渲染 CLI 独立验证 |
| `DESIGN.md` | 独立视觉/技术设计与验收标准 |
| `artifacts/desktop-verification.png` | 1440×900 桌面端真实运行截图 |
| `artifacts/mobile-verification.png` | 390×844 移动端真实运行截图 |

重新构建：

```bash
npm install
npm run build
```

渲染一张诊断截图并输出 JSON：

```bash
node tools/render-cli.mjs --out artifacts/preview.png --quality high --json
```

## 技术栈

- Three.js `0.170.0`（ES Module + import map，固定 CDN 版本）
- WebGL 2 / PBR `MeshPhysicalMaterial`
- `EffectComposer`：`SSAOPass`、`UnrealBloomPass`、自定义 ACES 后色调、色差、暗角与胶片颗粒
- 程序化 CanvasTexture：黑石、漆器、织锦、漆画、雕龙屏、玉石、塑料橙皮纹、污渍划痕、窗格与标语
- `OrbitControls`、阻尼、闲置自动环绕
- Web Audio API 实时合成原创五声音阶儿童旋律、低音、沙锤、木鱼、电机嗡鸣、车轮吱呀与投币声
- Node.js 内置测试 + Playwright Chromium

## 实测结果

构建与自动验收日期：2026-12-09。测试环境：macOS / Chromium 140 / 当前工作目录 / SwiftShader 软件 WebGL（无 GPU 加速）。

```text
npm run build
Built index.html (179.1 KiB, app 158.7 KiB)

npm test
✔ single-file scene source contains the required visual and interaction contract
✔ live scene renders, animates nonlinearly, plays audio, and supports orbit
2 tests passed, 0 failed
```

移动端使用同一 Chromium 运行环境独立验证并生成截图（避免软件 WebGL 下同时开启多个复杂页面）：

```bash
node tools/render-cli.mjs \
  --out artifacts/mobile-verification.png \
  --width 390 --height 844 --wait 1700 --json
```

浏览器运行诊断（高画质，1200×750）：

```text
WebGL context   : WebGL 2 / Chromium 140
quality         : high (SSAO + bloom enabled)
meshes          : 1546
triangles       : 489162
face features   : 28
console errors  : 0
page errors     : 0
audio state     : running
audio analyser  : non-zero RMS (0.0215)
render frames   : advancing
```

已验证：

- 单文件 `index.html` 可由本地 HTTP 服务直接加载，无本地模块依赖。
- 场景包含秦宫、12 根漆柱、藻井、龙纹屏、月洞门、帷幔、灯笼、铜炉、陶俑守卫、仙鹤、御阶与玉璧纹样。
- 秦始皇包含程序化重塑头型、眼睑/虹膜/鼻梁/唇部/耳部/胡须/皱纹、冕冠十二旒、交领黑金礼服、绶带、腰带与玉佩。
- 喜羊羊摇摇车包含塑料橙皮纹、模缝、褪色贴纸、划痕污渍、车轮、镀铬把手、投币箱、扬声器格栅与多组 LED 彩灯。
- 摇车使用多频正弦 + 周期性机械顿挫 + 阻尼回弹；皇帝躯干、头部、冕旒、袖摆均以不同阻尼跟随。
- 彩灯有独立相位、追逐、坏灯闪烁；铜炉/灯笼火光独立闪动。
- Web Audio 在点击后进入 `running`，分析器测到非零输出；静音/恢复开关通过测试。
- 1440×900 桌面和 390×844 移动端均能载入、显示完整开场票券、进入场景并无致命控制台错误。

`artifacts/desktop-verification.png` 与 `artifacts/mobile-verification.png` 均为测试浏览器实际运行截图，不是静态概念图。

## 已知限制

- 这是实时 WebGL 方案，使用 SSAO、软阴影、PMREM 环境光与粒子营造环境光遮蔽和体积感，不是收敛的离线路径追踪器；在软件渲染设备上会自动降到均衡画质以保证可交互。
- 人脸是程序化成的风格化写实雕塑，不是扫描级数字人。口鼻、眼睑、胡须与衣物为独立的平滑曲面和程序纹理，不是用几何方块拼贴；但近看仍保留鲜明的风格化处理。
- 所有贴图与音乐均由代码实时生成，因此不同显卡、浏览器和字体环境下的材质、灯光明暗和字形会有少量差异。
- Three.js 从网络 CDN 加载；离线环境需要自行将 Three.js 固定版本内联/本地化。
- Web Audio 必须由用户点击启动；自动测试能验证音频图运行与非零电平，但不包含主观听感评价。
- 高画质开启 SSAO 和 Bloom 时对 GPU 有要求。本机自动化环境是 SwiftShader 软件 WebGL，因此自动测试默认使用均衡画质；高画质模式已单独启动验证。
