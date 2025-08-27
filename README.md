# Jrypt - 跨链加密货币交易平台

![项目截图](Jrypt_img.png)

## 项目简介

Jrypt 是一个基于以太坊区块链的去中心化加密货币交易平台，允许用户安全、快速地发送和接收加密货币。该平台提供直观的用户界面、实时交易记录和安全的钱包连接功能，旨在简化加密货币的转账体验。

## 核心功能

- **钱包连接**：通过 MetaMask 等以太坊钱包连接，安全管理用户资产
- **加密货币转账**：支持 ETH 及 ERC-20 代币的快速转账
- **交易记录**：实时显示区块链上的交易历史和详情
- **安全保障**：采用区块链技术确保交易的透明性和不可篡改性
- **响应式设计**：适配各种设备尺寸的现代化 UI 界面

## 技术栈

- **前端框架**：React 19.1.1
- **编程语言**：TypeScript
- **构建工具**：Vite
- **区块链交互**：ethers.js 5.5.2
- **样式框架**：Tailwind CSS
- **状态管理**：React Context API
- **图标库**：react-icons

## 快速开始

### 前提条件

- Node.js 14.x 或更高版本
- npm 6.x 或更高版本
- MetaMask 浏览器扩展
- 以太坊测试网(Goerli)ETH (用于测试交易)

### 安装步骤

1. 克隆本仓库

```bash
git clone https://github.com/oenlee85/jrypt.git
cd jrypt
```

2. 安装依赖

```bash
cd client
npm install
```

3. 启动开发服务器

```bash
npm run dev
```

4. 在浏览器中访问 `http://localhost:5173`

## 使用指南

1. 点击"Connect Wallet"按钮连接您的 MetaMask 钱包
2. 在转账表单中填写：
   - 接收方地址
   - 转账金额(ETH)
   - 关键词(用于生成相关 GIF)
   - 附加消息
3. 点击"Send Now"提交交易
4. 在 MetaMask 中确认交易
5. 交易完成后可在"Transactions"区域查看交易记录

## 主要组件

- **Navbar**：导航栏组件
- **Welcome**：首页欢迎和转账表单
- **Services**：服务特点展示
- **Transactions**：交易记录展示
- **TransactionContext**：管理区块链交互和状态
