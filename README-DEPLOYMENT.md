# 🚀 XDS网站部署指南

## 📋 部署平台对比

### Zeabur vs Vercel - 中美访问对比

| 特性 | Zeabur | Vercel |
|-----|--------|--------|
| **中国访问** | ✅ 很好（香港节点） | ⚠️ 较慢（有时被限制） |
| **美国访问** | ✅ 很好（旧金山节点） | ✅ 很好（全球CDN） |
| **免费额度** | $5/月 | 100GB流量/月 |
| **部署难度** | 简单 | 非常简单 |
| **推荐场景** | 中国+美国客户 | 全球客户（中国除外） |

### 🎯 你的情况：需要中美都能访问

**推荐方案**：
1. **主站 - Zeabur**（香港节点，中美都快）
2. **备用 - Vercel**（美国优先，全球CDN）

---

## 🌏 为什么Zeabur适合中美客户

### Zeabur优势：
- ✅ **香港节点（hkg1）**：中国大陆访问快
- ✅ **旧金山节点（sfo1）**：美国访问快
- ✅ **多区域部署**：可以同时部署到两个区域
- ✅ **无需备案**：香港节点不需要ICP备案

### Vercel问题：
- ⚠️ **中国访问慢**：CDN节点主要在海外
- ⚠️ **偶尔被墙**：某些地区可能访问不稳定
- ✅ **美国很快**：全球CDN，美国访问优秀

---

## 📦 Zeabur部署步骤（详细版）

### 第一步：推送代码到GitHub

已经配置好Git，现在需要：

```bash
# 1. 初始化Git仓库
git init

# 2. 添加所有文件
git add .

# 3. 提交
git commit -m "Initial commit: XDS responsive website"

# 4. 创建GitHub仓库后，连接并推送
git branch -M main
git remote add origin https://github.com/你的用户名/xds-website.git
git push -u origin main
```

### 第二步：部署到Zeabur

1. **访问**: https://zeabur.com
2. **登录**: 用GitHub账号登录
3. **创建项目**:
   - 点击 "Create Project"
   - 选择区域: **Hong Kong (hkg1)** ← 重要！
4. **添加服务**:
   - 点击 "Add Service"
   - 选择 "Git"
   - 选择你的GitHub仓库
5. **等待部署**:
   - Zeabur自动检测 `package.json`
   - 自动运行 `npm install`
   - 自动启动服务
6. **获取域名**:
   - 点击 "Networking"
   - 点击 "Generate Domain"
   - 获得: `xds-website-xxx.zeabur.app`

### 第三步：（可选）部署到Vercel备用

同样的代码，也可以部署到Vercel：
1. 访问 https://vercel.com
2. 用GitHub登录
3. Import Repository
4. 点击 Deploy
5. 获得备用域名

---

## 🎬 HandBrake视频压缩指南

### 目标：
- ✅ 保持1080p分辨率
- ✅ 保持高画质
- ✅ 减小文件大小（目标：< 20MB）

### 详细步骤：

#### 1. 打开HandBrake
- 拖入你的视频: `TDF Bike-Final-2K.mp4`

#### 2. 预设设置
- 选择: **"Web" → "Gmail Large 3 Minutes 720p30"**
- 然后手动调整...

#### 3. 关键设置（Summary标签页）
- **Format**: MP4
- **Web Optimized**: ✅ 勾选（重要！流式播放）

#### 4. Dimensions（尺寸）标签页
- **Width**: 1920
- **Height**: 1080
- 或者保持原始分辨率

#### 5. Video（视频）标签页 ⭐ 最重要
```
Video Codec: H.265 (x265)
Framerate (FPS): Same as source
Constant Framerate: 选择
Quality:
  - Constant Quality: ✅ 选这个
  - RF值: 23-25（推荐24）
    * 18 = 无损（文件大）
    * 23 = 高质量（推荐）
    * 28 = 中等质量（文件小）
Encoder Preset: Medium
Encoder Profile: Main10
Encoder Level: 4.1
```

#### 6. Audio（音频）标签页
- **Codec**: AAC
- **Bitrate**: 128 kbps（网页视频无需高音质）
- **Mixdown**: Stereo

#### 7. 保存设置
- 点击 "Start Encode"
- 输出文件名: `TDF-Bike-Final-Compressed.mp4`
- 等待压缩（可能需要5-10分钟）

### 🎯 预期结果：
- **原始**: 可能50-100MB
- **压缩后**: 15-25MB
- **画质**: 肉眼几乎看不出差别
- **分辨率**: 保持1080p

---

## 📊 视频优化对比

| 版本 | 编码 | 大小 | 画质 | 兼容性 |
|-----|------|------|------|--------|
| 原始 | H.264 | ~80MB | 100% | ✅✅✅ |
| 当前x265 | H.265 | ~40MB | 98% | ✅✅ |
| **推荐压缩** | H.265 RF24 | ~20MB | 95% | ✅✅ |
| 过度压缩 | H.265 RF28 | ~10MB | 85% | ✅✅ |

**推荐**: 使用 RF24 的H.265压缩版本，平衡质量和大小。

---

## 🔄 部署工作流

```
本地修改
   ↓
git add .
git commit -m "更新说明"
git push
   ↓
GitHub自动触发
   ↓
Zeabur自动部署（1-2分钟）
   ↓
网站自动更新
```

---

## 💡 高级技巧

### 多区域部署（Zeabur）
如果需要更好的全球访问：
1. 在Zeabur创建多个项目
2. 分别部署到:
   - **hkg1**（香港）- 中国客户
   - **sfo1**（旧金山）- 美国客户
3. 用DNS智能解析分流

### CDN加速（可选）
视频文件放到CDN：
- **Cloudflare R2**（免费10GB）
- **Backblaze B2**（免费10GB）
- 修改HTML中的视频URL

---

## 🆘 常见问题

**Q: Zeabur部署失败？**
A: 检查：
- package.json是否正确
- GitHub仓库是否公开
- 视频文件是否过大（建议<50MB）

**Q: 中国访问慢？**
A: 确保：
- 选择了香港节点（hkg1）
- 视频文件已压缩
- 开启了Web Optimized

**Q: 视频不播放？**
A: 检查：
- 浏览器控制台（F12）
- 视频路径是否正确
- 视频格式是否兼容

---

**作者**: cenco  
**邮箱**: 3044117306@qq.com  
**最后更新**: 2025-10-28

