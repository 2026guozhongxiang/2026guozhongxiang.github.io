# Microsoft 中国官网首页 · 纯静态复刻

> HTML + CSS + 原生 JavaScript 期末项目｜无框架、无构建工具、无后端

本项目使用 **HTML5 + CSS3 + 原生 JavaScript** 复刻了 Microsoft（微软）中国官网首页：从上到下依次是顶部提示条、吸顶导航栏、双 11 公告条、主视觉轮播、快捷入口、产品推荐卡片、Edge 推广横幅、商业版产品、客户案例轮播、社交媒体入口和六栏页脚。页面采用弹性布局（Flex）、网格布局（Grid）与定位布局（Position）组合排版，并通过媒体查询适配桌面、平板与手机。所有图片素材均已下载到本地 `assets/images/` 目录，**不依赖任何第三方库、CDN 或接口**。

- 仓库地址：<https://github.com/2026guozhongxiang/2026guozhongxiang.github.io>
- 在线预览：<https://2026guozhongxiang.github.io/>
- 项目位置：仓库根目录（`index.html`、`styles.css`、`script.js`、`assets/` 直接放在根目录，供 GitHub Pages 发布）
- 页面入口：`index.html`
- 技术栈：HTML5、CSS3、JavaScript（ES5 语法，原生 DOM 操作）

---

## 一、目录结构

```
2026guozhongxiang.github.io/  GitHub 仓库根目录（同时也是期末项目和 GitHub Pages 站点根目录）
├── README.md                  本文件：期末项目说明（页面板块 + 技术实现）
├── index.html                 页面结构（536 行）
├── styles.css                 页面样式（929 行）
├── script.js                  交互脚本（257 行，原生 JavaScript）
└── assets/
    └── images/                25 张本地图片素材（2 张 png、15 张 webp、8 张 svg）
```

> 仓库根目录就是本次期末项目和 GitHub Pages 站点目录，当前只提交这一份期末项目与本说明文件。

**运行方式（任选其一）**

1. 直接双击打开仓库根目录的 `index.html`，用浏览器即可浏览；
2. 在仓库根目录启动任意静态服务器，例如：

```bash
python -m http.server 8080
# 浏览器访问 http://localhost:8080
```

无需 `npm install`，无需编译打包。页面自身的 HTML、CSS、JS 和图片全部在本地，断网也能正常显示；只有点击“立即购买”“登录”等外链按钮跳转到微软官网时才需要联网。

**在线访问**：本仓库通过 GitHub Pages 发布，站点根目录为 `main` 分支的仓库根目录，可直接访问 <https://2026guozhongxiang.github.io/>。

---

## 二、页面板块清单（从上到下）

