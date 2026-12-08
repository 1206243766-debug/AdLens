"use strict";

const glyphs = {
  book: '<path d="M4 5.5h5a3 3 0 0 1 3 3v11a3 3 0 0 0-3-3H4zM20 5.5h-5a3 3 0 0 0-3 3v11a3 3 0 0 1 3-3h5z"/>',
  next: '<path d="M4 12h15m-5-5 5 5-5 5"/>',
  back: '<path d="M20 12H5m5-5-5 5 5 5"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  restart: '<path d="M4 5v5h5m-4.2 0a7 7 0 1 1 .7 6.8"/>',
  lock: '<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v2"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  phone: '<rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M10 5h4m-3 13h2"/>',
  tap: '<path d="M12 20v-8a2 2 0 0 0-4 0v3l-1.6-1.1a1.6 1.6 0 0 0-2.1 2.4l3.4 4.2M16 20h1a3 3 0 0 0 3-3v-2a3 3 0 0 0-3-3h-5m-6-3-2-2m6 0V4m4 5 2-2"/>',
  focus: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3"/>',
  flip: '<rect x="7" y="7" width="10" height="10" rx="1.5"/><path d="M4 11a8 8 0 0 1 12-6m4 8a8 8 0 0 1-12 6M13 3l3 2-2 3m-3 13-3-2 2-3"/>',
  camera: '<rect x="3" y="6" width="18" height="15" rx="3"/><path d="m8 6 1.5-3h5L16 6"/><circle cx="12" cy="13.5" r="3"/>',
  search: '<circle cx="10.7" cy="10.7" r="5.7"/><path d="m15 15 4 4"/>',
  signal: '<path d="M4 18v-3m5 3v-6m5 6V9m5 9V5" stroke-width="2.5"/>',
  battery: '<rect x="3" y="8" width="16" height="8" rx="1"/><path d="M21 10v4m-15-3h10v2H6z"/>',
  gift: '<rect x="4" y="9" width="16" height="4" rx="1"/><path d="M5 13v7h14v-7M12 9v11m0-11c-6 0-6-5-3-5 2 0 3 3 3 5Zm0 0c6 0 6-5 3-5-2 0-3 3-3 5Z"/>',
  box: '<path d="M4 8 12 4l8 4v8l-8 4-8-4zM4 8l8 4 8-4m-8 4v8m-4-14 8 4"/>',
  coin: '<circle cx="12" cy="12" r="8"/><path d="m9 8 3 4 3-4m-6 4h6m-6 3h6m-3-3v5"/>',
  bag: '<path d="M5 9h14l1 11H4zM9 10V7a3 3 0 0 1 6 0v3"/>',
  clock: '<circle cx="12" cy="12" r="8"/><path d="M12 7v5l3 2"/>',
  spark: '<path d="M12 3c0 5 2 7 7 9-5 1-7 4-7 9-1-5-3-8-8-9 5-2 7-4 8-9z"/>',
  home: '<path d="m3 11 9-7 9 7m-16-1v10h14V10m-9 10v-7h4v7"/>',
  video: '<rect x="4" y="5" width="16" height="14" rx="3"/><path d="m10 9 5 3-5 3z"/>',
  message: '<path d="M20.5 11.5a8.5 7 0 0 1-8.5 7c-1 0-2-.2-3-.4l-4.2 2 .9-3.5a7 7 0 0 1-2.2-5.1 8.5 7 0 0 1 17 0z"/><path d="M8 11.5h.3m3.5 0h.4m3.5 0h.3" stroke-width="2.3"/>',
  account: '<circle cx="12" cy="12" r="8.8"/><path d="M8 13a4.6 4.6 0 0 0 8 0M9 9h.2m5.6 0h.2"/>',
  voucher: '<path d="M4 6h16v4a2 2 0 0 0 0 4v4H4v-4a2 2 0 0 0 0-4zM10 9l2 3 2-3m-4 4h4m-2-1v4"/>',
  factory: '<path d="M4 20V9l5 3V8l5 3V4h4l2 16zM8 16h2m3 0h2m3 0h1"/>',
  envelope: '<rect x="5" y="4" width="14" height="16" rx="3"/><path d="M5 7a7 5 0 0 0 14 0"/><circle cx="12" cy="12" r="2"/>',
  parcel: '<path d="M4 9h16v11H4zM3 9l3-5h12l3 5m-6 2v4H9v-4"/>',
  orchard: '<path d="M11 15v5m-5 0h10m-5-4a5 5 0 0 0 3.5-8.5 3.4 3.4 0 0 0-6.9 0A5 5 0 0 0 11 16zm8-1v5m-2-4 2-2 2 2"/>',
  fish: '<path d="M15 12c-2.6-5.5-8.7-5.5-12-.1 3.3 5.5 9.4 5.5 12 .1l5-4v8zM7 11.8h.3"/><path d="M16 4h3m-2-1.5v3"/>',
  sprout: '<path d="M12 19v-7m0 3C7 15 5 12 5 8c4 0 7 2 7 7zm0-1c0-5 3-7 7-7 0 4-2 7-7 7zM6 19h12"/>',
  calendar: '<rect x="4" y="6" width="16" height="14" rx="2"/><path d="M8 4v4m8-4v4M4 10h16m-11 4h6m-6 3h3"/>',
  speaker: '<path d="M4 9h4l7-4v14l-7-4H4zM8 15l1.5 4M18 9l3-2m-3 8 3 2"/>',
  flame: '<path d="M12 3c1 4 4 4 4 8 1-.6 1.8-1.7 2-3 2 2.7 3 5 2 8a8.3 8.3 0 0 1-15.8-.5C3.2 11 6.8 9.3 7 6c1.4 1 2.5 2.4 2.7 4.4C11.5 8 12.1 5.5 12 3Z"/><path d="m12.5 12-2 4h2l-.4 3 2.4-4.6h-2z"/>',
  headphones: '<path d="M4 14v-3a8 8 0 0 1 16 0v3m-2 4h-4"/><rect x="3.5" y="11.5" width="4" height="6" rx="1.5"/><rect x="16.5" y="11.5" width="4" height="6" rx="1.5"/>',
  settings: '<path d="m12 3 2 .4.8 2.2 2 .9 2.4-.4 1.2 1.9-1.2 2.1.1 2.2 1.3 2-1 2-2.6-.1-1.7 1.3-.5 2.3-2.2.6-1.6-1.7-2.2-.3-2 1.3-2-1.1.1-2.5-1.2-1.8-2.3-.8-.3-2.3 1.9-1.5.4-2.1L4 6.7l1.6-1.6 2.2.9 2-.6L12 3Z"/><circle cx="12" cy="12" r="2.9"/>',
  star: '<path d="m12 3 2.8 5.9 6.4.9-4.6 4.5 1.1 6.3-5.7-3-5.7 3 1.1-6.3-4.6-4.5 6.4-.9z"/>',
  wallet: '<rect x="3.5" y="5" width="17" height="14" rx="3"/><path d="M20.5 10h-5a2 2 0 0 0 0 4h5m-4-2h.2"/>',
  truck: '<path d="M3 17V7h11v10H3m11-7h3.7l3.3 3.5V17h-7"/><circle cx="7" cy="17.5" r="2"/><circle cx="17" cy="17.5" r="2"/>',
  game: '<path d="M8 6h8c2.2 0 3.3 1.5 4 3.5l1 4c.6 2.5-.2 4-2 4-1.4 0-3.2-1.6-4.6-2.2H9.6C8.2 16 6.4 17.5 5 17.5c-1.8 0-2.6-1.5-2-4l1-4C4.7 7.5 5.8 6 8 6Zm-1 4v3m-1.5-1.5h3m6.5-.5h.2m2.3 2h.2"/>',
  cart: '<path d="M3 5h3l2 10h10l2-7H7"/><circle cx="9" cy="19" r="1"/><circle cx="17" cy="19" r="1"/>',
  user: '<circle cx="12" cy="8" r="3"/><path d="M5 20v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"/>',
  pin: '<path d="M18 10c0 4-6 9-6 9s-6-5-6-9a6 6 0 0 1 12 0Z"/><circle cx="12" cy="10" r="2"/>'
};
const icon = (name) => `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${glyphs[name] || ""}</svg>`;
const numberFormatter = new Intl.NumberFormat("zh-CN");
const number = (n) => numberFormatter.format(n);
const ordinal = (i) => String(i + 1).padStart(2, "0");
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
const totalBudget = 1300000;
const adEntryRatio = .55;
const adExitRatio = .32;
const firstDiscoveryDelay = 460;
const openingDiscoveryDelay = 1400;
const spotlightDuration = 1500;
const discoverySpotlightDuration = (index) => index === 0 ? 2200 : spotlightDuration;
const overviewMotion = { duration: 260, easing: "cubic-bezier(.32, 0, .2, 1)" };
const phoneArrivalMotion = { duration: 1000, easing: "cubic-bezier(.42, 0, .58, 1)" };
const previewEditDelay = 300;
const billingMetrics = {
  exposure: { type: "cpm", label: "预计曝光", unit: "次曝光", rateUnit: "千次曝光", multiplier: 1000,
    explanation: "预计曝光按预算除以千次曝光价后乘以 1,000，再向下取整。" },
  clicks: { type: "cpc", label: "预计点击", unit: "次点击", rateUnit: "次点击", multiplier: 1,
    explanation: "预计点击按预算除以单次点击价，再向下取整。" },
  views: { type: "cpv", label: "预计观看", unit: "次观看", rateUnit: "次观看", multiplier: 1,
    explanation: "预计观看按预算除以课堂设定的单次观看成本，再向下取整。" },
  days: { type: "cpt", label: "投放天数", unit: "天", rateUnit: "天", multiplier: 1,
    explanation: "选择云步品牌词包的投放天数，费用按天数乘以课堂模拟日价计算。" }
};
const billingMetric = (placement) => Object.values(billingMetrics).find(({ type }) => placement[type]);
const expected = (cents, placement) => {
  const { type, multiplier } = billingMetric(placement);
  return Math.floor(cents * multiplier / Math.round(placement[type] * 100));
};
const money = (cents) => `¥${number(cents / 100)}`;
const sum = (values) => values.reduce((total, value) => total + value, 0);
const asset = (name, extension = "jpg") => `assets/${name}.${extension}`;
const alimamaHandbook = "https://aigc.idigital.com.cn/djyanbao/%E3%80%90%E9%98%BF%E9%87%8C%E5%A6%88%E5%A6%88%E3%80%912025%E3%80%8A%E9%98%BF%E9%87%8C%E5%A6%88%E5%A6%88%E4%BA%A7%E5%93%81%E8%83%BD%E5%8A%9B%E5%AE%9E%E6%93%8D%E6%89%8B%E5%86%8C%E3%80%8B38%E8%90%A5%E9%94%80%E7%89%B9%E8%BE%91%E6%9D%A5%E4%BA%86%EF%BC%81%EF%BC%81%E7%81%AB%E7%83%AD%E4%B8%8B%E8%BD%BD%E5%BC%80-2025-03-05.pdf";

// Keep retired indexes vacant so previously saved budgets still map to their original placements.
const placements = [
  { title: "手淘开屏广告", short: "品牌开屏", scene: "splash", group: "启动与首页", location: "App 启动 · 全屏首帧", trigger: "打开淘宝 App", cpm: 96,
    question: "为什么刚打开淘宝、还没开始逛，就会看到这张广告？",
    description: "用户进入首页前，品牌把商品故事放进一屏画面，先获得一次集中注意。",
    clues: "品牌主视觉占据整个屏幕。可从右上角跳过进入首页，或点击画面与向上滑动，查看主推商品。",
    source: "版式参考百灵手淘开屏案例。实际投放按开屏样式、人群和档期配置，费用与交付量以订单约定为准。",
    links: [["百灵 · 手淘开屏画面参考", "https://branding.alimama.com/#!/showcase/detail?id=71&"], ["开屏创意样式", "https://branding.alimama.com/#!/showcase?tab=creative"]] },
  null,
  { title: "搜索结果商品广告", short: "搜索广告", scene: "search", group: "搜索", location: "通勤鞋搜索 · 商品结果", trigger: "搜索通勤鞋", cpc: 1,
    description: "你主动搜索了某类商品，平台可以在相关结果里展示推广商品。课堂示例把匹配搜索词的云步通勤鞋放在结果流首条。",
    clues: "先看搜索词，再找双列结果中商品图片角落的「广告」标记。标题、价格和店铺信息可以帮助你判断结果是否匹配。",
    source: "搜索结构参考「通勤鞋」实拍。关键词推广通过竞价获取展示，实际点击成本随搜索词、时段和竞争变化。",
    links: [["万相台 AI 无界 · 投放场景说明", "https://terms.alicdn.com/legal-agreement/terms/b_end_product_protocol/20260120113027200/20260120113027200.html"]] },
  { title: "品牌词搜索专区", short: "品牌词专区", scene: "brand", group: "搜索", location: "品牌词搜索 · 结果上方", trigger: "搜索云步品牌词", cpt: 600,
    question: "为什么搜「云步」时，商品列表上方多了一个品牌专区？",
    description: "搜索品牌相关词时，品牌专区将品牌视觉、旗舰店和商品入口集中在结果上方。",
    clues: "把通勤鞋换成「云步」，观察商品结果之前的整宽品牌区，以及旗舰店入口和「广告」标记。",
    source: "公开协议采用 CPT，实际采购按词包及约定时段报价。课堂日价用于预算演算。",
    links: [["阿里妈妈 · 品牌专区说明", "https://www.alimama.com/news_detail.htm?contentId=2747"], ["品牌专区 · CPT 计价条款", "https://doc.irasia.com/listco/hk/alihealth/circulars/240306/001.pdf#page=2"]] },
  { title: "购中后推荐广告", short: "购中后推荐", scene: "success", group: "购物与购后", location: "购物车 / 支付成功 · 推荐流", trigger: "模拟支付成功后下滑", cpm: 20,
    question: "订单已经付完，为什么成功页往下滑还有广告？",
    description: "一笔订单完成后，用户继续看物流、权益或推荐，推广商品可以承接这段购后浏览。同类推荐也能在加购到结算之间出现。",
    clues: "从确认订单提交模拟订单，经过成功提示与权益区，再找下方推荐卡上的「广告」标记。",
    source: "阿里妈妈「一购即现」手册采用刊例 CPM。课堂以同一单价演算购物车和支付成功页的推荐曝光。",
    links: [["阿里妈妈实操手册 · 一购即现", `${alimamaHandbook}#page=30`], ["百灵品牌橱窗 · 购中后创意", "https://branding.alimama.com/#!/showcase?tab=creative"]] },
  { title: "品牌首秀", short: "品牌首秀", scene: "home", group: "启动与首页", location: "首页信息流 · 首屏首排", trigger: "进入首页推荐", cpm: 80,
    question: "为什么这个品牌排在推荐流的第一排？",
    description: "品牌首秀通过首页首屏定坑，让消费者打开首页时更早遇到品牌创意。",
    clues: "先看推荐流的第一排及「广告」标签，再下滑找快秀，对比固定首排和优先展示。",
    source: "品牌首秀属于百灵品牌特秀。采购时按档期、人群和交付量约定费用，首屏首排是它的主要展示权益。",
    links: [["品牌首秀 · 官方样式预览", "https://branding.alimama.com/#!/showcase/detail?creativeStyleId=165"]] },
  { title: "品牌快秀", short: "品牌快秀", scene: "home", group: "启动与首页", location: "首页信息流 · 前三屏优先展示", trigger: "继续下滑首页推荐", cpm: 65,
    question: "为什么继续刷首页时，又遇到一张品牌广告？",
    description: "品牌快秀优先在首页信息流前三屏展示。Demo 把它放在首秀和常规推荐之后，方便比较。",
    clues: "对比首秀和快秀的出现时机。两者都能用纯图或视频等创意。",
    source: "品牌快秀属于百灵品牌特秀，实际费用按档期、人群和交付条件约定。课堂用固定示例位置解释优先展示。",
    links: [["品牌快秀 · 官方样式预览", "https://branding.alimama.com/#!/showcase/detail?creativeStyleId=164"]] },
  { title: "ND 沉浸流广告", short: "ND 沉浸流", scene: "nd", group: "购物与购后", location: "微详情 · 沉浸式商品流", trigger: "打开并滑动沉浸推荐", cpc: .40,
    question: "从推荐页点进微详情后，为什么还能刷到推广商品？",
    description: "商品流把浏览延伸到简版详情。广告可以出现在这一连续浏览场景中，接住消费者的兴趣。",
    clues: "对比带「广告」标识的一张商品卡和前面的普通推荐，点击卡片进入完整商品详情。",
    source: "淘宝开放平台全屏微详情计划的示例出价为 ¥0.25–¥0.40／次点击。课堂取上限演算，实际扣费视投放计划而定。",
    links: [["淘宝开放平台 · 微详情场景", "https://developer.alibaba.com/docs/doc.htm?articleId=119241&docType=1&treeId=336"], ["淘宝开放平台 · 全屏微详情推广", "https://developer.alibaba.com/docs/api.htm?apiId=68717"]] },
  null,
  null,
  { title: "淘宝直播推广", short: "直播推广", scene: "live", group: "直播", location: "直播广场 · 推荐列表", trigger: "浏览直播广场列表", cpv: .50,
    question: "还没进入直播间，哪个位置已经在推广这场直播？",
    description: "直播广场的推广卡先争取用户点入直播间。直播间内的商品链接承接继续浏览和购买。",
    clues: "在直播广场找带广告标识的直播封面。点进直播间后，再通过商品入口查看讲解中的商品。",
    source: "超级直播支持设置出价和预算。课堂用单次观看成本推算观看量，实际观看成本随投放而变。",
    links: [["阿里妈妈实操手册 · 超级直播资源示意", `${alimamaHandbook}#page=56`], ["万相台 · 出价和日预算", "https://terms.alicdn.com/legal-agreement/terms/b_end_product_protocol/20230217170621149/20230217170621149.html"]] },
  null
];
const placementOrder = [0, 5, 6, 7, 2, 3, 10, 4];
const budgetGroups = [
  ["home", "启动与首页"], ["search", "搜索"], ["live", "直播"], ["shopping", "购物与购后"]
];
const purchasePlacementIndex = 4;
const purchaseScenes = ["cart", "success"];
const cartPlacementCopy = {
  location: "购物车 · 推荐流",
  trigger: "加购后浏览购物车",
  question: "还没下单，为什么购物车下面也会出现广告？",
  description: "消费者已经把商品加入购物车，但还在比较款式或凑单。推荐区里的推广商品会在结算前进入这段浏览。",
  clues: "在购物车商品列表下方寻找双列推荐流，再辨认图片上的「广告」字样。支付成功页也会展示这一类推荐广告。",
  source: "购物车推荐流位置参考实拍。课堂以同一单价演算购物车和支付成功页的推荐曝光。"
};
const placementCount = placementOrder.length;
const allocatedBudget = (plan) => sum(placementOrder.map((index) => plan[index]));
const placementNumber = (index) => ordinal(placementOrder.indexOf(index));
const sceneNames = {
  splash: "品牌开屏", home: "淘宝首页", search: "搜索结果", brand: "品牌词搜索",
  picture: "拍立淘", "picture-results": "图片搜索结果", orders: "我的淘宝", store: "云步旗舰店", nd: "微详情", detail: "商品详情",
  options: "选择规格", cart: "购物车", order: "确认订单", success: "支付成功",
  live: "直播广场", "live-room": "模拟直播间"
};
const explorationHints = {
  0: { scene: "splash", text: "回看进入淘宝首页之前的画面。", button: "回看开屏" },
  5: { scene: "home", text: "在首页看一看推荐区的第一排。", button: "去首页看推荐" },
  6: { scene: "home", text: "在首页的推荐区继续往下滑。", button: "去首页看推荐" },
  7: { scene: "nd", text: "点首页推荐流里任一商品，进入沉浸流后再往下滑。", button: "去首页看推荐" },
  2: { scene: "search", text: "试着搜「通勤鞋」，留意商品结果。", button: "用商品词搜索" },
  3: { scene: "brand", text: "试着搜「云步」，看看结果页顶部。", button: "用品牌词搜索" },
  10: { scene: "live", text: "去直播广场，看看直播封面上有哪些标识。", button: "去直播广场" },
  4: { scene: "success", text: "完成一次模拟支付后，往下滑看看推荐。", button: "回看订单结果" }
};
const products = {
  cloud: { name: "云步复古通勤鞋", price: 229, sub: "奶油杏 · 轻盈缓震", paid: "2,000+人付款", shop: "云步旗舰店", image: "cloud", searchTerms: ["云步通勤鞋", "云步鞋", "YUNBU通勤鞋", "运动鞋"] },
  gray: { name: "行野轻量通勤运动鞋", price: 189, sub: "云灰色 · 透气网面", paid: "1,500+人付款", shop: "行野运动旗舰店", image: "gray", searchTerms: ["通勤鞋", "跑步鞋"] },
  navy: { name: "云步轻帆休闲通勤鞋", price: 169, sub: "藏青色 · 低帮轻便", paid: "980人付款", shop: "云步旗舰店", image: "navy-commuter", searchTerms: ["帆布鞋", "休闲鞋", "YUNBU"] },
  bag: { name: "山间帆布通勤斜挎包", price: 89, sub: "苔绿 · 轻量大容量", paid: "620人付款", shop: "山间用品店", image: "bag" },
  socks: { name: "软织棉袜两双装", price: 29, sub: "燕麦色＋浅灰 · 均码", paid: "900+人付款", shop: "软织旗舰店", image: "socks" }
};

