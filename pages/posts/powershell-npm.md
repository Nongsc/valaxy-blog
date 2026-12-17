---
title: PowerShell无法识别npm的解决方法
slug: powershell-npm
date: 2026-12-17 02:41
status: published
draft: false
categories:
  - 测试
tags:
  - PowerShell
comment: false
cover:
  src: https://cos.livejourney.cn/blog/2026/12/20261216-8a2e5d4ff2694d9990788ef75c673602.jpg
  width: 1080
  height: 1080
  alt: 20220405142200_6123e
pin: true
---

# PowerShell无法识别npm的解决方法

![20220405142200_6123e](https://cos.livejourney.cn/blog/2026/12/20261216-8a2e5d4ff2694d9990788ef75c673602.jpg)


在 cmd 中能用但 PowerShell 里不行，是因为 PowerShell 有一套自己的“安全规则”，默认情况下为了保护系统安全，会阻止运行一些脚本。这虽然是个安全特性，但有时会挡到我们正常使用 npm。
在 cmd 中能用但 PowerShell 里不行，是因为 PowerShell 有一套自己的“安全规则”，默认情况下为了保护系统安全，会阻止运行一些脚本。这虽然是个安全特性，但有时会挡到我们正常使用 npm。
🛡️ 这是 Windows 的安全机制在“放哨”
简单来说，两者的“搜索逻辑”不一样：
● 在 cmd 中：当你输入 npm，系统会去找 npm.cmd 这个批处理文件，它在 cmd 里是畅通无阻的。
● 在 PowerShell 中：当你输入 npm，系统会先去找 npm.ps1 这个 PowerShell 脚本。而 PowerShell 的默认“执行策略（Execution Policy）”通常是 Restricted（禁止），这个策略会阻止任何脚本文件运行，这就直接导致了报错。
这个“执行策略”是Windows的一道安全屏障，所以完全不用太担心，我们只需要稍微调整一下策略即可。
🔧 如何修复：调整策略并检查环境变量
1. 修改 PowerShell 执行策略（首选方案）
这是最直接有效的办法，目的是将执行策略从“禁止”调整为“允许本地脚本”。
请务必按照以下步骤以 管理员身份 操作，因为调整系统安全策略需要最高权限：
1. 以管理员身份打开 PowerShell：点击“开始”菜单，输入 PowerShell，在搜索结果中右键点击 “Windows PowerShell”，选择 “以管理员身份运行”。
2. 执行修改命令：在弹出的窗口中，输入以下命令并回车：
Set-ExecutionPolicy RemoteSigned -Scope CurrentUser
3. 确认更改：系统会询问你是否要更改执行策略，输入 Y 或 A 来确认。
4. 验证更改：再次输入 Get-ExecutionPolicy 并回车，如果看到结果是 RemoteSigned，就说明修改成功了。
5. 关闭并重启 PowerShell：之后，打开一个普通的 PowerShell 窗口，再试试 npm -v，应该就能正常使用了。
💡 小提示：RemoteSigned 是一个兼顾安全与便利的策略，它允许运行你本地创建的脚本，但对网上下载的脚本会要求有可靠的数字签名，是比较推荐的选择。
2. 检查环境变量（备用方案）
有时候，即便执行策略已修改，如果系统的 PATH 里没有 Node.js 的路径，PowerShell 同样找不到命令。
1. 在“系统属性” -> “高级” -> “环境变量”中，检查 系统变量 里的 Path 变量。
2. 确认其中是否包含 Node.js 的安装路径，比如 C:\Program Files\nodejs\（如果你在安装时改过路径，就填你自定义的路径）。如果没有，就手动把它加进去。
3. 修改后请务必重启 PowerShell 才能生效。
3. 临时解决或备选方案
● 直接使用 npm.cmd：如果不想或无法修改系统设置，这是一个最快的临时方法。在 PowerShell 中，直接输入 npm.cmd 代替 npm 即可。
● 使用其他终端：直接在 cmd 里工作，或者考虑用 Git Bash 等不受 PowerShell 策略限制的工具，也能顺利解决问题。
● 重启 VS Code：如果你是在 VS Code 的终端里遇到问题，可以先试试重启 VS Code，或者 关闭它当前打开的所有终端会话，再新建一个。
💎 总结
这个问题通常与Node.js安装本身无关，核心在于PowerShell的安全策略。
建议按以下顺序尝试：
1. 首选方案：修改执行策略（Set-ExecutionPolicy RemoteSigned -Scope CurrentUser）。
2. 如无效：检查并添加环境变量。
3. 应急措施：使用 npm.cmd 或切换到 cmd 终端。
建议按以下顺序尝试：
1. 首选方案：修改执行策略（Set-ExecutionPolicy RemoteSigned -Scope CurrentUser）。
2. 如无效：检查并添加环境变量。
3. 应急措施：使用 npm.cmd 或切换到 cmd 终端。