| 序号 | 板块 | 内容与功能 | 实现位置 / 技术要点 |
| --- | --- | --- | --- |
| 1 | 无障碍跳转链接 | 键盘聚焦时在左上角出现“跳到主内容”，直达 `<main id="main">` | `position: fixed` + `top: -60px`，`:focus` 时 `top: 12px`，`z-index: 999`；`.sr-only` 隐藏文本 |
| 2 | Cookie 提示条 | 提示文案 + 图标 + “接受 / 拒绝 / 管理 Cookie”三个按钮；页脚与文案中的“管理 Cookie”可重新打开提示条并平滑回到顶部 | Flex 横排（`.cookie-inner`），图标 `flex: none`、文字 `flex: 1`、按钮组 `flex: none`；JS 只负责显示/隐藏，不保存真实偏好 |
| 3 | 必应壁纸推广条 | “必应壁纸，拉近世界的距离”图标 + 两行文案 + “不，谢谢 / 立即获取”；≤640px 隐藏 | Flex 两端对齐，`.promo-actions { margin-left: auto }`；按钮点击后设置 `hidden` |
| 4 | 顶部导航栏 | 微软 Logo + 8 个主导航项（Microsoft 365、Azure、Windows、Surface、XBOX、双11专区、企业购、支持）+ 工具区：所有 Microsoft 下拉、搜索、购物车、登录、ME 头像、汉堡菜单；滚动超过 4px 加上分割线和轻阴影 | `position: sticky; top: 0` 吸顶，`z-index: 100`；`.header-inner`、`.primary-nav`、`.header-utility` 均为 Flex；JS 监听 `scroll` 切换 `.is-scrolled` |
| 5 | “所有 Microsoft”下拉菜单 | 点击展开 10 个微软产品链接的双列面板，箭头旋转；点击面板外部或按 Esc 关闭 | 原生 `<details>/<summary>` 实现展开收起（无 JS 也能用），面板 `position: absolute; top: 54px; right: 0; width: 460px`，内部 `display: grid; grid-template-columns: 1fr 1fr`；JS 仅补充外部点击/Esc 关闭 |
| 6 | 搜索面板 | 点击顶栏“搜索”展开：搜索图标 + 输入框 + 提交按钮 + 关闭按钮 + 热门搜索词；打开后自动聚焦输入框，Esc 关闭并把焦点还给搜索按钮 | 面板 `position: absolute; top: 54px; left: 0; right: 0; z-index: 99`；表单 `display: flex`，输入框 `flex: 1`；`<form action="https://www.microsoft.com/zh-cn/search" method="get">`，`input name="q"` |
| 7 | 双 11 公告条 | 紫色背景公告文案 + “立即选购 >>”链接 + 右侧关闭按钮，关闭后从页面移除 | `.announcement { display: flex; justify-content: center; position: relative; background: #882a8b }`；关闭按钮 `position: absolute; right: 18px; top: 50%; transform: translateY(-50%)` |
| 8 | 主视觉轮播（Hero） | 2 张幻灯片：① Surface Laptop Ultra（深色主题）② Surface Pro（浅紫主题）；每张含活动标签、标题、副文案、按钮；支持自动播放、左右箭头、圆点指示器、暂停/播放、触屏左右滑动 | 轨道 `.hero-track` 为 Flex，每张幻灯片 `flex: 0 0 100%`，JS 用 `transform: translateX(-N%)` 平移整条轨道；`transition: transform .65s cubic-bezier(.4,0,.2,1)`；桌面高 580px；`<picture>` + `<source media="(max-width: 640px)">` 在手机上切换为竖版构图（高 740px = 440px 图 + 300px 文案） |
| 9 | 快捷入口 | 6 个图标链接：双11专区、购买 Surface、购买 XBOX、购买 Microsoft 365、获取 Windows 11、购买商用版 | `.quicklinks-inner { display: flex; justify-content: center; gap: 44px }`，每个入口 `flex-direction: column` 图标在上文字在下；窄屏 `flex-wrap: wrap`，手机端每个占 30% 形成两行三列 |
| 10 | 产品推荐（卡片列表） | 4 张产品卡片：Surface Laptop（低至 6.3 折）、Microsoft 365、XBOX 手柄、OneNote；每张含图片、标签/标题、描述、购买或文字链接 | `.card-grid` 为 4 列 Grid：`grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px`；≤1084px 变 2 列，≤640px 变 1 列；卡片本身 `display: flex; flex-direction: column`，`.card-actions { margin-top: auto }` 让按钮始终贴底对齐；图片 `aspect-ratio: 16 / 9; object-fit: cover` |
| 11 | Microsoft Edge 推广横幅 | 左侧标题 + 文案 + “立即下载”按钮，右侧 48.5% 宽的产品图 | `.banner-card { display: grid; grid-template-columns: 1fr 48.5% }`；按钮 `position: absolute; left: 16px; bottom: 16px`；≤860px 改为单列上下堆叠、按钮 `position: static` 回到文档流 |
| 12 | 商业版（B 端产品列表） | 浅蓝色背景区块 + 标题“商业版” + 4 张卡片：Surface Laptop Ultra 商用版、Microsoft 365 Copilot、Azure 无限创新、Microsoft Teams | `.business { background: #dceef8 }`；复用 `.card-grid` 4/2/1 列网格和 `.card` 组件，仅用 `.card-business` 把卡片最小高度调到 460px |
| 13 | 客户案例轮播（Stories） | 2 张宽幅案例卡：哥斯达黎加红十字会“每次救援背后的生命线”、英超联赛“利用 AI 变革英超联赛”；一次显示一张，左侧文案 + “阅读案例”按钮，右侧 48.5% 宽图片；自动播放、左右箭头、暂停/播放、触屏滑动 | 结构与 Hero 相同：`.story-track` Flex + `transform: translateX`；`.story-slide { flex: 0 0 100% }`；`.story-card` 为 2 列 Grid（`1fr 48.5%`）；≤860px 单列，且图片通过 `grid-row: 1` 排到文字上方 |
| 14 | 社交媒体入口 | “关注 Microsoft”标题 + 微信、微博两个 SVG 图标外链 | `.social { display: flex; flex-direction: column; align-items: center }`；`.social-links { display: flex; gap: 34px }` |
| 15 | 页脚（站点地图 + 底栏） | 六栏链接：新增内容、Microsoft Store、教育、企业、开发人员与 IT、公司；底栏含语言“中文（中国）”、你的隐私选择、消费者健康隐私、联系微软、隐私、管理 Cookie、使用条款、商标、广告、备案号、版权 | `.footer-columns` 为 6 列 Grid：`grid-template-columns: 1.12fr 1.06fr 1fr 1.12fr 1.06fr 1fr`；≤1084px 3 列、≤640px 2 列；链接使用 `<ul><li>` 列表；底栏 `.footer-base` 为可换行的 Flex，`.footer-legal { margin-left: auto }` |
| 16 | 登录 / 账户入口 | 顶栏“登录”文字链接 + 圆形“ME”头像按钮（移动端导航里也有“登录”） | 仅外链入口：“登录”指向 `https://login.microsoftonline.com/`，“ME”指向 `https://account.microsoft.com/`；本项目没有自建登录/注册表单，详见第三节 |