function readSaved() {
  try {
    return JSON.parse(localStorage.getItem("adlens-v1")) || {};
  } catch {
    return {};
  }
}

function restorePlan(values) {
  if (!Array.isArray(values) || ![5, placements.length].includes(values.length) ||
      !values.every((v) => Number.isSafeInteger(v) && v >= 0) || sum(placementOrder.map((index) => values[index] ?? 0)) > totalBudget) return null;
  return placements.map((_, i) => values[i] ?? 0);
}

const saved = readSaved();
const creatives = [
  { title: "复古鞋型棚拍", headline: "轻装去通勤", image: "cloud", navyImage: "navy-commuter", format: "商品图", copy: "展示鞋型、材质和配色" },
  { title: "鞋底缓震特写", headline: "把日常走得更轻", image: "creative-cushion-cloud", navyImage: "creative-cushion-navy", format: "卖点图", copy: "低角度拍摄，突出鞋底纹理", theme: "detail" },
  { title: "换季领券海报", headline: "换季通勤福利", image: "creative-season-cloud", navyImage: "creative-season-navy", format: "活动海报", copy: "红色主视觉，突出换季权益", theme: "sale" },
  { title: "城市通勤实拍", headline: "穿过城市，轻装到站", image: "cloud-commute", navyImage: "creative-navy-walk", format: "场景图", copy: "上脚出街，展示日常搭配", theme: "street" }
];
const quickShowCreatives = [{ ...creatives[3], headline: "把日常走得更轻" }, creatives[0], creatives[2], creatives[1]];
const liveCreatives = [
  { title: "直播间预告", headline: "轻装去通勤", image: "live-yunbu", format: "主播封面", copy: "直播场景与主推款同框" },
  { title: "主播近景试穿", headline: "主播试穿 · 选对通勤鞋", image: "creative-live-fit", format: "主播封面", copy: "近景展示主播和手持鞋款", portrait: true },
  { ...creatives[2], headline: "换季专场 · 进直播间领券", format: "直播促销封面" },
  { ...creatives[3], headline: "实穿测评 · 城市通勤专场", format: "直播场景封面" }
];
const placementCreatives = (index) => index === 6 ? quickShowCreatives : index === 10 ? liveCreatives : creatives;
const restoreMaterials = (values) => placements.map((_, i) => {
  const material = values?.[i];
  // The former commute-photo option is now the Quick Show default.
  if (!saved.alignedMaterials && i === 6 && material === 1) return 0;
  return Number.isInteger(material) && placementCreatives(i)[material] ? material : 0;
});
const savedBaseline = restorePlan(saved.baseline);
const savedPurchaseScenes = Array.isArray(saved.found) && saved.found.includes(purchasePlacementIndex)
  ? (Array.isArray(saved.purchaseScenes) ? saved.purchaseScenes.filter((scene) => purchaseScenes.includes(scene)) : ["success"])
  : [];

function restoreOrder(order) {
  const lines = Array.isArray(order?.lines) ? order.lines : [order];
  const items = lines.filter((line) => line && Object.hasOwn(products, line.item)).map((line) => ({
    item: line.item, color: line.color, size: line.size,
    quantity: Number.isInteger(line.quantity) && line.quantity > 0 ? line.quantity : 1
  }));
  return items.length ? { lines: items } : null;
}

const savedOrders = Array.isArray(saved.orders) ? saved.orders.map(restoreOrder).filter(Boolean)
  : [restoreOrder(saved.lastOrder)].filter(Boolean);

const state = {
  found: new Set(Array.isArray(saved.found) ? saved.found.filter((i) => placementOrder.includes(i)) : []),
  completionPending: saved.completionPending === true,
  plan: restorePlan(saved.plan) ?? placements.map(() => 0),
  baseline: savedBaseline,
  materials: restoreMaterials(saved.materials),
  baselineMaterials: savedBaseline ? restoreMaterials(saved.baselineMaterials) : null,
  selected: placementOrder.includes(saved.selected) ? saved.selected : 0,
  active: null,
  flipped: false,
  compareMetric: "budget",
  scene: "splash",
  stack: [],
  consumerScroll: 0,
  query: "",
  filter: "综合",
  item: "cloud",
  color: "",
  size: "",
  quantity: 1,
  galleryFrame: 0,
  purchaseIntent: "buy",
  cart: [],
  cartSelection: new Set(),
  orderLines: null,
  cartReview: false,
  purchaseScenesSeen: new Set(savedPurchaseScenes),
  lastPurchaseScene: savedPurchaseScenes.includes(saved.lastPurchaseScene) ? saved.lastPurchaseScene : savedPurchaseScenes.at(-1),
  orders: savedOrders,
  picture: "cloud",
  pictureFilter: "全部",
  liveProduct: "cloud",
  liveShelf: false,
  addedToCart: false
};

function save(changes) {
  try {
    localStorage.setItem("adlens-v1", JSON.stringify({ ...readSaved(), ...changes }));
  } catch {
    // The experience still works for browsers that restrict local storage.
  }
}

const app = document.querySelector("#app");
const dialog = document.querySelector("#course-dialog");
const toast = document.querySelector("#toast");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
let toastTimer;
let observer;
let dwellTimer;
let spotlightTimer;
let stopSpotlightTracking;
let completionTimer;
let previewState;
let previewTimer;
let budgetBeforeClear = null;
let creativeDraft;
let route;
let shoppingResume;

const previewContexts = {
  7: { label: "从哪款商品进入", options: [["gray", "行野轻量款"], ["cloud", "云步复古款"]] },
  [purchasePlacementIndex]: { label: "推荐出现在哪个页面", options: [["success", "支付成功"], ["cart", "购物车"]] }
};
const previewContextChoices = {};
const previewOrderLines = [{ item: "gray", color: "云灰色", size: "38", quantity: 1 }];

function notify(message) {
  toast.textContent = message;
  toast.classList.add("shown");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("shown"), 2300);
}

function discoveryCount() {
  return state.found.size === placementCount
    ? `100% · ${placementCount} 个`
    : `${Math.floor(state.found.size / placementCount * 100)}%`;
}

function header(mode) {
  if (mode === "home") {
    return `<header class="home-top"><div class="home-top-inner">
      <a class="wordmark" href="#" aria-label="看见广告 AdLens 首页">AdLens</a>
      <button class="button button-outline" data-action="course">${icon("book")}课程说明</button>
    </div></header>`;
  }
  return `<header class="lab-top"><div class="lab-top-inner">
    <div class="lab-identity"><a class="lab-back" href="#">${icon("back")}返回平台列表</a><strong>淘宝广告资源位实验室</strong></div>
    <nav class="segment" aria-label="选择视角">
      <a href="#lab" ${mode === "consumer" ? 'aria-current="page"' : ""}><span class="seg-no">1</span>消费者视角 · 逛淘宝</a>
      <a href="#merchant" ${mode === "merchant" ? 'aria-current="page"' : ""}><span class="seg-no">2</span>广告主视角 · 投放工作台</a>
    </nav>
    <div class="discovery"><span class="status-dot"></span> 探索进度 <strong id="found-count">${discoveryCount()}</strong></div>
  </div></header>`;
}

const upcomingPlatforms = [
  { key: "tmall", title: "天猫" },
  { key: "jd", title: "京东" },
  { key: "pdd", title: "拼多多" }
];

function platformLogo(key) {
  return `<img class="platform-icon" src="${asset(`brand-${key}`, "webp")}" width="160" height="160" alt="">`;
}

function shoppingCoverScreen() {
  return `<div class="cover-feed">
    <div class="cover-search">${icon("search")}通勤鞋 ${icon("cart")}</div>
    <div class="cover-products">${["gray", "cloud", "bag", "navy"].map((key) => `<div class="cover-product${key === "cloud" ? " cover-ad" : ""}">
      <img src="${asset(products[key].image)}" alt="" width="250" height="250">
      ${key === "cloud" ? '<span class="cover-ad-label">广告</span>' : ""}
      <div><strong>${products[key].name}</strong><span>¥${products[key].price}</span></div>
    </div>`).join("")}</div>
  </div>`;
}

function home() {
  return `${header("home")}<main class="home-main">
    <section class="home-hero">
      <div class="home-heading">
        <h1>看见广告</h1>
        <p>识别电商广告，推演投放决策。</p>
      </div>
      <a href="#lab" aria-label="开始探索淘宝实验室" class="platform available home-feature" data-platform-light>
        <div class="home-cover-art" aria-hidden="true">${phoneShell({ screen: shoppingCoverScreen() })}</div>
        <div class="home-feature-copy">
          ${platformLogo("taobao")}
          <h2>淘宝实验室</h2>
          <span class="home-explore">开始探索 ${icon("next")}</span>
        </div>
      </a>
    </section>
    <ul class="home-platforms" aria-label="即将上线的平台">${upcomingPlatforms.map(({ key, title }) =>
      `<li class="home-platform" data-platform-light>${platformLogo(key)}<strong>${title}</strong><span>即将上线</span></li>`).join("")}</ul>
  </main>`;
}

function searchbar(query, withBack = false) {
  return `<div class="phone-search-row">
    ${withBack ? `<button class="phone-back" data-action="phone-back" aria-label="返回上一页">${icon("back")}</button>` : ""}
    <form class="phone-search" id="phone-search" role="search">
      ${icon("search")}<input aria-label="搜索商品或品牌" name="query" value="${escapeHtml(query)}" maxlength="32" placeholder="通勤鞋">
      <button type="button" class="search-camera" data-action="open-picture" aria-label="拍立淘，以图搜商品">${icon("camera")}</button><button type="submit">搜索</button>
    </form>
  </div>`;
}


function productCard(key, { ad = null, slot = false, photo = products[key].image, immersive = false, creative = null, classroom = false, campaign = false } = {}) {
  const item = products[key];
  const isBrandAd = creative !== null;
  return `<button type="button" class="product${ad === null ? "" : " ad-unit"}${isBrandAd ? " home-ad" : ""}"
    data-action="${immersive ? "open-nd" : "select-product"}" data-product="${key}"
    ${ad === null ? "" : `data-ad="${ad}"`} ${slot ? 'data-preview-slot' : ""}>
      <span class="product-img">
        <img src="${asset(photo)}" width="520" height="520" alt="">
        ${ad === null ? "" : `<span class="product-bubble">${classroom ? "广告 · 教学示例" : "广告"}</span>`}
        ${isBrandAd ? `<span class="home-ad-poster"><small>云步 YUNBU</small><strong>${creative.headline}</strong></span>` : ""}
        ${campaign ? '<span class="creative-sale-tag">换季领券</span>' : ""}
      </span>
      <span class="product-copy">
        <strong>${item.name}</strong><small class="product-subtitle">${item.sub}</small>
        <small><span class="price">¥${item.price}</span> <span class="paid-count">${item.paid}</span></small>
        <small class="service">包邮 · 退货保障</small><small class="product-shop">${item.shop} ›</small>
      </span>
    </button>`;
}

function splash(paid, creative) {
  if (!paid) return `<div class="splash splash-empty" data-preview-slot>
    <div class="empty-start"><span>云</span><p>正在打开购物模拟</p></div>
  </div>`;
  return `<div class="splash opening-creative ad-unit" data-ad="0" data-preview-slot${creative.theme ? ` data-art="${creative.theme}"` : ""}>
    <span class="opening-sign">AdLens</span>
    <button class="splash-skip" data-action="skip-opening">跳过</button>
    <div class="splash-head"><span>云步 · YUNBU</span><h2>${creative.headline}</h2><p>${creative.theme === "sale" ? "云步复古通勤鞋 · 换季领券" : "云步复古通勤鞋"}</p></div>
    <button class="splash-product" data-action="select-product" data-product="cloud" aria-label="查看商品 云步复古通勤鞋">
      <span class="splash-bottom"><span class="opening-disclosure">品牌广告</span>
        <span class="splash-cta">${icon("next")}<strong>查看商品</strong><small>点击或上滑</small></span></span>
    </button>
  </div>`;
}

function phoneTabs(active = "home") {
  const tabs = [
    ["首页", "home", "open-home"], ["视频", "video"], ["消息", "message"],
    ["购物车", "cart", "open-cart"], ["我的淘宝", "account", "open-orders"]
  ];
  return `<nav class="phone-tabs" aria-label="淘宝底部导航">${tabs.map(([label, glyph, action]) =>
    `<button type="button" ${action ? `data-action="${action}"` : "disabled"} data-tab="${glyph}" ${glyph === active ? 'aria-current="page"' : ""}><span class="phone-tab-icon">${icon(glyph)}</span>${label}</button>`).join("")}</nav>`;
}

function phoneTitle(title, right = "") {
  return `<div class="phone-sticky phone-title">
    <button class="plain-phone" data-action="phone-back" aria-label="返回上一页">${icon("back")}</button>
    <strong>${title}</strong>${right || "<span></span>"}
  </div>`;
}


function homeAd(index, paid, preview, creative) {
  if (paid) return productCard("cloud", { ad: index, immersive: true, slot: preview === index, photo: creative.image, creative,
    campaign: creative.theme === "sale" });
  if (preview !== null) return productCard("navy", { immersive: true, slot: preview === index });
  return "";
}

function shoppingHome(isPaid, query, preview, creative) {
  const entries = [
    ["试用领取", "voucher"], ["淘工厂", "factory"], ["领淘金币", "coin"], ["红包签到", "envelope"], ["菜鸟驿站", "parcel"],
    ["芭芭农场", "orchard"], ["闲鱼", "fish"], ["淘宝农场", "sprout"], ["有好券", "gift"], ["活动日历", "calendar"]
  ];
  const features = [
    ["淘宝直播", "通勤鞋试穿", "cloud-commute", "open-live", ""],
    ["当季上新", "轻便帆布鞋", "navy-commuter", "open-nd", "navy"],
    ["热门鞋款", "轻量好走", "gray", "open-nd", "gray"]
  ];
  const quickCreative = preview === 6 ? creative : quickShowCreatives[0];
  return `<div class="phone-sticky home-mast">
    <nav class="channels" aria-label="淘宝首页频道">
      <span>关注</span>
      <button class="current" data-action="browse-feed" aria-current="page">推荐</button>
      <span>闪购 <small>外卖</small></span><span>盒马</span><span>国补</span><span>飞猪</span><span>保暖焕新</span>
    </nav>
    ${searchbar(query)}
  </div>
  <div class="phone-scroll home-browse" tabindex="0" aria-label="滚动浏览淘宝首页">
    <ul class="home-shortcuts" aria-label="首页快捷服务">${entries.map(([label, glyph]) => `<li><span class="shortcut-icon" data-icon="${glyph}">${icon(glyph)}</span>${label}</li>`).join("")}</ul>
    <div class="home-feature-grid">${features.map(([label, copy, photo, action, key]) => `<button type="button" data-action="${action}" data-product="${key}">
      <img src="${asset(photo)}" alt=""><span><strong>${label}</strong><small>${copy}</small></span>
    </button>`).join("")}</div>
    <div class="home-coupon"><strong>${icon("speaker")} 换季领券</strong><span>直降再叠券</span><span class="coupon-ticket"><b>¥355</b><small>券包</small></span></div>
    <div class="product-grid home-feed" id="home-feed" aria-label="猜你喜欢">
      ${homeAd(5, isPaid(5), preview, creative)}
      ${productCard("gray", { immersive: true })}
      ${productCard("bag", { immersive: true })}
      ${productCard("navy", { immersive: true })}
      ${productCard("socks", { immersive: true })}
      ${homeAd(6, isPaid(6), preview, quickCreative)}
      ${productCard("cloud", { immersive: true })}
      ${productCard("bag", { immersive: true })}
    </div>
  </div>
  ${phoneTabs()}`;
}

