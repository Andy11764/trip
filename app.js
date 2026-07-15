const destinations = [
  ["forbidden-city", "北京故宫", "北京", "北京", "华北", "历史文化,亲子研学,摄影", "0.5-1 天", "春季、秋季", "200-900 元/人", "palace", "中国古代宫廷建筑代表，适合第一次到北京、亲子历史启蒙、摄影和文化深度游。"],
  ["terracotta-army", "西安秦始皇兵马俑", "陕西", "西安", "西北", "历史文化,亲子研学", "0.5-1 天", "3-5 月、9-11 月", "250-800 元/人", "heritage", "世界级历史遗址，适合历史爱好者、亲子研学和西安首次旅行用户。"],
  ["west-lake", "杭州西湖", "浙江", "杭州", "华东", "城市休闲,历史文化,亲子友好", "1-2 天", "春季、秋季", "200-1000 元/人", "lake", "湖泊、人文和城市休闲结合，适合情侣、家庭和周末慢旅行。"],
  ["zhangjiajie", "张家界国家森林公园", "湖南", "张家界", "华中", "自然风光,徒步摄影", "2-4 天", "4-6 月、9-11 月", "800-2200 元/人", "peaks", "石英砂岩峰林地貌极具辨识度，适合自然风光、摄影和轻徒步用户。"],
  ["jiuzhaigou", "九寨沟", "四川", "阿坝", "西南", "自然风光,亲子友好,摄影", "2-3 天", "9-10 月", "1200-3000 元/人", "valley", "彩林、海子、瀑布和雪山组成的经典自然风光目的地。"],
  ["guilin-yangshuo", "桂林漓江与阳朔", "广西", "桂林", "华南", "自然风光,城市休闲,摄影", "2-4 天", "4-6 月、9-11 月", "700-2000 元/人", "river", "山水田园和轻度假结合，适合情侣、家庭、摄影和轻户外用户。"],
  ["huangshan", "黄山", "安徽", "黄山", "华东", "自然风光,徒步摄影", "2-3 天", "春季、秋季、冬季雪景", "800-2200 元/人", "mountain", "以奇松、怪石、云海、日出闻名，适合徒步和山岳摄影。"],
  ["shanghai-bund", "上海外滩与陆家嘴", "上海", "上海", "华东", "城市休闲,摄影,亲子友好", "0.5-1 天", "全年", "150-1200 元/人", "city", "上海最具代表性的城市天际线和黄浦江夜景。"],
  ["sanya", "三亚亚龙湾与蜈支洲岛", "海南", "三亚", "华南", "海岛度假,亲子友好,城市休闲", "3-5 天", "11 月-次年 4 月", "1800-6000 元/人", "beach", "海岛度假和亲水娱乐目的地，适合亲子、情侣和放松型旅行。"],
  ["lijiang", "丽江古城与玉龙雪山", "云南", "丽江", "西南", "历史文化,自然风光,摄影", "3-5 天", "3-5 月、9-11 月", "1200-3500 元/人", "snowtown", "古城、雪山和民族风情组合，适合慢旅行、摄影和云南线路首站。"],
].map(([id, name, province, city, region, themes, days, season, budget, visual, summary]) => ({
  id,
  name,
  province,
  city,
  region,
  themes: themes.split(","),
  days,
  season,
  budget,
  visual,
  summary,
  crowd: days.includes("0.5") ? "节假日高" : "旺季高",
  effort: days.includes("3-5") || id === "huangshan" ? "中高" : "中低",
  photo: "高",
  family: themes.includes("亲子") ? "高" : "中",
}));