---

## 三、登录注册 / 导航栏 / 轮播图 / 列表 / 详情 对照说明

| 考核点 | 本项目情况 | 具体说明 |
| --- | --- | --- |
| 导航栏 | ✅ 已实现 | 桌面端横向主导航 + “所有 Microsoft”下拉 + 工具区；≤1084px 收进汉堡菜单，点击展开全屏移动端导航（`position: fixed` 抽屉），点击链接、按 Esc 或放大窗口自动收起；导航栏 `sticky` 吸顶 |
| 轮播图 | ✅ 已实现（2 处） | ① 主视觉轮播：2 张，自动 7 秒，带左右箭头、2 个指示条、暂停/播放按钮、触屏滑动；② 客户案例轮播：2 张，自动 8 秒，带左右箭头与暂停/播放按钮；两者都首尾循环、手动操作后重新计时，并在系统开启“减少动态效果”时不自动播放 |
| 登录 / 注册 | ⚠️ 仅外链入口，无自建账号功能 | 顶栏“登录”与“ME”头像都只是指向微软官方登录页/账户页的超链接，点击后离开本站；**没有注册入口，没有登录/注册表单、表单校验、账号体系、后端与数据库** |
| 列表 | ✅ 已实现（静态展示） | 产品推荐 4 卡、商业版 4 卡（卡片网格列表）；快捷入口 6 项、页脚六栏链接、搜索热门词（Flex 列表 / `ul > li` 列表）。内容直接写在 HTML 中，不是接口请求或 JS 动态渲染，也没有分页/筛选 |
| 详情 | ❌ 无独立详情页 | 整个项目只有 `index.html` 一个页面、没有路由。卡片上的“立即购买 / 了解更多 / 立即订购 / 阅读案例”等按钮均为微软官网对应页面的外链，站内没有详情页模板或详情弹窗 |
| 搜索 | ⚠️ 仅外部搜索跳转 | 搜索面板可以展开/收起并输入关键词；提交后通过 GET 请求跳到微软官网搜索页 `https://www.microsoft.com/zh-cn/search?q=关键词`，本项目没有搜索接口 |
| 购物车 | ⚠️ 仅外链 | 顶栏购物车链接到微软商店结算页 `https://www.microsoftstore.com.cn/checkout/cart`，站内没有购物车逻辑 |
| Cookie 偏好 | ⚠️ 仅界面演示 | “接受 / 拒绝 / 管理 Cookie”三个按钮都只是关闭提示条，不写入真实 Cookie、不使用 `localStorage` 持久化偏好 |

> 一句话总结：这是一个**单页静态官网首页复刻**，页面上的“登录、购物车、购买、了解更多、阅读案例”等入口都是微软官网外链；真正由本项目自己实现的是导航栏、两处轮播图、卡片/链接列表、搜索面板、移动端菜单、可关闭提示条等界面与交互。

---

## 四、技术实现

### 4.1 HTML5 结构与可访问性

