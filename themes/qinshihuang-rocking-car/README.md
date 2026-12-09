# 秦始皇摇摇车

用来比较不同大模型对同一道 Three.js Prompt 的理解与实现能力。

## 目录

- `index.html`：主题档案页
- `gemini-4-neon/index.html`：可直接运行的编译产物
- `gemini-4-neon/source/`：Gemini 4 Neon 产物的完整源码
- `gemini-4-neon/previews/`：运行画面截图与动态记录
- `qwen4-35b-a3b/index.html`：Qwen4 35B-A3B 的单文件源码与可运行产物
- `qwen4-35b-a3b/previews/`：Qwen4 运行画面截图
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

## 重新构建

```bash
cd gemini-4-neon/source
npm install --legacy-peer-deps
npm run build -- --base=./
rsync -a dist/ ../
```

使用相对资源路径是为了让构建产物可以部署在任意子目录。
