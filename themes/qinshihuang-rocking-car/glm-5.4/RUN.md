# 秦皇摇摇 · 梦核秦宫

秦始皇坐在喜羊羊儿童摇摇车上，置于秦宫大殿原本的皇位处。

## 运行

**直接打开（推荐，零依赖）**

```bash
open index.html        # macOS
# 或浏览器里直接拖入 index.html
```

`index.html` 是**单文件自包含**产物：Three.js 与全部程序化贴图、音频合成代码均已内联，
不需要网络、不需要 CDN、不需要构建。双击即可运行。

**本地 HTTP（可选）**

```bash
npm install            # 仅首次，装 three / esbuild / puppeteer-core
npm start              # http://127.0.0.1:8080/
# 或指定端口：node server.mjs 3000
```

**重新构建**

```bash
npm run build          # src/ → index.html + dist/app.js
```

## 技术栈

| 层 | 选型 |
|---|---|
| 渲染 | Three.js r169（`WebGLRenderer`，ACESFilmic + sRGB） |
| 后期 | `EffectComposer` → `GTAOPass`（环境光闭塞）→ `UnrealBloomPass` → 自定义 DreamShader（暗角/色散/颗粒/暗角呼吸）→ `OutputPass` |
| 几何 | 全部程序化：解析特征场形变头部、Lathe 车削、TubeGeometry、自定义参数化曲面屋顶、InstancedMesh |
| 材质 | `MeshPhysicalMaterial` + 程序化 Canvas 贴图（做旧塑料、彩画、石纹、皮肤、织金） |
| 音频 | Web Audio API 实时合成：五声音阶旋律 + 低音 + 和声 + 噪声打击 + 电机锯齿波 + 投币音 |
| 动画 | 自研非线性运动核（相位扭曲 + tanh 整形 + 种子化电机顿挫），纯函数、可测试 |
| 构建 | esbuild（IIFE 单文件打包） |
| 验证 | puppeteer-core + 本机 Chrome（无头） |

## 交互

- **拖拽** 环视，**滚轮 / 双指** 推近拉远
- **投币 · 一元**（或点击摇摇车 / 按空格）→ 启动电机、音乐、彩灯编排，秦始皇开始前仰后合
- `M` 静音 · `O` 自动环绕开关 · 灯效按钮循环切换（追光 / 碎星 / 彩虹 / 爆闪）
- 画质按钮切换高/省（DPR 2 ↔ 1）

## 场景内容

- **秦始皇**：冕冠 + 十二旒玉珠（会随摇动摆动）、交领右衽龙袍（织金团纹）、玉带板、玉珮、
  眉弓/鼻梁/鼻翼/唇/颧/下颌逐顶点雕刻的头部、独立眼球与眼睑、耳廓、胡须与髭。
- **喜羊羊摇摇车**：注塑外壳带合模线与螺丝、掉漆露灰底、泛黄、 mismatched 彩色侧板、
  起翘贴纸、52 颗可编程彩灯（InstancedMesh + instanceColor）、镀铬扶手与后视镜、
  投币箱与喇叭网罩、弹簧与隐藏轮。
- **秦宫**：24×20×9.6 m 大殿、22 根朱漆柱、斗拱层叠、额枋、彩画、参数化凹曲屋面、
  鸱吻、橼子、五盏宫灯、两座铜炭盆、御座屏风（蟠龙圆纹）、蟠龙御路毯、
  390 颗漂浮尘埃。
- **氛围**：夜、体积雾、暖色主光 + 冷色补光 + 橙色轮廓光、宫灯呼吸、炭火摇曳、
  梦核后期（暗角 + 色散 + 胶片颗粒 + 轻微桶形抖动）。

## 验证结果

实际启动本地 HTTP 并用 Chrome 无头浏览器验证（`node verify.mjs`）：

| 项目 | 结果 |
|---|---|
| WebGL | WebGL 2.0，`MAX_TEXTURE_SIZE` 16384 |
| 桌面 1600×1000 | 60 fps，0 console error，0 page error，0 failed request |
| 移动 390×844 | canvas 780×1688（DPR 2），无横向溢出，60 fps |
| 音频 | 点击投币后 `AudioContext.state === "running"`，master gain 0.85 |
| 交互 | 投币后 `state.playing === true`，按钮变「运转中」，HUD 点亮 |
| 场景统计 | 485 mesh，5 InstancedMesh，9 光源，52 彩灯 sprite |
| 单元测试 | `node --test` → **17/17 通过**（运动范围/确定性/非线性、灯效、音序、宫殿对称） |
| CLI | `node src/cli.js --json --frames 180` 正常输出场景报告 |

截图见 `screenshots/final/`：

- `desktop-1600x1000.png` — 桌面默认视角
- `desktop-1600x1000-riding.png` — 桌面投币运转中
- `mobile-390x844.png` — 移动端默认
- `mobile-390x844-riding.png` — 移动端投币运转中

## 已知限制

- 全部为程序化建模，无 GLTF/扫描资产；"高精度"体现在细分与程序化贴图，而非影视级资产。
- 皮肤/布料为 PBR 近似，无次表面散射（SSS 需自定义 shader，性价比低）。
- 音频为合成音色，非真实童声或采样；无头环境无法验证实际听感，仅验证了调度与上下文状态。
- 彩灯点光源只取最亮的 4 颗做真实照明，其余靠 emissive + sprite，属性能取舍。
- 自动播放策略要求用户先点击才能出声，这是浏览器限制而非 bug。
- 无头 Chrome 使用软件渲染，帧率数据仅供参考；真实 GPU 上应更高。
- 移动端未做触摸双指缩放（仅单指拖拽环视），滚轮缩放在触屏上不可用。