- **语义化标签**：`<header>` 顶部导航、`<nav>` 导航与快捷入口、`<main id="main">` 主内容、`<section>` 各板块、`<article>` 幻灯片 / 卡片 / 案例、`<footer>` 页脚、`<h1>/<h2>/<h3>` 标题层级、页脚 `ul > li` 列表。
- **响应式图片**：Hero 使用 `<picture>` + `<source media="(max-width: 640px)" srcset="...">`，桌面加载横版合成图，手机加载竖版图；所有 `<img>` 都有 `alt` 文本、`width/height` 属性。
- **原生组件**：“所有 Microsoft”菜单用 `<details>/<summary>` 实现，不依赖 JS 即可展开；按钮用 `<button type="button">`，表单用 `<form role="search">`。
- **内联 SVG 图标**：搜索、购物车、箭头、关闭、暂停/播放、Cookie、语言、隐私选择等图标直接内联 SVG，无需图标字体。
- **无障碍属性**：`aria-label`、`aria-expanded`、`aria-controls`、`aria-hidden`、`aria-pressed`、`aria-selected`、`role="tablist/tab/search/region"`；隐藏标题用 `.sr-only`；支持键盘 Esc 关闭搜索/导航/下拉并把焦点还给触发按钮；`prefers-reduced-motion` 下停止自动轮播。
- **文档头**：`<!DOCTYPE html>`、`<html lang="zh-CN">`、`<meta charset="utf-8">`、`<meta name="viewport" content="width=device-width, initial-scale=1">`、`<title>`、`<meta name="description">`、内联 SVG favicon，样式与脚本分别通过 `<link rel="stylesheet">` 与 `<script src="script.js" defer>` 引入。

### 4.2 盒子模型（Box Model）

- 全局重置：`*, *::before, *::after { box-sizing: border-box; }`，让 `width`/`height` 包含 `padding` 与 `border`，布局尺寸更好计算。
- `body { margin: 0 }` 清除默认外边距；`img { max-width: 100% }` 防止图片溢出。
- **内容容器**：`.container { width: 92%; margin-inline: auto }`，即左右各留 4% 边距，中间自适应；顶栏/页脚使用 `--header-gutter: 5%` 的内边距（`padding: 0 var(--header-gutter)`），主内容与顶栏边距保持视觉对齐。
- **按钮**：`.btn { padding: 8px 16px; min-height: 40px; border: 1px solid transparent; border-radius: 4px; }`，`.btn-primary` 为微软蓝底白字，`.btn-light` 为白底深色字；`.hero-cta` 加大为 `padding: 12px 24px; min-height: 48px`。
- **卡片**：`.card { padding: 9px; border: 1px solid var(--line); border-radius: 24px; overflow: hidden; min-height: 436px }`，内部 `.card-body { padding: 24px 16px 16px }`，图片圆角 16px，形成“外框 24px 圆角 + 内图 16px 圆角”的双层圆角卡片。
- **间距控制**：普通区块 `padding: 48px 0`；卡片网格 `gap: 16px`；快捷入口 `gap: 44px`；按钮组 `gap: 24px`；Cookie 条 `min-height: 72px`、`padding: 0 var(--header-gutter)`。
- **盒阴影与圆角**：`.round-arrow` 48px 圆形（`border-radius: 50%`）；头像 36px 圆形；页脚/导航下拉/搜索面板用 `box-shadow` 分层；`overflow: hidden` 配合圆角裁切图片与轮播视口。

### 4.3 弹性布局 Flex（`display: flex`）

| 使用场景 | 关键代码 / 效果 |
| --- | --- |
| 顶栏整体排布 | `.header-inner { display: flex; align-items: center }`：Logo、主导航、工具区一行垂直居中；`.header-utility { margin-left: auto }` 推到最右侧 |
| 主导航项 | `.primary-nav { display: flex; align-items: stretch; gap: 5px }`，链接自身 `display: flex; align-items: center` 实现文字垂直居中 |
| 按钮与文字 | `.btn { display: inline-flex; align-items: center; justify-content: center; width: fit-content }`；Cookie 条内图标 `flex: none`、文字 `flex: 1` 自适应占满、按钮组 `flex: none` |
| 轮播轨道 | `.hero-track { display: flex }` + `.hero-slide { flex: 0 0 100% }`，两张幻灯片并排各占 100% 视口宽度，JS 平移轨道即可切换 |
| 轮播控制条 | `.hero-controls-inner { display: flex; align-items: center; justify-content: space-between }`，中间圆点/暂停组 `position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%)` 居中 |
| 快捷入口 | `.quicklinks-inner { display: flex; justify-content: center; gap: 44px }`，单项 `flex-direction: column; align-items: center`；窄屏 `flex-wrap: wrap` |
| 卡片内部 | `.card` 与 `.card-body` 均 `flex-direction: column`，`.card-body { flex: 1 }` 撑满高度，`.card-actions { margin-top: auto }` 把按钮压到卡片底部，实现同排卡片按钮对齐 |
| 页脚底栏 | `.footer-base { display: flex; align-items: center; flex-wrap: wrap; gap: 20px }`，`.footer-legal { margin-left: auto }` 靠右并允许换行 |
| 手机端顶栏重排 | ≤640px 时 `.header-utility { display: contents }` 让工具子项直接参与 `.header-inner` 的 Flex 排序：`order: 1` 汉堡菜单、`order: 2` 搜索、`order: 3` 居中 Logo（`position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%)`）、`order: 4` 购物车（`margin-left: auto`）、`order: 5` 头像 |

