---
title: 把 GRUB 刷成 Fluent 风格
date: 2026-07-28
category: tech
tags: ["Linux", "美化", "GRUB"]
description: 从零做一个 Fluent 风的 GRUB 主题，字体、圆角、模糊的取舍记录。
draft: false
---

## 思路

GRUB 主题本质是 TGA 贴图 + 脚本配置，所谓 Fluent 风就是毛玻璃 + 圆角。

## 做法

先在 GIMP 里画好背景层，再写 `theme.txt`。字体用了嵌入的 TGA，中文要单独处理。

## 坑

EFI 分区空间紧张，背景图压到 300KB 以内最稳。