const filters = ["综合", "销量", "上新", "价格"];
const normalizeSearch = (value) => value.normalize("NFKC").toLowerCase().replace(/\s+/g, "");
const searchOrder = ["cloud", "gray", "navy", "socks", "bag"];

function matchingProducts(query, filter) {
  const term = normalizeSearch(query);
  const order = filter === "上新" ? ["navy", "gray", "cloud", "socks", "bag"] : [...searchOrder];
  if (filter === "价格") order.sort((a, b) => products[a].price - products[b].price);
  return order.filter((key) => {
    const item = products[key];
    return [item.name, item.shop, ...(item.searchTerms || [])].some((value) => normalizeSearch(value).includes(term));
  });
}

function brandBanner(creative) {
  return `<section class="brand-feature ad-unit" data-ad="3" data-preview-slot${creative.theme ? ` data-art="${creative.theme}"` : ""}>
    <div class="brand-feature-top"><span class="store-initial" aria-hidden="true">YB</span>
      <div><b>云步旗舰店</b><small><span>品牌专区</span><span class="brand-disclosure">广告</span></small></div>
      <button data-action="open-store">进店 ${icon("next")}</button></div>
    <button type="button" class="brand-feature-art" data-action="select-product" data-product="cloud">
      <img src="${asset(creative.image)}" alt="">
      <span class="brand-hero-copy"><small>YUNBU</small><strong>${creative.headline}</strong><span>${creative.theme === "sale" ? "查看换季活动" : "查看主推款"} ${icon("next")}</span></span>
    </button>
    <button type="button" class="brand-scroll-hint" data-action="browse-brand">往下看商品 ${icon("next")}</button>
  </section>`;
}

function searchResults(scene, paid, query, filter, creative) {
  const isBrand = scene === "brand";
  const matched = matchingProducts(query, filter);
  const promoted = !isBrand && paid && matched.includes("cloud");
  const order = promoted ? ["cloud", ...matched.filter((key) => key !== "cloud")] : matched;
  const filterBar = `<div class="option-bar">${filters.map((label) =>
    `<button class="${filter === label ? "chosen" : ""}" data-action="filter" data-filter="${label}" aria-pressed="${filter === label}">${label}</button>`).join("")}</div>`;
  return `<div class="phone-sticky search-mast${isBrand ? " search-mast-brand" : ""}">
    ${searchbar(query, true)}
    ${isBrand ? "" : `<div class="home-searches"><span>快捷搜索</span><button class="brand-search" data-action="search-brand">搜「云步」</button></div>
      <div class="search-collection"><strong>全部商品</strong><span>${matched.length} 件匹配</span></div>${filterBar}`}
  </div>
  <div class="phone-scroll${isBrand ? " brand-search-scroll" : ""}" tabindex="0" aria-label="滚动浏览搜索结果">
    ${isBrand ? `${paid ? brandBanner(creative) : '<div class="preview-brand-placeholder" data-preview-slot></div>'}
      <div class="brand-results-head" id="brand-results">
        <div class="brand-result-channels"><strong>全部</strong><span>品牌上新</span>
          <button type="button" data-action="open-store">店铺</button><button type="button" data-action="search-category">搜通勤鞋</button></div>
        ${filterBar}
        <div class="brand-result-note">${icon("bag")} <strong>云步通勤系列</strong><span>${matched.length} 款商品</span></div>
      </div>` : ""}
    ${order.length ? `<div class="product-grid search-grid">${order.map((key, i) =>
      productCard(key, { ad: promoted && key === "cloud" ? 2 : null, slot: !i && !isBrand,
        photo: promoted && key === "cloud" ? creative.image : products[key].image,
        campaign: promoted && key === "cloud" && creative.theme === "sale" })).join("")}</div>`
      : '<p class="search-empty">当前示例没有匹配商品。可以试试「通勤鞋」或「云步」。</p>'}
  </div>`;
}

const pictureSamples = ["cloud", "navy", "bag"];

function picturePicker() {
  const item = products[state.picture];
  const photo = state.picture === "cloud" ? "cloud-commute" : item.image;
  return `<div class="phone-scroll picture-picker" tabindex="0" aria-label="拍立淘模拟取景">
    <div class="picture-camera">
      <img class="picture-scene" src="${asset(photo)}" alt="取景框内的${item.name}">
      <div class="picture-camera-top">
        <button type="button" data-action="phone-back" aria-label="关闭拍立淘">${icon("close")}</button>
        <span class="picture-camera-label">${icon("camera")} 模拟取景</span>
        <button type="button" data-action="cycle-picture" aria-label="切换示例图片">${icon("restart")}<small>换图</small></button>
      </div>
      <div class="picture-viewfinder" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
      <div class="picture-controls">
        <span class="picture-caption">轻点快门，搜索同款</span>
        <button type="button" class="picture-capture" data-action="run-picture" aria-label="用这张图搜同款"></button>
        <div class="picture-modes"><span>扫码</span><strong>拍照</strong><span>问 AI</span></div>
      </div>
    </div>
    <div class="picture-album">
      <div class="picture-album-head"><strong>相册</strong><span>我拍过的</span><span>足迹商品</span><small>教学示例</small></div>
      <div class="picture-samples" role="group" aria-label="示例商品图片">
        ${pictureSamples.map((key) => `<button type="button" data-action="choose-picture" data-product="${key}" aria-pressed="${state.picture === key}" aria-label="${products[key].name}示例图"><img src="${asset(products[key].image)}" alt=""></button>`).join("")}
      </div>
    </div>
  </div>`;
}

function setPicturePreview(key, focusSelector) {
  state.picture = key;
  phonePage({ scroll: sceneSnapshot().scroll });
  document.querySelector(focusSelector).focus({ preventScroll: true });
}

function pictureResults() {
  const selected = state.picture;
  const similar = selected === "bag" ? [] : ["cloud", "gray", "navy"].filter((key) => key !== selected);
  const matches = state.pictureFilter === "同款" ? [selected] : state.pictureFilter === "相似" ? similar : [selected, ...similar];
  return `<div class="phone-sticky">
    ${phoneTitle("拍立淘搜索结果", '<button data-action="open-picture">换张图</button>')}
    <div class="picture-query"><img src="${asset(products[selected].image)}" alt=""><div><strong>以图搜商品</strong><small>根据示例图片匹配商品</small></div></div>
    <div class="option-bar" role="group" aria-label="图片搜索结果筛选">${["全部", "同款", "相似"].map((label) =>
      `<button data-action="picture-filter" data-filter="${label}" class="${state.pictureFilter === label ? "chosen" : ""}" aria-pressed="${state.pictureFilter === label}">${label}</button>`).join("")}</div>
  </div>
  <div class="phone-scroll" tabindex="0" aria-label="滚动查看图片搜索结果">
    ${matches.length ? `<div class="product-grid">${matches.map((key) => productCard(key)).join("")}</div>` :
      '<p class="search-empty">当前示例没有更多相似款。</p>'}
  </div>`;
}

const orderTotal = (lines) => sum(lines.map((line) => products[line.item].price * line.quantity));
const orderQuantity = (lines) => sum(lines.map((line) => line.quantity));

function groupByShop(lines) {
  const shops = new Map();
  for (const line of lines) {
    const shop = products[line.item].shop;
    if (!shops.has(shop)) shops.set(shop, []);
    shops.get(shop).push(line);
  }
  return [...shops];
}

function selectedCartLines(cart = state.cart, selection = state.cartSelection) {
  return cart.flatMap((line, index) => selection.has(index) ? [{ ...line, cartIndex: index }] : []);
}

function orderScreen(lines) {
  const subtotal = orderTotal(lines);
  return `${phoneTitle("确认订单")}
  <div class="phone-scroll checkout-scroll" tabindex="0" aria-label="滚动查看确认订单">
    <section class="order-block checkout-address">
      ${icon("pin")}<div><strong>课堂体验用户</strong><p>上海市 · 教学专用收货地址</p></div>
      <span class="checkout-address-tag">模拟配送</span>
    </section>
    ${groupByShop(lines).map(([shop, items]) => `<section class="order-block checkout-store">
      <strong class="checkout-shop">${icon("bag")} ${shop}</strong>
      ${items.map(({ item: key, color, size, quantity }) => {
        const item = products[key];
        return `<div class="order-item"><img src="${asset(item.image)}" alt=""><div><b>${item.name}</b><br>
          <small>${escapeHtml([color, size].filter(Boolean).join(" · ") || item.sub)}</small><strong>¥${item.price}</strong></div><span class="checkout-quantity">×${quantity}</span></div>`;
      }).join("")}
      <div class="order-line"><span>配送方式</span><span>快递包邮 · 预计今日发货</span></div>
      <div class="order-line"><span>退换服务</span><span>7 天无理由退货</span></div>
    </section>`).join("")}
    <section class="order-block checkout-totals">
      <strong>价格明细</strong>
      <div class="order-line"><span>商品总价 <small>共 ${orderQuantity(lines)} 件</small></span><span>¥${subtotal}</span></div>
      <div class="order-line"><span>运费</span><span>¥0</span></div>
      <div class="order-line"><span>支付方式</span><span>模拟支付</span></div>
    </section>
  </div>
  <div class="order-bottom checkout-footer"><span>合计 <strong>¥${subtotal}</strong></span><button class="phone-primary" data-action="submit-order">模拟付款</button></div>`;
}

function orderSuccess(paid, lines, creative) {
  const item = products[lines[0].item];
  const otherItems = lines.length > 1 ? `等 ${lines.length} 项商品` : "";
  return `${phoneTitle("支付结果", '<button data-action="open-home">完成</button>')}
  <div class="phone-scroll success-scroll" tabindex="0" aria-label="滚动浏览支付结果">
    <div class="success-heading">
      <strong>${icon("check")} 支付成功</strong><small>模拟订单已支付</small>
      <div><button data-action="open-home">返回首页</button><button data-action="open-orders">查看订单</button></div>
    </div>
    <div class="order-block success-summary">
      <div class="order-item"><img src="${asset(item.image)}" alt=""><div><b>${item.name}${otherItems ? ` · ${otherItems}` : ""}</b><br><small>商家备货中 · 共 ${orderQuantity(lines)} 件</small></div></div>
      <div class="order-line"><span>实付金额</span><strong class="price">¥${orderTotal(lines)}</strong></div>
    </div>
    <div class="success-rewards"><div><b>${icon("coin")} 淘金币</b><span>购后奖励</span></div><div><b>${icon("gift")} 购物权益</b><span>订单服务</span></div></div>
    <div class="feed-title"><strong>购后猜你喜欢</strong><small>为你推荐</small></div>
    <div class="product-grid">${productCard("socks")}${productCard(paid ? "cloud" : "gray", {
      ad: paid ? purchasePlacementIndex : null, slot: true, photo: paid ? creative.image : "gray", campaign: paid && creative.theme === "sale"
    })}${productCard("bag")}${productCard("gray")}</div>
  </div>`;
}

function detailPhotos(itemKey) {
  return itemKey === "cloud" ? ["cloud", "cloud-commute"] : [products[itemKey].image];
}

function productDetail(itemKey) {
  const item = products[itemKey];
  const photos = detailPhotos(itemKey);
  return `<div class="detail-top" aria-label="商品详情">
    <button type="button" data-action="phone-back" aria-label="返回上一页">${icon("back")}</button>
    <button type="button" data-action="open-cart" aria-label="购物车">${icon("cart")}</button>
  </div>
  <div class="phone-scroll detail-scroll" tabindex="0" aria-label="滚动查看商品详情">
    <div class="detail-media">
      <div class="detail-gallery" aria-label="商品图集">
        ${photos.map((photo, i) => `<img class="detail-photo" src="${asset(photo)}" width="520" height="520" alt="${item.name}${i ? "上脚图" : ""}">`).join("")}
      </div>
      ${photos.length > 1 ? `<div class="gallery-nav">
        <button type="button" data-action="detail-gallery" data-step="-1" aria-label="上一张商品图">${icon("back")}</button>
        <span class="gallery-count" aria-live="polite">1 / ${photos.length}</span>
        <button type="button" data-action="detail-gallery" data-step="1" aria-label="下一张商品图">${icon("next")}</button>
      </div>` : ""}
    </div>
    <div class="detail-price"><div><small>到手价</small><strong>¥${item.price}</strong></div><span>${item.paid}</span></div>
    <div class="detail-card detail-description"><h2>${item.name}</h2><p>${item.sub}</p></div>
    <div class="detail-card detail-service">
      <div>${icon("pin")} <strong>配送</strong><span>快递包邮 · 预计今日发货</span></div>
      <div>${icon("check")} <strong>保障</strong><span>7 天无理由退货</span></div>
    </div>
  </div>
  <div class="order-bottom detail-actions">
    ${item.shop === "云步旗舰店" ? `<button class="detail-store" data-action="open-store">${icon("bag")}店铺</button>` : ""}
    <div><button class="phone-secondary" data-action="open-options" data-intent="cart">加入购物车</button>
    <button class="phone-primary" data-action="open-options" data-intent="buy">立即购买</button></div>
  </div>`;
}

function productOptions() {
  const item = products[state.item];
  const shoes = ["cloud", "gray", "navy"].includes(state.item);
  const shopStyles = item.shop === "云步旗舰店" ? ["cloud", "navy"] : [];
  const variants = [
    ["size", shoes ? "鞋码" : "规格", shoes ? ["36", "37", "38", "39", "40", "41", "42"] : ["均码"]],
    ["color", "颜色分类", [item.sub.split(" · ")[0], ...(shoes ? ["深黑色"] : [])]]
  ];
  const selected = [state.color, state.size].filter(Boolean).join(" · ");
  return `<div class="sku-backdrop" aria-hidden="true"><img src="${asset(item.image)}" alt=""></div>
    <section class="sku-sheet" aria-labelledby="sku-title">
      <div class="sku-top"><strong id="sku-title">选择商品规格</strong><button type="button" data-action="phone-back" aria-label="关闭规格面板">${icon("close")}</button></div>
      <div class="phone-scroll sku-scroll" tabindex="0" aria-label="滚动选择商品规格">
        <div class="sku-delivery">${icon("pin")} 上海市 · 模拟收货地址 <span>快递包邮</span></div>
        <div class="sku-head"><img src="${asset(item.image)}" alt=""><div><strong class="price">¥${item.price}</strong><small>${item.name}</small>
          <div class="sku-quantity" role="group" aria-label="购买数量">
            <button data-action="change-quantity" data-step="-1" aria-label="减少数量" ${state.quantity === 1 ? "disabled" : ""}>−</button>
            <output id="sku-quantity">${state.quantity}</output>
            <button data-action="change-quantity" data-step="1" aria-label="增加数量" ${state.quantity === 99 ? "disabled" : ""}>+</button>
          </div></div></div>
        ${shopStyles.length ? `<div class="sku-section"><strong>款式</strong><div class="variant-grid" role="group" aria-label="款式">
          ${shopStyles.map((key) => `<button type="button" data-action="pick-style" data-product="${key}" aria-pressed="${state.item === key}">${products[key].name}</button>`).join("")}
        </div></div>` : ""}
        ${variants.map(([key, label, choices]) => `<div class="sku-section"><strong>${label}</strong><div class="variant-grid" role="group" aria-label="${label}">
          ${choices.map((value) => `<button type="button" data-action="pick-variant" data-field="${key}" data-value="${value}" aria-pressed="${state[key] === value}">${value}</button>`).join("")}
        </div></div>`).join("")}
      </div>
      <div class="sku-footer"><span id="variant-hint">${selected || "请选择颜色和规格"}</span>
        <button id="confirm-variant" class="phone-primary" data-action="confirm-variant" ${state.color && state.size ? "" : "disabled"}>${state.purchaseIntent === "cart" ? "确认加购" : "确认并购买"}</button>
      </div>
    </section>`;
}

