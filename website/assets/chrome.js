/* unclutterbot.com — 全站统一的 header / footer（两样都由本文件注入，页面不再手写）
   页面只需在 <body> 最前面、正文容器之外放一个空的 <div data-site-chrome></div>；
   脚本会把它替换成 <header>，并把同一份 <footer> 追加到 #site-chrome 所在容器（.wrap）末尾。
   以后新增页面：照 index.html / architecture.html 的结构放这个占位就行，header/footer 自动一致。
   改导航 / 品牌 / 页脚只改这一处；样式在 assets/site.css。 */
(function(){
  // 当前页的规范文件名：'/' 或 '/architecture.html'
  // （Cloudflare Pages 默认会把 /architecture.html 308 到 /architecture，两种写法都认）
  var p = (location.pathname.replace(/\/+$/, '') || '/').toLowerCase();
  if (p === '' || p === '/index.html') p = '/';
  else if (!/\.html$/.test(p)) p = p + '.html';

  // 站点内相对前缀（'/' 或子目录 '/foo/'），锚点回首页时用；根目录下就是 './'
  var home = p === '/' ? './' : p.replace(/[^/]*$/, '');

  var NAV = [
    { label: '怎么工作', href: '#how' },
    { label: '小机器人', href: '#robot' },
    { label: '多台协作', href: '#swarm' },
    { label: '路线',     href: '#road' },
    { label: '架构图',   href: 'architecture.html' },
    { label: '一起做',   href: '#join' }
  ];
  var GITHUB = 'https://github.com/McKayDai-MKD/unclutterbot';

  // 只有「独立页」在各自页面标当前页；首页的锚点项不标，避免两页 header DOM 不一致
  function isActive(href){
    return href.charAt(0) !== '#' && p === '/' + href;
  }
  // 不在首页时，#how 这类锚点要指回首页对应区块
  function resolve(href){
    if (href.charAt(0) === '#' && p !== '/') return home + href; // 根目录内页即 './#how'
    return href;
  }

  var navHtml = NAV.map(function(it){
    return '<a href="' + resolve(it.href) + '"' + (isActive(it.href) ? ' class="active"' : '') + '>' + it.label + '</a>';
  }).join('') + '<a href="' + GITHUB + '" target="_blank" rel="noopener">GitHub ↗</a>';

  var HEADER = '<header><div class="nav">' +
    '<a class="brand" href="' + home + '"><div class="logo"></div><span>unclutter</span>bot · 收纳侠</a>' +
    '<nav aria-label="主导航">' + navHtml + '</nav>' +
    '</div></header>';

  var FOOTER = '<footer><div class="footline">' +
      '<div>unclutterbot · 收纳侠 —— 全开源的家用收纳系统</div>' +
      '<div>' +
        '<a href="' + GITHUB + '">GitHub</a> · ' +
        '<a href="' + GITHUB + '/blob/main/ROADMAP.md">Roadmap</a> · ' +
        '<a href="' + GITHUB + '/blob/main/CONTRIBUTING.md">贡献指南</a> · ' +
        '<a href="https://unclutterbot.com">unclutterbot.com</a>' +
      '</div>' +
    '</div></footer>';

  function mount(){
    var slots = document.querySelectorAll('[data-site-chrome]');
    for (var i = 0; i < slots.length; i++) {
      var slot = slots[i];
      var parent = slot.parentNode;
      var container = parent.querySelector('main') || parent;   // 和首页一样：footer 落在 <main> 里
      var tmp = document.createElement('div');
      tmp.innerHTML = HEADER;
      parent.replaceChild(tmp.firstChild, slot);   // header 就位（放在 <main> 外）
      // 页面自己写了 <footer> 的以页面为准；没写的自动补到容器末尾（<script> 前）
      if (!container.querySelector('footer')) {
        var tmp2 = document.createElement('div');
        tmp2.innerHTML = FOOTER;
        container.appendChild(tmp2.firstChild);
      }
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
