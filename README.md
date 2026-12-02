# Xu Zhu · Academic Homepage

英文个人学术主页，内容根据 2026 年 11 月提供的 CV 整理。纯 HTML / CSS / JavaScript，无需安装依赖或构建，可直接由 GitHub Pages 发布。

## 文件位置

- `index.html`：个人介绍、论文状态、教育和项目等全部内容。
- `assets/styles.css`：布局、配色和手机适配。
- `assets/site-config.js`：Giscus 的公开仓库及讨论分类配置，不需要密钥。
- `assets/community.js`：浏览量统计、Giscus 点赞及留言加载。
- `assets/Curriculum_Vitae.pdf`：由同级 `resume/main.tex` 编译、同步的可下载 CV。
- `assets/favicon.svg`：浏览器标签页图标。

## 本地预览

直接用浏览器打开 `index.html` 即可。如果已安装 Python，也可在本目录运行 `python -m http.server 8000`，然后访问 http://localhost:8000 。

## 添加照片

将照片保存为 `assets/profile.jpg`，在 `index.html` 中找到 `<figure class="portrait" ...>`，将其中的 `<span>Photo</span>` 替换成：

```html
<img src="assets/profile.jpg" alt="Portrait of Xu Zhu" width="180" height="180">
```

## 日常更新

在本目录打开终端，先确认没有未保存的改动，再同步远程：

```powershell
git status
git pull --ff-only origin main
```

编辑对应文件并检查页面，再保存本地版本：

```powershell
git add index.html assets README.md .gitignore .nojekyll
git commit -m "Update academic homepage"
```

确认要更新线上主页时执行：

```powershell
git push origin main
```

推送需要你有该仓库写入权限。若 GitHub Pages 已设置为从 `main` 分支的根目录发布，推送后会自动更新。否则到仓库 Settings → Pages → Build and deployment，选择 Deploy from a branch → main → / (root)。发布进度可在仓库 Actions 查看。

线上地址：https://pgsun02.github.io/

## 启用浏览量、点赞和留言

浏览量使用[不蒜子](https://busuanzi.ibruce.info/)，发布到 `pgsun02.github.io` 后自动加载。它统计网站访问次数（PV），不是独立访客数，也不能补回接入前的历史数据。本地预览不计数；服务被浏览器屏蔽或无法访问时显示 `—`。更换域名时，更新 `assets/site-config.js` 的 `productionHostname`，统计数据不保证随域名迁移。

点赞（表情回应）和留言使用 [Giscus](https://giscus.app/zh-CN)，保存在本仓库的 GitHub Discussions。阅读无需登录，参与需要登录并授权 GitHub。启用步骤：

当前仓库已启用 Discussions 并安装 Giscus；`Announcements` 分类编号已查询并填入配置。此次改动提交、推送后即可使用。以下步骤供更换仓库或重新配置时参考。

1. 打开[仓库设置](https://github.com/pgsun02/pgsun02.github.io/settings)，在 General → Features 中勾选 **Discussions**；仓库需保持公开。
2. [安装 Giscus GitHub App](https://github.com/apps/giscus)，选择 **Only select repositories**，仅授权 `pgsun02.github.io`。
3. 在 [Giscus 配置页](https://giscus.app/zh-CN)输入 `pgsun02/pgsun02.github.io`，选择 **Announcements** 分类。复制生成代码中的 `data-category-id`，填入 `assets/site-config.js` 的 `categoryId`。如选择其他分类，同时更新 `category`；`repoId` 已根据公开 GitHub API 填入，也可与生成代码核对。
4. 按上面的 Git 流程提交并推送；打开线上主页，确认浏览量和留言框正常，再用自己的 GitHub 账号进行一次点赞与留言验证。

未填写分类 ID 时，页面显示联系方式，不会请求未配置的 Giscus。正式启用后，首次点赞或留言会自动创建讨论。页面使用固定讨论标识 `Xu Zhu — Homepage Guestbook`，确保 `/` 与 `/index.html` 共用同一留言区；启用后不要修改这个标识，以免切换到新讨论。

在[仓库 Discussions](https://github.com/pgsun02/pgsun02.github.io/discussions) 中管理、编辑或删除留言。网页只保存公开配置，不要放入 GitHub Token、密码或其他密钥。统计和留言依赖外部服务，访客访问时浏览器会连接不蒜子及 Giscus。

首次使用时 Giscus 的 `Discussion not found` 表示尚未有人留言或点赞，属于正常空状态，页面不会将其显示为加载失败。超过 20 秒时仅提示加载较慢，后续成功加载会自动清除提示；网络连接失败和真实服务错误会分别显示提示。可运行 `node --test tests/community.test.cjs` 检查这些情况。

## 内容维护提示

- 2026 年 12 月 2 日：AgentTree（AAAI 2027）状态更新为 Accepted，前两位作者顺序为 Jin Wen*、Xu Zhu*（共同第一作者），并同步 LaTeX 简历和下载版 PDF。

- 所有论文的署名角色和状态来自提供的 CV；未添加未经提供的完整作者表、导师、论文链接或代码链接。
- `RecompileAgent` 标题中的 `Binar` 按原 CV 保留，请核对正式标题后同步修改。
- 论文录用或发表后，在 `index.html` 更新状态、年份和正式链接；同时更新 CV 及页脚日期。
- 2027 年 6 月为预计毕业时间，当前学位表述为在读。
- 当前照片为 `assets/profile.jpg`，替换该文件即可更新。

## 与简历仓库同步

简历源码在同级 `../resume` 仓库，两个仓库分别提交、推送。更新论文状态时，同时修改 `../resume/main.tex` 与本仓库 `index.html`，再编译简历并替换 `assets/Curriculum_Vitae.pdf`。已安装 Tectonic 时，在 `homepage` 目录执行：

```powershell
$cvBuildDirectory = Join-Path $env:TEMP 'xu-zhu-cv'
New-Item -ItemType Directory -Force -Path $cvBuildDirectory | Out-Null
tectonic --untrusted --outdir $cvBuildDirectory ../resume/main.tex
if ($LASTEXITCODE -ne 0) { throw 'Resume compilation failed' }
Copy-Item -LiteralPath (Join-Path $cvBuildDirectory 'main.pdf') -Destination assets/Curriculum_Vitae.pdf
```

检查 PDF 排版后，更新首页 CV 链接的 `?v=日期` 参数及页脚日期，避免访客打开缓存中的旧简历。也可以从 LaTeX 平台下载最新编译 PDF，再替换同名文件。
