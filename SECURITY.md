# 欧阳漫画 · 软件信息与反馈

欧阳漫画是面向小说推文与漫画创作者的 Windows 桌面客户端，通过独立窗口使用在线漫画制作服务。

## 软件信息

| 项目 | 内容 |
| --- | --- |
| 软件名称 | 欧阳漫画 |
| 当前版本 | v1.3.3 |
| 适用系统 | Windows 10 / 11（64 位） |
| 项目维护账号 | [qcdwl](https://github.com/qcdwl) |
| 客服微信 | `mechodd` |
| 主下载站 | [downloads.xylos.cn](https://downloads.xylos.cn) |
| 版本发布页 | [GitHub Releases](https://github.com/qcdwl/manhua/releases/tag/v1.3.3) |

## 下载与安装

- 安装版：下载 `Ouyang-Manhua-Setup-1.3.3.exe`，双击文件，按安装向导提示操作。
- 免安装版：下载 `Ouyang-Manhua-1.3.3-Portable.zip`，完整解压后运行文件夹中的 `欧阳漫画.exe`，保留同目录的其他文件。
- 两种版本均需要联网。打开后注册或登录，按教程配置所需接口与模型。
- 更新时先退出正在运行的软件，再安装新版或解压新版文件夹。

## 文件信息与校验

[下载 SHA256SUMS.txt](downloads/v1.3.3/SHA256SUMS.txt) · [查看版本文件清单](downloads/v1.3.3/release-manifest.json)。

| 文件 | 大小（字节） | SHA-256 |
| --- | ---: | --- |
| `Ouyang-Manhua-1.3.3-Portable.zip` | 162499683 | `e744720679a3896626c37598eda72969718b6d28eadc06d3cce43308c83d208e` |
| `Ouyang-Manhua-Setup-1.3.3.exe` | 121537443 | `7a0edce2c1e62f8e4b70985037fdca7a90bb795b6e0efb319ce4e08263853378` |

需要核对下载文件时，可在 PowerShell 中使用：

```powershell
Get-FileHash -LiteralPath '.\Ouyang-Manhua-Setup-1.3.3.exe' -Algorithm SHA256
```

使用免安装版时，将上述文件名换成 ZIP 文件名，与对应的 SHA-256 比较。校验值对应 GitHub v1.3.3 发布附件，用于核对文件一致性。

## 客户端源码与构建记录

[客户端源码](https://github.com/qcdwl/manhua/tree/main/desktop) · [构建工作流](https://github.com/qcdwl/manhua/blob/main/.github/workflows/build-ouyang.yml) · [v1.3.3 构建记录](https://github.com/qcdwl/manhua/actions/runs/45000557229)。

客户端以 Electron 独立窗口加载在线漫画服务，提供刷新、文件下载、缩放与全屏操作，默认显示比例为 80%。在线服务地址为 `http://mhsd.doutenet.com/web/`。此仓库公开客户端构建输入，不包含服务端源码或模型。

## 问题反馈

使用中遇到问题，请提供版本、操作步骤及错误提示，联系维护者微信 `mechodd`。反馈截图和日志中请遮住账号密码、API 密钥及登录令牌。