function cartPage(paid, creative, preview, sampleLines) {
  const cart = preview ? sampleLines : state.cart;
  const selection = preview ? new Set(cart.keys()) : state.cartSelection;
  const selected = selectedCartLines(cart, selection);
  const shops = groupByShop(cart.map((line, index) => ({ ...line, index })));
  const allSelected = selected.length > 0 && selected.length === cart.length;
  const selectAllState = allSelected ? "true" : selected.length ? "mixed" : "false";
  const showAd = paid && (cart.length > 0 || state.cartReview);
  return `<div class="cart-head"><h2>购物车 <small>${orderQuantity(cart)}</small></h2>
    <button type="button" data-action="open-home">继续逛</button></div>
  <div class="phone-scroll cart-scroll" tabindex="0" aria-label="滚动浏览购物车">
    ${shops.length ? shops.map(([shop, lines]) => `<section class="cart-store"><div class="cart-shop">${icon("bag")}${shop}</div>
      ${lines.map((line) => {
        const item = products[line.item];
        const current = selection.has(line.index);
        return `<div class="cart-line"><button class="cart-choice" aria-label="选择${item.name}结算" aria-pressed="${current}"
          data-action="choose-cart" data-index="${line.index}">${current ? icon("check") : ""}</button>
          <button class="cart-item-image" type="button" data-action="select-product" data-product="${line.item}" aria-label="查看${item.name}"><img src="${asset(item.image)}" alt=""></button>
          <div><strong>${item.name}</strong><p>${escapeHtml(line.color)} · ${escapeHtml(line.size)}</p>
            <small>支持退货 · 包邮</small><div class="cart-price"><b>¥${item.price}</b><span>数量 ${line.quantity}</span></div>
          </div></div>`;
      }).join("")}</section>`).join("") : '<div class="detail-card empty-cart"><strong>购物车还是空的</strong><button class="phone-secondary" data-action="open-home">去首页逛逛</button></div>'}
    <div class="cart-recommendation">
      <div class="feed-title"><strong>你可能还喜欢</strong><small>购物车推荐</small></div>
      <div class="product-grid">${productCard("gray")}${productCard("navy")}
        ${productCard("cloud", { ad: showAd ? purchasePlacementIndex : null, classroom: showAd,
          slot: preview, photo: showAd ? creative.image : products.cloud.image, campaign: showAd && creative.theme === "sale" })}
        ${productCard("socks")}${productCard("bag")}</div>
    </div>
  </div>
  <div class="order-bottom cart-bottom">
    <button type="button" class="cart-select-all" role="checkbox" aria-checked="${selectAllState}" data-action="choose-all-cart" ${cart.length ? "" : "disabled"}>
      <span class="cart-select-mark">${allSelected ? icon("check") : ""}</span>全选
    </button>
    <div class="cart-total"><span>合计 <strong>¥${orderTotal(selected)}</strong></span>
      <button class="phone-primary" data-action="cart-checkout" ${selected.length ? "" : "disabled"}>结算${selected.length ? ` (${orderQuantity(selected)})` : ""}</button></div>
  </div>
  ${phoneTabs("cart")}`;
}

function immersivePage(paid, creative, initial) {
  const promotedKey = initial === "cloud" ? "navy" : "cloud";
  const comparison = ["gray", "navy", "cloud"].find((key) => key !== initial && key !== promotedKey);
  const order = [initial, promotedKey, comparison];
  return `<div class="nd-heading" aria-label="沉浸式推荐">
    <button type="button" data-action="phone-back" aria-label="返回上一页">${icon("back")}</button>
    <span class="nd-heading-shop" data-nd-current>${products[initial].shop}</span>
    <button type="button" data-action="open-cart" aria-label="购物车">${icon("cart")}</button>
  </div>
  <div class="phone-scroll immersive-scroll" tabindex="0" aria-label="上下滑动浏览微详情">
    ${order.map((key, index) => {
      const item = products[key];
      const promoted = paid && index === 1;
      const image = promoted ? (key === "cloud" ? creative.image : creative.navyImage) : item.image;
      return `<div class="nd-slide" data-nd-shop="${item.shop}"><article class="nd-panel${promoted ? " ad-unit" : ""}" ${index === 1 ? 'data-preview-slot' : ""} ${promoted ? 'data-ad="7"' : ""}>
        <div class="nd-visual"><img src="${asset(image)}" alt="${item.name}">
          ${promoted ? '<span class="product-bubble">广告</span>' : ""}
          ${promoted && creative.theme === "sale" ? '<span class="creative-sale-tag">换季领券</span>' : ""}
          <span class="nd-related">${icon("search")} 上滑浏览更多商品</span>
        </div>
        <div class="nd-info"><img src="${asset(item.image)}" alt="">
          <div><span class="price">¥${item.price}</span><strong>${item.name}</strong></div>
          <button type="button" data-action="select-product" data-product="${key}">查看详情 ${icon("next")}</button>
        </div>
        <div class="nd-actions"><button class="phone-secondary" data-action="open-options" data-intent="cart" data-product="${key}">加入购物车</button>
          <button class="phone-primary" data-action="open-options" data-intent="buy" data-product="${key}">立即购买</button></div>
      </article></div>`;
    }).join("")}
  </div>`;
}

function storePage() {
  return `${phoneTitle("云步旗舰店", '<button data-action="open-cart">购物车</button>')}
  <div class="phone-scroll" tabindex="0" aria-label="滚动浏览云步旗舰店">
    <div class="store-hero"><span>YUNBU</span><h2>云步旗舰店</h2><p>从通勤到周末，轻松出发。</p></div>
    <div class="feed-title"><strong>店铺商品</strong><small>全部鞋款</small></div>
    <div class="product-grid">${productCard("cloud")}${productCard("navy")}</div>
  </div>`;
}

function liveTile(key, title, promoted, slot, photo = products[key].image) {
  return `<button class="live-tile${promoted ? " ad-unit" : ""}" data-action="open-live-room" data-product="${key}"
    ${promoted ? 'data-ad="10"' : ""} ${slot ? "data-preview-slot" : ""}>
    <span class="live-cover"><img src="${asset(photo)}" alt="">
      <span class="live-on" aria-label="直播中"><i></i><i></i><i></i></span>
      ${promoted ? '<span class="product-bubble">广告</span>' : ""}</span>
    <span class="live-tile-copy"><strong>${title}</strong><small>${products[key].shop}</small></span>
  </button>`;
}

function livePlaza(paid, creative) {
  const hosts = [["云步", "云"], ["行野", "野"], ["李佳琦", "琦"], ["胡可", "可"]];
  const categories = ["关注", "全部", "今日专场", "娱乐", "服饰上新", "饰品", "珠宝", "美妆"];
  const bottom = [["首页", "home"], ["实时热卖", "flame"], ["换季专场", "spark"], ["活动日历", "calendar"], ["我的", "account"]];
  return `<div class="live-mast">
    <button type="button" data-action="phone-back" aria-label="返回上一页">${icon("back")}</button>
    <strong>淘宝直播</strong>
    <div class="live-search-frame">${icon("search")}<span>搜直播间或商品</span><small>搜索</small></div>
  </div>
  <div class="phone-scroll live-plaza" tabindex="0" aria-label="滚动浏览直播广场">
    <ul class="live-hosts" aria-label="主播展示">
      ${hosts.map(([name, mark]) => `<li><span class="live-host-mark" aria-hidden="true">${mark}</span><strong>${name}</strong></li>`).join("")}
    </ul>
    <div class="live-categories" aria-label="直播频道">
      ${categories.map((name) => `<span ${name === "全部" ? 'aria-current="true"' : ""}>${name}</span>`).join("")}
    </div>
    <div class="live-plaza-list">
      <div class="live-plaza-column">
        ${liveTile(paid ? "cloud" : "navy", paid ? creative.headline : "日常鞋履搭配", paid, true, paid ? creative.image : products.navy.image)}
        ${liveTile("bag", "周末轻装清单", false, false)}
      </div>
      <div class="live-plaza-column">
        <section class="live-flash" aria-label="直播闪降">
          <div><strong>${icon("flame")} 直播闪降</strong><small>频道加补</small></div>
          <ul>${["navy", "socks"].map((key) => `<li><img src="${asset(products[key].image)}" alt="${products[key].name}"><b>¥${products[key].price}</b></li>`).join("")}</ul>
        </section>
        ${liveTile("gray", "轻量运动鞋怎么选", false, false)}
        ${liveTile("navy", "休闲帆布鞋试穿", false, false)}
      </div>
    </div>
  </div>
  <div class="live-footer" aria-label="直播广场栏目">${bottom.map(([label, glyph]) =>
    `<span ${glyph === "home" ? 'aria-current="true"' : ""}>${icon(glyph)}${label}</span>`).join("")}</div>`;
}

function liveRoom() {
  const key = state.liveProduct;
  const item = products[key];
  return `<div class="phone-scroll live-room-scroll" tabindex="0" aria-label="查看模拟直播间">
    <div class="live-room-stage">
      <img src="${asset(key === "cloud" ? "live-yunbu" : item.image)}" alt="" class="live-room-photo">
      <div class="live-room-head"><span class="room-avatar">${item.shop.slice(0, 1)}</span><div><strong>${item.shop}</strong><small>模拟直播间</small></div>
        <button data-action="phone-back" aria-label="离开直播间">${icon("close")}</button></div>
      <div class="live-room-bottom">
        <div class="live-comments"><span>小雨：正在看这款的搭配</span><span>主播：点右下角商品就能看详情</span></div>
        ${state.liveShelf ? `<button class="live-product" data-action="select-product" data-product="${key}"><img src="${asset(item.image)}" alt="">
          <span><strong>${item.name}</strong><small>¥${item.price} · 查看详情</small></span>${icon("next")}</button>` : ""}
        <div class="room-tools"><span>直播间互动 · 模拟</span><button type="button" data-action="live-shelf" aria-expanded="${state.liveShelf}">${icon("bag")} 讲解商品</button></div>
      </div>
    </div>
  </div>`;
}

function ordersPage() {
  const shortcuts = [["快递", "box"], ["收藏", "star"], ["关注店铺", "bag"], ["足迹", "clock"]];
  const memberTools = [["芭芭农场", "orchard"], ["领淘金币", "coin"], ["红包签到", "envelope"], ["试用领取", "voucher"], ["游戏中心", "game"]];
  const orderStates = [["待付款", "wallet"], ["待发货", "parcel"], ["待收货", "truck"], ["待评价", "message"], ["退款/售后", "coin"]];
  return `<div class="phone-scroll account-scroll" tabindex="0" aria-label="模拟账户与订单">
    <section class="account-overview">
      <header class="account-header">
        <span class="account-avatar">${icon("account")}</span>
        <div class="account-name"><strong>课堂体验用户</strong><small>课堂会员</small></div>
        <div class="account-utilities">
          ${[["地址", "pin"], ["客服", "headphones"], ["设置", "settings"]].map(([label, glyph]) => `<span>${icon(glyph)}${label}</span>`).join("")}
        </div>
      </header>
      <div class="account-wallet">
        <div class="account-wallet-header"><strong>本月账单</strong><span>会员中心</span><span>会员权益</span></div>
        <dl>${[["红包","¥0"],["优惠券","4 张"],["淘金币抵","¥0"],["积分","0"],["充值金","¥0"]]
          .map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join("")}</dl>
        <p><b>4 张共 355 元</b> · 模拟消费券</p>
      </div>
    </section>
    <div class="account-panel account-shortcuts" aria-label="常用入口">
      ${shortcuts.map(([label, glyph]) => `<span>${icon(glyph)}${label}</span>`).join("")}
    </div>
    <section class="account-panel account-orders">
      <header><h2>我的订单</h2><span>全部</span></header>
      <div class="account-order-states">
        ${orderStates.map(([label, glyph]) => label === "待收货"
          ? `<button type="button" data-action="open-incoming">${icon(glyph)}${label}${state.orders.length ? `<small>${state.orders.length}</small>` : ""}</button>`
          : `<span>${icon(glyph)}${label}</span>`).join("")}
      </div>
    </section>
    <div class="account-panel account-member-tools" aria-label="会员服务">
      ${memberTools.map(([label, glyph]) => `<span><i class="shortcut-icon" data-icon="${glyph}">${icon(glyph)}</i>${label}</span>`).join("")}
    </div>
    <div class="account-panel account-coupon"><strong>${icon("voucher")} 领券中心</strong><span>50 元模拟加补券</span></div>
    <div class="account-feed-title"><strong>猜你喜欢</strong><span>我的评价</span></div>
    <div class="product-grid account-recommendations">
      ${["gray", "bag"].map((key) => {
        const item = products[key];
        return `<article class="product"><span class="product-img"><img src="${asset(item.image)}" alt=""></span>
          <span class="product-copy"><strong>${item.name}</strong><small class="price">¥${item.price}</small></span></article>`;
      }).join("")}
    </div>
  </div>${phoneTabs("account")}`;
}

function incomingOrdersPage() {
  return `${phoneTitle("我的订单")}
  <div class="phone-scroll incoming-orders" tabindex="0" aria-label="待收货订单">
    <div class="incoming-tab">待收货</div>
    ${state.orders.length ? state.orders.map((order) => `<section class="account-panel incoming-order">
      <header><strong>课堂模拟订单</strong><span>待收货</span></header>
      ${order.lines.map((line) => {
        const item = products[line.item];
        return `<div class="order-item"><img src="${asset(item.image)}" alt=""><div><b>${item.name}</b>
          <small>${escapeHtml([line.color, line.size].filter(Boolean).join(" · ") || item.sub)} ×${line.quantity}</small>
          <strong>¥${item.price}</strong></div></div>`;
      }).join("")}
      <div class="order-line"><span>共 ${orderQuantity(order.lines)} 件</span><strong>实付 ¥${orderTotal(order.lines)}</strong></div>
      </section>
    `).join("") : '<div class="account-panel incoming-empty"><strong>暂无待收货订单</strong><p>完成模拟付款后，订单会显示在这里。</p></div>'}
  </div>`;
}

function placementQuery(scene) {
  return scene === "brand" ? "云步" : "通勤鞋";
}

function sceneContent(scene, { paid = true, query = "通勤鞋", filter = "综合", item = "cloud", color = "", size = "", quantity = 1,
  orderLines = null, preview = null, creative = scene === "live" ? liveCreatives[0] : creatives[0] } = {}) {
  switch (scene) {
    case "home": return shoppingHome((index) => paid && (preview === null || preview === index), query, preview, creative);
    case "search":
    case "brand":
      return searchResults(scene, paid, query, filter, creative);
    case "store": return storePage();
    case "nd": return immersivePage(paid, creative, item);
    case "detail": return productDetail(item);
    case "options": return productOptions();
    case "cart": return cartPage(paid, creative, preview === purchasePlacementIndex, orderLines);
    case "order": return orderScreen(orderLines ?? [{ item, color, size, quantity }]);
    case "success": return orderSuccess(paid, orderLines ?? [{ item, color, size, quantity }], creative);
    case "picture": return picturePicker();
    case "picture-results": return pictureResults();
    case "orders": return ordersPage();
    case "incoming": return incomingOrdersPage();
    case "live": return livePlaza(paid, creative);
    case "live-room": return liveRoom();
    default: return `<div class="phone-scroll">${splash(paid, creative)}</div>`;
  }
}

function phoneShell({ preview = false, screen = "" } = {}) {
  const front = `<div class="statusbar" aria-hidden="true"><span>14:13</span><span class="status-right">${icon("signal")} 5GA ${icon("battery")}</span></div>
    <div class="phone-screen${preview ? " preview-screen" : ""}" id="phone-screen">${screen}</div>
    <div class="home-indicator" aria-hidden="true"></div>`;
  if (preview) return `<div class="phone-shell">${front}</div>`;
  return `<div class="phone-shell has-depth"><div class="phone-body">
    <div class="phone-chassis" aria-hidden="true">
      ${Array.from({ length: 13 }, (_, i) => `<i class="phone-rim" style="--rim-step:${i}"></i>`).join("")}
      <i class="phone-side-rail"></i>
      <i class="phone-base-rail"></i>
      <i class="phone-side-key"></i>
      <i class="phone-bottom-port"></i>
    </div>
    <div class="phone-front">${front}</div>
  </div>
  </div>`;
}

function showShoppingIntro(platform) {
  if (app.querySelector(".shopping-intro")) return;
  const cover = platform.querySelector(".home-cover-art");
  const phone = cover.querySelector(".phone-shell");
  const source = phone.getBoundingClientRect();
  const coverBounds = cover.getBoundingClientRect();
  const screen = phone.querySelector(".phone-screen");
  const coverFeed = screen.firstElementChild;
  app.insertAdjacentHTML("beforeend", `<dialog class="shopping-intro" aria-label="挑一双通勤鞋">
    <div class="intro-tools">
      <button type="button" data-action="close-shopping-intro">${icon("back")}返回平台列表</button>
      <button type="button" data-action="skip-shopping-reveal" hidden>跳过动画</button>
    </div>
    <div class="intro-window"><div class="intro-stage"><div class="intro-light" aria-hidden="true"><div class="intro-beam"></div></div></div></div>
  </dialog>`);
  const intro = app.querySelector(".shopping-intro");
  const windowFrame = intro.querySelector(".intro-window");
  intro.querySelector(".intro-stage").append(phone);
  intro.addEventListener("close", () => {
    if (intro.contains(phone) && cover.isConnected) {
      phone.style.removeProperty("--cover-origin");
      screen.removeAttribute("data-scene");
      screen.replaceChildren(coverFeed);
      cover.append(phone);
    }
    intro.remove();
  }, { once: true });
  intro.showModal();
  if (reducedMotion.matches) {
    showShoppingTask(intro, false);
    return;
  }
  const frame = windowFrame.getBoundingClientRect();
  const inset = [coverBounds.top - frame.top, frame.right - coverBounds.right,
    frame.bottom - coverBounds.bottom, coverBounds.left - frame.left].map((edge) => `${Math.max(0, edge)}px`);
  phone.style.setProperty("--cover-origin", phoneTravelOffset(phone, source));
  windowFrame.style.setProperty("--cover-crop", `inset(${inset.join(" ")} round 17px)`);
  const beginReveal = (event) => {
    if (event.target === windowFrame && event.animationName === "shopping-cover-unclip" && intro.open && intro.classList.contains("is-approaching")) {
      showShoppingTask(intro, !reducedMotion.matches);
    }
  };
  windowFrame.addEventListener("animationend", beginReveal);
  windowFrame.addEventListener("animationcancel", beginReveal);
  intro.classList.add("is-approaching");
  const skip = intro.querySelector('[data-action="skip-shopping-reveal"]');
  skip.hidden = false;
  skip.focus({ preventScroll: true });
}