### 4.4 网格布局 Grid（`display: grid`）

- **产品卡片**：`.card-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px }` —— 桌面 4 列等宽；`minmax(0, 1fr)` 防止长内容撑破列宽。≤1084px 改为 `repeat(2, minmax(0, 1fr))`，≤640px 改为 `1fr` 单列。
- **Edge 横幅 / 客户案例卡**：`grid-template-columns: 1fr 48.5%`，左文案自适应、右图片占 48.5%；≤860px 改为 `1fr` 单列，案例图片用 `grid-row: 1` 排到最上面。
- **“所有 Microsoft”下拉面板**：`display: grid; grid-template-columns: 1fr 1fr; column-gap: 24px`，10 个链接两列排布。
- **页脚六栏**：`grid-template-columns: 1.12fr 1.06fr 1fr 1.12fr 1.06fr 1fr`，按比例分配六栏宽度；平板 3 列、手机 2 列。
- **图标/圆形按钮居中**：`.round-arrow`、`.avatar`、`.search-close`、`.announcement-close`、`.hero-pause` 使用 `display: grid; place-items: center` 让 SVG 图标水平垂直居中。

### 4.5 定位布局 Position（`sticky / absolute / fixed / relative`）

| 定位方式 | 应用元素 | 代码要点与作用 |
| --- | --- | --- |
| `position: sticky` | 顶部导航栏 `.site-header` | `top: 0; z-index: 100`：页面滚动时导航栏始终吸附在视口顶部；配合 JS 在 `scrollY > 4` 时加 `.is-scrolled` 显示底边线和阴影 |
| `position: absolute` | 搜索面板 `.search-panel` | `top: 54px; left: 0; right: 0; z-index: 99`：紧贴导航栏下沿横向铺满，浮在页面内容之上 |
| `position: absolute` | “所有 Microsoft”面板 `.all-ms-panel` | 相对 `.all-ms { position: relative }` 定位：`top: 54px; right: 0; width: 460px`，向下展开 |
| `position: absolute` | 横幅/案例按钮 `.banner-cta` / `.story-cta` | 父容器 `.banner-copy` / `.story-copy { position: relative }`，按钮 `left: 16px; bottom: 16px` 固定在左下角；≤860px 改 `position: static` 回到正常文档流 |
| `position: absolute` | Hero 背景图与文案层 `.hero-bg` / `.hero-content` | `inset: 0` 铺满 580px 幻灯片，图片 `object-fit: cover` 裁切填充；文案层 `display: flex; align-items: center` 垂直居中 |
| `position: absolute` + `transform` | 轮播居中控制组 `.hero-center` | `left: 50%; top: 50%; transform: translate(-50%, -50%)` 经典居中；公告条关闭按钮 `right: 18px; top: 50%; transform: translateY(-50%)` 垂直居中 |
| `position: absolute` | 手机端 Logo `.ms-logo` | ≤640px 时 `left: 50%; top: 50%; transform: translate(-50%, -50%)`，在汉堡菜单/搜索与购物车/头像之间绝对居中 |
| `position: fixed` | 移动端全屏导航 `.mobile-nav` | `top: 54px; left: 0; right: 0; bottom: 0; z-index: 98; overflow-y: auto`：抽屉固定在视口内，不随页面滚动；≤640px 顶栏高 50px，抽屉同步 `top: 50px` |
| `position: fixed` | 无障碍跳转链接 `.skip-link` | 默认 `top: -60px` 移出视口，键盘 `:focus` 时 `top: 12px; z-index: 999` 滑入可见 |
| `position: relative` | `.cookie-bar`、`.promo-bar`、`.announcement`、`.hero-slide`、`.header-inner`、`.all-ms`、`.banner-copy`、`.story-copy` | 作为绝对定位子元素的参照物，或配合 `z-index` 控制层叠顺序 |
| 层叠顺序 `z-index` | 各悬浮层 | 跳转链接 999 ＞ Cookie 条 120 ＞ 推广条 110 ＞ 吸顶导航 100 ＞ 搜索面板 99 ＞ 移动端导航 98，保证浮层不会互相遮挡错乱 |

