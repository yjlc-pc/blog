---
title: 给本地 LLM 装一个会说话的语音助手
date: 2026-08-06
category: tech
tags: ["LLM", "语音", "Python"]
description: 用 ASR + LLM + TTS 三条流水线在本地拼一个语音助手，踩过的坑和参数调优记录。
draft: false
---

## 为什么是本地

联网方案延迟和隐私都不太理想，家里这台机器带得动 7B 模型，就试试全本地。

## 流水线

ASR 用 Whisper，LLM 走 Ollama，TTS 用 Piper。三条管道用队列串起来。

## 调参记录

温度设 0.2 之后回答稳定很多，`max_tokens` 记得限制，不然 TTS 排队能排到明年。
