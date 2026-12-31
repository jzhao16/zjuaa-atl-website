# 佐治亚浙大校友会网站 · ZJUAA-ATL website

面向佐治亚浙大校友会（Zhejiang University Alumni Association of Georgia / ZJUAA Atlanta）的起步网站。中文优先，可切换英文。当前目标是提供可在本地运行的干净脚手架，便于之后由协会部署到 Google Cloud 并绑定自有域名。

This is the starter website for the Zhejiang University Alumni Association of Georgia (ZJUAA-ATL / ZJUAA Atlanta). Chinese is the default language, with an English toggle. The current goal is a clean, working scaffold that the association can later deploy on Google Cloud and attach to a custom domain.

**请勿把内部规划笔记、私人云盘链接、个人电话或凭据提交到本仓库。仓库可能是公开的。**  
**Do not commit internal planning notes, private Drive links, personal phone numbers, or credentials. This repository may be public.**

## 网站用途 · Purpose

- 介绍校友会、历史与公开合作关系
- 发布活动（数据来自 `content/events.json`）
- 提供公开联系渠道与入会意向表
- 校友使用 Google 登录后，自愿公开简单资料，并浏览其他已选择公开的校友

- Introduce the association, its history, and public partnerships
- List events from `content/events.json`
- Offer public contact channels and a membership-interest form
- Let alumni sign in with Google, keep a simple opt-in profile, and browse other opted-in members

使命表述「凝聚校友、增进友谊、互助成长、连接母校」目前按**草稿**展示，待理事会确认。  
The mission line is shown as a **draft** pending board confirmation.

## 技术栈 · Stack

- Next.js 15（App Router）+ TypeScript + Tailwind CSS
- Firebase Authentication（Google）+ Cloud Firestore
- 本地三种数据模式：`sample`（默认，无需凭据）、`emulator`、`firebase`
- 部署目标：Cloud Run（推荐）或 Firebase Hosting 反向代理到 Cloud Run
- CI：GitHub Actions 执行 lint / test / build

## 本地开发 · Local development

需要 Node.js 22。默认示例模式不需要 Google 账号或 Firebase 项目。

Node.js 22 is required. Sample mode needs no Google account or Firebase project.

```bash
npm install
cp .env.example .env.local   # optional; sample mode is the default
npm run dev
```

打开 [http://localhost:3000](http://localhost:3000)。

- 示例模式：点击「使用示例账号登录」，可编辑资料并查看示例名录。数据只存在浏览器 localStorage。
- Sample mode: use “Sign in with sample account”, then edit a profile and browse the sample directory. Data stays in `localStorage`.

### Firebase 模拟器 · Emulator

需要本机 Java。先启动模拟器，再启动网站：

Java is required. Start the emulators, then the site:

```bash
npm run emulators
npm run dev:emulator
```

在登录页使用 Google 登录。模拟器会弹出测试账号选择，无需真实 Google 项目。  
On the sign-in page, use Google sign-in. The Auth emulator shows a test-account picker and does not need a real Google project.

模拟器界面： [http://127.0.0.1:4000](http://127.0.0.1:4000)

### 常用命令 · Scripts

```bash
npm run lint
npm run test
npm run build
npm start
```

## 如何编辑活动 · How to edit events

编辑 [`content/events.json`](content/events.json)。每条活动需要中英文标题。常用字段：

Edit [`content/events.json`](content/events.json). Each event needs Chinese and English titles. Useful fields:

| Field | 说明 |
| --- | --- |
| `status` | `past`、`past_plan`、`needs_confirmation` 或 `proposed` |
| `date` / `end_date` | `YYYY-MM-DD` 或年份；计划中活动保持 `null` |
| `timeframe_zh` / `timeframe_en` | 无确定日期时显示的时间范围 |
| `photo` | 批准后的图片路径，例如 `/images/events/spring-2025.jpg`；`null` 时使用占位图 |

2027 年活动目前是计划中事项，页面会显示为「计划中 · 日期待定」。  
2027 items are proposals and appear as planned / TBD.

请只写入可公开的信息。不要把内部备注、报名名单或私人链接放进该文件。  
Keep this file public-safe. Do not add internal notes, attendee lists, or private links.

## 图片 · Images

已使用的公开图片：

- `public/images/zjuaa-atlanta-logo.jpg` — 协会会徽
- `public/images/zju-123rd-anniversary-2020.png` — 2020 年浙大 123 周年纪念图
- `public/images/welcome-zjuer-2020.jpg` — 迎新海报（正式公开前请确认海报授权）

活动照片（部分含儿童）须经理事会批准后才能上线。批准后请放到 `public/images/events/`，并在 `content/events.json` 对应条目填写 `photo`。在此之前，活动卡片使用中性占位图 `public/images/event-placeholder.svg`。

The welcome poster should have usage rights confirmed before a public launch.

Event photos, including some with children, need board approval before publication. After approval, add files under `public/images/events/` and set `photo` on the matching event. Until then, event cards use the neutral placeholder.

## Google 登录与名录 · Sign-in and directory

- 未登录用户不能查看名录。
- 登录用户可编辑自己的资料：姓名、浙大年份/学院、行业、城市、可选 LinkedIn、是否公开。
- 只有勾选公开的资料会出现在名录中。
- 安全规则见 [`firestore.rules`](firestore.rules)：成员只能改自己的资料；名录仅登录可读。

部署前请阅读 [`docs/DEPLOY_GCP.md`](docs/DEPLOY_GCP.md)。

## 路线图 · Roadmap

1. 理事会确认正式名称、使命、现任名单与公开联系渠道  
2. 确认协会邮箱与微信公众号是否仍在使用  
3. 批准活动照片后再替换占位图  
4. 在 Google Cloud / Firebase 创建项目，启用 Google 登录与 Firestore  
5. 部署到 Cloud Run，之后再购买并绑定域名  
6. 视需要增加会员审核（登录不等于自动成为已核验会员）  
7. 补充更多公开活动回顾与双语内容

1. Confirm official names, mission, current board, and public contact channels  
2. Confirm the association email and WeChat official account  
3. Replace photo placeholders only after approval  
4. Create the Google Cloud / Firebase project, then enable Google sign-in and Firestore  
5. Deploy to Cloud Run, then buy and attach a domain  
6. Optionally add membership review so Google sign-in alone does not equal verified membership  
7. Add more public event recaps and bilingual copy
