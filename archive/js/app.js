(() => {
  const criteria = [
    { key: "hygienic", label: "衛生的", short: "衛", color: "#4c8b68", definition: "綺麗そう、綺麗に使えるというイメージがある" },
    { key: "affordable", label: "手軽", short: "軽", color: "#d68e35", definition: "値段が安い、お得な感じがするもの" },
    { key: "effective", label: "効果有", short: "効", color: "#4f83b0", definition: "使用していて効果を感じられるもの" },
    { key: "famous", label: "有名", short: "名", color: "#a06b9d", definition: "名前を聞いたことがある、パッケージを見たことがあるもの" },
    { key: "popular", label: "人気", short: "人", color: "#d86657", definition: "愛用者が多いというイメージがあるもの" }
  ];
  const quickWords = ["ポケット", "ホコリ", "指塗り", "酸化臭", "放置", "舐める", "ティッシュ", "赤ちゃん", "高級"];
  const shelvesEl = document.querySelector("#shelves");
  const dialog = document.querySelector("#detail-dialog");
  const dialogContent = document.querySelector("#dialog-content");
  const searchInput = document.querySelector("#search-input");
  const selectedCriteria = new Set();
  let matchMode = "and";
  let displayMode = "filter";
  let currentMatches = [...PRODUCTS];

  const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  const scoreOf = (item) => criteria.reduce((sum, c) => sum + Number(Boolean(item.criteria[c.key])), 0);
  const criterionButtons = document.querySelector("#criteria-filters");
  criterionButtons.innerHTML = criteria.map((c) => `<button class="criterion-toggle" type="button" data-key="${c.key}" aria-pressed="false" style="--criterion:${c.color}"><span class="toggle-dot"></span>${c.label}</button>`).join("");
  document.querySelector("#quick-chips").innerHTML = quickWords.map((word) => `<button class="quick-chip" type="button" data-word="${escapeHtml(word)}">${escapeHtml(word)}</button>`).join("");

  function svgFallback(item) {
    const id = `g${item.id}`;
    const primary = item.colors?.primary || "#e7c5ba";
    const secondary = item.colors?.secondary || "#fff";
    const accent = item.colors?.accent || "#ba7561";
    const brand = escapeHtml(item.brand).slice(0, 22);
    const name = escapeHtml(item.shortName).slice(0, 20);
    let object;
    if (item.shape === "ジャー") {
      object = `<ellipse cx="150" cy="191" rx="63" ry="10" fill="#171717" opacity=".13"/><path d="M88 92h124v18H88z" rx="5" fill="url(#${id}side)"/><rect x="83" y="106" width="134" height="94" rx="17" fill="url(#${id}body)"/><path d="M87 123h126v46c0 17-12 26-27 26h-72c-16 0-27-10-27-27z" fill="${primary}"/><rect x="88" y="113" width="124" height="8" rx="4" fill="${accent}" opacity=".86"/><path d="M99 130h102" stroke="${secondary}" stroke-width="3" opacity=".65"/><text x="150" y="151" text-anchor="middle" class="brand">${brand}</text><text x="150" y="166" text-anchor="middle" class="name">${name}</text>`;
    } else if (item.shape === "チューブ") {
      object = `<ellipse cx="150" cy="192" rx="47" ry="9" fill="#171717" opacity=".13"/><path d="M100 54h100l-11 117q-1 15-16 21h-46q-15-6-16-21z" fill="url(#${id}body)" stroke="#b9b6b1" stroke-width="1.5"/><path d="M100 54h100l-3 28h-94z" fill="${primary}"/><path d="M103 83h94l-10 83q-1 13-14 18h-47q-12-5-14-18z" fill="${secondary}" opacity=".94"/><path d="M117 92h66l-7 65q-1 9-10 12h-36q-9-3-10-12z" fill="${primary}"/><path d="M120 92h60" stroke="${accent}" stroke-width="4"/><path d="M129 169h42v17h-42z" rx="3" fill="${accent}"/><path d="M136 186h28v6h-28z" fill="#aaa7a0"/><text x="150" y="125" text-anchor="middle" class="brand">${brand}</text><text x="150" y="139" text-anchor="middle" class="name">${name}</text>`;
    } else {
      object = `<ellipse cx="150" cy="193" rx="39" ry="9" fill="#171717" opacity=".15"/><path d="M122 75h56v101q0 13-13 16h-30q-13-3-13-16z" fill="url(#${id}body)"/><path d="M125 91h50v75q0 11-10 13h-30q-10-2-10-13z" fill="${primary}"/><rect x="120" y="156" width="60" height="10" rx="3" fill="${accent}"/><path d="M129 67h42v17h-42z" fill="${secondary}" stroke="#d0cdc5"/><path d="M131 65h38v6h-38z" fill="${accent}"/><path d="M134 83c0-4 3-7 7-7h10v-34c0-10 7-17 16-17h3v58z" fill="url(#${id}balm)"/><ellipse cx="158.5" cy="44" rx="6" ry="7" fill="${secondary}"/><path d="M127 108h46" stroke="${secondary}" stroke-width="2" opacity=".72"/><text x="150" y="127" text-anchor="middle" class="brand">${brand}</text><text x="150" y="140" text-anchor="middle" class="name">${name}</text>`;
    }
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 220"><defs><linearGradient id="${id}body" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff"/><stop offset=".25" stop-color="${secondary}"/><stop offset=".7" stop-color="${primary}"/><stop offset="1" stop-color="${accent}"/></linearGradient><linearGradient id="${id}side" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff"/><stop offset=".45" stop-color="${secondary}"/><stop offset="1" stop-color="${accent}"/></linearGradient><linearGradient id="${id}balm" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="${primary}"/></linearGradient></defs><style>.brand{font:bold 7px sans-serif;fill:${accent};letter-spacing:.5px}.name{font:5px sans-serif;fill:#47443f}</style>${object}</svg>`;
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  }

  function makeProductCard(item, isMatch) {
    const active = criteria.filter((c) => item.criteria[c.key]);
    const badges = criteria.map((c) => `<span class="mini-badge ${item.criteria[c.key] ? "on" : ""}" style="--badge:${c.color}" title="${c.label}: ${item.criteria[c.key] ? "あり" : "なし"}">${c.short}</span>`).join("");
    const source = escapeHtml(item.imagePath);
    const alt = escapeHtml(`${item.shortName}のパッケージイメージ`);
    return `<button class="product-card ${displayMode === "highlight" ? (isMatch ? "matching" : "dimmed") : ""}" type="button" data-id="${item.id}" aria-label="${escapeHtml(item.name)}の詳細を開く">
      <span class="product-visual"><img src="${source}" alt="${alt}" loading="lazy" onerror="this.onerror=null;this.src='${svgFallback(item)}'"></span>
      <span class="product-caption">${escapeHtml(item.shortName)}</span>
      <span class="price-rail"><span class="rail-top"><span class="shape-tag">${escapeHtml(item.shape)}</span><b class="score-tag">${active.length}/5</b></span><span class="mini-badges" aria-label="評価軸">${badges}</span></span>
    </button>`;
  }

  function currentSort(list) {
    const mode = document.querySelector("#sort-select").value;
    const copy = [...list];
    const sortByScore = (dir) => copy.sort((a, b) => (scoreOf(b) - scoreOf(a)) * dir || a.id - b.id);
    if (mode === "score-desc") return sortByScore(1);
    if (mode === "score-asc") return sortByScore(-1);
    if (criteria.some((c) => c.key === mode)) return copy.sort((a, b) => Number(b.criteria[mode]) - Number(a.criteria[mode]) || b.criteria.hygienic - a.criteria.hygienic || a.id - b.id);
    if (mode === "shape") return copy.sort((a, b) => ["スティック", "チューブ", "ジャー"].indexOf(a.shape) - ["スティック", "チューブ", "ジャー"].indexOf(b.shape) || a.id - b.id);
    return copy.sort((a, b) => a.id - b.id);
  }

  function applyFilters() {
    const term = searchInput.value.trim().toLocaleLowerCase("ja");
    const shape = document.querySelector("#shape-filter").value;
    const words = term ? term.split(/\s+/) : [];
    currentMatches = PRODUCTS.filter((item) => {
      const searchBlob = [item.name, item.shortName, item.brand, item.shape, item.category, item.reason, item.prejudice, ...(item.keywords || [])].join(" ").toLocaleLowerCase("ja");
      const textMatch = words.every((word) => searchBlob.includes(word));
      const chosen = [...selectedCriteria];
      const criterionMatch = !chosen.length || (matchMode === "and" ? chosen.every((key) => item.criteria[key]) : chosen.some((key) => item.criteria[key]));
      return textMatch && criterionMatch && (shape === "all" || item.shape === shape);
    });
    render();
  }

  function render() {
    const sortedMatches = currentSort(currentMatches);
    const productsToShow = displayMode === "highlight" ? currentSort(PRODUCTS) : sortedMatches;
    const matchingIds = new Set(currentMatches.map((item) => item.id));
    const isDefaultSort = document.querySelector("#sort-select").value === "default";
    let groups;
    if (displayMode === "highlight") groups = [{ name: "売り場ハイライト", items: productsToShow }];
    else if (isDefaultSort) {
      const order = ["定番・プチプラ", "医薬品・高機能", "ジャー・特別ケア"];
      groups = order.map((name) => ({ name, items: productsToShow.filter((item) => item.category === name) })).filter((group) => group.items.length);
    } else groups = [{ name: "並び替えた商品", items: productsToShow }];

    shelvesEl.innerHTML = groups.map((group) => `<section class="shelf-group"><div class="shelf-sign"><strong>${escapeHtml(group.name)}</strong><span>${String(group.items.length).padStart(2, "0")} ITEMS</span></div><div class="shelf-grid">${group.items.map((item) => makeProductCard(item, matchingIds.has(item.id))).join("")}</div><div class="shelf-footer" aria-hidden="true"></div></section>`).join("");
    document.querySelector("#empty-state").hidden = displayMode === "highlight" || currentMatches.length > 0;
    document.querySelector("#store-subtitle").textContent = displayMode === "highlight" ? "条件に合う商品を明るく表示しています" : `${currentMatches.length}点を表示中 · 商品を選ぶと詳細が開きます`;
    document.querySelector("#result-count").textContent = String(currentMatches.length).padStart(2, "0");
    const hygienicCount = currentMatches.filter((item) => item.criteria.hygienic).length;
    const rate = currentMatches.length ? Math.round((hygienicCount / currentMatches.length) * 100) : 0;
    document.querySelector("#hygiene-rate").textContent = `${rate}%`;
    const counts = ["スティック", "チューブ", "ジャー"].map((shape) => [shape, currentMatches.filter((item) => item.shape === shape).length]);
    document.querySelector("#shape-summary").innerHTML = counts.map(([shape, count]) => `<span>${shape}<b>${count}</b></span>`).join("");
    document.querySelectorAll(".quick-chip").forEach((button) => button.classList.toggle("active", searchInput.value.trim() === button.dataset.word));
  }

  function highlightText(text, query) {
    const safe = escapeHtml(text);
    const term = query.trim();
    if (!term) return safe;
    const escapedTerm = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    try { return safe.replace(new RegExp(`(${escapedTerm})`, "gi"), "<mark>$1</mark>"); } catch { return safe; }
  }

  function openDetails(id) {
    const item = PRODUCTS.find((product) => product.id === Number(id));
    if (!item) return;
    const activeCount = scoreOf(item);
    const criterionCells = criteria.map((c) => `<div class="criteria-cell ${item.criteria[c.key] ? "active" : ""}" title="${c.label}：${c.definition}"><b>${c.short}</b><small>${item.criteria[c.key] ? "あり" : "なし"}</small></div>`).join("");
    const keywordTags = (item.keywords || []).map((word) => `<span>${escapeHtml(word)}</span>`).join("");
    const image = escapeHtml(item.imagePath);
    const query = searchInput.value.trim();
    dialogContent.innerHTML = `<div class="dialog-layout"><div class="dialog-product"><img src="${image}" alt="${escapeHtml(item.shortName)}のパッケージイメージ" onerror="this.onerror=null;this.src='${svgFallback(item)}'"><span class="dialog-brand">${escapeHtml(item.brand)}</span><span class="dialog-shape">${escapeHtml(item.shape)}</span></div><div class="dialog-copy"><span class="dialog-kicker">ARCHIVE ITEM ${String(item.id).padStart(2, "0")} / 30</span><h2 id="dialog-title">${escapeHtml(item.name)}</h2><p class="dialog-brandline">${escapeHtml(item.brand)} · ${escapeHtml(item.category)}</p><div class="dialog-score"><strong>${activeCount}<small style="font:14px Georgia;color:#9b968c">/5</small></strong><span>5つの印象のうち<br><b>${activeCount}項目</b>が当てはまる</span></div><div class="criteria-detail">${criterionCells}</div><p class="definition">${criteria.map((c) => `<b>${c.short}</b> ${escapeHtml(c.definition)}`).join("　/　")}</p><h3>該当理由</h3><p class="reason-copy">${highlightText(item.reason, query)}</p><h3>世の中からの偏見・イメージ</h3><blockquote class="prejudice-quote">${highlightText(item.prejudice, query)}</blockquote><div class="product-tags">${keywordTags}</div><a class="official-link" href="${escapeHtml(item.officialUrl)}" target="_blank" rel="noopener noreferrer">メーカー公式サイトを見る <span aria-hidden="true">↗</span></a></div></div>`;
    dialog.showModal();
  }

  criterionButtons.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-key]");
    if (!button) return;
    const { key } = button.dataset;
    if (selectedCriteria.has(key)) selectedCriteria.delete(key); else selectedCriteria.add(key);
    button.setAttribute("aria-pressed", selectedCriteria.has(key));
    applyFilters();
  });
  document.querySelector("#quick-chips").addEventListener("click", (event) => {
    const button = event.target.closest("button[data-word]");
    if (!button) return;
    searchInput.value = button.dataset.word;
    applyFilters();
  });
  searchInput.addEventListener("input", applyFilters);
  document.querySelector("#shape-filter").addEventListener("change", applyFilters);
  document.querySelector("#sort-select").addEventListener("change", applyFilters);
  document.querySelectorAll('input[name="match-mode"]').forEach((input) => input.addEventListener("change", () => { matchMode = input.value; applyFilters(); }));
  document.querySelectorAll('input[name="display-mode"]').forEach((input) => input.addEventListener("change", () => { displayMode = input.value; render(); }));
  shelvesEl.addEventListener("click", (event) => {
    const card = event.target.closest(".product-card");
    if (card) openDetails(card.dataset.id);
  });
  document.querySelector("#close-dialog").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
  document.querySelector("#reset-button").addEventListener("click", () => {
    searchInput.value = "";
    selectedCriteria.clear();
    document.querySelectorAll(".criterion-toggle").forEach((button) => button.setAttribute("aria-pressed", "false"));
    document.querySelector("#shape-filter").value = "all";
    document.querySelector("#sort-select").value = "default";
    document.querySelector('input[name="match-mode"][value="and"]').checked = true;
    document.querySelector('input[name="display-mode"][value="filter"]').checked = true;
    matchMode = "and";
    displayMode = "filter";
    applyFilters();
  });

  render();
})();