function showShoppingTask(intro, animate) {
  intro.classList.remove("is-approaching");
  intro.querySelector(".phone-shell").style.removeProperty("--cover-origin");
  const screen = intro.querySelector(".phone-screen");
  const taskTitle = "挑一双通勤鞋";
  screen.dataset.scene = "shopping-task";
  screen.innerHTML = `<div class="shopping-task-content">
    <h2 id="shopping-task-title" aria-label="${taskTitle}">${Array.from(taskTitle, (letter, index) => `<span aria-hidden="true" style="--letter:${index}">${letter}</span>`).join("")}</h2>
    <p>下周开始实习，挑一双每天走路舒服的鞋，预算约 <strong>250 元</strong>。</p>
    <p>按你平时的习惯逛淘宝，选好后模拟下单。遇到广告时，页面会标亮它的位置，你可以翻开知识卡，看看它为什么出现在这里。</p>
    <button type="button" class="button button-dark" data-action="accept-shopping-task">接受任务，开始逛淘宝${icon("next")}</button>
  </div>`;
  const start = intro.querySelector('[data-action="accept-shopping-task"]');
  if (animate) {
    intro.classList.add("is-revealing");
    intro.querySelector(".shopping-task-content").inert = true;
    start.addEventListener("animationend", () => finishShoppingReveal(intro), { once: true });
    start.addEventListener("animationcancel", () => finishShoppingReveal(intro), { once: true });
  } else {
    intro.querySelector('[data-action="skip-shopping-reveal"]').hidden = true;
    start.focus({ preventScroll: true });
  }
}

function finishShoppingReveal(intro) {
  if (!intro.open) return;
  if (intro.classList.contains("is-approaching")) {
    showShoppingTask(intro, false);
    return;
  }
  if (!intro.classList.contains("is-revealing")) return;
  const skip = intro.querySelector('[data-action="skip-shopping-reveal"]');
  const moveFocus = document.activeElement === skip;
  intro.classList.remove("is-revealing");
  intro.querySelector(".shopping-task-content").inert = false;
  skip.hidden = true;
  if (moveFocus) intro.querySelector('[data-action="accept-shopping-task"]').focus({ preventScroll: true });
}

function acceptShoppingTask(button) {
  const intro = button.closest(".shopping-intro");
  if (!intro?.open) return;
  const phone = intro.querySelector(".phone-shell");
  const start = phone.getBoundingClientRect();
  intro.close();
  history.pushState(null, "", "#lab");
  renderRoute({ arrival: { phone, start } });
}

function phoneTravelOffset(phone, start) {
  const end = phone.getBoundingClientRect();
  return `translate(${start.left - end.left}px, ${start.top - end.top}px) scale(${start.width / end.width}, ${start.height / end.height})`;
}

function moveShoppingPhone(phone, start, motion) {
  return phone.animate([
    { transform: phoneTravelOffset(phone, start) },
    { transform: "none" }
  ], motion).finished;
}

function labIntro(title) {
  return `<div class="lab-intro"><h1>${title}</h1></div>`;
}

function consumerPage() {
  return `${header("consumer")}<main class="lab-main">${labIntro("逛淘宝，发现广告资源位")}<div class="lab-grid">
    <section class="consumer-phone" aria-label="模拟手机">
      ${phoneShell()}
    </section>
    <div>
      <section class="panel knowledge" aria-labelledby="knowledge-title">
        <div class="knowledge-top"><h2 id="knowledge-title">广告资源位知识卡</h2><span class="knowledge-index" id="knowledge-index" hidden></span></div>
        <div class="knowledge-stage" id="knowledge-stage"></div>
      </section>
      <section class="panel footsteps" aria-labelledby="footsteps-title">
        <div class="footsteps-top">
          <h2 id="footsteps-title">我的发现足迹</h2>
          <div class="footsteps-tools">
            <span id="footsteps-status" class="footsteps-status" role="status"></span>
            <button type="button" class="footsteps-reset reveal-hint" data-action="show-hint" aria-controls="exploration-hint" aria-expanded="false">${icon("spark")}给我一个提示</button>
            <button type="button" class="footsteps-reset" data-action="restart-exploration">${icon("restart")}重新探索</button>
          </div>
        </div>
        <div class="discovery-progress" role="progressbar" aria-label="资源位探索进度" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span></span></div>
        <div id="footsteps"></div>
        <div class="exploration-hint" id="exploration-hint" hidden>
          <p role="status" id="hint-text"></p>
          <button type="button" class="button button-soft" data-action="follow-hint" hidden></button>
        </div>
        <div class="footsteps-next" id="footsteps-next" role="status" hidden>
          <span class="next-marker" aria-hidden="true"></span><strong></strong><span class="next-description"></span>
        </div>
      </section>
    </div>
  </div>
  <button type="button" class="overview-dock" data-action="open-overview" aria-haspopup="dialog" aria-controls="resource-overview" hidden>
    ${icon("book")}<span>资源位总览</span><b>${placementCount}/${placementCount}</b>
  </button>
  <dialog class="resource-overview" id="resource-overview" aria-labelledby="overview-title" aria-describedby="overview-complete"></dialog>
  </main>`;
}

function placementMap(index, location = placements[index].location) {
  const isSearch = index === 2;
  const highlights = [[], [2], [], [1], [5], [1], [5], [3], [5], [3], [2], [1]][index];
  const data = [true, true, false, false, false, false, true];
  const cells = index === 0 ? '<i class="map-cell full"></i>' : data.map((wide, i) =>
    `<i class="map-cell${wide ? " wide" : ""}${highlights.includes(i) ? " hot" : ""}"></i>`).join("");
  const searchRows = `<i class="map-cell wide"></i>
    <i class="map-cell wide map-result hot"></i><i class="map-cell wide map-result"></i><i class="map-cell wide map-result"></i>`;
  return `<div class="placement-map">
    <div class="map-phone${isSearch ? " map-phone-search" : ""}" aria-hidden="true"><i class="map-cut"></i>${isSearch ? searchRows : cells}</div>
    <div class="map-label">资源位示意<b>${location}</b></div>
  </div>`;
}

function referenceLinks(placement) {
  return `<div class="resource-links">${placement.links.map(([label, href]) =>
    `<a href="${href}" target="_blank" rel="noopener noreferrer" aria-label="${label}（在新标签页打开）">${label} ${icon("next")}</a>`).join("")}</div>`;
}

function priceLabel(placement) {
  const { type, rateUnit } = billingMetric(placement);
  const rate = placement[type];
  return `¥${rate < 1 ? rate.toFixed(2) : rate} / ${rateUnit} · 课堂模拟价`;
}

function renderFootstepsStatus() {
  const complete = state.found.size === placementCount;
  const status = document.querySelector("#footsteps-status");
  const next = document.querySelector("#footsteps-next");
  const count = discoveryCount();
  if (status.dataset.count !== count) {
    status.dataset.count = count;
    status.classList.toggle("complete", complete);
    status.innerHTML = complete ? `${icon("check")} 全部发现 · ${count}` : count;
    const bar = document.querySelector(".discovery-progress");
    const percentage = parseInt(count, 10);
    bar.setAttribute("aria-valuenow", percentage);
    bar.firstElementChild.style.width = `${percentage}%`;
  }
  document.querySelector('[data-action="show-hint"]').hidden = complete;
  const searching = dwellTimer != null;
  next.hidden = complete || !searching;
  const phase = searching ? "searching" : "waiting";
  if (next.dataset.phase !== phase) {
    next.dataset.phase = phase;
    next.querySelector("strong").textContent = "正在发现";
    next.querySelector(".next-description").textContent = "停留片刻，记录这个位置。";
  }
}

function renderFootsteps(newIndex) {
  renderFootstepsStatus();
  const footsteps = document.querySelector("#footsteps");
  const focused = footsteps.contains(document.activeElement) ? document.activeElement.dataset.index : null;
  if (!state.found.size) {
    footsteps.replaceChildren();
    return;
  }
  const chips = placementOrder.map((index) => {
    const placement = placements[index];
    if (!state.found.has(index)) return "";
    const current = index === state.active;
    return `<li class="path-stop${index === newIndex ? " just-discovered" : ""}">
      <button class="footstep${current ? " active" : ""}" data-action="show-placement" data-index="${index}"
        aria-label="${placement.title}，已发现" ${current ? 'aria-current="true"' : ""}>
        <span class="step-point"><span>${placementNumber(index)}</span>${icon("check")}</span>
        <span class="step-caption">${placement.short}</span>
        <span class="step-state">${current ? "当前查看" : "已发现"}</span>
      </button>
    </li>`;
  }).join("");
  footsteps.innerHTML = `<ul class="discovery-chips">${chips}</ul>`;
  if (focused != null) footsteps.querySelector(`[data-index="${focused}"]`)?.focus({ preventScroll: true });
}

function renderOverview() {
  const dock = document.querySelector(".overview-dock");
  const overview = document.querySelector("#resource-overview");
  const complete = state.found.size === placementCount;
  dock.hidden = !complete || state.completionPending;
  if (!complete) {
    if (overview.open) overview.close();
    overview.replaceChildren();
    return;
  }
  if (overview.firstElementChild) return;
  overview.innerHTML = `<header class="overview-header">
    <button class="overview-close" type="button" data-action="close-overview" aria-label="关闭资源位总览">${icon("close")}</button>
    <div class="overview-complete" id="overview-complete">${icon("check")}<span>发现完成 <strong>100%</strong></span></div>
    <h2 id="overview-title" tabindex="-1">资源位总览</h2>
    <p>已发现全部 ${placementCount} 个资源位。点任一资源位可回看。</p>
  </header>
  <div class="overview-body">${["启动与首页", "搜索", "直播", "购物与购后"].map((group) => `<section class="overview-group"><h3>${group}</h3>
      ${placementOrder.filter((i) => placements[i].group === group).map((i) => `<div class="overview-item">
        <button data-action="show-placement" data-index="${i}"><span class="ad-tag-number">${placementNumber(i)}</span>${placements[i].title} ${icon("next")}</button>
        ${referenceLinks(placements[i])}</div>`).join("")}</section>`).join("")}</div>`;
}

function overviewDockTransform(overview) {
  const card = overview.getBoundingClientRect();
  const dock = document.querySelector(".overview-dock").getBoundingClientRect();
  const x = dock.left + dock.width / 2 - card.left - card.width / 2;
  const y = dock.top + dock.height / 2 - card.top - card.height / 2;
  return `translate(${x}px, ${y}px) scale(.16)`;
}

function openOverview({ fromDock = false } = {}) {
  const overview = document.querySelector("#resource-overview");
  if (!overview?.firstElementChild || overview.open || state.completionPending) return;
  overview.showModal();
  overview.querySelector(".overview-body").scrollTop = 0;
  if (!reducedMotion.matches) {
    overview.animate([
      { transform: fromDock ? overviewDockTransform(overview) : "scale(.96)", opacity: 0 },
      { transform: "none", opacity: 1 }
    ], { ...overviewMotion, id: "overview-entry" });
  }
  overview.querySelector("#overview-title").focus({ preventScroll: true });
}

function closeOverview({ jump = false } = {}) {
  const overview = document.querySelector("#resource-overview");
  if (!overview?.open || overview.classList.contains("is-closing")) return;
  const dock = document.querySelector(".overview-dock");
  const close = () => {
    if (!overview.isConnected || !overview.open) return;
    overview.close();
    overview.classList.remove("is-closing");
    if (!jump) dock.focus({ preventScroll: true });
  };
  const { transform, opacity } = getComputedStyle(overview);
  overview.getAnimations().find((animation) => animation.id === "overview-entry")?.cancel();
  if (jump || reducedMotion.matches) {
    close();
    return;
  }
  overview.classList.add("is-closing");
  const animation = overview.animate([
    { transform, opacity },
    { transform: overviewDockTransform(overview), opacity: 0 }
  ], { ...overviewMotion, fill: "forwards" });
  animation.finished.then(() => {
    close();
    animation.cancel();
  });
}

function queueCompletion(delay) {
  if (!state.completionPending || completionTimer != null || state.found.size !== placementCount) return;
  completionTimer = setTimeout(() => {
    completionTimer = null;
    if (route !== "consumer" || !state.completionPending) return;
    state.completionPending = false;
    save({ completionPending: false });
    renderOverview();
    openOverview();
  }, delay);
}

function nextExplorationHint() {
  const unseen = placementOrder.filter((index) => !state.found.has(index));
  const cartReady = state.cart.length > 0;
  const nearby = unseen.find((index) => explorationHints[index].scene === state.scene ||
    (index === purchasePlacementIndex && state.scene === "cart" && cartReady));
  const index = nearby ?? unseen.find((candidate) => candidate !== 0 &&
    (candidate !== purchasePlacementIndex || state.orders.length || cartReady)) ?? unseen[0];
  if (index == null) return null;
  const hint = explorationHints[index];
  if (index === purchasePlacementIndex && !state.orders.length) {
    return { index, text: "加购后打开购物车，向下滑过商品列表，看看推荐卡上的标识。",
      button: cartReady && state.scene !== "cart" ? "去购物车" : "" };
  }
  return { ...hint, button: nearby === index || (index === 7 && state.scene === "home") ? "" : hint.button, index };
}

function dismissHint() {
  const box = document.querySelector("#exploration-hint");
  if (!box) return;
  box.hidden = true;
  document.querySelector('[data-action="show-hint"]').setAttribute("aria-expanded", "false");
}

function showHint() {
  const box = document.querySelector("#exploration-hint");
  if (!box.hidden) {
    dismissHint();
    return;
  }
  const hint = nextExplorationHint();
  if (!hint) return;
  box.hidden = false;
  document.querySelector('[data-action="show-hint"]').setAttribute("aria-expanded", "true");
  box.querySelector("#hint-text").textContent = hint.text;
  const button = box.querySelector('[data-action="follow-hint"]');
  button.hidden = !hint.button;
  button.textContent = hint.button;
  button.dataset.index = hint.index ?? "";
}

function updateDiscovery({ newIndex = null, spotlightIndex = newIndex, animate = false } = {}) {
  const i = state.active;
  const placement = i === purchasePlacementIndex && state.scene === "cart"
    ? { ...placements[i], ...cartPlacementCopy } : placements[i];
  document.querySelector("#found-count").textContent = discoveryCount();
  const indexBadge = document.querySelector("#knowledge-index");
  const knowledge = indexBadge.closest(".knowledge");
  knowledge.classList.remove("is-cued");
  indexBadge.hidden = !placement;
  indexBadge.innerHTML = placement ? `<span class="ad-tag-number">${placementNumber(i)}</span> · 当前资源位` : "";
  renderFootsteps(newIndex);
  if (newIndex !== null) dismissHint();
  renderOverview();
  const screen = document.querySelector("#phone-screen");
  const ads = [...screen.querySelectorAll("[data-ad]")];
  ads.forEach((ad) => {
    const target = ad.closest(".ad-target");
    const index = Number(ad.dataset.ad);
    const active = index === i;
    ad.classList.toggle("highlight", active);
    target.classList.toggle("just-discovered", active && spotlightIndex === i);
    target.querySelector(".ad-discovery-tag").hidden = needsExposure(index);
  });
  const ad = ads.find((candidate) => Number(candidate.dataset.ad) === i);
  if (ad && spotlightIndex === i) {
    finishSpotlight(screen);
    const spotlight = screen.querySelector(".ad-spotlight");
    const duration = discoverySpotlightDuration(i);
    spotlight.style.setProperty("--ad-spotlight-duration", `${duration}ms`);
    spotlight.classList.add("just-discovered");
    moveSpotlight(ad, ad.closest(".phone-scroll"));
    spotlightTimer = setTimeout(() => {
      finishSpotlight(screen);
      if (state.active === i) knowledge.classList.add("is-cued");
    }, duration);
  } else if (!ad || animate) {
    finishSpotlight(screen);
  }
  const stage = document.querySelector("#knowledge-stage");
  if (!placement) {
    const order = state.scene === "order";
    stage.innerHTML = `<div class="knowledge-face empty-knowledge">${icon("focus")}
      <h3>${order ? "当前页面暂无广告位" : "继续浏览，发现广告位"}</h3>
      <p>${order ? "提交模拟订单后，可继续探索下一页。" : "当广告位进入手机视口，讲解会在这里同步显示。"}</p>
    </div>`;
    return;
  }
  const question = placement.question ?? `为什么搜「${escapeHtml(state.query)}」会看到这条广告？`;
  stage.innerHTML = `<div class="knowledge-entry${animate ? " is-entering" : ""}"><div class="knowledge-flip${state.flipped ? " flipped" : ""}">
    <div class="knowledge-face front" ${state.flipped ? 'inert aria-hidden="true"' : ""}>
      ${placementMap(i, placement.location)}
      <span class="trigger-tag">${icon("focus")}${placement.trigger}</span>
      <h3 tabindex="-1">${placement.title}</h3>
      <p class="knowledge-question">${question}</p>
      <div class="knowledge-actions">
        <button class="button button-dark" data-action="flip">${icon("flip")}翻面看讲解</button>
      </div>
    </div>
    <div class="knowledge-face back" ${state.flipped ? "" : 'inert aria-hidden="true"'}>
      <span class="trigger-tag">识别与计价 · ${placementNumber(i)}</span>
      <h3 tabindex="-1">${placement.title}</h3>
      <div class="lesson">
        <div class="lesson-section"><h4>为什么这时会出现</h4><p>${placement.description}</p></div>
        <div class="lesson-section"><h4>页面识别线索</h4><p>${placement.clues}</p></div>
        <div class="lesson-section"><h4>投放口径</h4><p>${priceLabel(placement)}。${billingMetric(placement).explanation}</p></div>
        <div class="source-note">${placement.source}</div>
        ${referenceLinks(placement)}
      </div>
      <div class="knowledge-actions">
        <button class="button button-dark" data-action="flip">${icon("flip")}翻回正面</button>
        <button class="button button-soft" data-action="try-placement">试投这个位置 ${icon("next")}</button>
      </div>
    </div>
  </div></div>`;
}

function needsExposure(index) {
  return index === purchasePlacementIndex ? !state.purchaseScenesSeen.has(state.scene) : !state.found.has(index);
}

