# Omach 欧玛奇 · Next.js 官网（发行试听页）

技术栈：**Next.js 15 + Tailwind CSS**，面向全球化品牌展示。

## 发行详情页（试听页）说明

- **入口**：首页「最新发行」点击某张作品 → 进入 `/release/[id]` 试听页。
- **试听方式**：不再直接展示各平台链接为首页按钮，而是进入作品页后：
  - **每首歌**下方为 **Linktree 式全平台链接**（网易云、QQ、Apple、Spotify、YouTube 等），按语言切换：
    - **中文**：国内平台优先（网易云、QQ音乐、Apple Music、汽水）
    - **英文**：国际平台优先（Spotify、Apple Music、YouTube Music、Deezer、Amazon）
  - **专辑介绍文案**、**曲目元数据**（时长、制作信息）同页展示。
- **底部播放器**：固定在浏览器底部，黑色极简工业风；
  - 中文版：可嵌入网易云等国内播放器（在 `src/data/releases.ts` 中配置 `embedCn`）；
  - 英文版：可嵌入 Spotify 等（配置 `embedEn`）；
  - 未配置 embed 时显示「请在 xxx 平台试听」提示条。
- **授权/商务合作**：页面内表单，填写邮箱、合作类型、正文后点击「发送邮件」会打开系统邮件客户端，收件人可在 `src/config/site.ts` 的 `contactEmail` 修改。合作类型包括：演出预订、品牌合作、发行/授权、场地/主办、媒体/采访、其他。

## 本地运行

```bash
npm install
npm run dev
```

浏览器打开：http://localhost:3000

- 首页：`/`
- 作品试听页：`/release/0`、`/release/1` …（可通过 `?lang=en` 切英文）

## 数据与配置

- **作品与曲目数据**：`src/data/releases.ts`
  - 每张专辑的 `tracks` 里每首歌都有 `links`（各平台 URL）；
  - 补全 `embedCn`（网易云外链播放器 iframe src）、`embedEn`（Spotify embed src）后，底部会显示对应播放器。
- **联系邮箱**：`src/config/site.ts` → `contactEmail`

## 静态资源

- 封面图放在 `public/images/`，例如 `public/images/ep1.jpg`，在数据里写 `/images/ep1.jpg` 即可。

## 构建与部署

```bash
npm run build
npm run start
```

可按常规方式部署到 Vercel、自建 Node 等。
