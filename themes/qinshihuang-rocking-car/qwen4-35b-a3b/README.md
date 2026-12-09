# Qwen4 35B-A3B · 秦始皇摇摇车

单文件 Three.js 产物。`index.html` 同时是源码与可直接运行的构建，没有额外编译步骤。

## 产物信息

- 模型：Qwen4 35B-A3B
- 文件：`index.html`（约 112 KB）
- 渲染：Three.js 0.160.0、UnrealBloomPass、程序化 Canvas 纹理
- 音频：Web Audio 实时合成，无外部音频资源
- 依赖：Three.js 从 jsDelivr 加载，失败时依次尝试 fastly.jsdelivr 与 unpkg

## 验证

- CDN 探测与全部 Three.js 模块请求返回 HTTP 200
- Chromium WebGL 场景正常初始化，无 fatal 错误
- 入场按钮、音乐、静音与 HUD 工作正常
- 移动端 390 × 844 下 Canvas 正确重排
- 运行时有 Three.js `clearcoat` 材质属性提示，不影响场景渲染