### 4.6 颜色系统（颜色如何设置）

在 `:root` 中用 **CSS 自定义属性（变量）** 统一管理颜色，后续通过 `var(--xxx)` 复用，便于整体换肤：

| 变量 | 色值 | 用途 |
| --- | --- | --- |
| `--blue` | `#0078d4` | 主按钮 `.btn-primary` 背景、文字链接颜色（微软蓝） |
| `--blue-dark` | `#106ebe` | 主按钮悬停背景、文字链接悬停颜色 |
| `--ink` | `#0e1726` | 标题、深色文字、浅色按钮文字、当前轮播指示条 |
| `--body` | `#17253d` | 正文文字颜色（`body`） |
| `--header-ink` | `#262626` | 顶栏导航、工具链接文字、汉堡按钮横线 |
| `--gray` | `#616161` | 次要文字、搜索图标、页脚文字与链接 |
| `--line` | `#e7e7e7` | 卡片/下拉/搜索面板边框、分割线 |
| `--line-dark` | `#d1d1d1` | 圆形箭头、头像边框、轮播指示条底色 |
| `--footer-bg` | `#f2f2f2` | 页脚与 Cookie 提示条背景 |
| `--announcement` | `#882a8b` | 双 11 公告条与 Hero 活动标签的紫色背景 |
| `--business-bg` | `#dceef8` | 商业版区块的浅蓝色背景 |

其他直接书写的颜色：

- 页面背景 `#fff`；紫色公告文字 `#f4fafd`；搜索链接 `#0067b8`；
- 活动标签语义色：`.tag-purple`（`#ecdeed` 底 / `#5f166c` 字）、`.tag-green`（`#7cc400` 底 / `#000` 字）、`.tag-yellow`（`#ffb900` 底 / `#000` 字）、`.tag-hero`（`--announcement` 底 / `#fff` 字）；
- 悬停/按压反馈：按钮悬停 `#f2f2f2` / `#106ebe`，Cookie 按钮 `#ebebeb → #dedede`，下拉项悬停 `#f2f2f2`；
- 半透明层：`box-shadow` 使用 `rgba(0,0,0,.06 / .12 / .14)`，公告关闭按钮悬停 `rgba(255,255,255,.15)`；微信/微博图标悬停 `opacity: .75`；
- 过渡：`.btn { transition: background-color .15s ease, border-color .15s ease }`，指示条 `.2s ease`，箭头 `.15s ease`，实现悬停颜色的平滑变化。

### 4.7 字体与文字排版（字体如何设置）

- **字体栈**：`--font: "Segoe UI Variable Text", "Segoe UI", segoeui, "Helvetica Neue", Helvetica, Arial, "Microsoft YaHei", sans-serif;`，`body { font-family: var(--font) }`。Windows 优先使用 Segoe UI，中文回退到“Microsoft YaHei（微软雅黑）”，其他系统回退到 Helvetica/Arial/无衬线字体；`button { font-family: inherit }`、搜索框 `font-family: inherit` 保证表单控件与页面字体一致。
- **全局基准**：`body { font-size: 16px; line-height: 24px; color: var(--body); -webkit-font-smoothing: antialiased }`，16/24 作为正文基准样式。
- **字号层级**：

