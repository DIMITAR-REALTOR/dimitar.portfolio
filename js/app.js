const LABELS = {
  exclusive: "Ексклузивно",
  deal: "Изгодна оферта",
  reduced: "Намален"
};

const ICON = {
  phone: '<svg viewBox="0 0 24 24"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1z"/></svg>',
  viber: '<svg viewBox="0 0 24 24"><path d="M12 2C7 2 4 3.2 3 5.6c-.9 2.3-.7 7.3 1.6 9.4.6.5 1.2.8 1.9 1V20l2.9-2.7c.8.1 1.6.2 2.6.2 5 0 8-1.2 9-3.6.9-2.3.7-7.3-1.6-9.4C17.700 2.800 15.300 2 12 2Zm1.400 3.500c2.700.2 4.200 1.700 4.400 4.400a.6.6 0 0 1-1.200 0c-.2-2.100-1.200-3.100-3.300-3.300a.6.6 0 0 1 .1-1.200Zm-4 .3c.5 0 1.600 1.600 1.600 2.100 0 .6-.9.8-.9 1.300 0 .7 1.800 2.500 2.500 2.500.5 0 .7-.9 1.300-.9.500 0 2.100 1.100 2.100 1.600 0 1-1.300 2-2.300 1.800-2.800-.6-6-3.700-6.500-6.500-.1-.9.800-1.900 1.200-1.900Zm4 1.600c1.400.2 2.200 1 2.400 2.400a.5.500 0 0 1-1 .1c-.1-.9-.6-1.400-1.500-1.500a.5.500 0 1 1 .1-1Z"/></svg>',
  fb: '<svg viewBox="0 0 24 24"><path d="M13.5 21v-8h2.7l.5-3.200h-3.200V7.800c0-.9.4-1.600 1.700-1.600h1.600V3.400c-.3 0-1.300-.1-2.400-.1-2.500 0-4.100 1.500-4.100 4.200v2.300H7.600V13h2.700v8z"/></svg>',
  ig: '<svg viewBox="0 0 24 24"><path d="M7.800 2h8.400A5.800 5.800 0 0 1 22 7.800v8.400a5.800 5.800 0 0 1-5.800 5.800H7.800A5.800 5.800 0 0 1 2 16.200V7.800A5.800 5.800 0 0 1 7.800 2Zm-.2 2A3.600 3.600 0 0 0 4 7.600v8.800A3.600 3.600 0 0 0 7.600 20h8.800a3.600 3.600 0 0 0 3.600-3.600V7.600A3.600 3.600 0 0 0 16.400 4H7.600Zm9.600 1.500a1.300 1.300 0 1 1 0 2.600 1.300 1.300 0 0 1 0-2.600ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"/></svg>',
  doc: '<svg viewBox="0 0 24 24"><path d="M6 2h8l6 6v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm7 1.500V9h5.500L13 3.500ZM8 13h8v1.600H8V13Zm0 3.500h8V18H8v-1.500Z"/></svg>'
};

const $ = (s) => document.querySelector(s);
const params = new URLSearchParams(location.search);

function callBtns() {
  return `
    <a class="btn solid" href="tel:${SITE.phoneIntl}">${ICON.phone} Обади се</a>
    <a class="btn ghost" href="viber://chat?number=${encodeURIComponent(SITE.phoneIntl)}">${ICON.viber} Viber</a>`;
}

function navHTML(home) {
  const p = home ? "" : "index.html";
  return `
  <header class="nav"><div class="wrap">
    <a class="brand" href="${home ? "#top" : "index.html"}"><img src="assets/logo.jpg" alt="Нов Век"></a>
    <ul>
      <li><a class="lnk" href="${p}#bio">Биография</a></li>
      <li><a class="lnk" href="${p}#sales">Продажби</a></li>
      <li><a class="lnk" href="${p}#rents">Наеми</a></li>
      <li><a class="lnk" href="${p}#docs">Документи</a></li>
      <li><a class="lnk" href="${p}#projects">Проекти</a></li>
      <li><a class="lnk" href="articles.html">Статии</a></li>
      <li><a class="lnk" href="${p}#contact">Контакти</a></li>
    </ul>
  </div></header>`;
}

function callbarHTML() {
  return `<div class="callbar">
    <a class="c" href="tel:${SITE.phoneIntl}">📞 Обади се</a>
    <a class="v" href="viber://chat?number=${encodeURIComponent(SITE.phoneIntl)}">Viber</a>
  </div>`;
}

