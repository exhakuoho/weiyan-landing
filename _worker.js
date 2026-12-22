const CANONICAL_ORIGIN = 'https://weiyan.designjarvis.com';

const ROUTE_META = {
  '/': {
    title: '高雄 STEAM 科技教育｜機器人・AI・3D 列印課程與營隊｜微研 WEIYAN',
    description: '微研 WEIYAN 以高雄為主要教學現場，與國立高雄科技大學及在地學校合作辦理科技營隊，並提供機器人、AI 程式、3D 列印與工程教育的教材教具及課程資源。',
  },
  '/tools': {
    title: 'STEAM 科技教育教具｜機器人・自走車・3D 列印｜微研 WEIYAN',
    description: '探索微研 WEIYAN 的機器人、MTC V2 智慧自走車、程式設計與 3D 列印科技教育教具，了解學習重點、功能特色與可用教材。',
  },
  '/resources': {
    title: '日常科學文章・機器人・AI 學習資源與教材｜微研 WEIYAN',
    description: '在微研 WEIYAN 學習資源頁閱讀齒輪、浮力、公差、分模線與安全帽除黴科普文章，也可瀏覽機器人、人工智慧、3D 列印課程教材與程式範例。',
  },
  '/courses': {
    title: '常態課程｜積木機器人・AI 自走車・3D 列印・Minecraft｜微研 WEIYAN',
    description: '微研 WEIYAN 的六條常態課程線：積木機器人、AI 自走車、雷切科學課、3D 列印、AI 人形機器人與 Minecraft 科技探索，依年齡分級，從動手實作到程式控制與競賽。',
  },
  '/brick': {
    title: '積木機器人課程｜四階段學習路徑｜微研 WEIYAN',
    description: '從動力機械到程式控制的四階段機器人課程：SPM 動力機械、WeDo 入門程式、SPIKE Prime 程式控制與 VEX IQ 競賽實戰，國小低年級至國中依能力分級。',
  },
  '/minecraft': {
    title: 'Minecraft 科技探索課程｜紅石電路與工程思維｜微研 WEIYAN',
    description: '在 Minecraft 方塊世界裡教紅石電路、機械結構、程式邏輯與工程設計，七個主題世界各有不同的物理限制與任務挑戰。',
  },
  '/laser': {
    title: '雷切科學課｜小怪獸科學群島與 GRID-8 案件簿｜微研 WEIYAN',
    description: '八件雷射切割教具、兩套分齡世界觀：國小 3–4 年級的小怪獸科學群島，與 5–6 年級的 GRID-8 城市科學案件簿，用探究式學習認識平衡、光、電與能源。',
  },
  '/car': {
    title: 'AI 自走車常態班｜八堂課從程式到自動駕駛｜微研 WEIYAN',
    description: '八堂 AI 自走車課程，從馬達控制、感測器、速度量測到條件判斷與 AI 自動駕駛入門。不計分、不比賽，對應 108 課綱，國小中高年級至國中。',
  },
  '/printing': {
    title: '3D 列印課程｜建模、切片到實機列印｜微研 WEIYAN',
    description: '兒童與青少年 3D 列印課程：Tinkercad 建模、切片參數、實機列印與後處理，基礎班與進階班，作品可帶回家。',
  },
  '/humanoid': {
    title: 'AI 人形機器人課程｜體驗課・PANDA 四門課・培訓營｜微研 WEIYAN',
    description: '從一小時體驗課認識機器人，到 PANDA 九軸機器人的組裝、動作程式、感測遙控與 AI 視覺四門課，另有八堂機械手臂培訓營。',
  },
  '/pandabuild': {
    title: 'PANDA 機器人組裝課｜九軸人形機器人課程｜微研 WEIYAN',
    description: '九顆馬達、一塊控制板、一盒 3D 列印零件，分五個階段組成一台站得起來的九軸人形機器人，學會馬達校正、接線與安全規則。',
  },
  '/pandamotion': {
    title: 'PANDA 動作程式課｜讓人形機器人揮手走路｜微研 WEIYAN',
    description: '用 Arduino 程式控制九軸人形機器人，從單顆馬達歸零，到轉頭、揮手、走路與全身動作，理解角度、速度與重心。',
  },
  '/pandasense': {
    title: 'PANDA 感測與遙控課｜超音波・語音・網頁控制｜微研 WEIYAN',
    description: '用紅外線遙控、超音波、語音與電腦網頁四種方式和九軸人形機器人互動，學會把感測結果變成程式判斷。',
  },
  '/pandavision': {
    title: 'PANDA AI 視覺課｜人形機器人影像辨識｜微研 WEIYAN',
    description: '替九軸人形機器人裝上 AI 相機，完成圖卡辨識、即時影像與 OpenCV 物體輪廓三個挑戰，讓機器人看懂再行動。',
  },
  '/camp': {
    title: '高雄科技營隊與夏令營｜機器人・AI・3D 列印｜微研 WEIYAN',
    description: '查看微研 WEIYAN 與國立高雄科技大學及在地學校合作辦理的高雄科技營隊、夏令營課程、適合年齡、日期、費用與報名資訊。',
  },
  '/gallery': {
    title: '高雄科技營隊活動相簿｜真實課堂與學習成果｜微研 WEIYAN',
    description: '瀏覽微研 WEIYAN 在高雄辦理的科技營隊、機器人與實作課程真實活動照片、團隊挑戰及學生學習成果。',
  },
  '/projects': {
    title: '高雄科技教育專案實績｜校園課程與營隊合作｜微研 WEIYAN',
    description: '查看微研 WEIYAN 在高雄的校園課程、科技營隊、機器人教育與數位製造工作坊實績，以及與大學和在地學校的合作紀錄。',
  },
  '/steam': {
    title: 'STEAM 教育理念與教學方法｜微研 WEIYAN',
    description: '微研 WEIYAN 的科技教育方法：問題導向學習（PBL）、引導式探究、設計思考、工程設計流程（EDP）、做中學、迭代式設計、運算思維與跨域 STEAM 學習，以及它們如何真正發生在課堂上。',
  },
  '/about': {
    title: '關於微研 WEIYAN｜高雄 STEAM 科技教育團隊',
    description: '認識以高雄為主要教學現場、專注於科學、工程、機器人、AI 與 STEAM 科技教育的微研 WEIYAN 團隊、理念與合作方向。',
  },
  '/join': {
    title: '高雄科技營隊講師招募與課程合作｜微研 WEIYAN',
    description: '與微研 WEIYAN 合作設計高雄科技營隊與 STEAM 課程，或加入營隊講師、內容企劃與影像製作團隊；常態收件。',
  },
};

