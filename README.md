# icv-teach

智能网联汽车技术专业教学网站，基于 [VitePress](https://vitepress.dev) 重构。

## 背景

原项目 `car-teach` 运行在 Windows 下，基于 .NET 静态站点生成器，内容存放在 `input/` 目录。  
本项目 `icv-teach` 迁移到 Linux 下，基于 Node.js + VitePress 开发，使用 VitePress 默认主题，所有配置与内容文件均放在 `docs/` 目录下，内容与 `car-teach` 保持一致。

## 项目结构

```
icv-teach/
├── docs/                     # VitePress 文档根目录（配置 + 内容）
│   ├── .vitepress/
│   │   └── config.ts         # VitePress 配置（nav / sidebar）
│   ├── index.md              # 首页
│   ├── courses/              # 课程设置
│   ├── faculty/              # 师资队伍
│   ├── jobs/                 # 就业信息
│   ├── news/                 # 新闻动态
│   ├── students/             # 学生培养
│   ├── training-plan/        # 人才培养方案
│   └── files/                # 附件文件（PDF / DOCX / 图片等）
├── package.json
├── package-lock.json
└── README.md
```

## 快速开始

确保已安装 Node.js（建议 v18+）。

```bash
# 安装依赖
npm install

# 启动开发服务器（http://localhost:5173）
npm run docs:dev

# 构建静态站点（输出到 docs/.vitepress/dist）
npm run docs:build

# 预览构建结果
npm run docs:preview
```

## 主要变更说明

| 项目 | car-teach (原) | icv-teach (新) |
|------|---------------|----------------|
| 运行平台 | Windows | Linux (WSL) |
| 技术栈 | .NET / Razor | Node.js / VitePress |
| 内容目录 | `input/` | `docs/` |
| 配置目录 | (内置) | `docs/.vitepress/` |
| 主题 | 自定义 Razor 视图 | VitePress 默认主题 |
| Frontmatter | `Title:` / `NavigationTitle:` / `Xref:` | 标准 YAML `title:` / `order:` |
| 交叉引用 | `xref:path` | 普通 Markdown 相对链接 `[text](path)` |

## 注意事项

- 本项目因依赖 `esbuild`（VitePress 的构建依赖），**必须放在 Linux 原生文件系统**上运行（如 `/home/swan/icv-teach`），不要放在 Windows 挂载的 `/mnt/c/` 目录下，否则 `esbuild` 二进制会因文件系统权限问题无法执行（SIGSEGV）。
- 所有 Markdown 正文内容均保持与 `car-teach` 一致，仅做了 Frontmatter 格式转换和 `xref:` 引用的普通链接化处理。
