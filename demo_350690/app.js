/**
 * 汽车用车场景智能体融合页 Demo
 * 纯原生 JS，无依赖。推荐通过 `python3 -m http.server` 启动本地服务预览。
 *
 * 数据加载策略：
 *   1. 优先使用 answers-inline.js —— file:// 直接打开也能预览完整数据
 *   2. 再尝试 fetch('./mock/answers.json') —— 本地 server / 线上部署时可用
 *   3. 都失败时兜底用内联 2 条 flagship 手作示例
 */

// ============ 兜底：file:// 下 fetch 失败时的内联数据 ============
const INLINE_FALLBACK = {
  answers: {
    "别克威朗暖风开关在哪里图解": {
      query: "别克威朗暖风开关在哪里图解",
      title: "别克威朗暖风开关在哪？空调面板温度旋钮",
      tldr: "威朗暖风开关就是<strong>空调控制面板上的温度旋钮</strong>——顺时针转到红色区就是暖风，逆时针到蓝色是冷风。开暖风时记得关掉 A/C，靠发动机冷却液加热，省油。",
      sections: [
        {
          heading: "核心位置：温度调节旋钮",
          body: "中控下方空调面板上，<strong>顺时针转到红色区域 = 开暖风</strong>，逆时针到蓝色 = 冷风。整个暖风控制就靠这个旋钮。",
          image: {
            url: "https://youjia-image.cdn.bcebos.com/modelImage/1d9d83beafd6f9b56eefc3732220badc/166676819721558dfeaf.JPG",
            alt: "汽车空调控制面板温度调节旋钮",
            caption: "空调面板温度旋钮（红-热 / 蓝-冷）"
          }
        },
        {
          heading: "关键一步：关掉 A/C",
          body: "暖风靠<strong>发动机冷却液</strong>加热，不需要压缩机工作。按一下 A/C 按钮让指示灯熄灭，能省油。",
          image: {
            url: "https://youjia-image.cdn.bcebos.com/modelImage/be88d11c19062c10fe069635f807d3ca/166685195478248dfeaf.JPG",
            alt: "汽车A/C开关",
            caption: "A/C 指示灯灭 = 压缩机停止"
          },
          tips: "⚠️ 开 A/C 吹暖风不会更热，只会增加油耗"
        },
        {
          heading: "等水温：冷车别急着开",
          body: "刚启动时水温还没上来，吹出来是冷风。<strong>等水温表指针到中间</strong>（大约 3-5 分钟）再开暖风，效果才好。",
          image: {
            url: "https://youjia-image.cdn.bcebos.com/modelImage/1d9d83beafd6f9b56eefc3732220badc/16667681774335db3728.JPG",
            alt: "汽车水温表",
            caption: "水温表到中间位置再开暖风"
          }
        },
        {
          heading: "搭配按钮：除雾更实用",
          body: "冬天玻璃起雾别慌：<strong>前挡起雾按前挡除雾键，后窗起雾按后窗加热键</strong>，几秒搞定。",
          image: {
            url: "https://youjia-image.cdn.bcebos.com/modelImage/2af13b74a3c1e4f79ff3747c3da59f99/16703091126852276c0d.jpg",
            alt: "汽车前挡除雾按钮",
            caption: "前挡除雾按钮通常标有扇形+箭头图案"
          }
        }
      ],
      chips: ["暖风不热是什么原因", "开暖风费油还是省油", "后窗加热可以一直开着吗"]
    },
    "比亚迪电瓶没电了车发动不了怎么办": {
      query: "比亚迪电瓶没电了车发动不了怎么办",
      title: "比亚迪电瓶没电发动不了？3招应急",
      tldr: "优先用<strong>搭电线搭电</strong>或<strong>应急启动电源</strong>，手动挡还能推车启动（自动挡千万别试）。比亚迪官方 400 提供免费搭电救援。",
      sections: [
        {
          heading: "方法一：搭电启动（最推荐）",
          body: "正确顺序：<strong>红线接两车正极 → 黑线接救援车负极 + 被救车金属车身（如接地螺丝）</strong>。救援车怠速 5-10 分钟再尝试点火。拆线时先拆负极再拆正极。",
          image: {
            url: "https://imgservice2.suning.cn/uimg1/b2c/image/EOo-kHy7hAVjGJTXzN8I6Q.jpg",
            alt: "汽车搭电线",
            caption: "红正黑负，顺序反了会打火花"
          },
          tips: "⚠️ 黑线别直接接被救车负极，要接发动机舱金属件防爆炸"
        },
        {
          heading: "方法二：应急启动电源（搭电宝）",
          body: "车上备一个<strong>搭电宝</strong>最省事，正负极夹到电瓶上就能启动，独自出行特别实用。平时充满电放后备箱备用。",
          image: {
            url: "https://pic.rmb.bdstatic.com/bjh/other/2578df656b139941e87ada379816ec59.png?for=bg",
            alt: "汽车应急启动电源",
            caption: "锂电池搭电宝，手机大小可揣兜"
          }
        },
        {
          heading: "方法三：推车启动（仅手动挡）",
          body: "挂 1 挡踩离合，让人帮忙推到 <strong>5-10km/h</strong>，松离合同时轻踩油门即可点燃。<strong>自动挡绝对不要推！</strong>会直接损坏变速箱。",
          image: {
            url: "https://t11.baidu.com/it/u=3023675944,255166550&fm=30&app=106&f=JPEG?w=500&h=666&s=E7721FC7C6621EBE1D34048A0300A093",
            alt: "比亚迪汽车电瓶",
            caption: "铅酸电瓶一般 3-5 年就该换"
          }
        },
        {
          heading: "启动成功后的检查",
          body: "经常亏电要查充电系统和电路；长期不开车建议<strong>每 1-2 周启动一次</strong>或断开电瓶负极；<strong>新能源车保持动力电池 ≥30% 电量</strong>避免深度亏电。",
          image: {
            url: "https://img2.baidu.com/it/u=1202181366,4131791978&fm=253&fmt=auto&app=138&f=JPEG?w=936&h=500",
            alt: "新能源车动力电池",
            caption: "新能源车还需关注动力电池电量"
          },
          tips: "📞 比亚迪官方 400 客服提供免费搭电救援"
        }
      ],
      chips: ["电瓶亏电多久需要更换", "新能源车小电瓶也会没电吗", "搭电宝怎么选"]
    }
  },
  fallback_answer: {
    title: "这个问题我还在学习中",
    tldr: "暂时没找到完全匹配的答案，试试换个说法，或者看看下面的相关方向。",
    sections: [],
    chips: ["换个说法再问一次", "常见用车故障有哪些", "怎么判断要不要去修理厂"]
  }
};

