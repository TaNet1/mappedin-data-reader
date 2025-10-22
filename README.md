# Mappedin 地图数据读取器

这是一个用于读取和显示Mappedin地图数据的网页应用。

## 功能特性

- 加载Mappedin地图数据
- 以JSON格式显示完整的地图数据
- 下载JSON文件
- 复制数据到剪贴板

## 使用方法

### 方法1: 使用已构建的版本（推荐）

1. 直接访问以下链接：
   ```
   https://8000-iiwz90cwqr3ufichenem8-44f5d292.manus-asia.computer/
   ```

2. 点击"加载地图数据"按钮

3. 等待数据加载完成后，您可以：
   - 查看完整的JSON数据
   - 点击"下载 JSON"保存文件
   - 点击"复制到剪贴板"复制数据

### 方法2: 本地开发运行

如果您想在本地运行此项目：

1. 确保已安装Node.js和pnpm

2. 安装依赖：
   ```bash
   pnpm install
   ```

3. 启动开发服务器：
   ```bash
   pnpm dev
   ```

4. 在浏览器中打开 `http://localhost:8001`

### 方法3: 构建生产版本

1. 构建项目：
   ```bash
   pnpm build
   ```

2. 构建后的文件在 `dist/` 目录中

3. 使用任何HTTP服务器托管 `dist/` 目录，例如：
   ```bash
   cd dist
   python3 -m http.server 8000
   ```

## 技术栈

- **Vite**: 现代化的前端构建工具
- **Mappedin JS SDK**: 官方的Mappedin JavaScript SDK
- **纯JavaScript**: 无需框架，轻量级实现

## 项目结构

```
mappedin-reader/
├── index.html          # 主HTML文件
├── main.js            # 主JavaScript文件
├── package.json       # 项目配置
├── vite.config.js     # Vite配置
└── dist/              # 构建输出目录
```

## 凭证信息

当前使用的Mappedin凭证：
- **Map ID**: `68b8079e1fd31f000b00f6b1`
- **Key**: `mik_TmcJmohpc5cUYABxy587107e0`
- **Secret**: `mis_5uGBsPb2SlhnTwrBn1ZPiOayKV0iiBYKkvIsNi2QFtq932a10ad`

## 注意事项

1. 此应用仅用于读取地图数据，不渲染地图视图
2. 数据以JSON格式显示，便于查看和导出
3. 确保网络连接正常，以便访问Mappedin API

## 故障排除

### 问题：CDN加载失败

如果遇到"Failed to fetch dynamically imported module"错误，这是因为Mappedin的CDN在某些环境中可能被阻止。解决方案：

- 使用本项目的构建版本（已将SDK打包到本地）
- 或者检查浏览器扩展（如广告拦截器）是否阻止了CDN

### 问题：数据加载失败

如果点击按钮后没有反应或显示错误：

1. 打开浏览器开发者工具（F12）
2. 查看Console标签页中的错误信息
3. 检查Network标签页确认API请求是否成功

## 许可证

ISC

