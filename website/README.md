# website · unclutterbot.com

独立站（静态，可部署到 Cloudflare Pages）。

## 本地预览

```bash
cd website
python -m http.server 8080
```

打开 http://localhost:8080

## 部署（Cloudflare Pages）

- 登录 Cloudflare → Pages → 创建项目
- 上传 `website/` 目录（或连 GitHub 仓库，构建命令留空、输出目录填 `website`）
- 绑定域名 **unclutterbot.com**（先在 Cloudflare 加域）

## 页面结构（新增页面照这个来）

header / footer 不在页面里手写，统一由 `assets/chrome.js` 注入，样式在 `assets/site.css`：

```html
<body>
<div data-site-chrome></div>   <!-- header 占位，必须放在正文容器之外 -->
<div class="wrap">
<main>……正文……</main>          <!-- 没写 <footer> 的话，脚本会自动在 </main> 前补一个 -->
</div>
<script src="assets/chrome.js"></script>
```

改导航 / 品牌 / 页脚只改 `assets/chrome.js` 一处，全站生效。

## 页面里有多个内联 `<svg>` 时：id 不能重名

`<marker id="ah">`、`<linearGradient id="g">` 这类在 `<defs>` 里的 id 是**整页唯一**的：同一页放三张图、每张都 `id="ah"`，`url(#ah)` 只会解析到**页面上第一个** `ah`。其它图里的箭头/渐变会「借用」第一张图的定义——现在看着一样，等第一张图改了颜色或删了，后面几张就一起出问题。

做法：每张图的 marker 用不同 id（如 `arr1` / `arr2` / `arr3`），`url(#arrN)` 跟着改。自检：
`grep -o 'id="[^"]*"' website/architecture.html | sort | uniq -d` 应无输出。

## 后面要做

- [ ] 演示视频 / GIF（首页那个位置）
- [ ] 下载 / 试用入口
- [ ] 中英文切换（en 页）
- [ ] 用户故事/博客
