# 秦始皇摇摇车

用来比较不同大模型对同一道 Three.js Prompt 的理解与实现能力。

## 目录

- `index.html`：主题档案页
- `gemini-4-neon/index.html`：可直接运行的编译产物
- `gemini-4-neon/source/`：Gemini 4 Neon 产物的完整源码
- `gemini-4-neon/previews/`：运行画面截图与动态记录
- `qwen4-35b-a3b/index.html`：Qwen4 35B-A3B 的单文件源码与可运行产物
- `qwen4-35b-a3b/previews/`：Qwen4 运行画面截图
- `codex-hy4/`：Hy4 的离线单文件、源码、构建工具与实测截图
- `codex-deepseek-v4.1-flash/`：DeepSeek V4.1 Flash 的构建、源码与测试
- `codex-glm-5.4/`：GLM 5.4 的离线单文件、模块源码与测试
- `codex-kimi-k3.1-pro/`：Kimi K3.1 Pro 的单文件、核心库、测试与实测截图
- `prompt.md`：原样保存的测试 Prompt

## 当前样本

- Prompt 来源：[X / @UFO2002616](https://x.com/UFO2002616/status/2128656455888949491)

### Gemini 4 Neon

- 来源：AI Studio 导出
- 技术栈：React 19、TypeScript、Three.js r187、Vite 8、Web Audio
- 验证：TypeScript 类型检查通过；4 个运动学测试通过；生产构建通过；Chromium WebGL 实机加载通过
- 已知提示：运行时会输出一条 `PCFSoftShadowMap` 已弃用的 Three.js warning，自动回退至 `PCFShadowMap`，不影响场景运行

### Qwen4 35B-A3B

- 形式：单文件 HTML，源码与产物合一
- 技术栈：Three.js 0.160、程序化 Canvas 纹理、UnrealBloomPass、Web Audio
- 加载：Three.js 通过 jsDelivr CDN 获取，并提供 fastly.jsdelivr 与 unpkg 回退
- 验证：CDN 资源全部返回 200；Chromium WebGL、入场、音乐、HUD 与移动端 Canvas 重排通过
- 已知提示：运行时会输出一条 Three.js `clearcoat` 材质属性提示，不影响场景运行

### Codex 独立生成实验

四份实现分别在独立空目录中由 Codex 生成，统一使用 `max` 思考强度，运行期间禁止读取其他模型目录或现有站点实现。

| 模型 | 交付 | 技术侧重点 |
| --- | --- | --- |
| Hy4 | 808 KiB 离线单文件 + 源码 | Three.js r160、SSAO、Bloom、59 颗彩灯 |
| DeepSeek V4.1 Flash | 179 KiB 单文件 + 源码 | Three.js r170、月洞门夜景、1546 Mesh |
| GLM 5.4 | 785 KiB 离线单文件 + 源码 | Three.js r169、GTAO、DreamShader、52 颗可编程灯 |
| Kimi K3.1 Pro | 单文件 + 核心库 + 测试 | Three.js r170、GTAO、胶片后处理、1392 Mesh |

发布侧只做了目录整理、截图转 WebP 和相对链接修正；模型实现未做交叉合并。各自的 `RUN.md` 记录运行方式、验证数据与已知限制。

## 验证

六个构建均已通过本地 HTTP 与 Chromium/WebGL 实机检查。Codex 四项另做了桌面与 `390 × 844`
移动端加载检查：Canvas 正常创建、无致命控制台错误、无横向溢出；音乐、彩灯和摇动交互均可触发。

## 重新构建

```bash
cd gemini-4-neon/source
npm install --legacy-peer-deps
npm run build -- --base=./
rsync -a dist/ ../

cd ../../codex-hy4 && npm install && npm run build
cd ../codex-deepseek-v4.1-flash && npm install && npm run build
cd ../codex-glm-5.4 && npm install && npm run build
```

`codex-kimi-k3.1-pro` 无需构建。所有构建均使用相对路径，以便部署在 GitHub Pages 子目录。