function setCurrentPlacement(index, refresh = false) {
  const changed = state.active !== index;
  const first = index !== null && !state.found.has(index);
  const firstScene = index === purchasePlacementIndex && needsExposure(index);
  if (!changed && !refresh && !first && !firstScene) return;
  if (first) state.found.add(index);
  const completed = first && state.found.size === placementCount;
  if (completed) state.completionPending = true;
  if (index === purchasePlacementIndex && (firstScene || state.lastPurchaseScene !== state.scene)) {
    state.purchaseScenesSeen.add(state.scene);
    state.lastPurchaseScene = state.scene;
    save({ found: [...state.found], completionPending: state.completionPending,
      purchaseScenes: [...state.purchaseScenesSeen], lastPurchaseScene: state.lastPurchaseScene });
  } else if (first) {
    save({ found: [...state.found], completionPending: state.completionPending });
  }
  if (changed) state.flipped = false;
  state.active = index;
  updateDiscovery({ newIndex: first ? index : null, spotlightIndex: first || firstScene ? index : null,
    animate: (changed || firstScene) && index !== null });
  if (completed) queueCompletion(discoverySpotlightDuration(index) - (reducedMotion.matches ? 0 : overviewMotion.duration));
}

function stopObserving() {
  observer?.disconnect();
  observer = null;
  stopSpotlightTracking?.();
  stopSpotlightTracking = null;
  clearTimeout(dwellTimer);
  dwellTimer = null;
  clearTimeout(spotlightTimer);
  spotlightTimer = null;
}

function visibleAdShare(ad, scroller) {
  const target = ad.getBoundingClientRect();
  const viewport = scroller.getBoundingClientRect();
  return Math.max(0, Math.min(target.bottom, viewport.bottom) - Math.max(target.top, viewport.top)) / target.height;
}

function moveSpotlight(ad, scroller) {
  const screen = scroller.closest(".phone-screen");
  const spotlight = screen.querySelector(".ad-spotlight");
  if (!spotlight.classList.contains("just-discovered")) return;
  const frame = screen.getBoundingClientRect();
  const bounds = scroller.getBoundingClientRect();
  const target = ad.getBoundingClientRect();
  const opening = ad.dataset.ad === "0";
  const side = opening ? 9 : -4;
  const left = Math.max(bounds.left + 1, target.left + side);
  const right = Math.min(bounds.right - 1, target.right - side);
  const top = Math.max(bounds.top, target.top + (opening ? 48 : -4));
  const bottom = Math.min(bounds.bottom, target.bottom - (opening ? 12 : -4));
  spotlight.hidden = right <= left || bottom <= top;
  if (spotlight.hidden) return;
  Object.assign(spotlight.firstElementChild.style, {
    left: `${left - frame.left}px`, top: `${top - frame.top}px`,
    width: `${right - left}px`, height: `${bottom - top}px`
  });
}

function finishSpotlight(screen) {
  const spotlight = screen.querySelector(".ad-spotlight");
  if (!spotlight?.classList.contains("just-discovered")) return;
  clearTimeout(spotlightTimer);
  spotlightTimer = null;
  spotlight.hidden = true;
  spotlight.classList.remove("just-discovered");
  screen.querySelector('.brand-search[data-action="search-brand"]')?.classList.add("is-cued");
}

function watchPlacements(ads, scroller) {
  const screen = scroller.closest(".phone-screen");
  let pending = null;
  let frame;
  function measure() {
    frame = null;
    if (observer !== observation) return;
    const viewport = scroller.getBoundingClientRect();
    const midpoint = (viewport.top + viewport.bottom) / 2;
    const candidates = ads.map((ad) => {
      const rect = ad.getBoundingClientRect();
      return { ad, index: Number(ad.dataset.ad), share: visibleAdShare(ad, scroller),
        distance: Math.abs((rect.top + rect.bottom) / 2 - midpoint) };
    });
    const eligible = candidates.filter(({ share }) => share >= adEntryRatio).sort((a, b) => a.distance - b.distance);
    const next = eligible.find(({ index }) => needsExposure(index)) ?? null;
    const current = candidates.find(({ index }) => index === state.active);
    const visibleKnown = eligible.find(({ index }) => !needsExposure(index));
    if (pending?.index !== next?.index) {
      clearTimeout(dwellTimer);
      dwellTimer = null;
      pending = next;
    }
    if (next && dwellTimer == null) {
      const { ad, index } = next;
      dwellTimer = setTimeout(() => {
        dwellTimer = null;
        pending = null;
        if (observer !== observation) return;
        if (visibleAdShare(ad, scroller) >= adEntryRatio) setCurrentPlacement(index);
        else renderFootstepsStatus();
      }, index === 0 ? openingDiscoveryDelay : firstDiscoveryDelay);
    }
    if (!current || current.share < adExitRatio || (!next && visibleKnown && current.share < adEntryRatio)) {
      setCurrentPlacement(visibleKnown?.index ?? null);
    }
    if (current) moveSpotlight(current.ad, scroller);
    renderFootstepsStatus();
  }
  const schedule = () => {
    if (frame == null) frame = requestAnimationFrame(measure);
  };
  const observation = new IntersectionObserver(schedule, { root: scroller, threshold: [adExitRatio, adEntryRatio] });
  observer = observation;
  ads.forEach((ad) => observation.observe(ad));
  scroller.addEventListener("scroll", schedule, { passive: true });
  const resize = new ResizeObserver(schedule);
  resize.observe(scroller);
  ads.forEach((ad) => resize.observe(ad));
  stopSpotlightTracking = () => {
    scroller.removeEventListener("scroll", schedule);
    resize.disconnect();
    if (frame != null) cancelAnimationFrame(frame);
  };
}

function addPlacementTag(ad) {
  const index = Number(ad.dataset.ad);
  const placement = placements[index];
  const wrapper = document.createElement("div");
  wrapper.className = "ad-target";
  wrapper.dataset.spot = index;
  ad.before(wrapper);
  wrapper.append(ad);
  wrapper.insertAdjacentHTML("beforeend", `<button type="button" class="ad-discovery-tag" data-action="locate-knowledge" data-index="${index}"
    aria-label="定位${placement.title}知识卡" aria-controls="knowledge-stage" hidden>
    <span class="ad-tag-number">${placementNumber(index)}</span><span>${placement.short}</span>${icon("next")}
  </button>`);
}

function sceneSnapshot() {
  return { scene: state.scene, query: state.query, filter: state.filter, item: state.item,
    color: state.color, size: state.size, quantity: state.quantity, galleryFrame: state.galleryFrame, purchaseIntent: state.purchaseIntent,
    cartReview: state.cartReview, orderLines: state.orderLines,
    picture: state.picture, pictureFilter: state.pictureFilter, liveProduct: state.liveProduct, liveShelf: state.liveShelf,
    scroll: document.querySelector("#phone-screen .phone-scroll")?.scrollTop || 0 };
}

function phonePage({ scroll = 0, reveal = null, focusTitle = false } = {}) {
  stopObserving();
  const screen = document.querySelector("#phone-screen");
  if (!screen) return;
  renderPhone(screen, sceneContent(state.scene, state), state.scene);
  if (state.addedToCart) screen.insertAdjacentHTML("beforeend", `<div class="cart-added" role="status">
    <strong>${icon("check")} 已加入购物车</strong><div>
      <button data-action="continue-shopping">继续逛</button>
      <button class="phone-primary" data-action="open-cart">去购物车</button>
    </div></div>`);
  const scroller = screen.querySelector(".phone-scroll");
  const ads = [...screen.querySelectorAll("[data-ad]")];
  if (ads.length) {
    ads.forEach(addPlacementTag);
    screen.insertAdjacentHTML("beforeend", '<div class="ad-spotlight" aria-hidden="true" hidden><div class="spotlight-window"></div></div>');
  }
  scroller.scrollTop = scroll;
  const gallery = scroller.querySelector(".detail-gallery");
  if (gallery) {
    gallery.scrollLeft = state.galleryFrame * gallery.clientWidth;
    syncGallery(gallery);
  }
  const target = ads.find((ad) => Number(ad.dataset.ad) === reveal);
  if (target) {
    const offset = target.getBoundingClientRect().top - scroller.getBoundingClientRect().top;
    scroller.scrollTop += offset - (scroller.clientHeight - target.offsetHeight) / 2;
  }
  syncNdHeading(scroller);
  const activeAd = target ?? ads.find((ad) => !needsExposure(Number(ad.dataset.ad)) && visibleAdShare(ad, scroller) >= adEntryRatio);
  setCurrentPlacement(activeAd ? Number(activeAd.dataset.ad) : null, true);
  if (ads.length) watchPlacements(ads, scroller);
  if (focusTitle) {
    scroller.tabIndex = 0;
    scroller.focus({ preventScroll: true });
  }
}

function renderPhone(screen, html, scene, creative = creatives[0]) {
  screen.dataset.scene = scene;
  screen.innerHTML = html;
  screen.style.setProperty("--splash-photo", `url("${asset(creative.image)}")`);
}

function syncGallery(gallery) {
  const frames = gallery.children.length;
  state.galleryFrame = Math.min(frames - 1, Math.round(gallery.scrollLeft / (gallery.clientWidth || 1)));
  const nav = gallery.nextElementSibling;
  if (!nav?.classList.contains("gallery-nav")) return;
  const label = `${state.galleryFrame + 1} / ${frames}`;
  if (nav.querySelector(".gallery-count").textContent !== label) nav.querySelector(".gallery-count").textContent = label;
  nav.querySelector('[data-step="-1"]').disabled = state.galleryFrame === 0;
  nav.querySelector('[data-step="1"]').disabled = state.galleryFrame === frames - 1;
}

function syncNdHeading(scroller) {
  if (!scroller.classList.contains("immersive-scroll")) return;
  const slideHeight = scroller.firstElementChild.offsetHeight;
  const index = Math.min(scroller.children.length - 1, Math.round(scroller.scrollTop / slideHeight));
  const shop = scroller.children[index].dataset.ndShop;
  const label = scroller.previousElementSibling.querySelector("[data-nd-current]");
  if (label.textContent !== shop) label.textContent = shop;
}

function scrollToPhoneSection(selector) {
  const section = document.querySelector(selector);
  const scroller = section?.closest(".phone-scroll");
  if (!scroller) return;
  const top = scroller.scrollTop + section.getBoundingClientRect().top - scroller.getBoundingClientRect().top;
  scroller.scrollTo({ top, behavior: reducedMotion.matches ? "auto" : "smooth" });
}

function goScene(scene, { scroll = 0, reveal = null, keepPrevious = true, ...changes } = {}) {
  const resumed = restoreShoppingScene();
  const changed = state.scene !== scene;
  dismissHint();
  if (changed && keepPrevious) {
    const previous = sceneSnapshot();
    if (resumed) previous.scroll = state.consumerScroll;
    state.stack.push(previous);
  }
  Object.assign(state, { addedToCart: false }, changes, { scene });
  phonePage({ scroll, reveal, focusTitle: changed });
}

function backScene(addedToCart = false) {
  dismissHint();
  state.addedToCart = addedToCart;
  const previous = state.stack.pop();
  if (previous) {
    const { scroll, ...restored } = previous;
    Object.assign(state, restored);
    phonePage({ scroll, focusTitle: true });
  } else if (state.scene !== "home") {
    goScene("home", { query: "通勤鞋", filter: "综合" });
  }
}

function openHome() {
  if (state.scene === "splash") {
    goScene("home", { keepPrevious: false, query: "", filter: "综合" });
    return;
  }
  const previous = state.stack.findLastIndex((context) => context.scene === "home");
  if (previous >= 0) {
    const { scroll, ...snapshot } = state.stack[previous];
    state.stack.length = previous;
    goScene("home", { ...snapshot, scroll, keepPrevious: false });
  } else {
    goScene("home", { query: "", filter: "综合" });
  }
}

function restoreShoppingScene() {
  if (!shoppingResume) return false;
  Object.assign(state, shoppingResume);
  shoppingResume = null;
  return true;
}

function doSearch(value) {
  const query = value.trim() || "通勤鞋";
  const term = normalizeSearch(query);
  const isBrand = /云步|yunbu/.test(term) && matchingProducts(query).some((key) => products[key].shop === "云步旗舰店");
  goScene(isBrand ? "brand" : "search", { query, filter: "综合" });
}

function planComparison() {
  return `<details class="panel plan-comparison" id="plan-comparison"${state.baseline ? " open" : " hidden"}>
    <summary>方案对比 ${icon("next")}</summary>
    <div class="compare-content">
      <div class="compare-summaries">
        ${[["a", "已保存方案"], ["b", "当前方案"]].map(([scheme, title]) => `
          <section class="compare-summary scheme-${scheme}" aria-labelledby="compare-${scheme}-title">
            <h3 id="compare-${scheme}-title"><span class="scheme-letter">${scheme.toUpperCase()}</span>${title}</h3>
            <dl>
              ${[["budget", "已分配预算"], ...Object.entries(billingMetrics).map(([key, metric]) => [key, metric.label])]
                .map(([key, label]) => `<div><dt>${label}</dt><dd><span id="compare-${scheme}-${key}"></span>
                  ${scheme === "b" ? `<span class="compare-summary-delta" id="compare-delta-${key}"></span>` : ""}</dd></div>`).join("")}
            </dl>
          </section>`).join("")}
      </div>
      <div class="compare-controls">
        <div class="compare-metrics" role="group" aria-label="对比指标">
          <button type="button" data-action="compare-metric" data-metric="budget" aria-pressed="true" aria-controls="compare-chart">预算增减</button>
          ${Object.entries(billingMetrics).map(([key, metric]) => `<button type="button" data-action="compare-metric"
            data-metric="${key}" aria-pressed="false" aria-controls="compare-chart">${metric.label}</button>`).join("")}
        </div>
        <button class="clear-button" type="button" data-action="clear-baseline" id="clear-baseline">清除对照</button>
      </div>
      <div id="compare-chart" aria-label="各资源位预算增减" role="region">
        <div class="compare-line compare-scale" aria-hidden="true">
          <span id="compare-scale-label">资源位预算变化</span>
          <div class="compare-budget-grid" id="compare-budget-scale">
            <span class="compare-budget-axis-label">已保存 / 当前</span>
            <div class="compare-budget-ticks"><span id="compare-decrease-limit"></span><span>¥0</span><span id="compare-increase-limit"></span></div>
            <span class="compare-budget-axis-value">预算差额</span>
          </div>
          <div class="compare-series" id="compare-result-scale" hidden><div class="compare-axis"><span>0</span><span id="compare-axis-max"></span></div></div>
        </div>
        <ul class="compare-rows">
          ${placementOrder.map((index) => `
            <li class="compare-line" data-compare-row="${index}">
              <span class="compare-row-name"><span class="compare-number">${placementNumber(index)}</span>${placements[index].title}<small class="compare-creative"></small></span>
              <div class="compare-budget-grid">
                <div class="compare-budget-amounts"><span class="compare-budget-before"></span><span class="compare-budget-after"></span></div>
                <div class="difference-track" aria-hidden="true"><span></span></div>
                <strong class="compare-budget-delta"></strong>
              </div>
              <div class="compare-bars" hidden>
                ${["a", "b"].map((scheme) => `
                  <div class="compare-series scheme-${scheme}">
                    <span class="scheme-letter">${scheme.toUpperCase()}</span>
                    <div class="compare-track" aria-hidden="true"><span></span></div>
                    <span class="compare-value"></span>
                  </div>`).join("")}
              </div>
            </li>`).join("")}
        </ul>
      </div>
    </div>
  </details>`;
}

function budgetControl(placement, index) {
  if (placement.cpt) {
    const maxDays = expected(totalBudget, placement);
    return `<div class="day-budget"><label for="budget-${index}">云步品牌词包</label>
      <select class="budget-input" id="budget-${index}" data-budget="${index}" aria-label="${placement.title}投放天数">
        <option value="" disabled hidden>选择天数</option>
        ${Array.from({ length: maxDays + 1 }, (_, days) =>
          `<option value="${days}">${days ? `${days} 天` : "0 天"}</option>`).join("")}
      </select>
      <small id="day-cost-${index}"></small>
    </div>`;
  }
  return `<label class="budget-input"><span>¥</span><input id="budget-${index}" inputmode="decimal" type="number" min="0" max="${totalBudget / 100}"
    step=".01" data-budget="${index}" aria-label="${placement.title}预算（元）" value="${state.plan[index] / 100}"></label>`;
}