// 运行时填入
let MOCK_DATA = INLINE_FALLBACK;
let HOT_QUERIES = Object.keys(INLINE_FALLBACK.answers);

async function loadMockData() {
  if (window.__MOCK_ANSWERS__ && window.__MOCK_ANSWERS__.answers) {
    MOCK_DATA = {
      answers: window.__MOCK_ANSWERS__.answers || {},
      fallback_answer: window.__MOCK_ANSWERS__.fallback_answer || INLINE_FALLBACK.fallback_answer
    };
    HOT_QUERIES = Object.keys(MOCK_DATA.answers).slice(0, 8);
    console.log(`[mock] 内联数据加载成功: ${Object.keys(MOCK_DATA.answers).length} 条`);
    return;
  }

  try {
    const res = await fetch(`./mock/answers.json?t=${Date.now()}`);
    if (!res.ok) throw new Error("fetch not ok");
    const data = await res.json();
    MOCK_DATA = {
      answers: data.answers || {},
      fallback_answer: data.fallback_answer || INLINE_FALLBACK.fallback_answer
    };
    // 合并手作 flagship 示例（覆盖同名）
    MOCK_DATA.answers = { ...MOCK_DATA.answers, ...INLINE_FALLBACK.answers };
    // 取前 8 条做热门示例
    HOT_QUERIES = Object.keys(MOCK_DATA.answers).slice(0, 8);
    console.log(`[mock] 加载成功: ${Object.keys(MOCK_DATA.answers).length} 条`);
  } catch (e) {
    console.warn("[mock] fetch 失败，使用内联兜底数据（建议用本地 server 预览）", e);
  }
}