const PAGE_TYPES = {
  '/tools': 'CollectionPage',
  '/resources': 'CollectionPage',
  '/camp': 'CollectionPage',
  '/gallery': 'CollectionPage',
  '/projects': 'CollectionPage',
  '/courses': 'CollectionPage',
  '/steam': 'WebPage',
  '/about': 'AboutPage',
  '/join': 'WebPage',
};

const NAV_LINKS = [
  ['/', '首頁'],
  ['/tools', '科技教育教具'],
  ['/resources', '學習資源'],
  ['/courses', '常態課程'],
  ['/camp', '科技營隊'],
  ['/gallery', '活動相簿'],
  ['/projects', '專案實績'],
  ['/steam', 'STEAM 教育理念'],
  ['/about', '關於微研'],
  ['/join', '合作與招募'],
];

// 教具與教材的名稱只是 SEO 文案上的美化，實際「有哪些路由存在」一律
// 從 index.html 推導（見 readSite）。這裡的對照表僅供覆寫用，
// 沒列到的 slug 會自動採用 index.html 裡的名稱，不會 404。
const TOOL_NAMES = {
  'mtc-v2': 'MTC V2 智慧自走車',
  'humanoid-robot': '九軸PANDA互動式機器人',
  '3d-printing': '3D 列印與數位製造',
  'micro-injection-molding': '微型射出機',
};

const RESOURCE_NAMES = {
  'mtc-forward': 'MTC V2 自走車前進控制',
  'mtc-sensor': 'MTC V2 感測器應用',
  'humanoid-basic': '人形機器人基礎控制',
  'ai-intro': '人工智慧入門',
  '3d-first-model': '第一個 3D 模型',
  'eng-structure': '工程結構與穩定',
};

// ---------------------------------------------------------------------------
// 站台結構一律從 index.html 推導，避免「新增頁面卻忘了改 worker → 404」。
// 每個 deployment 的 isolate 只解析一次；重新部署會換新 isolate，不會讀到舊的。
// ---------------------------------------------------------------------------
let SITE = null;

function section(html, from, to) {
  const a = html.indexOf(from);
  if (a < 0) return '';
  const b = html.indexOf(to, a + from.length);
  return b > a ? html.slice(a, b) : html.slice(a);
}

function pairs(text, re) {
  const out = {};
  for (const m of text.matchAll(re)) out[m[1]] = m[2];
  return out;
}