| 元素 | 字号 / 行高 | 字重 | 说明 |
| --- | --- | --- | --- |
| Hero 主标题 `h1/h2` | 40px / 48px | 500 | `max-width: 620px; letter-spacing: -.005em; text-wrap: balance` 让标题换行更均衡 |
| 区块标题 `.section-title`、横幅标题、案例标题 | 24px / 32px | 600 / 500 | 商业版/Edge 标题 600，案例标题 500 |
| 卡片标题 `h3` | 18px / 24px | 600 | 颜色 `var(--ink)` |
| 正文段落 | 16px / 24px | 400 | Hero 副文案、卡片描述、公告文字 |
| 按钮 `.btn` | 15px / 22px | 600 | 所有 CTA 共用 |
| 活动标签 `.tag` | 14px / 20px | 600 | Hero 标签与卡片标签共用 |
| 顶栏导航/工具链接 | 13px | 400 | `white-space: nowrap` 不换行 |
| 页脚栏目标题 | 15px / 20px | 600 | 颜色 `var(--gray)` |
| 页脚链接 | 11px / 16px | 400 | 与微软官网比例一致 |
| Cookie 正文 | 13px / 16px | 400 | 窄屏 13px/19px |

- **响应式字号**：≤1180px 时 Hero 标题 38/46、导航 12px；≤860px 时 Hero 标题 34/42；≤640px 时 Hero 标题 30/38、副文案 14/20、区块标题 22/30、案例标题 22/30、卡片标题保持 18/24。
- **其他文字处理**：`text-decoration: underline; text-underline-offset: 2~3px` 做链接悬停下划线；`white-space: nowrap` 用于按钮、导航项、公告链接防止换行；长下拉项用网格列宽约束；段落用 `margin`（如 `.hero-copy p { margin: 16px 0 0 }`）控制上下间距而不是空行。

### 4.8 响应式设计（媒体查询）

| 断点 | 主要变化 |
| --- | --- |
| 默认（>1180px） | 桌面布局：顶部完整导航、Hero 580px、卡片 4 列、页脚 6 列 |
| `@media (max-width: 1180px)` | 导航项内边距与字号收紧（12px），快捷入口间距 30px，Hero 标题 38/46 |
| `@media (max-width: 1084px)` | `.primary-nav` 隐藏，汉堡按钮 `.mobile-toggle` 出现；登录文字隐藏、工具链接只留图标；Hero 540px；卡片网格 2 列；快捷入口允许换行；横幅/案例降高；页脚变 3 列 |
| `@media (max-width: 860px)` | Cookie 条换行；推广条副标题隐藏；Hero 500px、标题 34/42；Edge 横幅与案例改为单列上下堆叠（案例图片在上）；相关按钮改回 `position: static`；卡片最小高度 400px；页脚保持 3 列 |
| `@media (max-width: 640px)` | 隐藏必应推广条与“所有 Microsoft”；顶栏 50px 并用 `display: contents + order` 重排（菜单/搜索在左、Logo 居中、购物车/头像在右）；Cookie 按钮竖排全宽；公告左对齐小字；Hero 740px（上 440px 竖版图 + 下 300px 文案）、标题 30/38；快捷入口 3 列×2 行；卡片与页脚分别变 1 列/2 列；各处内边距、圆角、字号同步缩小 |
| `@media (prefers-reduced-motion: reduce)` | 全局过渡/动画时长降为 .01ms、`scroll-behavior: auto`；JS 检测到该偏好时不启动自动轮播 |

### 4.9 CSS 其他特性

- **过渡与变换**：轮播 `transition: transform .65s cubic-bezier(.4, 0, .2, 1)` + `translateX(-N%)`；下拉箭头展开时 `rotate(180deg)`；居中用 `translate(-50%, -50%)`；`will-change: transform` 提示浏览器优化轮播轨道。
- **图片处理**：`object-fit: cover`（Hero 背景、卡片图、横幅图）、`object-fit: contain`（快捷入口与社交图标）、`aspect-ratio: 16 / 9`（卡片图与窄屏横幅图）、`border-radius` 圆角。
- **交互反馈**：`:hover` 改变背景色/下划线/透明度；`:focus` 显示跳转链接；`.is-active` 当前轮播指示条变色；`.is-paused` 通过 `.icon-pause / .icon-play { display: none/block }` 切换暂停/播放图标；`[hidden] { display: none !important }` 保证隐藏元素不被 Flex/Grid 的 `display` 覆盖。
- **文本可访问性辅助**：`.sr-only` 用 `position: absolute; width: 1px; height: 1px; clip: rect(0 0 0 0); overflow: hidden` 只给读屏器读标签。

### 4.10 JavaScript 交互（原生 JS，无框架）

`script.js` 采用 `(function () { 'use strict'; ... })()` 立即执行函数包裹，避免污染全局；用 `$ = querySelector`、`$$ = querySelectorAll` 两个小工具函数代替 jQuery。包含以下模块：