// ============ 图片代理：防盗链域名走 images.weserv.nl 公共代理 ============
// 静态部署（BOS / GitHub Pages 等）下无后端，使用公共图片代理服务规避防盗链
const PROXY_DOMAINS = new Set([
  "pics0.baidu.com","pics1.baidu.com","pics2.baidu.com","pics3.baidu.com",
  "pics4.baidu.com","pics5.baidu.com","pics6.baidu.com","pics7.baidu.com",
  "f7.baidu.com","club1.autoimg.cn","club2.autoimg.cn","car1.autoimg.cn",
  "bkimg.cdn.bcebos.com","iknow-pic.cdn.bcebos.com",
  "i0.hdslb.com","i1.hdslb.com","i2.hdslb.com",
  "vd3.bdstatic.com","u5.iqiyipic.com","p3-sign.toutiaoimg.com",
  "ww1.sinaimg.cn","ww2.sinaimg.cn","ww3.sinaimg.cn","ww4.sinaimg.cn"
]);
function resolveImgSrc(url) {
  try {
    const host = new URL(url).hostname;
    if (PROXY_DOMAINS.has(host)) {
      // images.weserv.nl 要求 url 参数不带 scheme
      const stripped = url.replace(/^https?:\/\//, "");
      return `https://images.weserv.nl/?url=${encodeURIComponent(stripped)}`;
    }
  } catch(e) {}
  return url;
}

// ============ 工具 ============
function qs(sel) { return document.querySelector(sel); }
function ce(tag, cls) { const el = document.createElement(tag); if (cls) el.className = cls; return el; }
function getQueryParam(name) {
  const params = new URLSearchParams(window.location.search);
  return params.get(name);
}
function normalizeQuery(q) {
  return (q || "").trim().replace(/[\s?？!！。,，]/g, "");
}
function lookupAnswer(query) {
  const norm = normalizeQuery(query);
  for (const key of Object.keys(MOCK_DATA.answers)) {
    if (normalizeQuery(key) === norm) {
      return MOCK_DATA.answers[key];
    }
  }
  return null;
}

// ============ 渲染 ============
const convEl = qs("#conversation");
const inputEl = qs("#inputBox");
const sendBtn = qs("#sendBtn");
const topTitle = qs("#topTitle");
const backBtn  = qs("#backBtn");

// ============ 返回逻辑 ============
// 是否处于"详情状态"（已展示答案）
let inDetailView = false;

function enterDetail(query) {
  inDetailView = true;
  topTitle.textContent = query;
  backBtn.style.visibility = "visible";

  // 记录历史，支持浏览器/手势返回
  const url = new URL(window.location);
  url.searchParams.set("q", query);
  window.history.pushState({ query }, "", url);
}

function exitDetail() {
  inDetailView = false;
  topTitle.textContent = "汽车用车助手";
  backBtn.style.visibility = "hidden";

  // 清空对话，回到空态
  convEl.innerHTML = "";
  window.__skipTyping = false;
  renderEmptyState();

  const url = new URL(window.location);
  url.searchParams.delete("q");
  window.history.replaceState({}, "", url);
}

// 浏览器返回键 / 手势返回
window.addEventListener("popstate", () => {
  if (inDetailView) {
    exitDetail();
  }
});

backBtn.addEventListener("click", () => {
  if (inDetailView) {
    exitDetail();
  }
});

// ============ 空态渲染 ============
function renderEmptyState() {
  const empty = ce("div", "empty-state");
  empty.innerHTML = `
    <div class="emoji">🚗</div>
    <div>用车场景智能体融合页</div>
    <div style="margin-top:6px;color:#b0b4bb;font-size:12px;">从搜索点进来会自动展开答案，也可以点下方示例：</div>
    <div class="hint-queries"></div>
    <div style="margin-top:16px;color:#b0b4bb;font-size:12px;">
      当前 mock 库：<strong id="mockCount">-</strong> 条 query
    </div>
  `;
  const hints = empty.querySelector(".hint-queries");
  // 从 mock 里随机挑 8 条展示（保底手作 2 条在前）
  const allKeys = Object.keys(MOCK_DATA.answers);
  const flagship = ["别克威朗暖风开关在哪里图解", "比亚迪电瓶没电了车发动不了怎么办"]
    .filter(k => allKeys.includes(k));
  const rest = allKeys.filter(k => !flagship.includes(k));
  // 洗牌
  for (let i = rest.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [rest[i], rest[j]] = [rest[j], rest[i]];
  }
  const samples = [...flagship, ...rest.slice(0, 6)];
  samples.forEach(q => {
    const chip = ce("button", "chip");
    chip.textContent = q;
    chip.addEventListener("click", () => {
      const url = new URL(window.location);
      url.searchParams.set("q", q);
      window.history.replaceState({}, "", url);
      submitQuery(q);
    });
    hints.appendChild(chip);
  });
  convEl.appendChild(empty);
  const cnt = empty.querySelector("#mockCount");
  if (cnt) cnt.textContent = allKeys.length;
}

/**
 * 渲染一张 AnswerCard（打字机效果）
 */
function renderAnswerCard(answer, opts = {}) {
  return new Promise(resolve => {
    const card = ce("div", "answer-card");
    convEl.appendChild(card);

    // 1. 立即插入标题（非打字机）
    const titleEl = ce("div", "title");
    titleEl.textContent = answer.title;
    card.appendChild(titleEl);

    // 2. TLDR 打字机
    const tldrEl = ce("div", "tldr");
    card.appendChild(tldrEl);
    scrollToBottom();

    typewrite(tldrEl, answer.tldr, { html: true }).then(async () => {
      // 3. 依次渲染每个 section
      for (const section of answer.sections) {
        await renderSection(card, section);
      }
      resolve({ cardEl: card, answer });
    });

    // 用户点击卡片跳过打字机
    card.addEventListener("click", () => {
      window.__skipTyping = true;
    });
  });
}

function renderSection(card, section) {
  return new Promise(async (resolve) => {
    const sec = ce("div", "section");
    const heading = ce("div", "heading");
    heading.textContent = section.heading;
    sec.appendChild(heading);

    const body = ce("div", "body");
    sec.appendChild(body);
    card.appendChild(sec);
    scrollToBottom();

    await typewrite(body, section.body, { html: true });

    // 优先 images 数组（多图），再 fallback 单图
    const imgList = section.images || (section.image ? [section.image] : []);
    if (imgList.length) {
      imgList.forEach(imgData => {
        const item = ce("div", "img-item");
        const img = ce("img");
        img.loading = "lazy";
        img.alt = imgData.alt || "";
        img.src = resolveImgSrc(imgData.url);
        img.onerror = () => {
          item.innerHTML = '<div style="padding:20px 12px;text-align:center;color:#8a8f9a;font-size:12px;">[图片加载失败]</div>';
        };
        item.appendChild(img);
        if (imgData.caption) {
          const cap = ce("div", "caption");
          cap.textContent = imgData.caption;
          item.appendChild(cap);
        }
        sec.appendChild(item);
      });
      scrollToBottom();
    }

    if (section.tips) {
      const tips = ce("div", "tips");
      tips.textContent = section.tips;
      sec.appendChild(tips);
    }

    resolve();
  });
}

/**
 * 打字机效果
 */
function typewrite(el, text, opts = {}) {
  const speed = opts.speed || 40;
  return new Promise(resolve => {
    const tokens = [];
    if (opts.html) {
      const re = /<[^>]+>|./g;
      let m;
      while ((m = re.exec(text)) !== null) tokens.push(m[0]);
    } else {
      for (const ch of text) tokens.push(ch);
    }

    const cursor = ce("span", "typing-cursor");
    let buffer = "";
    let i = 0;

    function step() {
      if (window.__skipTyping) {
        el.innerHTML = text;
        return resolve();
      }
      if (i >= tokens.length) {
        el.innerHTML = buffer;
        return resolve();
      }
      buffer += tokens[i++];
      el.innerHTML = buffer + '<span class="typing-cursor"></span>';
      scrollToBottom();
      setTimeout(step, speed);
    }
    step();
  });
}

function renderChips(answer) {
  return new Promise(resolve => {
    const chips = answer.chips || [];
    if (!chips.length) return resolve();

    const wrap = ce("div", "chips-wrap");
    chips.forEach(text => {
      const chip = ce("button", "chip");
      chip.textContent = text;
      chip.addEventListener("click", () => submitQuery(text));
      wrap.appendChild(chip);
    });
    convEl.appendChild(wrap);

    // 延迟 500ms 淡入
    setTimeout(() => {
      wrap.classList.add("visible");
      scrollToBottom();
      resolve();
    }, 500);
  });
}

function scrollToBottom() {
  requestAnimationFrame(() => {
    window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
  });
}

// ============ 核心流程 ============
async function submitQuery(query) {
  query = (query || "").trim();
  if (!query) return;

  // 清理空态
  const empty = qs(".empty-state");
  if (empty) empty.remove();

  // 重置打字机跳过
  window.__skipTyping = false;

  // 进入详情状态（显示返回按钮）
  enterDetail(query);

  renderUserBubble(query);

  // 查表
  const answer = lookupAnswer(query);
  if (answer) {
    await renderAnswerCard(answer);
    await renderChips(answer);
  } else {
    const fb = { ...MOCK_DATA.fallback_answer, query };
    await renderAnswerCard(fb);
    await renderChips(fb);
  }
}

function renderUserBubble(text) {
  const wrap = ce("div", "bubble-user");
  const b = ce("div", "bubble");
  b.textContent = text;
  wrap.appendChild(b);
  convEl.appendChild(wrap);
  scrollToBottom();
}

// ============ 事件 ============
inputEl.addEventListener("input", () => {
  sendBtn.disabled = !inputEl.value.trim();
});
inputEl.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && inputEl.value.trim()) {
    handleSend();
  }
});
sendBtn.addEventListener("click", handleSend);

function handleSend() {
  const val = inputEl.value.trim();
  if (!val) return;
  inputEl.value = "";
  sendBtn.disabled = true;
  inputEl.blur();
  submitQuery(val);
}

qs("#shareBtn").addEventListener("click", () => {
  const url = window.location.href;
  if (navigator.clipboard) {
    navigator.clipboard.writeText(url).then(() => alert("链接已复制"));
  } else {
    alert(url);
  }
});

// ============ 初始化 ============
async function init() {
  await loadMockData();
  const q = getQueryParam("q");
  if (q) {
    topTitle.textContent = q;
    backBtn.style.visibility = "visible";
    inDetailView = true;
    submitQuery(q);
  } else {
    renderEmptyState();
  }
}

init();
