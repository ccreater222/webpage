# 秦始皇摇摇车

用来比较不同大模型对同一道 Three.js Prompt 的理解与实现能力。

## 目录

- `index.html`：主题档案页
- `gemini-4-neon/index.html`：可直接运行的编译产物
- `gemini-4-neon/source/`：Gemini 4 Neon 产物的完整源码
- `gemini-4-neon/previews/`：运行画面截图与动态记录
- `prompt.md`：原样保存的测试 Prompt

## 当前样本

- 模型：Gemini 4 Neon（AI Studio 导出）
- Prompt 来源：[X / @UFO2002616](https://x.com/UFO2002616/status/2128656455888949491)
- 技术栈：React 19、TypeScript、Three.js r187、Vite 8、Web Audio
- 验证：TypeScript 类型检查通过；4 个运动学测试通过；生产构建通过；Chromium WebGL 实机加载通过
- 已知提示：运行时会输出一条 `PCFSoftShadowMap` 已弃用的 Three.js warning，自动回退至 `PCFShadowMap`，不影响场景运行

## 重新构建

```bash
cd gemini-4-neon/source
npm install --legacy-peer-deps
npm run build -- --base=./
rsync -a dist/ ../
```

使用相对资源路径是为了让构建产物可以部署在任意子目录。
