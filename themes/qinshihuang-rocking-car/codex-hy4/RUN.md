# 秦 · 喜羊羊摇摇车（中式梦核 3D 场景）

## 运行方式

**首选：直接打开单文件**

`index.html` 是完全自包含的单文件（Three.js 及全部源码已内联为 base64 ESM 模块），无需 CDN、无需构建、无需 npm。双击或用浏览器打开 `index.html` 即可运行（需支持 WebGL2 的现代浏览器；`file://` 下亦可）。

**推荐：本地 HTTP 服务**

```bash
npm install          # 仅构建/验证工具需要
npm run serve        # http://127.0.0.1:8848
```

或任意静态服务器：`python3 -m http.server 8848`，然后访问 `http://127.0.0.1:8848/`。

**从源码重建**

```bash
npm install
npm run build        # esbuild 打包 src/*.js -> index.html
npm run verify       # 单文件静态/语法检查
```

## 交互

| 操作 | 说明 |
| --- | --- |
| 拖拽 / 滚轮 / 右键 | OrbitControls 旋转 / 缩放 / 平移 |
| `1` `2` `3` `4` | 镜头预设（正面 / 近景 / 全景 / 侧面） |
| `M` 或「♪ 音乐」按钮 | 开关 Web Audio 童谣 + 机械音（首次点击后浏览器才允许发声） |
| 双击画面 | 投币并启动音乐 |
| 「镜头 · 自动」 | 切换自动环绕 |
| 「环境光闭塞」 | 开关 SSAO |
| 「复位视角」 | 回到默认镜头 |

## 技术栈

- **Three.js 0.160.1**（本地 npm 依赖，构建时打包进 HTML；运行时零网络请求）
- **esbuild 0.24.2**：把 `src/main.js` 及 6 个模块打成单个 ESM，再以 `data:text/javascript;base64` 内联
- **渲染**：WebGLRenderer + ACESFilmicToneMapping / sRGB 输出、PCFSoftShadowMap、2048² 阴影贴图
- **后处理**：EffectComposer → RenderPass → SSAOPass（环境光闭塞）→ UnrealBloomPass（彩灯辉光）→ OutputPass
- **环境光**：HemisphereLight + AmbientLight + 3 盏方向光（暖主光 / 冷轮廓光 / 红色补光）+ 4 盏宫灯 PointLight + 3 盏彩灯 PointLight + 加性光柱 shader + FogExp2
- **程序化贴图**：Canvas 2D 生成秦砖地、云雷纹青铜、旋子彩画、朱漆、龙袍团龙/海水江崖、缠枝金边、劣质塑料（褪色/划痕/合模线）、篆书匾额等；全部为运行时绘制，无外部图片
- **程序化建模**：LatheGeometry / ExtrudeGeometry / TubeGeometry / 变形 SphereGeometry 等；约 2033 个场景对象、1825 个 Mesh、105 个 Sprite
- **音频**：Web Audio API 纯合成 —— 音乐盒正弦泛音、五声音阶童谣旋律、三角波低音、噪声带通机械"咔哒"、弹簧吱呀、投币叮当、短反馈延迟模拟宫室混响
- **动画**：摇摇车用多谐波叠加 + 缓动包络 + 非周期"猛冲"的非线性摇动；弹簧压缩、羊身挤压延迟、头部/尾巴/铃铛次生摆动；秦始皇以相位延迟的阻尼响应前仰后合，24 串冕旒各自惯性摆动，袖/须/剑随动；彩灯 chasing + twinkle + HSL 循环 + 音频节拍响应

## 场景内容

- **秦宫**：三层台基与御道、朱漆立柱配柱础与鎏金竖棱、四组斗拱与额枋旋子彩画、藻井井口与轩辕镜、菱格窗、篆书匾额、玄色旌旗、铜鹤烛台、编钟、香炉、宫灯、帷幔、宫墙铜钉
- **喜羊羊摇摇车**：弧形摇轨与可见弹簧、褪色划痕塑料底座、投币口/喇叭网/铭牌、150+ 羊毛卷球体、卷角/铃铛项圈/耳朵/蹄、马鞍与把手、59 颗多彩闪烁灯泡（含 halo Sprite 与彩色点光源）
- **秦始皇**：变形球面雕塑的面部（眉骨/颧骨/鼻梁/下颌）、杏眼与瞳/高光、八字须与长髯、冕冠冕板与天河带、24 串玉珠旒、充耳、团龙黑衮服与海水江崖、交领右衽、玉带玉佩、蔽膝十二章纹、广袖、太阿剑与剑穗
- **梦核氛围**：暗紫雾、加性光柱、漂浮篆书符号、尘埃微粒、暗角与胶片颗粒

## 实测验证

用 Chrome 158（headless + SwiftShader 软件 WebGL）通过本地 HTTP 服务实测：

| 项 | 桌面 1440×900 | 移动 390×844 (DSF 2) |
| --- | --- | --- |
| 场景就绪 | ✅ | ✅ |
| 致命错误 / 404 / console error | 0 | 0 |
| 场景对象 / Mesh / Sprite | 2033 / 1825 / 105 | 同左 |
| 后处理 passes | 4 | 4 |
| Web Audio | running，旋律已调度 6+ 音符 | running，8+ 音符 |
| UI 按钮（音乐/镜头/AO/复位） | 全部响应 | 全部响应 |
| 动画前后采样 | 摇角、皇帝倾角、彩灯强度均变化 | 均变化 |
| Canvas | 1440×900 | 682×1477（CSS 390×844，像素比钳制 1.75） |

`node tools/check.mjs`：29/29 静态检查通过（单文件、无外链 script、base64 模块可解码、源码语法、关键 API/UI 文本齐备）。

真实运行截图：
- `screenshots/desktop.png`（1440×900）
- `screenshots/mobile-390x844.png`（390×844）

复现验证：`npm run serve` 后执行 `node tools/final-verify.mjs`（双端）与 `node tools/final-shots.mjs`（截图）。

## 已知限制

- 未使用真正的路径追踪 / 光追；"精致渲染"由 PBR 材质、PCF 软阴影、SSAO、Bloom、ACES 色调映射、程序化高清贴图与多光源环境光实现。
- 高精度为**程序化几何 + 程序化贴图**方案，非外部 glTF 扫描模型；人物面部为雕塑化写实风格，不是照片级扫描。
- 音乐为 Web Audio 实时合成的原创五声音阶童谣（非既有版权儿歌）；浏览器策略要求首次用户手势后才可发声。
- SSAO + Bloom + 2048² 阴影 + 约 1800 Mesh 较重；软件渲染（如 headless SwiftShader）帧率很低，真实 GPU 上表现正常；可用「环境光闭塞」按钮关闭 SSAO 降负载。像素比上限 1.75，超大屏不会无上限提升分辨率。
- 竖屏移动端会自动放宽 FOV 并拉近镜头；极端窄屏下 HUD 文字可能与画面重叠，但交互仍可用。
- 双击投币、音频开关依赖用户手势；`file://` 直开时某些浏览器对 AudioContext 有额外限制，用 HTTP 服务最稳妥。