const detailMap = {
  "forbidden-city": {
    highlights: ["太和殿、中和殿、保和殿", "珍宝馆与钟表馆", "午门、神武门与角楼机位"],
    time: "3-5 月和 9-11 月体验较好，暑期和国庆需要提前预约并预留排队时间。",
    transport: ["地铁天安门东/天安门西站步行到午门", "建议从午门进、神武门出", "周边停车不便，优先公共交通"],
    routes: ["经典半日：午门 - 三大殿 - 乾清宫 - 御花园 - 神武门", "深度一日：中轴线 + 珍宝馆 + 钟表馆 + 角楼日落"],
    stay: "住前门、王府井、东单一带更方便串联天安门、景山和王府井。",
    food: ["前门小吃", "王府井周边餐厅", "老北京炸酱面、卤煮、铜锅涮肉"],
    tips: ["门票通常需要实名预约", "馆内步行较多，穿舒适鞋", "珍宝馆、钟表馆可能需要单独购票"],
    nearby: ["景山公园", "天安门广场", "国家博物馆"],
  },
  "terracotta-army": {
    highlights: ["一号坑军阵", "二号坑与三号坑", "铜车马展厅"],
    time: "春秋气温舒适，暑期需注意排队和馆内人流。",
    transport: ["从西安市区乘旅游专线或地铁转公交", "也可包车串联华清宫", "建议上午出发避开团队高峰"],
    routes: ["兵马俑半日：一号坑 - 二号坑 - 三号坑 - 文创区", "临潼一日：兵马俑 - 华清宫 - 长恨歌"],
    stay: "住钟楼、小寨或大雁塔附近，晚上餐饮和交通更方便。",
    food: ["肉夹馍", "羊肉泡馍", "凉皮", "biangbiang 面"],
    tips: ["建议请正规讲解或使用讲解器", "馆内不要使用闪光灯", "节假日提前预约"],
    nearby: ["华清宫", "骊山", "大唐不夜城"],
  },
  "west-lake": {
    highlights: ["断桥与白堤", "苏堤春晓", "三潭印月", "灵隐寺与龙井村"],
    time: "春季看花，秋季赏桂，夏季午后炎热可安排室内或茶馆休息。",
    transport: ["杭州东站或萧山机场进入市区", "西湖周边优先步行、骑行和公交", "节假日部分道路限行"],
    routes: ["一日轻松：断桥 - 白堤 - 孤山 - 苏堤 - 雷峰塔", "两日深度：西湖环线 + 灵隐寺 + 龙井村"],
    stay: "住湖滨、武林广场、黄龙或河坊街附近都较方便。",
    food: ["西湖醋鱼", "龙井虾仁", "片儿川", "葱包桧"],
    tips: ["节假日不要开车进核心景区", "游船需关注天气", "灵隐寺建议早到"],
    nearby: ["灵隐寺", "河坊街", "京杭大运河"],
  },
};

function getDetail(item) {
  return (
    detailMap[item.id] || {
      highlights: ["核心景观体验", "代表性拍照点", "当地文化与美食"],
      time: `${item.season}是较推荐的出行时间，节假日请提前确认门票和交通。`,
      transport: [`可先抵达${item.city}，再换乘公共交通、景区专线或网约车。`, "旺季建议预留充足换乘时间。"],
      routes: [`轻松路线：${item.name}核心景区半日到一日游`, `深度路线：${item.name} + 周边景点 ${item.days}`],
      stay: `建议住在${item.city}交通便利区域，方便用餐、换乘和夜间活动。`,
      food: ["当地特色小吃", "城市核心商圈餐饮", "景区周边简餐"],
      tips: ["价格和开放时间以官方实时信息为准", "旺季提前预约住宿和门票", "根据天气准备防晒、雨具或保暖衣物"],
      nearby: ["城市核心景点", "当地博物馆或老街", "周边自然景区"],
    }
  );
}

let state = {
  query: "",
  theme: "",
  region: "",
  days: "",
  favorites: load("tripFavorites", []),
  compare: load("tripCompare", []),
  planner: load("tripPlanner", []),
};

const app = document.querySelector("#app");
window.addEventListener("hashchange", render);
render();

