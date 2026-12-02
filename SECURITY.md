# 软件来源与安装核验

## 当前发布信息

- 软件：欧阳漫画，Windows 10 / 11，64 位；当前发布版本 v1.3.3。
- 项目维护账号：[qcdwl](https://github.com/qcdwl)，客服微信：`mechodd`。
- [版本发布页](https://github.com/qcdwl/manhua/releases/tag/v1.3.3) · [文件清单](downloads/v1.3.3/release-manifest.json) · [SHA256SUMS.txt](downloads/v1.3.3/SHA256SUMS.txt)。
- **v1.3.3 未进行 Windows Authenticode 代码签名**；Windows 可能显示“未知发布者”。
- 下载域名为 `downloads.xylos.cn`，它提供软件包镜像；软件包来自上述 GitHub Release。
- SHA-256 用于核对文件是否与发布附件一致，不等同于发布者身份认证、数字签名或安全检测结论。本站 HTTPS 证书保护下载连接，不能充当软件代码签名。

## 已发布文件的校验值

| 文件 | 大小（字节） | SHA-256 |
| --- | ---: | --- |
| `Ouyang-Manhua-1.3.3-Portable.zip` | 162499683 | `e744720679a3896626c37598eda72969718b6d28eadc06d3cce43308c83d208e` |
| `Ouyang-Manhua-Setup-1.3.3.exe` | 121537443 | `7a0edce2c1e62f8e4b70985037fdca7a90bb795b6e0efb319ce4e08263853378` |

这些值来自 GitHub v1.3.3 Release 附件元数据。下载镜像文件后，应计算本地值逐字比较；未宣称每次镜像上传都已通过完整文件扫描。

## 下载后的核验

在文件所在目录打开 PowerShell，以下命令只检查文件，不安装、不启动软件：

```powershell
Get-FileHash -LiteralPath '.\Ouyang-Manhua-Setup-1.3.3.exe' -Algorithm SHA256
Get-AuthenticodeSignature -LiteralPath '.\Ouyang-Manhua-Setup-1.3.3.exe' | Select-Object Status, StatusMessage
```

使用免安装版时，对 ZIP 执行 `Get-FileHash` 并与对应值比较。v1.3.3 的签名状态应视为未签名，而非“已验证发布者”。如果结果不符、来源无法核实或系统/管理策略不允许，请先停止安装并联系维护者。

## 安装方式与软件行为

核对来源、文件名、版本、大小及校验值，并由使用者决定是否继续。安装版使用可见的安装向导；当前安装包含安装结束后运行程序的选项，不希望启动时应取消勾选。免安装版完整解压后，由使用者自行运行 `欧阳漫画.exe`。

公开教程不要求静默安装、自动尝试启动、关闭防护、信任未知证书，或跳过系统/辅助工具的确认。允许下载文件不等于已同意安装或运行。

客户端以 Electron 独立窗口加载在线漫画服务 `http://mhsd.doutenet.com/web/`。需联网和登录，并按实际使用的服务配置接口。客户端默认显示比例 80%，具备刷新、下载和缩放操作；[客户端入口源码](https://github.com/qcdwl/manhua/blob/main/desktop/main.cjs) 可供审查。在线服务通过 HTTP 加载，这一限制仍存在；软件下载使用 HTTPS 不会改变在线服务的连接方式。

## 源码与构建记录

- [可读客户端源码与锁定依赖](https://github.com/qcdwl/manhua/tree/main/desktop)。
- [v1.3.3 原始构建记录](https://github.com/qcdwl/manhua/actions/runs/45000557229)。
- [Windows 构建工作流](https://github.com/qcdwl/manhua/blob/main/.github/workflows/build-ouyang.yml)。

客户端源码取自已有 v1.3.3 发布工作流内的同一份构建输入。后续构建直接读取可读源码，不再嵌入压缩代码。源码公开和构建成功不构成独立安全审计，也不保证重新构建所得二进制逐字节相同。

## 安全问题反馈

请联系维护者微信 `mechodd`。不要公开上传密码、API 密钥、登录令牌或包含这些内容的完整日志。