function merchantPage() {
  return `${header("merchant")}<main class="lab-main">${labIntro("资源位投放工作台")}<div class="lab-grid merchant-grid">
    <section class="panel workbench" aria-labelledby="workbench-title">
      <div class="worktop"><h2 id="workbench-title">预算分配与投放推演</h2><small>课堂模拟</small></div>
      <div class="quota-card">
        <div class="quota-overview">
          <div class="quota-remaining"><span>剩余可分配</span><strong id="balance"></strong></div>
          <dl class="quota-breakdown">
            <div><dt>总预算</dt><dd>${money(totalBudget)}</dd></div>
            <div><dt>已分配</dt><dd id="allocated"></dd></div>
          </dl>
        </div>
        <div class="quota-allocation-row">
          <div class="quota-meter" aria-hidden="true">
            ${budgetGroups.map(([key]) => `<span data-budget-group="${key}"></span>`).join("")}
          </div>
          <div class="quota-actions">
            <button type="button" class="quota-button" data-action="clear-current-budget">${icon("restart")}清零当前预算</button>
            <button type="button" class="quota-button quota-undo" data-action="undo-budget-clear" hidden>${icon("restart")}撤销清零</button>
          </div>
        </div>
        <ul class="quota-legend" aria-label="按场景分配的预算">
          ${[...budgetGroups, ["remaining", "剩余"]].map(([key, label]) => `<li data-budget-group="${key}">
            <span class="quota-swatch" aria-hidden="true"></span><span>${label}</span><b id="quota-${key}"></b></li>`).join("")}
        </ul>
      </div>
      <div class="budget-guidance">
        <p class="budget-message" id="budget-message" role="status">选择资源位和素材预览，按对应口径推演。</p>
        <button class="view-preview" type="button" data-action="view-preview" aria-controls="merchant-preview">查看预览 ${icon("next")}</button>
      </div>
      <div class="creative-picker" role="group" aria-label="当前资源位的投放素材">
        <img id="creative-thumbnail" width="44" height="44" alt="">
        <div class="creative-applied"><small id="creative-placement"></small><strong id="creative-current"></strong></div>
        <button class="button button-soft" type="button" data-action="open-creative-picker" aria-haspopup="dialog">更换素材</button>
      </div>
      <table class="budget-table" aria-label="淘宝广告资源位的模拟预算">
        <thead><tr><th scope="col">广告资源位</th><th scope="col">分配预算</th><th scope="col">预计结果</th></tr></thead>
        <tbody>${placementOrder.map((i) => {
          const p = placements[i];
          return `<tr data-budget-row="${i}">
            <td><button class="row-select" data-action="select-placement" data-index="${i}"><span class="row-index">${placementNumber(i)}</span>
              <span><span class="row-name">${p.title}</span><span class="row-cpm">${priceLabel(p)}</span></span></button></td>
            <td>${budgetControl(p, i)}</td>
            <td><div class="exposure-num" id="exposure-${i}"></div></td>
          </tr>`;
        }).join("")}</tbody>
      </table>
      <div class="total">
        <div class="total-main">
          ${Object.entries(billingMetrics).map(([key, metric]) => `<div class="total-metric"><span>${metric.label}</span>
            <strong id="total-${key}"></strong></div>`).join("")}
        </div>
        <button class="button save-plan" type="button" data-action="save-baseline" id="baseline-button" aria-controls="plan-comparison">保留当前方案作对照</button>
      </div>
      <p class="bench-note">单价用于课堂推演。曝光、点击、观看和投放天数分别计算。</p>
      ${[state.plan, state.baseline].some((plan) => plan?.some((cents, index) => cents && !placements[index])) ? '<p class="bench-note">旧方案中的其他点位保留在原记录中，本版额度按当前点位合计。</p>' : ""}
    </section>
    ${planComparison()}
    <section id="merchant-preview" aria-labelledby="preview-title" tabindex="-1">
      ${phoneShell({ preview: true })}
      <div class="preview-details">
        <div class="preview-details-row">
          <h2 id="preview-title" class="preview-heading">${icon("phone")}广告主预览 <small>· 云步通勤鞋</small></h2>
          <span class="scene-pill" id="scene-label"></span>
        </div>
        <div class="preview-details-row">
          <span class="preview-indicator" id="preview-indicator" role="status"></span>
        </div>
        <div class="preview-context-options" id="preview-context-options" role="group" hidden></div>
      </div>
    </section>
  </div>
  <dialog class="creative-dialog" id="creative-dialog" aria-labelledby="creative-dialog-title">
    <header class="creative-dialog-header">
      <div><small id="creative-dialog-placement"></small><h2 id="creative-dialog-title">选择投放素材</h2></div>
      <button class="creative-close" type="button" data-action="cancel-creative-picker" aria-label="关闭素材选择">${icon("close")}</button>
    </header>
    <div class="creative-dialog-body">
      <div id="creative-preview-host"></div>
      <div class="creative-catalog"><p>点缩略图，在手机里试看。</p><div class="creative-grid" role="group" aria-label="试看素材"></div></div>
    </div>
    <footer class="creative-dialog-footer">
      <button type="button" class="button button-soft" data-action="cancel-creative-picker">取消</button>
      <button type="button" class="button button-dark" data-action="apply-creative">应用到此资源位</button>
    </footer>
  </dialog></main>`;
}

function signedValue(value, format) {
  const sign = value < 0 ? "−" : value > 0 ? "+" : "";
  return `${sign}${format(Math.abs(value))}`;
}

function metricTotals(numbers, unit) {
  return sum(placementOrder.filter((i) => placements[i][unit]).map((i) => numbers[i]));
}

function creativeThumbnail(index, creative) {
  return asset(index === 7 && previewContextChoices[index] === "cloud" ? creative.navyImage : creative.image);
}

function renderAppliedCreative() {
  const index = state.selected;
  const creative = placementCreatives(index)[state.materials[index]];
  document.querySelector("#creative-placement").textContent = placements[index].title;
  document.querySelector("#creative-current").textContent = creative.title;
  document.querySelector("#creative-thumbnail").src = creativeThumbnail(index, creative);
}

function renderPlanComparison(numbers, baseline) {
  const comparison = document.querySelector("#plan-comparison");
  comparison.hidden = !baseline;
  if (!baseline) {
    comparison.open = false;
    return;
  }
  const summary = [["budget", allocatedBudget(state.baseline), allocatedBudget(state.plan), money],
    ...Object.entries(billingMetrics).map(([key, { type }]) => [key, metricTotals(baseline, type), metricTotals(numbers, type), number])];
  for (const [key, before, after, format] of summary) {
    document.querySelector(`#compare-a-${key}`).textContent = format(before);
    document.querySelector(`#compare-b-${key}`).textContent = format(after);
    const delta = document.querySelector(`#compare-delta-${key}`);
    delta.textContent = before === after && key === "budget" ? "同预算" : signedValue(after - before, format);
    delta.hidden = before === after && key !== "budget";
  }
  const metric = billingMetrics[state.compareMetric];
  const label = metric?.label ?? "预算增减";
  const previous = metric ? baseline : state.baseline;
  const current = metric ? numbers : state.plan;
  const matching = placementOrder.filter((index) => !metric || placements[index][metric.type]);
  const max = (metric ? Math.max(...matching.flatMap((i) => [previous[i], current[i]])) :
    Math.max(...matching.map((i) => Math.abs(current[i] - previous[i])))) || (metric ? 1 : 100);
  const step = 10 ** Math.floor(Math.log10(max));
  const ceiling = Math.ceil(max / step) * step;
  comparison.querySelectorAll("[data-metric]").forEach((button) => {
    button.setAttribute("aria-pressed", button.dataset.metric === state.compareMetric);
  });
  const chart = document.querySelector("#compare-chart");
  chart.setAttribute("aria-label", `各资源位${label}对比`);
  document.querySelector("#compare-scale-label").textContent = metric ? "共同刻度" : "资源位预算变化";
  document.querySelector("#compare-budget-scale").hidden = Boolean(metric);
  document.querySelector("#compare-result-scale").hidden = !metric;
  if (metric) document.querySelector("#compare-axis-max").textContent = `${number(ceiling)} ${metric.unit}`;
  else {
    document.querySelector("#compare-decrease-limit").textContent = signedValue(-ceiling, money);
    document.querySelector("#compare-increase-limit").textContent = signedValue(ceiling, money);
  }
  chart.querySelectorAll("[data-compare-row]").forEach((row) => {
    const index = Number(row.dataset.compareRow);
    row.hidden = !matching.includes(index);
    if (row.hidden) return;
    const options = placementCreatives(index);
    row.querySelector(".compare-creative").textContent = `A ${options[state.baselineMaterials[index]].title} · B ${options[state.materials[index]].title}`;
    const budgetRow = row.querySelector(".compare-budget-grid");
    const resultRow = row.querySelector(".compare-bars");
    budgetRow.hidden = Boolean(metric);
    resultRow.hidden = !metric;
    const [before, after] = [previous[index], current[index]];
    if (metric) {
      resultRow.querySelectorAll(".compare-series").forEach((series, i) => {
        const value = i === 0 ? before : after;
        series.querySelector(".compare-value").textContent = number(value);
        series.querySelector(".compare-track span").style.width = `${value / ceiling * 100}%`;
      });
    } else {
      const change = after - before;
      budgetRow.dataset.direction = change < 0 ? "decrease" : change > 0 ? "increase" : "same";
      budgetRow.querySelector(".compare-budget-before").textContent = `A ${money(before)}`;
      budgetRow.querySelector(".compare-budget-after").textContent = `B ${money(after)}`;
      budgetRow.querySelector(".compare-budget-delta").textContent = signedValue(change, money);
      budgetRow.querySelector(".difference-track span").style.width = `${Math.abs(change) / ceiling * 50}%`;
    }
  });
}

function renderBudgetAllocation(allocated) {
  const remaining = totalBudget - allocated;
  document.querySelector("#allocated").textContent = money(allocated);
  document.querySelector("#balance").textContent = money(remaining);
  document.querySelector("#quota-remaining").textContent = money(remaining);
  for (const [key, label] of budgetGroups) {
    const cents = sum(placementOrder.filter((index) => placements[index].group === label).map((index) => state.plan[index]));
    document.querySelector(`#quota-${key}`).textContent = money(cents);
    document.querySelector(`.quota-meter [data-budget-group="${key}"]`).style.width = `${cents / totalBudget * 100}%`;
  }
  const clear = document.querySelector('[data-action="clear-current-budget"]');
  clear.disabled = allocated === 0;
  clear.hidden = Boolean(budgetBeforeClear);
  document.querySelector('[data-action="undo-budget-clear"]').hidden = !budgetBeforeClear;
}

function progressRendering() {
  const allocated = allocatedBudget(state.plan);
  const numbers = placements.map((p, i) => p ? expected(state.plan[i], p) : 0);
  const baseline = state.baseline?.map((cents, i) => placements[i] ? expected(cents, placements[i]) : 0);
  renderBudgetAllocation(allocated);
  Object.entries(billingMetrics).forEach(([key, metric]) => {
    document.querySelector(`#total-${key}`).textContent = number(metricTotals(numbers, metric.type));
  });
  document.querySelector("#baseline-button").textContent = baseline ? "以当前方案替换对照" : "保留当前方案作对照";
  placementOrder.forEach((i) => {
    const p = placements[i];
    const metric = billingMetric(p);
    const row = document.querySelector(`[data-budget-row="${i}"]`);
    const current = i === state.selected;
    row.classList.toggle("current", current);
    row.querySelector(".row-select").setAttribute("aria-pressed", current);
    const input = document.querySelector(`#budget-${i}`);
    const limit = totalBudget - allocated + state.plan[i];
    if (p.cpt) {
      const dailyCost = p.cpt * 100;
      const isLegacy = state.plan[i] % dailyCost !== 0;
      input.value = isLegacy ? "" : String(numbers[i]);
      [...input.options].slice(1).forEach((option) => { option.disabled = Number(option.value) > expected(limit, p); });
      document.querySelector(`#day-cost-${i}`).textContent = isLegacy ? `旧预算 ${money(state.plan[i])} · 重选天数更新` : money(state.plan[i]);
    } else {
      input.max = limit / 100;
    }
    document.querySelector(`#exposure-${i}`).innerHTML = `<span>${number(numbers[i])} <small>${metric.unit}</small></span>`;
  });
  renderAppliedCreative();
  renderPlanComparison(numbers, baseline);
}

function budgetMessage(message, warning = false) {
  const el = document.querySelector("#budget-message");
  el.textContent = message;
  el.classList.toggle("warn", warning);
}

function replaceBudgetPlan(plan) {
  state.plan = plan;
  save({ plan });
  document.querySelectorAll("input[data-budget]").forEach((input) => {
    input.value = plan[Number(input.dataset.budget)] / 100;
  });
  progressRendering();
  renderPreview({ fromBudget: true });
}

function editBudget(input) {
  const i = Number(input.dataset.budget);
  if (state.selected !== i) {
    state.selected = i;
    renderPreview();
  }
  const limit = totalBudget - allocatedBudget(state.plan) + state.plan[i];
  const placement = placements[i];
  const dailyCost = placement.cpt ? placement.cpt * 100 : 0;
  const value = dailyCost ? Number(input.value) : input.valueAsNumber;
  const cents = Number.isFinite(value) ? Math.round(value * (dailyCost || 100)) : 0;
  const max = dailyCost ? Math.floor(limit / dailyCost) * dailyCost : limit;
  const amount = Math.min(max, Math.max(0, cents));
  if (state.plan[i] !== amount) budgetBeforeClear = null;
  state.plan[i] = amount;
  if (cents > limit) {
    if (!dailyCost) input.value = state.plan[i] / 100;
    budgetMessage(`超出可用额度，已将本行调至 ${money(state.plan[i])}。`, true);
  } else if (cents < 0) {
    input.value = "0";
    budgetMessage("预算按 0 元计入。", true);
  } else {
    budgetMessage("选择资源位和素材预览，按对应口径推演。");
  }
  save({ plan: state.plan, selected: state.selected });
  progressRendering();
  clearTimeout(previewTimer);
  if (previewState.paid !== hasPlacementBudget(i)) {
    previewTimer = setTimeout(() => renderPreview({ fromBudget: true }), previewEditDelay);
  }
}

function hasPlacementBudget(index) {
  const minimum = placements[index].cpt ? placements[index].cpt * 100 : 1;
  return state.plan[index] >= minimum;
}

function selectPlacement(index) {
  if (!placementOrder.includes(index)) return;
  if (state.selected === index) {
    locatePreviewSlot(document.querySelector("#phone-screen"));
    return;
  }
  state.selected = index;
  save({ selected: state.selected });
  progressRendering();
  renderPreview();
}

function locatePreviewSlot(screen) {
  const slot = screen.querySelector(".preview-placement");
  if (!slot) return;
  const scroller = slot.closest(".phone-scroll");
  const viewport = scroller.getBoundingClientRect();
  const placement = slot.getBoundingClientRect();
  if (placement.top >= viewport.top && placement.bottom <= viewport.bottom) return;
  const gap = Math.max(8, (viewport.height - placement.height) / 2);
  scroller.scrollTop += placement.top - viewport.top - gap;
}

function renderPreview({ fromBudget = false, showCreative } = {}) {
  clearTimeout(previewTimer);
  const i = state.selected;
  const p = placements[i];
  const paid = hasPlacementBudget(i);
  const isDraft = Boolean(creativeDraft);
  const material = creativeDraft?.material ?? state.materials[i];
  const creative = placementCreatives(i)[material];
  const contexts = previewContexts[i];
  const context = previewContextChoices[i] ?? contexts?.options[0][0];
  const scene = i === purchasePlacementIndex ? context : p.scene;
  const item = scene === "nd" ? context : "gray";
  const previous = previewState;
  const sample = !paid && (isDraft || (showCreative ?? (previous?.index === i && previous.sample && !fromBudget)));
  if (previous?.index === i && previous.paid === paid && previous.context === context && previous.material === material &&
      previous.sample === sample && previous.isDraft === isDraft) return;
  previewState = { index: i, paid, context, material, sample, isDraft };
  const contextOptions = document.querySelector("#preview-context-options");
  contextOptions.hidden = !contexts;
  if (contexts) {
    contextOptions.setAttribute("aria-label", contexts.label);
    if (previous?.index !== i) contextOptions.innerHTML = contexts.options.map(([key, label]) =>
      `<button type="button" data-action="select-preview-context" data-context="${key}">${label}</button>`).join("");
    contextOptions.querySelectorAll("button").forEach((button) => {
      button.setAttribute("aria-pressed", button.dataset.context === context);
    });
  }
  const screen = document.querySelector("#phone-screen");
  const sceneLabel = document.querySelector("#scene-label");
  const indicator = document.querySelector("#preview-indicator");
  sceneLabel.textContent = sceneNames[scene];
  indicator.classList.toggle("live", paid && !isDraft);
  const previewLabel = isDraft ? "素材试看" : paid ? "模拟已投放" : sample ? "素材预览" : "待分配预算";
  indicator.innerHTML = `<span class="status-dot"></span>${previewLabel}${paid || sample ? ` · ${creative.title}` : ""}`;
  renderPhone(screen, sceneContent(scene, { paid: paid || sample, query: placementQuery(scene), item, preview: i,
    orderLines: previewOrderLines, creative }), scene, creative);
  screen.querySelectorAll("button, input").forEach((el) => { el.disabled = true; });
  const slot = screen.querySelector("[data-preview-slot]");
  if (!slot) return;
  const frame = document.createElement("div");
  frame.className = "preview-placement";
  frame.dataset.index = i;
  frame.classList.toggle("is-live", paid || sample);
  frame.classList.toggle("just-placed", fromBudget && paid && previous?.index === i && !previous.paid);
  frame.innerHTML = `<span class="preview-slot-label"><span class="ad-tag-number">${placementNumber(i)}</span>
    ${previewLabel}</span>`;
  slot.before(frame);
  frame.append(slot);
  locatePreviewSlot(screen);
}

function renderCreativeChoices() {
  const picker = document.querySelector("#creative-dialog");
  const options = placementCreatives(state.selected);
  picker.querySelectorAll('[data-action="preview-creative"]').forEach((button) => {
    const index = Number(button.dataset.index);
    button.querySelector("img").src = creativeThumbnail(state.selected, options[index]);
    button.setAttribute("aria-pressed", index === creativeDraft.material);
  });
  picker.querySelector('[data-action="apply-creative"]').disabled = creativeDraft.material === state.materials[state.selected];
}

function openCreativePicker() {
  if (creativeDraft) return;
  const picker = document.querySelector("#creative-dialog");
  const selected = state.selected;
  creativeDraft = { material: state.materials[selected], sample: Boolean(previewState.sample) };
  picker.querySelector("#creative-dialog-placement").textContent = `${placementNumber(selected)} · ${placements[selected].title}`;
  picker.querySelector(".creative-grid").innerHTML = placementCreatives(selected).map((creative, index) => `<button type="button"
    class="creative-option" data-action="preview-creative" data-index="${index}"${creative.portrait ? " data-portrait" : ""}>
    <img alt="">
    <span class="creative-option-copy"><small>${creative.format}</small><strong>${creative.title}</strong><span>${creative.copy}</span></span>
    <span class="creative-check" aria-hidden="true">${icon("check")}</span>
  </button>`).join("");
  renderCreativeChoices();
  picker.querySelector("#creative-preview-host").append(document.querySelector("#merchant-preview"));
  picker.showModal();
  renderPreview();
  picker.querySelector('[aria-pressed="true"].creative-option').focus({ preventScroll: true });
}

function finishCreativePicker(apply = false) {
  if (!creativeDraft) return;
  const picker = document.querySelector("#creative-dialog");
  const { material, sample } = creativeDraft;
  creativeDraft = undefined;
  if (apply) {
    state.materials[state.selected] = material;
    save({ alignedMaterials: true, materials: state.materials, baselineMaterials: state.baselineMaterials });
    progressRendering();
  }
  picker.close();
  document.querySelector(".merchant-grid").append(document.querySelector("#merchant-preview"));
  renderPreview({ showCreative: apply || sample });
  document.querySelector('[data-action="open-creative-picker"]').focus({ preventScroll: true });
}