1. **主视觉轮播 Hero**：`showHero(index)` 用取模 `(index + len) % len` 实现首尾循环，`heroTrack.style.transform = 'translateX(-' + index*100 + '%)'` 平移轨道，并同步每张幻灯片的 `aria-hidden` 与指示条 `.is-active / aria-selected`；`setInterval` 每 **7000ms** 自动前进，切换前先 `clearInterval` 防止多个定时器叠加；左右箭头与圆点点击后重新计时；暂停按钮切换图标与 `aria-pressed`；移动端 `pointerdown/pointerup` 监听非鼠标指针，横向位移 ≥45px 才翻页（过滤轻触）；`matchMedia('(prefers-reduced-motion: reduce)')` 为真时不自动播放。
2. **客户案例轮播 Stories**：与 Hero 同样的平移与循环逻辑，但只有左右箭头和暂停按钮，自动间隔为 **8000ms**（节奏更慢便于阅读文案）。
3. **搜索面板**：`openSearch()` 取消 `hidden`、`aria-expanded="true"`、给 `body` 加 `search-open`，`setTimeout(40ms)` 后 `searchInput.focus()`；`closeSearch()` 反向操作；“搜索”按钮切换开合；点击关闭按钮、按 Esc 关闭（Esc 后焦点回到搜索按钮）。
4. **移动端导航**：汉堡按钮切换 `#mobileNav` 的 `hidden` 与 `aria-expanded / aria-label`，并给 `body` 切 `nav-open`；点击菜单任意链接、按 Esc、窗口宽度 >1084px 时自动收起（并归还焦点）。
5. **可关闭提示条**：Cookie 的接受/拒绝/管理三个按钮、推广条“不，谢谢”、公告关闭按钮分别点击后把对应容器设为 `hidden`；页脚（及 Cookie 文案中）带 `data-open-cookie` 的链接阻止默认跳转，重新显示 Cookie 条并用 `window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })` 平滑回到顶部。
6. **导航栏滚动阴影**：监听 `scroll`（`{ passive: true }` 优化滚动性能），`window.scrollY > 4` 时切换 `.is-scrolled`。
7. **“所有 Microsoft”下拉**：文档级 `click` 判定点击位置在 `.all-ms` 之外时关闭；Esc 关闭并把焦点还给 `summary`。
8. **用到的原生 API**：`querySelector / querySelectorAll`、`addEventListener`、`classList`、`setAttribute / getAttribute`、`hidden` 属性、`setInterval / clearInterval / setTimeout`、`matchMedia`、`pointerdown / pointerup`、`window.scrollTo`、`window.scrollY`、`window.innerWidth`。无任何第三方库、无 `fetch/XHR` 网络请求、无本地存储。

---

## 五、功能边界与说明

| 内容 | 状态 | 说明 |
| --- | --- | --- |
| 页面布局、配色、字体、间距、圆角与响应式 | ✅ 已实现 | HTML + CSS 手写，还原微软官网首页的蓝色主题与卡片风格 |
| 吸顶导航栏 / 移动端汉堡菜单 / 搜索面板 / 下拉菜单 | ✅ 已实现 | 支持鼠标点击、键盘 Esc；搜索提交与下拉链接跳转微软官网 |
| 主视觉轮播 / 案例轮播 | ✅ 已实现 | 自动播放、箭头/圆点、暂停/播放、触屏滑动、首尾循环、减少动态效果适配 |
| 卡片列表 / 快捷入口 / 页脚列表 | ✅ 已实现（静态内容） | 数据写死在 HTML 中，非接口渲染，无分页与筛选 |
| 登录 / 注册 | ⚠️ 仅外链，无自建功能 | “登录”与“ME”分别跳转微软官方登录页与账户页；无注册入口、无登录表单、无后端账号系统 |
| 详情页 | ❌ 无 | 只有 `index.html` 单页，无路由；卡片按钮与“阅读案例”均为微软官网外链 |
| Cookie 偏好 / 购物车 / 搜索数据 | ⚠️ 仅界面演示或外链 | 不写入真实 Cookie、无站内购物车与搜索接口 |
| 内容时效 | 静态快照 | 文案与双 11 活动信息为制作时的页面内容；图片素材来自微软官网公开页面，仅用于课程学习与前端布局练习，非官方页面，相关版权归微软公司所有 |
