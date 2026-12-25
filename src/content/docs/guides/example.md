---
head:
  - tag: meta
    attrs:
      name: robots
      content: noindex,nofollow
title: 第一次接入星桥 API
description: 了解 API Key、Base URL 和模型 ID 三项配置。
---

## 准备三项信息

| 配置项 | 内容 |
| --- | --- |
| Base URL | `https://astrabridgeapi.com/v1` |
| API Key | 在自己的星桥账户中创建，不要共享真实密钥 |
| 模型 ID | 以账户实际授权的模型列表为准 |

## 连接客户端

1. 在客户端选择支持 OpenAI Chat Completions 的自定义 API 配置（以客户端及目标模型协议为准）。
2. 输入上面的 Base URL 和自己的 API Key。
3. 选择账户可用的准确模型 ID，先进行一次简短测试。

:::caution[保护密钥]
不要把真实 API Key 放进公开截图、文章或代码仓库。
:::

## 遇到问题

检查接口地址、模型权限和账户余额。不同模型可能使用不同协议，具体以星桥最新文档和模型说明为准。

*此页为本地展示样稿，不作为生产接口验收结论。*