function scienceResources(html) {
  // Read plain JSON, never execute the website's scripts at the edge.
  const match = html.match(/<script id="daily-science-data" type="application\/json">([\s\S]*?)<\/script>/);
  if (!match) return {};
  try {
    const records = JSON.parse(match[1]);
    if (!Array.isArray(records)) return {};
    return Object.fromEntries(records.filter(r =>
      r && /^[a-z0-9-]+$/.test(r.slug) && typeof r.title === 'string' &&
      typeof r.desc === 'string' && typeof r.img === 'string' &&
      ['content', 'keywords', 'goals', 'materials', 'faq', 'sources'].every(key => Array.isArray(r[key]))
    ).map(r => [r.slug, r]));
  } catch { return {}; }
}

function parseSite(html) {
  // routeNames 是 app 自己的路由清單，新增頁面本來就得寫進去，等於零額外維護。
  const names = section(html, 'get routeNames()', '}')
    .match(/'([a-z]+)'/g) || [];
  const pages = new Set(['/']);
  for (const raw of names) {
    const n = raw.slice(1, -1);
    if (n !== 'home' && n !== 'tool' && n !== 'resource') pages.add('/' + n);
  }

  // 注意：起點要用「定義處」而不是呼叫處。若寫成 '_rawResources()'，會先比對到
  // 前面的 this._rawResources() 呼叫，區塊一路吃到 _rawProjects()，
  // 把 4 筆專案誤判成教材，產生 /resource/nkust-camp 這種不存在的網址。
  const tools = pairs(section(html, 'get tools() {', 'get categories()'),
    /slug: '([a-z0-9-]+)', name: '([^']*)'/g);
  const resources = pairs(section(html, '_rawResources() {', 'get resourceFilters()'),
    /slug: '([a-z0-9-]+)', title: '([^']*)'/g);
  const resourceDetails = scienceResources(html);
  for (const [slug, r] of Object.entries(resourceDetails)) resources[slug] = r.title;

  // 解析結果明顯不合理時視為失敗，交由呼叫端退回寬鬆模式（寧可不擋，也不要整站 404）
  const ok = pages.size > 1 && Object.keys(tools).length > 0;
  return ok ? { pages, tools, resources, resourceDetails } : null;
}

async function readSite(env, url) {
  if (SITE !== null) return SITE;
  try {
    const res = await env.ASSETS.fetch(new Request(new URL('/index.html', url)));
    if (!res.ok) return null;
    const lastModified = res.headers.get('last-modified');
    SITE = parseSite(await res.text());
    if (SITE) {
      // lastmod 取自 index.html 的實際修改時間。取不到就不寫這個欄位——
      // 寧可省略，也不要每天填今天的日期去謊報「內容有更新」。
      const d = lastModified ? new Date(lastModified) : null;
      SITE.lastmod = d && !isNaN(d) ? d.toISOString().slice(0, 10) : null;
    }
  } catch {
    SITE = null;
  }
  return SITE;
}

// sitemap 由站台結構直接產生，新增頁面不必再手動維護一份清單。
function sitemapXml(site) {
  const paths = [
    ...site.pages,
    ...Object.keys(site.tools).map((s) => '/tool/' + s),
    ...Object.keys(site.resources).map((s) => '/resource/' + s),
  ];
  const body = paths
    .map((p) => '  <url>\n    <loc>' + CANONICAL_ORIGIN + p + '</loc>' +
      (site.lastmod ? '\n    <lastmod>' + site.lastmod + '</lastmod>' : '') +
      '\n  </url>')
    .join('\n');
  return '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    body + '\n</urlset>\n';
}