function flipCard() {
  const card = document.querySelector(".knowledge-flip");
  if (!card) return;
  state.flipped = !state.flipped;
  card.classList.toggle("flipped", state.flipped);
  const active = card.querySelector(state.flipped ? ".back" : ".front");
  const hidden = card.querySelector(state.flipped ? ".front" : ".back");
  active.inert = false;
  active.removeAttribute("aria-hidden");
  active.querySelector('[data-action="flip"]').focus({ preventScroll: true });
  hidden.inert = true;
  hidden.setAttribute("aria-hidden", "true");
}

function renderRoute({ arrival } = {}) {
  clearTimeout(toastTimer);
  clearTimeout(previewTimer);
  clearTimeout(completionTimer);
  completionTimer = null;
  toast.classList.remove("shown");
  toast.textContent = "";
  stopObserving();
  const nextRoute = location.hash === "#merchant" ? "merchant" : location.hash === "#lab" ? "consumer" : "home";
  const returning = route === "consumer" && nextRoute === "home";
  if (route === "consumer" && !restoreShoppingScene() && !app.classList.contains("is-arriving")) {
    state.consumerScroll = sceneSnapshot().scroll;
  }
  route = nextRoute;
  app.classList.remove("is-arriving");
  app.inert = false;
  previewState = undefined;
  creativeDraft = undefined;
  document.title = route === "home" ? "看见广告 · AdLens" : "淘宝广告资源位实验室 · AdLens";
  if (route === "consumer") {
    app.innerHTML = consumerPage();
    document.querySelector("#resource-overview").addEventListener("cancel", (event) => {
      event.preventDefault();
      closeOverview();
    });
    const startShopping = () => {
      app.inert = false;
      app.classList.remove("is-arriving");
      if (arrival && state.scene !== "splash") {
        shoppingResume = { scene: state.scene, consumerScroll: state.consumerScroll };
        state.scene = "splash";
      }
      phonePage({ scroll: shoppingResume ? 0 : state.consumerScroll, focusTitle: Boolean(arrival) });
      queueCompletion(0);
    };
    if (arrival) document.querySelector(".consumer-phone .phone-shell").replaceWith(arrival.phone);
    if (arrival && !reducedMotion.matches) {
      window.scrollTo(0, 0);
      const { phone, start } = arrival;
      app.classList.add("is-arriving");
      app.inert = true;
      moveShoppingPhone(phone, start, phoneArrivalMotion).then(() => {
        if (phone.isConnected) startShopping();
      });
    } else startShopping();
  } else if (route === "merchant") {
    app.innerHTML = merchantPage();
    document.querySelector("#creative-dialog").addEventListener("cancel", (event) => {
      event.preventDefault();
      finishCreativePicker();
    });
    progressRendering();
    renderPreview();
  } else {
    app.innerHTML = home();
    if (returning) app.querySelector(".platform.available").focus({ preventScroll: true });
  }
  window.scrollTo(0, 0);
}

const actions = {
  course: () => dialog.showModal(),
  "close-course": () => dialog.close(),
  "close-shopping-intro": (button) => button.closest(".shopping-intro").close(),
  "skip-shopping-reveal": (button) => finishShoppingReveal(button.closest(".shopping-intro")),
  "accept-shopping-task": acceptShoppingTask,
  "skip-opening": () => {
    if (restoreShoppingScene()) phonePage({ scroll: state.consumerScroll, focusTitle: true });
    else openHome();
  },
  "open-home": openHome,
  "phone-back": () => backScene(),
  "search-category": () => doSearch("通勤鞋"),
  "search-brand": () => doSearch("云步"),
  "open-store": () => goScene("store"),
  "open-nd": (target) => goScene("nd", { item: target.dataset.product }),
  "open-live": () => goScene("live"),
  "open-live-room": (target) => goScene("live-room", { liveProduct: target.dataset.product, liveShelf: false }),
  "live-shelf": () => {
    state.liveShelf = !state.liveShelf;
    phonePage({ scroll: sceneSnapshot().scroll });
    document.querySelector('[data-action="live-shelf"]').focus({ preventScroll: true });
  },
  "open-picture": () => goScene("picture"),
  "choose-picture": (target) =>
    setPicturePreview(target.dataset.product, '.picture-samples button[aria-pressed="true"]'),
  "cycle-picture": () => {
    const next = (pictureSamples.indexOf(state.picture) + 1) % pictureSamples.length;
    setPicturePreview(pictureSamples[next], '[data-action="cycle-picture"]');
  },
  "run-picture": () => goScene("picture-results", { pictureFilter: "全部" }),
  "picture-filter": (target) => {
    state.pictureFilter = target.dataset.filter;
    phonePage();
    document.querySelector('[data-action="picture-filter"][aria-pressed="true"]').focus({ preventScroll: true });
  },
  "open-cart": () => goScene("cart", { cartReview: false }),
  "open-orders": () => goScene("orders"),
  "open-incoming": () => goScene("incoming"),
  "continue-shopping": () => {
    state.addedToCart = false;
    document.querySelector(".cart-added")?.remove();
    document.querySelector("#phone-screen .phone-scroll").focus({ preventScroll: true });
  },
  "select-product": (target) => goScene("detail", { item: target.dataset.product, color: "", size: "", quantity: 1, galleryFrame: 0 }),
  "detail-gallery": (target) => {
    const gallery = document.querySelector(".detail-gallery");
    const next = state.galleryFrame + Number(target.dataset.step);
    gallery.scrollTo({ left: next * gallery.clientWidth, behavior: reducedMotion.matches ? "auto" : "smooth" });
  },
  "open-options": (target) => goScene("options", { item: target.dataset.product ?? state.item, purchaseIntent: target.dataset.intent, color: "", size: "", quantity: 1 }),
  "pick-style": (target) => {
    if (state.item === target.dataset.product) return;
    Object.assign(state, { item: target.dataset.product, color: "", size: "", quantity: 1 });
    phonePage({ scroll: sceneSnapshot().scroll });
    document.querySelector('.variant-grid [data-action="pick-style"][aria-pressed="true"]').focus({ preventScroll: true });
  },
  "pick-variant": (target) => {
    state[target.dataset.field] = target.dataset.value;
    target.parentElement.querySelectorAll("button").forEach((button) => button.setAttribute("aria-pressed", button === target));
    const ready = Boolean(state.color && state.size);
    document.querySelector("#confirm-variant").disabled = !ready;
    document.querySelector("#variant-hint").textContent = [state.color, state.size].filter(Boolean).join(" · ") || "请选择颜色和规格";
  },
  "change-quantity": (target) => {
    state.quantity = Math.min(99, Math.max(1, state.quantity + Number(target.dataset.step)));
    document.querySelector("#sku-quantity").textContent = state.quantity;
    document.querySelector('[data-step="-1"]').disabled = state.quantity === 1;
    document.querySelector('[data-step="1"]').disabled = state.quantity === 99;
  },
  "confirm-variant": () => {
    if (!state.color || !state.size) return;
    const { item, color, size, quantity } = state;
    if (state.purchaseIntent === "buy") {
      goScene("order", { orderLines: [{ item, color, size, quantity }] });
      return;
    }
    const existing = state.cart.findIndex((line) => line.item === item && line.color === color && line.size === size);
    if (existing >= 0) state.cart[existing].quantity = Math.min(99, state.cart[existing].quantity + quantity);
    state.cartSelection.add(existing < 0 ? state.cart.push({ item, color, size, quantity }) - 1 : existing);
    backScene(true);
    document.querySelector(".cart-added .phone-primary")?.focus({ preventScroll: true });
  },
  "choose-cart": (target) => {
    const index = Number(target.dataset.index);
    if (!state.cartSelection.delete(index)) state.cartSelection.add(index);
    phonePage({ scroll: sceneSnapshot().scroll });
    document.querySelector(`.cart-choice[data-index="${index}"]`).focus({ preventScroll: true });
  },
  "choose-all-cart": () => {
    state.cartSelection = state.cartSelection.size === state.cart.length ? new Set() : new Set(state.cart.keys());
    phonePage({ scroll: sceneSnapshot().scroll });
    document.querySelector(".cart-select-all").focus({ preventScroll: true });
  },
  "cart-checkout": () => {
    const orderLines = selectedCartLines();
    if (orderLines.length) goScene("order", { orderLines, purchaseIntent: "checkout" });
  },
  "submit-order": () => {
    if (state.scene !== "order" || !state.orderLines?.length) return;
    if (state.purchaseIntent === "checkout") {
      const purchased = new Set(state.orderLines.map((line) => line.cartIndex));
      state.cart = state.cart.filter((_, index) => !purchased.has(index));
      state.cartSelection.clear();
    }
    const order = restoreOrder({ lines: state.orderLines });
    state.orders.unshift(order);
    save({ lastOrder: order, orders: state.orders });
    goScene("success", { keepPrevious: false, orderLines: order.lines });
  },
  "browse-feed": () => {
    scrollToPhoneSection("#home-feed");
  },
  "browse-brand": () => scrollToPhoneSection("#brand-results"),
  filter: (target) => {
    const snapshot = sceneSnapshot();
    state.filter = target.dataset.filter;
    phonePage(snapshot);
    document.querySelector(`[data-filter="${state.filter}"]`)?.focus({ preventScroll: true });
  },
  "locate-knowledge": (target) => {
    const index = Number(target.dataset.index);
    if (!state.found.has(index)) return;
    if (index !== state.active) setCurrentPlacement(index);
    const card = document.querySelector(".knowledge");
    card.querySelector(".knowledge-face:not([inert]) h3").focus({ preventScroll: true });
    card.scrollIntoView({ block: "nearest", behavior: reducedMotion.matches ? "auto" : "smooth" });
  },
  "open-overview": () => openOverview({ fromDock: true }),
  "close-overview": () => closeOverview(),
  "show-placement": (target) => {
    const i = Number(target.dataset.index);
    if (!state.found.has(i)) return;
    const recentOrder = state.orders[0];
    const scene = i === purchasePlacementIndex && (state.lastPurchaseScene === "cart" || !recentOrder)
      ? "cart" : placements[i].scene;
    const fromOverview = Boolean(target.closest("#resource-overview"));
    if (fromOverview) closeOverview({ jump: true });
    goScene(scene, { reveal: i, query: placementQuery(scene), filter: "综合",
      ...(scene === "cart" ? { cartReview: true } : {}),
      ...(scene === "success" && recentOrder ? { orderLines: recentOrder.lines } : {}) });
    if (fromOverview) {
      const scroller = document.querySelector("#phone-screen .phone-scroll");
      scroller.tabIndex = 0;
      scroller.focus({ preventScroll: true });
    } else if (target.isConnected) target.focus({ preventScroll: true });
    else document.querySelector(`[data-action="show-placement"][data-index="${i}"]`)?.focus({ preventScroll: true });
    document.querySelector(".consumer-phone .phone-shell").scrollIntoView({ block: "nearest", behavior: reducedMotion.matches ? "auto" : "smooth" });
  },
  "show-hint": showHint,
  "follow-hint": (target) => {
    if (target.dataset.index === "") return;
    const index = Number(target.dataset.index);
    if (index === 7) {
      openHome();
    } else if (index === purchasePlacementIndex) {
      if (state.orders.length) goScene("success", { orderLines: state.orders[0].lines });
      else if (state.cart.length) goScene("cart", { cartReview: false });
    } else {
      const { scene } = explorationHints[index];
      goScene(scene, { query: placementQuery(scene), filter: "综合" });
    }
    document.querySelector(".consumer-phone .phone-shell").scrollIntoView({ block: "nearest" });
  },
  "restart-exploration": () => {
    clearTimeout(completionTimer);
    completionTimer = null;
    state.completionPending = false;
    shoppingResume = null;
    state.found.clear();
    state.purchaseScenesSeen.clear();
    state.stack = [];
    Object.assign(state, { scene: "splash", consumerScroll: 0, query: "", filter: "综合", item: "cloud", color: "", size: "",
      quantity: 1, galleryFrame: 0, purchaseIntent: "buy", cart: [], cartSelection: new Set(), cartReview: false, orderLines: null,
      orders: [], lastPurchaseScene: null, addedToCart: false, active: null, flipped: false });
    save({ found: [], completionPending: false, lastOrder: null, orders: [], purchaseScenes: [], lastPurchaseScene: null });
    dismissHint();
    phonePage();
    document.querySelector(".splash-skip").focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: reducedMotion.matches ? "auto" : "smooth" });
  },
  flip: () => flipCard(),
  "try-placement": () => {
    if (state.active === null) return;
    state.selected = state.active;
    save({ selected: state.selected });
    location.hash = "#merchant";
  },
  "select-placement": (target) => selectPlacement(Number(target.dataset.index)),
  "open-creative-picker": openCreativePicker,
  "preview-creative": (target) => {
    creativeDraft.material = Number(target.dataset.index);
    renderCreativeChoices();
    renderPreview();
  },
  "cancel-creative-picker": () => finishCreativePicker(),
  "apply-creative": () => finishCreativePicker(true),
  "select-preview-context": (target) => {
    previewContextChoices[state.selected] = target.dataset.context;
    renderAppliedCreative();
    if (creativeDraft) renderCreativeChoices();
    renderPreview();
  },
  "view-preview": () => {
    const preview = document.querySelector("#merchant-preview");
    locatePreviewSlot(preview.querySelector("#phone-screen"));
    preview.focus({ preventScroll: true });
    preview.scrollIntoView({ block: "start", behavior: reducedMotion.matches ? "auto" : "smooth" });
  },
  "clear-current-budget": () => {
    if (!allocatedBudget(state.plan)) return;
    budgetBeforeClear = state.plan;
    replaceBudgetPlan(state.plan.map((amount, index) => placements[index] ? 0 : amount));
    budgetMessage("已清零当前预算。");
    document.querySelector('[data-action="undo-budget-clear"]').focus({ preventScroll: true });
  },
  "undo-budget-clear": () => {
    if (!budgetBeforeClear) return;
    const plan = budgetBeforeClear;
    budgetBeforeClear = null;
    replaceBudgetPlan(plan);
    budgetMessage("已恢复清零前的预算。");
    document.querySelector('[data-action="clear-current-budget"]').focus({ preventScroll: true });
  },
  "save-baseline": () => {
    state.baseline = [...state.plan];
    state.baselineMaterials = [...state.materials];
    state.compareMetric = "budget";
    save({ alignedMaterials: true, materials: state.materials, baseline: state.baseline, baselineMaterials: state.baselineMaterials });
    progressRendering();
    const comparison = document.querySelector("#plan-comparison");
    comparison.open = true;
    comparison.querySelector(".compare-summaries").scrollIntoView({ block: "nearest", behavior: reducedMotion.matches ? "auto" : "smooth" });
    notify("已保存对照方案");
  },
  "compare-metric": (target) => {
    state.compareMetric = target.dataset.metric;
    progressRendering();
  },
  "clear-baseline": () => {
    state.baseline = null;
    state.baselineMaterials = null;
    save({ baseline: null, baselineMaterials: null });
    progressRendering();
    document.querySelector("#baseline-button")?.focus({ preventScroll: true });
    notify("已清除对照方案");
  }
};

document.addEventListener("click", (event) => {
  const platform = event.target.closest('.platform.available[href="#lab"]');
  if (platform && !event.defaultPrevented && event.button === 0 &&
      !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
    event.preventDefault();
    showShoppingIntro(platform);
    return;
  }
  const target = event.target.closest("[data-action]");
  if (target) {
    const ad = route === "consumer" && target.closest("[data-ad]");
    if (ad && needsExposure(Number(ad.dataset.ad))) setCurrentPlacement(Number(ad.dataset.ad));
    actions[target.dataset.action]?.(target);
    return;
  }
  const row = event.target.closest("[data-budget-row]");
  if (row) {
    const index = Number(row.dataset.budgetRow);
    if (index !== state.selected || !event.target.closest(".budget-input")) selectPlacement(index);
  }
  if (event.target === dialog) dialog.close();
});
app.addEventListener("pointermove", (event) => {
  if (event.pointerType === "touch" || reducedMotion.matches) return;
  const platform = event.target.closest("[data-platform-light]");
  if (!platform) return;
  const { left, top } = platform.getBoundingClientRect();
  platform.style.setProperty("--light-x", `${event.clientX - left}px`);
  platform.style.setProperty("--light-y", `${event.clientY - top}px`);
});
document.addEventListener("input", (event) => {
  if (event.target.matches("[data-budget]")) editBudget(event.target);
});
document.addEventListener("focusout", (event) => {
  if (event.target.matches("input[data-budget]")) event.target.value = state.plan[Number(event.target.dataset.budget)] / 100;
});
document.addEventListener("submit", (event) => {
  if (event.target.id === "phone-search") {
    event.preventDefault();
    doSearch(event.target.elements.query.value);
  }
});
document.addEventListener("scroll", (event) => {
  const scroller = event.target;
  if (!(scroller instanceof HTMLElement)) return;
  if (scroller.matches(".detail-gallery")) syncGallery(scroller);
  else syncNdHeading(scroller);
}, true);

let openingSwipeStart = null;
document.addEventListener("pointerdown", (event) => {
  openingSwipeStart = route === "consumer" && event.pointerType === "touch" && event.target.closest(".splash-product")
    ? { id: event.pointerId, y: event.clientY, x: event.clientX } : null;
});
document.addEventListener("pointercancel", () => { openingSwipeStart = null; });
document.addEventListener("pointerup", (event) => {
  const start = openingSwipeStart;
  openingSwipeStart = null;
  if (!start || event.pointerId !== start.id || state.scene !== "splash") return;
  if (start.y - event.clientY < 45 || Math.abs(start.x - event.clientX) > 50) return;
  const product = document.querySelector(".splash-product");
  if (product) product.click();
});
window.addEventListener("hashchange", renderRoute);
dialog.querySelector(".dialog-close").innerHTML = icon("close");
dialog.querySelector("#course-budget").textContent =
  `以云步品牌广告主的身份分配 ${number(totalBudget / 100)} 元，比较曝光、点击、观看和投放天数。`;
renderRoute();
