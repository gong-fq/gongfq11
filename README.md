# Grammar Guru - AI英语语法导师

一个由龚凤乾教授设计的专业AI英语语法学习应用,采用DeepSeek大语言模型驱动,部署在Netlify平台。

## ✨ 特性

- 🤖 **智能对话**: 使用DeepSeek AI模型提供专业语法指导
- 🔒 **安全架构**: API密钥通过无服务器函数安全存储
- 🗣️ **语音功能**: 支持语音输入和文本朗读(纯文本,无标点符号)
- 🌐 **双语支持**: 自动识别中英文并用相应语言回复
- 💬 **优雅界面**: 现代化聊天界面,流畅的用户体验

## 📁 项目结构

```
grammar-guru-netlify/
├── index.html                    # 前端页面(原样保留)
├── netlify/
│   └── functions/
│       └── chat.js              # 无服务器函数(处理DeepSeek API)
├── netlify.toml                 # Netlify配置
├── package.json                 # Node.js依赖
└── README.md                    # 说明文档
```

## 🚀 部署到Netlify

### 方法一: 通过Netlify网站部署

1. **准备Git仓库**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **在Netlify创建新站点**
   - 访问 [Netlify](https://app.netlify.com/)
   - 点击 "Add new site" → "Import an existing project"
   - 连接你的Git仓库
   - 选择你的仓库

3. **配置构建设置**
   - Build command: `echo 'No build step required'`
   - Publish directory: `.`
   - Functions directory: `netlify/functions`

4. **添加环境变量**
   - 进入 Site settings → Environment variables
   - 添加新变量:
     - Key: `DEEPSEEK_API_KEY`
     - Value: `sk-cd14da7add11408c8c8282f8d678c1d0` (你的DeepSeek API密钥)

5. **部署**
   - 点击 "Deploy site"
   - 等待部署完成

### 方法二: 使用Netlify CLI

1. **安装Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

2. **登录Netlify**
   ```bash
   netlify login
   ```

3. **初始化项目**
   ```bash
   netlify init
   ```

4. **设置环境变量**
   ```bash
   netlify env:set DEEPSEEK_API_KEY "sk-cd14da7add11408c8c8282f8d678c1d0"
   ```

5. **部署**
   ```bash
   netlify deploy --prod
   ```

## 🔧 本地开发

1. **克隆项目**
   ```bash
   git clone <your-repo-url>
   cd grammar-guru-netlify
   ```

2. **安装依赖**
   ```bash
   npm install
   ```

3. **创建环境变量文件**
   
   在项目根目录创建 `.env` 文件:
   ```
   DEEPSEEK_API_KEY=sk-cd14da7add11408c8c8282f8d678c1d0
   ```

4. **启动本地开发服务器**
   ```bash
   netlify dev
   ```

5. **访问应用**
   
   打开浏览器访问: `http://localhost:8888`

## 🔑 安全说明

- ✅ API密钥存储在Netlify环境变量中,不会暴露在前端代码
- ✅ 所有API调用通过无服务器函数代理
- ✅ 前端只能访问 `/.netlify/functions/chat` 端点
- ⚠️ 请勿将 `.env` 文件提交到Git仓库

## 📝 主要改进

1. **安全性**: API密钥从前端移除,存储在服务器端环境变量
2. **架构**: 使用Netlify Functions实现无服务器后端
3. **语音功能**: 朗读时移除所有标点符号和emojis,只播放纯文本
4. **双语智能**: 根据用户输入语言自动切换回复语言
5. **原页面保留**: index.html外观和功能完全保持原样

## 🎯 使用说明

1. 在输入框输入英语语法问题(中文或英文)
2. 点击发送按钮或按Enter键
3. AI会用相应语言回复
4. 点击朗读按钮收听纯文本回复(无标点和符号)
5. 点击麦克风按钮使用语音输入(需浏览器支持)

## 🛠️ 技术栈

- **前端**: HTML5, CSS3, JavaScript
- **AI模型**: DeepSeek Chat API
- **部署**: Netlify (静态托管 + 无服务器函数)
- **语音**: Web Speech API

## 📄 许可证

MIT License

## 👨‍🏫 作者

设计者: 龚凤乾教授

---

如有问题或建议,欢迎提Issue或Pull Request!