function render() {
  setActiveNav();
  const route = location.hash.replace(/^#/, "") || "/";
  if (route.startsWith("/destinations/")) return renderDetail(route.split("/").pop());
  if (route === "/destinations") return renderList();
  if (route === "/compare") return renderCompare();
  if (route === "/planner") return renderPlanner();
  renderHome();
}

function renderHome() {
  document.title = "中国热门旅行攻略";
  app.innerHTML = `
    <section class="hero">
      <div class="hero-copy">
        <p class="eyebrow">中国 10 大热门目的地攻略库</p>
        <h1>用一页信息判断去哪玩、怎么玩、花多少。</h1>
        <p class="lead">覆盖故宫、西湖、张家界、九寨沟、黄山、三亚等热门景点，按路线、交通、预算、住宿和避坑建议组织内容。</p>
        ${renderToolbar()}
      </div>
      <div class="hero-photo">
        ${renderVisual(destinations[2], true)}
        <div class="hero-badge">先筛选目的地，再进入详情页查看完整攻略。</div>
      </div>
    </section>
    ${renderDestinationSection("热门景点", `共 ${filteredDestinations().length} 个结果。`)}
  `;
  bindFilters();
  bindActions();
}

function renderList() {
  document.title = "目的地列表 - 中国热门旅行攻略";
  app.innerHTML = `
    <div class="section-head"><div><h1>目的地列表</h1><p>按旅行主题、地区和天数筛选攻略。</p></div></div>
    ${renderToolbar()}
    ${renderDestinationSection("全部目的地", `共 ${filteredDestinations().length} 个结果。`)}
  `;
  bindFilters();
  bindActions();
}

function renderToolbar() {
  const themes = unique(destinations.flatMap((item) => item.themes));
  const regions = unique(destinations.map((item) => item.region));
  return `
    <div class="toolbar">
      <input id="searchInput" type="search" placeholder="搜索景点、城市、关键词" value="${escapeHtml(state.query)}" />
      <select id="themeSelect"><option value="">全部主题</option>${themes.map((v) => option(v, state.theme)).join("")}</select>
      <select id="regionSelect"><option value="">全部地区</option>${regions.map((v) => option(v, state.region)).join("")}</select>
      <select id="daysSelect"><option value="">全部天数</option>${["1", "2", "3", "5"].map((v) => option(v, state.days, v === "1" ? "1 天内" : `${v} 天左右`)).join("")}</select>
    </div>
  `;
}

function renderDestinationSection(title, desc) {
  const items = filteredDestinations();
  return `
    <section>
      <div class="section-head">
        <div><h2>${title}</h2><p>${desc}</p></div>
        <a class="btn" href="#/compare">查看对比</a>
      </div>
      ${items.length ? `<div class="grid">${items.map(renderCard).join("")}</div>` : `<div class="empty">没有找到匹配的目的地，请调整筛选条件。</div>`}
    </section>
  `;
}

function renderCard(item) {
  return `
    <article class="destination-card">
      ${renderVisual(item, false, "destination-photo")}
      <div class="card-body">
        <div><h3>${item.name}</h3><p>${item.city} · ${item.region}</p></div>
        <ul class="meta">
          <li class="pill strong">${item.days}</li>
          <li class="pill">${item.season}</li>
          <li class="pill">${item.budget}</li>
        </ul>
        <p>${item.summary}</p>
        <div class="card-actions">
          <a class="btn primary" href="#/destinations/${item.id}">查看攻略</a>
          <button class="btn" data-favorite="${item.id}">${state.favorites.includes(item.id) ? "取消收藏" : "收藏"}</button>
          <button class="btn warning" data-compare="${item.id}">${state.compare.includes(item.id) ? "移出对比" : "加入对比"}</button>
        </div>
      </div>
    </article>
  `;
}

function renderDetail(id) {
  const item = destinations.find((entry) => entry.id === id);
  if (!item) {
    app.innerHTML = `<div class="empty">未找到目的地。<a href="#/">返回首页</a></div>`;
    return;
  }
  const detail = getDetail(item);
  document.title = `${item.name}旅游攻略：路线、交通、预算与避坑指南`;
  app.innerHTML = `
    <div class="detail-layout">
      <article class="detail-main">
        <div class="detail-cover">${renderVisual(item, true)}</div>
        <div class="detail-content">
          <p class="eyebrow">${item.city} · ${item.region}</p>
          <h1>${item.name}旅游攻略</h1>
          <p class="lead">${item.summary}</p>
          <div class="stats">
            <div class="stat"><small>推荐天数</small><strong>${item.days}</strong></div>
            <div class="stat"><small>最佳时间</small><strong>${item.season}</strong></div>
            <div class="stat"><small>预算参考</small><strong>${item.budget}</strong></div>
            <div class="stat"><small>体力消耗</small><strong>${item.effort}</strong></div>
          </div>
          <div class="detail-actions">
            <button class="btn" data-favorite="${item.id}">${state.favorites.includes(item.id) ? "取消收藏" : "收藏景点"}</button>
            <button class="btn warning" data-compare="${item.id}">${state.compare.includes(item.id) ? "移出对比" : "加入对比"}</button>
            <button class="btn primary" data-plan="${item.id}">加入行程草稿</button>
          </div>
          ${detailSection("overview", "核心亮点", detail.highlights)}
          ${detailText("time", "最佳旅行时间", detail.time)}
          ${detailSection("transport", "交通方式", detail.transport)}
          ${detailSection("routes", "推荐路线", detail.routes)}
          ${detailText("stay", "住宿建议", detail.stay)}
          ${detailSection("food", "美食推荐", detail.food)}
          ${detailSection("tips", "注意事项", detail.tips)}
          ${detailSection("nearby", "周边顺路游", detail.nearby)}
        </div>
      </article>
      <aside class="side-panel">
        <h3>页面目录</h3>
        ${[
          ["overview", "核心亮点"],
          ["time", "最佳时间"],
          ["transport", "交通方式"],
          ["routes", "推荐路线"],
          ["stay", "住宿建议"],
          ["food", "美食推荐"],
          ["tips", "注意事项"],
          ["nearby", "周边顺路游"],
        ].map(([key, label]) => `<button data-scroll="${key}">${label}</button>`).join("")}
      </aside>
    </div>
  `;
  bindActions();
}

function renderCompare() {
  document.title = "景点对比 - 中国热门旅行攻略";
  const selected = state.compare.map((id) => destinations.find((item) => item.id === id)).filter(Boolean);
  app.innerHTML = `
    <div class="section-head"><div><h1>景点对比</h1><p>最多选择 3 个目的地，对比季节、预算、体力和亲子友好度。</p></div><a class="btn primary" href="#/">继续选择</a></div>
    ${selected.length ? renderCompareTable(selected) : `<div class="empty">还没有加入对比的景点。请回到首页选择 2-3 个目的地。</div>`}
  `;
  bindActions();
}

function renderCompareTable(items) {
  const rows = [
    ["所在地区", "region"],
    ["推荐天数", "days"],
    ["最佳季节", "season"],
    ["预算参考", "budget"],
    ["拥挤程度", "crowd"],
    ["体力消耗", "effort"],
    ["拍照指数", "photo"],
    ["亲子友好", "family"],
  ];
  return `
    <div class="compare-table-wrap"><table class="compare-table">
      <thead><tr><th>对比项</th>${items.map((item) => `<th>${item.name}<br><button class="btn danger" data-compare="${item.id}">移出</button></th>`).join("")}</tr></thead>
      <tbody>${rows.map(([label, key]) => `<tr><th>${label}</th>${items.map((item) => `<td>${item[key]}</td>`).join("")}</tr>`).join("")}</tbody>
    </table></div>
  `;
}

function renderPlanner() {
  document.title = "行程草稿 - 中国热门旅行攻略";
  app.innerHTML = `
    <div class="section-head"><div><h1>我的行程草稿</h1><p>本页数据保存在浏览器 localStorage，不会上传服务器。</p></div><a class="btn" href="#/">添加更多景点</a></div>
    <div class="planner-layout">
      <section class="planner-panel">
        <h2>新增行程</h2>
        <form class="planner-form" id="plannerForm">
          <select name="destination" required>${destinations.map((item) => `<option value="${item.id}">${item.name}</option>`).join("")}</select>
          <input name="days" placeholder="计划天数，如 3 天" required>
          <input name="budget" placeholder="预算，如 2000 元/人">
          <textarea name="note" rows="4" placeholder="备注：出行时间、同行人、偏好"></textarea>
          <button class="btn primary" type="submit">保存到草稿</button>
        </form>
      </section>
      <section class="planner-panel">
        <h2>草稿列表</h2>
        ${state.planner.length ? state.planner.map(renderTripItem).join("") : `<div class="empty">还没有行程草稿。</div>`}
      </section>
    </div>
  `;
  document.querySelector("#plannerForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    state.planner.push({
      id: String(Date.now()),
      destination: data.get("destination"),
      days: data.get("days"),
      budget: data.get("budget"),
      note: data.get("note"),
    });
    save("tripPlanner", state.planner);
    renderPlanner();
  });
  bindActions();
}