function routeMeta(pathname, site) {
  if (ROUTE_META[pathname]) return ROUTE_META[pathname];
  if (!site) return null;

  if (site.pages.has(pathname)) {
    // 新頁面尚未在 ROUTE_META 寫專屬文案時，先給一組通用的，至少不會 404
    const label = pathname.slice(1);
    return {
      title: `${label}｜微研 WEIYAN`,
      description: ROUTE_META['/'].description,
    };
  }

  const toolMatch = pathname.match(/^\/tool\/([a-z0-9-]+)$/);
  if (toolMatch && site.tools[toolMatch[1]]) {
    const name = TOOL_NAMES[toolMatch[1]] || site.tools[toolMatch[1]];
    return {
      title: `${name}｜科技教育教具｜微研 WEIYAN`,
      description: `了解微研 WEIYAN 的${name}教具、學習重點、功能特色與可用資源。`,
    };
  }

  const resourceMatch = pathname.match(/^\/resource\/([a-z0-9-]+)$/);
  if (resourceMatch && site.resources[resourceMatch[1]]) {
    const name = RESOURCE_NAMES[resourceMatch[1]] || site.resources[resourceMatch[1]];
    const detail = site.resourceDetails?.[resourceMatch[1]];
    return {
      title: `${name}｜學習資源｜微研 WEIYAN`,
      description: detail?.desc || `查看微研 WEIYAN 的${name}課程內容、學習目標與教材資源。`,
    };
  }

  return null;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function routeLabel(pathname, meta, site) {
  if (pathname === '/') return '首頁';
  const toolMatch = pathname.match(/^\/tool\/([a-z0-9-]+)$/);
  if (toolMatch) return TOOL_NAMES[toolMatch[1]] || site?.tools?.[toolMatch[1]] || meta.title.split('｜')[0];
  const resourceMatch = pathname.match(/^\/resource\/([a-z0-9-]+)$/);
  if (resourceMatch) return RESOURCE_NAMES[resourceMatch[1]] || site?.resources?.[resourceMatch[1]] || meta.title.split('｜')[0];
  return meta.title.split('｜')[0];
}

function breadcrumbData(pathname, label) {
  if (pathname === '/') return null;
  const canonical = CANONICAL_ORIGIN + pathname;
  const items = [{ name: '首頁', url: CANONICAL_ORIGIN + '/' }];
  if (pathname.startsWith('/tool/')) {
    items.push({ name: '科技教育教具', url: CANONICAL_ORIGIN + '/tools' });
  } else if (pathname.startsWith('/resource/')) {
    items.push({ name: '學習資源', url: CANONICAL_ORIGIN + '/resources' });
  }
  items.push({ name: label, url: canonical });
  return {
    '@type': 'BreadcrumbList',
    '@id': canonical + '#breadcrumb',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

function structuredData(pathname, meta, site) {
  const canonical = CANONICAL_ORIGIN + (pathname === '/' ? '/' : pathname);
  const organizationId = CANONICAL_ORIGIN + '/#organization';
  const websiteId = CANONICAL_ORIGIN + '/#website';
  const webpageId = canonical + '#webpage';
  const label = routeLabel(pathname, meta, site);
  const detail = pathname.startsWith('/resource/') ? site?.resourceDetails?.[pathname.split('/')[2]] : null;
  const graph = [
    {
      '@type': 'EducationalOrganization',
      '@id': organizationId,
      name: '微研 WEIYAN',
      alternateName: ['微研', 'WEIYAN', 'weiyan'],
      legalName: '白空科研有限公司',
      url: CANONICAL_ORIGIN + '/',
      logo: {
        '@type': 'ImageObject',
        url: CANONICAL_ORIGIN + '/og-image.png',
        width: 1200,
        height: 630,
      },
      description: '微研 WEIYAN 以高雄為主要教學現場，專注於科學、工程、機器人與 STEAM 科技教育。',
      areaServed: 'TW',
      sameAs: ['https://www.instagram.com/weiyan_aixsteam/'],
      knowsAbout: ['科學教育', '機器人教學', '智慧自走車', '人工智慧', '程式設計', '3D 列印', '工程教育', 'STEAM'],
    },
    {
      '@type': 'WebSite',
      '@id': websiteId,
      url: CANONICAL_ORIGIN + '/',
      name: '微研 WEIYAN',
      inLanguage: 'zh-Hant-TW',
      publisher: { '@id': organizationId },
    },
  ];

  const breadcrumb = breadcrumbData(pathname, label);
  const page = {
    '@type': PAGE_TYPES[pathname] || (pathname.startsWith('/tool/') || pathname.startsWith('/resource/') ? 'ItemPage' : 'WebPage'),
    '@id': webpageId,
    url: canonical,
    name: meta.title,
    description: meta.description,
    inLanguage: 'zh-Hant-TW',
    isPartOf: { '@id': websiteId },
    about: { '@id': organizationId },
    publisher: { '@id': organizationId },
  };
  if (site?.lastmod) page.dateModified = site.lastmod;
  if (breadcrumb) page.breadcrumb = { '@id': breadcrumb['@id'] };

  const isTool = pathname.startsWith('/tool/');
  const isResource = pathname.startsWith('/resource/');
  if (isTool || isResource) {
    const entityId = canonical + '#learning-resource';
    page.mainEntity = { '@id': entityId };
    graph.push({
      '@type': 'LearningResource',
      '@id': entityId,
      url: canonical,
      name: label,
      description: meta.description,
      inLanguage: 'zh-Hant-TW',
      learningResourceType: isTool ? 'STEAM 科技教育教具' : '課程教材與學習資源',
      educationalUse: isTool ? '課堂實作與工程探究' : '課程學習與自主練習',
      provider: { '@id': organizationId },
      ...(detail ? {
        image: CANONICAL_ORIGIN + detail.img,
        keywords: detail.keywords.join(', '),
        teaches: detail.goals,
        learningResourceType: '親子科普文章與實作教材',
        isAccessibleForFree: true,
      } : {}),
    });
    if (detail) graph.push({
      '@type': 'Article',
      '@id': canonical + '#article',
      mainEntityOfPage: { '@id': webpageId },
      headline: detail.title,
      description: detail.desc,
      image: CANONICAL_ORIGIN + detail.img,
      inLanguage: 'zh-Hant-TW',
      articleSection: detail.subject,
      keywords: detail.keywords.join(', '),
      datePublished: detail.datePublished,
      dateModified: site?.lastmod || detail.datePublished,
      author: { '@id': organizationId },
      publisher: { '@id': organizationId },
      articleBody: detail.content.map(c => c.h + '\n' + c.p).join('\n\n') +
        (detail.brainTeaser ? '\n\n動動腦\n' + detail.brainTeaser : ''),
    });
  } else if (pathname === '/' || pathname === '/about') {
    page.mainEntity = { '@id': organizationId };
  }

  graph.push(page);
  if (breadcrumb) graph.push(breadcrumb);
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll('<', '\\u003c');
}

function noscriptContent(pathname, meta, site) {
  const canonical = CANONICAL_ORIGIN + (pathname === '/' ? '/' : pathname);
  const label = routeLabel(pathname, meta, site);
  const links = NAV_LINKS.map(([href, text]) =>
    `<a href="${href}">${escapeHtml(text)}</a>`).join(' · ');
  const detail = pathname.startsWith('/resource/') ? site?.resourceDetails?.[pathname.split('/')[2]] : null;
  const lessons = detail ? (
    `<img src="${escapeHtml(detail.img)}" alt="${escapeHtml(detail.imgHint)}" style="max-width:100%;height:auto">` +
    '<p>AI 概念示意插畫，非實物照片或製造圖面。</p>' +
    '<h2>學習目標</h2><ul>' + detail.goals.map(g => `<li>${escapeHtml(g)}</li>`).join('') + '</ul>' +
    '<h2>準備材料</h2><ul>' + detail.materials.map(m => `<li>${escapeHtml(m.name)}：${escapeHtml(m.qty)}</li>`).join('') + '</ul>' +
    detail.content.map(c => `<section><h2>${escapeHtml(c.h)}</h2>` +
      c.p.split('\n\n').map(p => `<p>${escapeHtml(p)}</p>`).join('') +
      (c.table ? '<table><thead><tr>' + c.table.headers.map(h => `<th scope="col">${escapeHtml(h)}</th>`).join('') +
        '</tr></thead><tbody>' + c.table.rows.map(row => '<tr>' + row.map(cell => `<td>${escapeHtml(cell)}</td>`).join('') + '</tr>').join('') +
        '</tbody></table>' : '') + '</section>').join('') +
    (detail.diagram ? `<h2>原理示意圖</h2><img src="${escapeHtml(detail.diagram)}" alt="${escapeHtml(detail.diagramCaption || detail.title + ' 原理示意圖')}" style="max-width:100%;height:auto">` +
      (detail.diagramCaption ? `<p>${escapeHtml(detail.diagramCaption)}</p>` : '') : '') +
    (detail.brainTeaser ? `<h2>動動腦</h2><p>${escapeHtml(detail.brainTeaser)}</p>` : '') +
    '<h2>家長常問</h2>' + detail.faq.map(f => `<h3>${escapeHtml(f.q)}</h3><p>${escapeHtml(f.answer)}</p>`).join('') +
    '<h2>參考資料</h2><ul>' + detail.sources.map(s => `<li><a href="${escapeHtml(s.url)}">${escapeHtml(s.label)}</a></li>`).join('') + '</ul>' +
    '<h2>繼續探索日常科學</h2><ul>' + Object.values(site.resourceDetails).filter(r => r.slug !== detail.slug)
      .map(r => `<li><a href="/resource/${r.slug}">${escapeHtml(r.title)}</a></li>`).join('') + '</ul>'
  ) : pathname === '/resources' ? '<h2>學習資源</h2><ul>' +
    Object.entries(site?.resources || {}).map(([slug, title]) => `<li><a href="/resource/${slug}">${escapeHtml(title)}</a></li>`).join('') + '</ul>' : '';
  return '<noscript><main aria-label="頁面摘要" style="max-width:960px;margin:32px auto;padding:0 20px;font-family:system-ui,sans-serif;">' +
    `<h1>${escapeHtml(label)}</h1>` +
    `<p>${escapeHtml(meta.description)}</p>` +
    lessons +
    `<p><a href="${canonical}">此頁永久網址</a></p>` +
    `<nav aria-label="網站主要頁面">${links}</nav>` +
    '</main></noscript>';
}

function rewriteHead(html, pathname, meta, site) {
  const canonical = `${CANONICAL_ORIGIN}${pathname === '/' ? '/' : pathname}`;
  const title = escapeHtml(meta.title);
  const description = escapeHtml(meta.description);
  const schema = structuredData(pathname, meta, site);
  const detail = pathname.startsWith('/resource/') ? site?.resourceDetails?.[pathname.split('/')[2]] : null;
  if (detail) html = html
    .replace(/<meta property="og:type"[^>]*>/i, '<meta property="og:type" content="article">')
    .replace(/<meta property="og:image"[^>]*>/i, `<meta property="og:image" content="${CANONICAL_ORIGIN}${escapeHtml(detail.img)}">`)
    .replace(/<meta name="twitter:image"[^>]*>/i, `<meta name="twitter:image" content="${CANONICAL_ORIGIN}${escapeHtml(detail.img)}">`)
    .replace(/<meta property="og:image:alt"[^>]*>/i, `<meta property="og:image:alt" content="${escapeHtml(detail.imgHint)}">`)
    .replace(/<meta name="twitter:image:alt"[^>]*>/i, `<meta name="twitter:image:alt" content="${escapeHtml(detail.imgHint)}">`)
    .replace(/<meta property="og:image:width"[^>]*>/i, '<meta property="og:image:width" content="1536">')
    .replace(/<meta property="og:image:height"[^>]*>/i, '<meta property="og:image:height" content="1024">');

  return html
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${title}</title>`)
    .replace(/<meta name="description"[^>]*>/i, `<meta name="description" content="${description}">`)
    .replace(/<meta property="og:title"[^>]*>/i, `<meta property="og:title" content="${title}">`)
    .replace(/<meta property="og:description"[^>]*>/i, `<meta property="og:description" content="${description}">`)
    .replace(/<meta property="og:url"[^>]*>/i, `<meta property="og:url" content="${canonical}">`)
    .replace(/<meta name="twitter:title"[^>]*>/i, `<meta name="twitter:title" content="${title}">`)
    .replace(/<meta name="twitter:description"[^>]*>/i, `<meta name="twitter:description" content="${description}">`)
    .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/i,
      `<script type="application/ld+json">${schema}</script>`)
    .replace(/(<meta name="robots"[^>]*>)/i, `$1\n<link rel="canonical" href="${canonical}">`)
    .replace(/<noscript>[\s\S]*?<\/noscript>/i, noscriptContent(pathname, meta, site));
}

function redirect(location, status = 308) {
  return new Response(null, { status, headers: { location } });
}

// 刻意不在邊緣剝除 utm_*、gclid、fbclid、_gl 等追蹤參數。
// canonical 已經忽略查詢字串（/camp?gclid=x 的 canonical 就是 /camp），
// 剝除拿不到額外的 SEO 效益；但 308 會發生在頁面載入之前，
// 會讓日後的 GA4／Google Ads／Meta Pixel 永遠讀不到歸因參數，
// 而且失效時完全沒有錯誤訊息。若日後要讓網址看起來乾淨，
// 正確做法是等追蹤碼讀完之後在前端用 history.replaceState 換掉。

// ---------------------------------------------------------------------------
// 計次轉址（2026-12-22）：/ig 會記一筆再轉到微研 IG。
// IG 本身不會告訴我們訪客從哪來，所以要先經過自己的網址記下來。
// 寫進 NFC 的網址：https://weiyan.designjarvis.com/ig?src=nfc
// 換成 QR 或其他通路時只要改 src，例如 ?src=qr-dm；看次數：/ig/stats
// 資料存在 D1 資料庫 weiyan-links（Pages 專案綁定名稱 LINKS_DB）。
const SHORT_LINKS = {
  ig: 'https://www.instagram.com/weiyan_aixsteam/',
};
const BOT_UA = /bot|crawl|spider|preview|facebookexternalhit|slurp|curl|wget|python|headless/i;

function cleanSrc(v) {
  const s = (v || '').toLowerCase().trim();
  return /^[a-z0-9_-]{1,32}$/.test(s) ? s : 'direct';
}

function deviceOf(ua) {
  if (/iphone|ipad|ipod/i.test(ua)) return 'ios';
  if (/android/i.test(ua)) return 'android';
  return 'other';
}

function readVisitor(request) {
  const m = (request.headers.get('cookie') || '').match(/(?:^|;\s*)wy_vid=([a-f0-9-]{36})/);
  return m ? m[1] : null;
}

async function shortLink(request, env, ctx, link) {
  const url = new URL(request.url);
  const src = cleanSrc(url.searchParams.get('src'));
  const ua = request.headers.get('user-agent') || '';
  let visitor = readVisitor(request);
  const isNew = !visitor;
  if (isNew) visitor = crypto.randomUUID();

  const headers = new Headers({
    location: SHORT_LINKS[link],
    'cache-control': 'no-store',
    'x-robots-tag': 'noindex',
    'referrer-policy': 'no-referrer',
  });
  if (isNew) {
    headers.append('set-cookie',
      `wy_vid=${visitor}; Max-Age=63072000; Path=/; Secure; HttpOnly; SameSite=Lax`);
  }

  if (request.method === 'GET' && !BOT_UA.test(ua) && env.LINKS_DB) {
    const country = request.cf?.country || null;
    const write = env.LINKS_DB.prepare(
      'INSERT INTO clicks (link, src, visitor, device, country) VALUES (?, ?, ?, ?, ?)',
    ).bind(link, src, visitor, deviceOf(ua), country).run().catch(() => {});
    if (ctx?.waitUntil) ctx.waitUntil(write); else await write;
  }
  return new Response(null, { status: 302, headers });
}

function escHtml(s) {
  return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
}

async function shortLinkStats(env, link) {
  let rows = [], days = [];
  if (env.LINKS_DB) {
    rows = (await env.LINKS_DB.prepare(
      `SELECT src,
              COUNT(*) AS taps,
              COUNT(DISTINCT visitor) AS people,
              SUM(device = 'ios') AS ios,
              SUM(device = 'android') AS android,
              SUM(ts >= strftime('%Y-%m-%dT%H:%M:%fZ', 'now', '-7 days')) AS last7,
              MAX(ts) AS last
         FROM clicks WHERE link = ? GROUP BY src ORDER BY taps DESC`,
    ).bind(link).all()).results || [];
    days = (await env.LINKS_DB.prepare(
      `SELECT date(ts, '+8 hours') AS day, src, COUNT(*) AS taps, COUNT(DISTINCT visitor) AS people
         FROM clicks WHERE link = ? GROUP BY day, src ORDER BY day DESC, taps DESC LIMIT 60`,
    ).bind(link).all()).results || [];
  }
  const twTime = t => t ? new Date(t).toLocaleString('zh-TW', { timeZone: 'Asia/Taipei', hour12: false }) : '—';
  const summary = rows.length ? rows.map(r => `<tr><td>${escHtml(r.src)}</td><td>${r.people}</td><td>${r.taps}</td><td>${r.last7}</td><td>${r.ios} / ${r.android}</td><td>${twTime(r.last)}</td></tr>`).join('')
    : '<tr><td colspan="6">還沒有人點過</td></tr>';
  const daily = days.map(d => `<tr><td>${d.day}</td><td>${escHtml(d.src)}</td><td>${d.people}</td><td>${d.taps}</td></tr>`).join('');
  const html = `<!doctype html><html lang="zh-Hant"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta name="viewport" content="width=device-width,initial-scale=1"><title>IG 連結次數｜微研 WEIYAN</title>
<style>body{font-family:system-ui,sans-serif;margin:16px;color:#222}table{border-collapse:collapse;width:100%;margin:8px 0 24px}th,td{border:1px solid #ddd;padding:6px 8px;text-align:left;font-size:15px}th{background:#f3f4f6}p{color:#555;font-size:14px}</style></head>
<body><h1>微研 IG 連結：被點了幾次</h1>
<p>連結：weiyan.designjarvis.com/ig?src=來源 → ${escHtml(SHORT_LINKS[link])}</p>
<table><tr><th>來源</th><th>人數</th><th>次數</th><th>近 7 天次數</th><th>iPhone / Android</th><th>最後一次（台灣時間）</th></tr>${summary}</table>
<h2>每天</h2><table><tr><th>日期</th><th>來源</th><th>人數</th><th>次數</th></tr>${daily}</table>
<p>人數＝不同手機瀏覽器（同一人換瀏覽器或清除資料會多算一次）；次數＝每感應一次算一次。搜尋引擎與連結預覽機器人不計入。</p></body></html>`;
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' } });
}

function notFound() {
  return new Response(
    '<!doctype html><html lang="zh-Hant"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta name="viewport" content="width=device-width,initial-scale=1"><title>找不到頁面｜微研 WEIYAN</title></head><body><main><h1>找不到這個頁面</h1><p><a href="/">回到微研 WEIYAN 首頁</a></p></main></body></html>',
    { status: 404, headers: { 'content-type': 'text/html; charset=utf-8' } },
  );
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (url.hostname === 'weiyan.pages.dev') {
      return redirect(`${CANONICAL_ORIGIN}${url.pathname}${url.search}`);
    }

    if (url.hostname === 'weiyan-camp.designjarvis.com') {
      return redirect(`${CANONICAL_ORIGIN}/camp${url.search}`);
    }

    if (url.pathname === '/index.html') {
      return redirect(`${url.origin}/${url.search}`);
    }

    if (url.pathname.length > 1 && url.pathname.endsWith('/')) {
      return redirect(`${url.origin}${url.pathname.slice(0, -1)}${url.search}`);
    }

    const linkMatch = url.pathname.match(/^\/([a-z0-9-]+)(\/stats)?$/);
    if (linkMatch && Object.hasOwn(SHORT_LINKS, linkMatch[1]) &&
        (request.method === 'GET' || request.method === 'HEAD')) {
      return linkMatch[2] ? shortLinkStats(env, linkMatch[1]) : shortLink(request, env, ctx, linkMatch[1]);
    }

    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return env.ASSETS.fetch(request);
    }

    const site = await readSite(env, url);
    // Legacy Blog links lead to their matching native resource detail page.
    if (url.pathname === '/blog') {
      return redirect(`${url.origin}/resources${url.search}`);
    }
    const oldArticle = url.pathname.match(/^\/blog\/([a-z0-9-]+)$/);
    if (oldArticle && Object.hasOwn(site?.resourceDetails || {}, oldArticle[1])) {
      return redirect(`${url.origin}/resource/${oldArticle[1]}${url.search}`);
    }

    if (url.pathname === '/sitemap.xml' && site) {
      return new Response(sitemapXml(site), {
        headers: {
          'content-type': 'application/xml; charset=utf-8',
          'cache-control': 'public, max-age=3600',
        },
      });
    }

    const meta = routeMeta(url.pathname, site);
    if (!meta) {
      if (/\.[a-z0-9]{1,8}$/i.test(url.pathname)) {
        const asset = await env.ASSETS.fetch(request);
        // 本站的 Pages 設定對找不到的檔案會回退到 SPA 首頁並回 200，
        // 例如 /不存在的檔.html 會拿到首頁而不是 404，形成 soft 404。
        // 用 SPA 專屬的標籤辨識這種情況，改回真正的 404。
        if (asset.status === 200 &&
            (asset.headers.get('content-type') || '').includes('text/html')) {
          const body = await asset.text();
          if (body.includes('<x-dc>')) return notFound();
          return new Response(body, { status: 200, headers: asset.headers });
        }
        return asset;
      }
      // 解析 index.html 失敗時不判定 404：寧可放行讓 SPA 自己處理，
      // 也不要因為 worker 讀不到站台結構就把整站打成 404。
      if (!site) {
        const fallback = await env.ASSETS.fetch(
          new Request(new URL('/index.html', url), { headers: request.headers }));
        if (fallback.ok) return new Response(await fallback.text(), {
          status: 200,
          headers: { 'content-type': 'text/html; charset=utf-8' },
        });
      }
      return notFound();
    }

    const assetUrl = new URL('/index.html', url);
    const assetRequest = new Request(assetUrl, { method: 'GET', headers: request.headers });
    const assetResponse = await env.ASSETS.fetch(assetRequest);
    if (!assetResponse.ok) return assetResponse;

    const html = rewriteHead(await assetResponse.text(), url.pathname, meta, site);
    const headers = new Headers(assetResponse.headers);
    headers.set('content-type', 'text/html; charset=utf-8');
    headers.set('content-language', 'zh-Hant-TW');
    headers.set('link', `<${CANONICAL_ORIGIN}${url.pathname === '/' ? '/' : url.pathname}>; rel="canonical"`);
    headers.set('x-robots-tag', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');

    return new Response(request.method === 'HEAD' ? null : html, {
      status: 200,
      headers,
    });
  },
};
