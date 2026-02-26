# Chronos Flow - 本地打包 APK 指南

本项目是一个基于 React + Vite 的 Web 应用。要将其转换为安卓 APK，我们推荐使用 **Capacitor**，这是目前最现代、最简单的方案。

> **注意**：传统的 ADT (Eclipse) 已经过时，请务必安装最新的 **Android Studio**。

## 第一步：准备本地环境
1. **安装 Node.js**: 从 [nodejs.org](https://nodejs.org/) 下载并安装 LTS 版本。
2. **安装 Android Studio**: 从 [developer.android.com](https://developer.android.com/studio) 下载并安装。
   - 安装过程中请确保勾选了 **Android SDK** 和 **Android SDK Platform**。

## 第二步：获取代码
1. 在您的电脑上创建一个新文件夹，例如 `ChronosFlow`。
2. 将本项目中的所有文件（`package.json`, `src/`, `public/`, `index.html`, `vite.config.ts` 等）复制到该文件夹中。

## 第三步：初始化项目 (在终端/命令行中执行)
打开终端，进入您的项目文件夹：

```bash
# 1. 安装项目依赖
npm install

# 2. 安装 Capacitor 核心工具
npm install @capacitor/core @capacitor/cli @capacitor/android

# 3. 初始化 Capacitor (App ID 可以自定义，例如 com.yourname.chronos)
npx cap init ChronosFlow com.chronos.flow --web-dir dist

# 4. 构建 Web 项目
npm run build

# 5. 添加安卓平台支持
npx cap add android
```

## 第四步：编译 APK
1. **同步代码到安卓工程**:
   ```bash
   npx cap copy android
   ```
2. **打开 Android Studio**:
   ```bash
   npx cap open android
   ```
3. **在 Android Studio 中生成 APK**:
   - 等待底部的进度条（Gradle Sync）完成。
   - 在顶部菜单栏选择：`Build` -> `Build Bundle(s) / APK(s)` -> `Build APK(s)`。
   - 编译完成后，右下角会弹出提示，点击 `locate` 即可找到生成的 `app-debug.apk`。

## 第五步：安装到手机
将生成的 `.apk` 文件通过数据线或微信发送到手机，点击安装即可！

---

### 🚀 解决 APK 运行白屏问题 (重要)
如果您在手机上打开 APK 看到的是白屏，通常是由以下原因造成的：

1. **资源路径错误 (已在代码中修复)**:
   - 确保 `vite.config.ts` 中的 `base: './'` 已设置。这会让应用使用相对路径加载图片和脚本。

2. **未执行构建命令**:
   - 在同步到安卓之前，**必须**先运行 `npm run build`。如果没有 `dist` 文件夹，APK 就会因为找不到网页内容而显示白屏。

3. **API 密钥丢失**:
   - 如果您的应用在启动时需要调用 Gemini API，请确保在本地打包时，您的电脑环境变量中已经设置了 `GEMINI_API_KEY`，或者直接在 `vite.config.ts` 中暂时硬编码您的密钥（仅限个人测试，请勿上传公开仓库）。

4. **调试模式查看错误**:
   - 您可以将手机连接电脑，在 Chrome 浏览器地址栏输入 `chrome://inspect/#devices`。
   - 找到您的应用并点击 `inspect`，在控制台 (Console) 中查看具体的报错信息。

5. **WebView 版本过低**:
   - 请确保您的安卓手机上的 "Android System WebView" 已更新到最新版本。