function renderTripItem(item) {
  const destination = destinations.find((entry) => entry.id === item.destination);
  return `
    <div class="trip-item">
      <div><strong>${destination ? destination.name : "未知目的地"}</strong><p>${item.days}${item.budget ? " · " + item.budget : ""}</p>${item.note ? `<p>${escapeHtml(item.note)}</p>` : ""}</div>
      <button class="btn danger" data-remove-plan="${item.id}">删除</button>
    </div>
  `;
}

function renderVisual(item, large = false, extraClass = "") {
  return `
    <div class="visual visual-${item.visual} ${extraClass}" role="img" aria-label="${item.name}旅行景观">
      <span>${item.name}<small>${large ? `${item.city} · ${item.season}` : item.city}</small></span>
    </div>
  `;
}

function detailSection(id, title, items) {
  return `<section id="${id}"><h2>${title}</h2><ul>${items.map((entry) => `<li>${entry}</li>`).join("")}</ul></section>`;
}

function detailText(id, title, text) {
  return `<section id="${id}"><h2>${title}</h2><p>${text}</p></section>`;
}

function bindFilters() {
  const searchInput = document.querySelector("#searchInput");
  if (!searchInput) return;
  searchInput.addEventListener("input", () => {
    state.query = searchInput.value.trim();
    currentListRender();
  });
  document.querySelector("#themeSelect").addEventListener("change", (event) => {
    state.theme = event.target.value;
    currentListRender();
  });
  document.querySelector("#regionSelect").addEventListener("change", (event) => {
    state.region = event.target.value;
    currentListRender();
  });
  document.querySelector("#daysSelect").addEventListener("change", (event) => {
    state.days = event.target.value;
    currentListRender();
  });
}

