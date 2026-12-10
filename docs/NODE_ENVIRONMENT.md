# Node 版本管理

配置日期：2026-12-09。

本机使用 **fnm 1.39.0** 管理 Node。项目通过根目录 `.nvmrc` 固定为 **24.20.0**；系统默认版本也为 24.20.0。

已安装 Node `22.24.0` 和 `24.20.0`，已验证在两个版本的项目目录间往返切换，以及子目录继承版本。

## 使用方式

新开 PowerShell 终端后，进入项目目录即可自动选择版本，包括项目子目录：

```powershell
cd D:\GreenPointProjects\GreenPointRestoration-Web
node --version
fnm current
```

预期均为 `v24.20.0`。版本安装列表和实际命令来源可用下列命令检查：

```powershell
fnm list
Get-Command node
```

## 为其他项目选择版本

例如，新项目需要 Node 22：

```powershell
fnm install 22
fnm use 22
node --version
```

在该项目根目录写入精确版本（不要覆盖当前官网项目的 `.nvmrc`）：

```powershell
(node --version).TrimStart('v') | Set-Content .nvmrc
```

之后通过 `cd` 进入该项目，fnm 会自动切换。版本文件对应的版本若尚未安装，先执行 `fnm install`，再执行 `fnm use`。

切换系统默认版本：

```powershell
fnm default 24.20.0
```

修改默认版本不会覆盖已有项目的 `.nvmrc`。全局 npm 工具按 Node 版本分别安装，尽量将项目工具保留在项目依赖中。

## 本机配置位置

- fnm 通过用户级 WinGet 包 `Schniz.fnm` 安装。
- Node 版本存储：`C:\Users\xuesongl\AppData\Roaming\fnm`。
- PowerShell 7：`C:\Users\xuesongl\Documents\PowerShell\profile.ps1`。
- Windows PowerShell 5.1：`C:\Users\xuesongl\Documents\WindowsPowerShell\profile.ps1`。
- 自动切换启用了 `--use-on-cd` 和 `--version-file-strategy recursive`，启动终端时也检查当前目录。
- 环境信息备份：`C:\Users\xuesongl\AppData\Local\fnm-setup-backup\20261209-202227`。

已经打开的终端应关闭后重新打开。以 `-NoProfile` 启动的 PowerShell 不会自动初始化 fnm。CMD 未配置自动切换；建议使用已配置的 PowerShell 终端。

原独立安装 `C:\Program Files\nodejs` 保留作备用，未卸载或更改系统级 PATH；当前非管理员会话不修改该系统安装。正常加载上述配置的 PowerShell 会优先使用 fnm，`Get-Command node` 应指向 `fnm_multishells` 下的路径。

## 验证范围

已检查 PowerShell 7 和 Windows PowerShell 5.1 的命令来源、Node 和 npm 版本。官网继续使用原版本，依赖锁文件不因环境切换而重建；项目类型检查和生产构建在 fnm 环境下重新执行。

检查结果见 [node-environment-check.json](node-environment-check.json)。

fnm 使用说明：[官方文档](https://github.com/Schniz/fnm#readme)。