function footerHTML() {
  return `<footer><div class="wrap">© ${new Date().getFullYear()} ${SITE.name} · ${SITE.company}</div></footer>`;
}

function card(p) {
  const img = p.images && p.images[0] ? `<img src="${p.images[0]}" alt="${p.title}" loading="lazy" onerror="this.remove()">` : "";
  return `
  <a class="card" href="property.html?id=${p.id}">
    <div class="ph">${img}<span class="badge ${p.label}">${LABELS[p.label]}</span></div>
    <div class="info">
      <div class="price">${p.price}</div>
      <h3>${p.title}</h3>
      <div class="loc">📍 ${p.location}</div>
      <div class="short">${p.short}</div>
      <div class="more">Виж повече →</div>
    </div>
  </a>`;
}

function fillGrid(sel, type) {
  const list = PROPERTIES.filter((p) => p.type === type);
  $(sel).innerHTML = list.length ? list.map(card).join("") : '<div class="empty">Скоро нови обяви.</div>';
}

/* ---------- ГЛАВНА СТРАНИЦА ---------- */
function initHome() {
  $("#nav").innerHTML = navHTML(true);
  $("#callbar").innerHTML = callbarHTML();
  $("#footer").innerHTML = footerHTML();

  $("#avatar").innerHTML = `<img src="${SITE.photo}" alt="${SITE.name}" onerror="this.parentNode.textContent='ДЦ'">`;
  $("#name").textContent = SITE.name;
  $("#role").textContent = SITE.title + " · " + SITE.city;
  $("#comp").textContent = SITE.company;
  $("#hero-btns").innerHTML = callBtns();
  $("#social").innerHTML = `
    <a href="${SITE.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${ICON.fb}</a>
    <a href="${SITE.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${ICON.ig}</a>`;

  $("#bio-text").innerHTML = SITE.bio.map((t) => `<p>${t}</p>`).join("") + `<div class="sign">${SITE.name}</div>`;

  fillGrid("#sales-grid", "sale");
  fillGrid("#rents-grid", "rent");

  $("#docs-list").innerHTML = DOCUMENTS.map((d) => `
    <div class="doc">
      <div class="ic">${ICON.doc}</div>
      <div class="t"><b>${d.name}</b><span>${d.desc || ""}</span></div>
      <a class="dl" href="${d.file}" download>Изтегли</a>
    </div>`).join("");

  $("#projects-list").innerHTML = PROJECTS.map((p) => `
    <a class="proj" href="${p.url}" target="_blank" rel="noopener">
      <div class="plogo"><img src="${p.logo}" alt="${p.name}" onerror="this.remove()"></div>
      <span class="n">${p.name}</span>
    </a>`).join("");

  $("#contact-info").innerHTML = `
    <p>📞 <b><a href="tel:${SITE.phoneIntl}">${SITE.phone}</a></b></p>
    <p>📍 ${SITE.address}</p>
    <p>🌐 <a href="${SITE.web}" target="_blank" rel="noopener">${SITE.web.replace("https://", "")}</a></p>`;
  $("#contact-btns").innerHTML = callBtns();
}