function bindActions() {
  document.querySelectorAll("[data-favorite]").forEach((button) => {
    button.addEventListener("click", () => {
      toggle(state.favorites, button.dataset.favorite);
      save("tripFavorites", state.favorites);
      render();
    });
  });
  document.querySelectorAll("[data-compare]").forEach((button) => {
    button.addEventListener("click", () => {
      const id = button.dataset.compare;
      if (!state.compare.includes(id) && state.compare.length >= 3) {
        alert("最多选择 3 个景点进行对比。");
        return;
      }
      toggle(state.compare, id);
      save("tripCompare", state.compare);
      render();
    });
  });
  document.querySelectorAll("[data-plan]").forEach((button) => {
    button.addEventListener("click", () => {
      const item = destinations.find((entry) => entry.id === button.dataset.plan);
      state.planner.push({ id: String(Date.now()), destination: item.id, days: item.days, budget: item.budget, note: "从详情页加入，待补充具体日期。" });
      save("tripPlanner", state.planner);
      location.hash = "#/planner";
    });
  });
  document.querySelectorAll("[data-remove-plan]").forEach((button) => {
    button.addEventListener("click", () => {
      state.planner = state.planner.filter((item) => item.id !== button.dataset.removePlan);
      save("tripPlanner", state.planner);
      renderPlanner();
    });
  });
  document.querySelectorAll("[data-scroll]").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelector(`#${button.dataset.scroll}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

function filteredDestinations() {
  const query = state.query.toLowerCase();
  return destinations.filter((item) => {
    const text = [item.name, item.city, item.province, item.region, item.summary, item.themes.join(" ")].join(" ").toLowerCase();
    return (!query || text.includes(query)) && (!state.theme || item.themes.includes(state.theme)) && (!state.region || item.region === state.region) && (!state.days || item.days.includes(state.days));
  });
}

function currentListRender() {
  (location.hash.replace(/^#/, "") === "/destinations" ? renderList : renderHome)();
}

function setActiveNav() {
  const route = location.hash.replace(/^#/, "") || "/";
  document.querySelectorAll(".top-nav a").forEach((link) => {
    const target = link.getAttribute("href").replace(/^#/, "");
    link.classList.toggle("active", target === "/" ? route === "/" : route.startsWith(target));
  });
}

function option(value, selected, label = value) {
  return `<option value="${value}" ${value === selected ? "selected" : ""}>${label}</option>`;
}

function toggle(list, value) {
  const index = list.indexOf(value);
  index >= 0 ? list.splice(index, 1) : list.push(value);
}

function unique(values) {
  return [...new Set(values)];
}

function load(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback;
  } catch {
    return fallback;
  }
}

function save(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