/* ---------- СТРАНИЦА НА ИМОТ ---------- */
function initProperty() {
  $("#nav").innerHTML = navHTML(false);
  $("#callbar").innerHTML = callbarHTML();
  $("#footer").innerHTML = footerHTML();

  const p = PROPERTIES.find((x) => x.id === params.get("id"));
  if (!p) {
    $("#content").innerHTML = '<div class="wrap"><a class="back" href="index.html">← Назад</a><p class="empty">Имотът не е намерен.</p></div>';
    return;
  }
  document.title = p.title + " – " + SITE.name;
  const imgs = p.images || [];
  const thumbs = imgs.length > 1
    ? `<div class="thumbs">${imgs.map((s, i) => `<button class="${i === 0 ? "on" : ""}" data-i="${i}"><img src="${s}" alt="" onerror="this.remove()"></button>`).join("")}</div>`
    : "";

  $("#content").innerHTML = `
  <div class="wrap">
    <a class="back" href="index.html#${p.type === "sale" ? "sales" : "rents"}">← Назад към ${p.type === "sale" ? "продажбите" : "наемите"}</a>
    <div class="p-layout">
      <div>
        <div class="gal-main" id="main"><span class="badge ${p.label}">${LABELS[p.label]}</span>${imgs[0] ? `<img id="mainimg" src="${imgs[0]}" alt="${p.title}" onerror="this.remove()">` : ""}</div>
        ${thumbs}
      </div>
      <div class="p-info">
        <div class="loc">📍 ${p.location} · ${p.type === "sale" ? "Продажба" : "Наем"}</div>
        <h1>${p.title}</h1>
        <div class="price">${p.price}</div>
        <div class="facts">
          <div><small>Площ</small><b>${p.area || "–"}</b></div>
          <div><small>Стаи</small><b>${p.rooms || "–"}</b></div>
          <div><small>Етаж</small><b>${p.floor || "–"}</b></div>
          <div><small>Година</small><b>${p.year || "–"}</b></div>
        </div>
        <p class="d">${p.description}</p>
        <div class="btns" style="justify-content:flex-start;margin-top:0">${callBtns()}</div>
      </div>
    </div>
    <div class="map-wrap">
      <h2 class="sec-title" style="text-align:left;font-size:1.8rem">Местоположение</h2>
      <div id="map"></div>
      <div class="map-note">${p.mapNote || ""}</div>
    </div>
  </div>`;

  document.querySelectorAll(".thumbs button").forEach((b) =>
    b.addEventListener("click", () => {
      document.querySelectorAll(".thumbs button").forEach((x) => x.classList.remove("on"));
      b.classList.add("on");
      let im = $("#mainimg");
      if (!im) {
        im = document.createElement("img");
        im.id = "mainimg";
        $("#main").appendChild(im);
      }
      im.src = imgs[+b.dataset.i];
    })
  );

  if (window.L && p.lat) {
    const exact = p.mapMode === "exact";
    const map = L.map("map", { scrollWheelZoom: false }).setView([p.lat, p.lng], exact ? 16 : 14);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: "© OpenStreetMap"
    }).addTo(map);
    if (exact) {
      L.circleMarker([p.lat, p.lng], { radius: 11, color: "#c9a24b", weight: 3, fillColor: "#ebd391", fillOpacity: 1 }).addTo(map);
    } else {
      L.circle([p.lat, p.lng], { radius: 600, color: "#c9a24b", weight: 2, fillColor: "#c9a24b", fillOpacity: 0.18 }).addTo(map);
    }
  } else {
    $("#map").style.display = "none";
  }
}

/* ---------- СТАТИИ ---------- */
function initArticles() {
  $("#nav").innerHTML = navHTML(false);
  $("#callbar").innerHTML = callbarHTML();
  $("#footer").innerHTML = footerHTML();
  $("#a-list").innerHTML = ARTICLES.map((a) => `
    <a class="card a-card" href="article.html?id=${a.id}">
      <div class="ph">${a.image ? `<img src="${a.image}" alt="" onerror="this.remove()">` : ""}</div>
      <div class="info">
        <div class="date">${a.date}</div>
        <h3>${a.title}</h3>
        <p>${a.excerpt}</p>
        <div class="more">Прочети →</div>
      </div>
    </a>`).join("");
}

function initArticle() {
  $("#nav").innerHTML = navHTML(false);
  $("#callbar").innerHTML = callbarHTML();
  $("#footer").innerHTML = footerHTML();
  const a = ARTICLES.find((x) => x.id === params.get("id"));
  if (!a) {
    $("#content").innerHTML = '<div class="wrap"><a class="back" href="articles.html">← Всички статии</a><p class="empty">Статията не е намерена.</p></div>';
    return;
  }
  document.title = a.title + " – " + SITE.name;
  $("#content").innerHTML = `
  <div class="wrap"><div class="art">
    <a class="back" href="articles.html">← Всички статии</a>
    <div class="date">${a.date}</div>
    <h1>${a.title}</h1>
    ${a.image ? `<div class="cover"><img src="${a.image}" alt="" onerror="this.parentNode.remove()"></div>` : ""}
    ${a.body.map((t) => `<p>${t}</p>`).join("")}
    <div class="btns" style="justify-content:flex-start">${callBtns()}</div>
  </div></div>`;
}

const page = document.body.dataset.page;
({ home: initHome, property: initProperty, articles: initArticles, article: initArticle })[page]();
