/* Authentication Atlas — site behaviour
   模組：megamenu / tabs / 表格排序 / 卡片表格切換 / 收藏 / 全站檢索 */
(function () {
  "use strict";

  /* ---------- 1. Megamenu（點擊開合、全寬面板） ---------- */
  function initMegamenu() {
    var triggers = Array.prototype.slice.call(document.querySelectorAll("[data-mm]"));
    if (!triggers.length) return;
    function closeAll(except) {
      triggers.forEach(function (t) {
        if (t === except) return;
        t.setAttribute("aria-expanded", "false");
        var p = document.getElementById(t.getAttribute("data-mm"));
        if (p) p.classList.remove("open");
      });
    }
    triggers.forEach(function (t) {
      var panel = document.getElementById(t.getAttribute("data-mm"));
      if (!panel) return;
      t.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        var open = t.getAttribute("aria-expanded") === "true";
        closeAll(t);
        t.setAttribute("aria-expanded", String(!open));
        panel.classList.toggle("open", !open);
      });
      panel.addEventListener("click", function (e) { e.stopPropagation(); });
    });
    document.addEventListener("click", function () { closeAll(null); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeAll(null);
    });
  }

  /* ---------- 2. Tabs（分類分頁籤） ---------- */
  function initTabs() {
    document.querySelectorAll("[data-tabs]").forEach(function (group) {
      var btns = group.querySelectorAll("[data-tab]");
      btns.forEach(function (btn) {
        btn.addEventListener("click", function () {
          var key = btn.getAttribute("data-tab");
          btns.forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
          document.querySelectorAll('[data-panel][data-group="' + group.getAttribute("data-tabs") + '"]').forEach(function (p) {
            p.hidden = p.getAttribute("data-panel") !== key;
          });
        });
      });
    });
  }

  /* ---------- 3. 表格排序（所有欄位可升降冪） ---------- */
  function cellValue(tr, i) {
    var cell = tr.children[i];
    if (!cell) return "";
    var v = cell.getAttribute("data-sort");
    if (v === null) v = cell.textContent;
    return v.trim();
  }
  function initSort() {
    document.querySelectorAll("table.sortable").forEach(function (table) {
      var ths = table.querySelectorAll("thead th");
      ths.forEach(function (th, i) {
        th.addEventListener("click", function () {
          var dir = th.getAttribute("data-dir") === "asc" ? "desc" : "asc";
          ths.forEach(function (o) { o.removeAttribute("data-dir"); });
          th.setAttribute("data-dir", dir);
          var body = table.tBodies[0];
          var rows = Array.prototype.slice.call(body.rows);
          rows.sort(function (a, b) {
            var x = cellValue(a, i), y = cellValue(b, i);
            var nx = parseFloat(String(x).replace(/[^\d.\-]/g, ""));
            var ny = parseFloat(String(y).replace(/[^\d.\-]/g, ""));
            var bothNum = !isNaN(nx) && !isNaN(ny) && /^[\d.,\s\-]+$/.test(x) && /^[\d.,\s\-]+$/.test(y);
            var cmp = bothNum ? nx - ny : x.localeCompare(y, "zh-Hant");
            return dir === "asc" ? cmp : -cmp;
          });
          rows.forEach(function (r) { body.appendChild(r); });
        });
      });
    });
  }

  /* ---------- 4. 卡片 / 表格 切換 ---------- */
  function initViewSwitch() {
    document.querySelectorAll("[data-view-switch]").forEach(function (wrap) {
      var target = document.querySelector(wrap.getAttribute("data-view-switch"));
      if (!target) return;
      var btns = wrap.querySelectorAll("[data-view]");
      btns.forEach(function (b) {
        b.addEventListener("click", function () {
          var v = b.getAttribute("data-view");
          target.classList.toggle("is-table", v === "table");
          target.classList.toggle("is-card", v === "card");
          btns.forEach(function (o) { o.setAttribute("aria-pressed", String(o === b)); });
          try { localStorage.setItem("ata_view", v); } catch (e) {}
        });
      });
      var saved = "table";
      try { saved = localStorage.getItem("ata_view") || "table"; } catch (e) {}
      if (saved === "card") {
        var cb = wrap.querySelector('[data-view="card"]');
        if (cb) cb.click();
      }
    });
  }

  /* ---------- 5. 收藏（localStorage） ---------- */
  var FAV_KEY = "ata_favs_v1";
  function getFavs() {
    try { return JSON.parse(localStorage.getItem(FAV_KEY) || "[]"); } catch (e) { return []; }
  }
  function setFavs(a) {
    try { localStorage.setItem(FAV_KEY, JSON.stringify(a)); } catch (e) {}
    updateFavCount();
  }
  function updateFavCount() {
    var n = getFavs().length;
    document.querySelectorAll("[data-fav-count]").forEach(function (el) {
      el.textContent = String(n);
      el.hidden = n === 0;
    });
  }
  function initFavs() {
    updateFavCount();
    document.querySelectorAll("[data-fav]").forEach(function (btn) {
      var id = btn.getAttribute("data-fav");
      var title = btn.getAttribute("data-title") || id;
      var url = btn.getAttribute("data-url") || "";
      var favs = getFavs();
      btn.setAttribute("aria-pressed", String(favs.some(function (f) { return f.id === id; })));
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        var list = getFavs();
        var i = list.findIndex(function (f) { return f.id === id; });
        if (i >= 0) { list.splice(i, 1); btn.setAttribute("aria-pressed", "false"); btn.title = "加入收藏"; }
        else { list.push({ id: id, title: title, url: url, at: Date.now() }); btn.setAttribute("aria-pressed", "true"); btn.title = "取消收藏"; }
        setFavs(list);
        if (document.body.getAttribute("data-page") === "favorites") renderFavPage();
      });
    });
    if (document.body.getAttribute("data-page") === "favorites") renderFavPage();
  }
  function renderFavPage() {
    var box = document.getElementById("fav-list");
    if (!box) return;
    var favs = getFavs();
    if (!favs.length) {
      box.innerHTML = '<div class="callout callout--note"><b>尚未收藏任何頁面。</b>在各篇文章標題旁點一下 ☆，就會保存在這台裝置的瀏覽器中（不上傳）。</div>';
      return;
    }
    box.innerHTML = favs.map(function (f) {
      return '<div class="result"><h3><a href="' + f.url + '">' + f.title + "</a></h3>" +
        '<div class="path">' + (f.url || "") + "</div>" +
        '<button class="btn btn-sm" data-remove="' + f.id + '">移除</button></div>';
    }).join("");
    box.querySelectorAll("[data-remove]").forEach(function (b) {
      b.addEventListener("click", function () {
        var id = b.getAttribute("data-remove");
        setFavs(getFavs().filter(function (f) { return f.id !== id; }));
        renderFavPage();
      });
    });
  }

  /* ---------- 6. 全站檢索 ---------- */
  function norm(s) { return (s || "").toLowerCase(); }
  function initSearch() {
    var input = document.getElementById("site-search-input");
    var out = document.getElementById("search-results");
    if (!input || !out) return;
    var data = window.SEARCH_INDEX || [];
    var filter = "all";
    var chips = document.querySelectorAll("[data-search-filter]");
    chips.forEach(function (c) {
      c.addEventListener("click", function () {
        filter = c.getAttribute("data-search-filter");
        chips.forEach(function (o) { o.setAttribute("aria-pressed", String(o === c)); });
        run();
      });
    });
    function esc(s) { return s.replace(/[&<>"]/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]; }); }
    function escapeReg(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
    function termsOf(q) { return norm(q).split(/\s+/).filter(Boolean); }
    function mark(text, terms) {
      if (!terms.length) return esc(text);
      var re = new RegExp("(" + terms.map(escapeReg).join("|") + ")", "gi");
      var out = "", last = 0, m;
      while ((m = re.exec(text))) {
        out += esc(text.slice(last, m.index)) + "<mark>" + esc(m[0]) + "</mark>";
        last = m.index + m[0].length;
      }
      return out + esc(text.slice(last));
    }
    function score(d, terms) {
      var title = norm(d.title), en = norm(d.en), tags = norm(d.tags), summary = norm(d.summary), body = norm(d.text);
      var s = 0;
      terms.forEach(function (t) {
        var inTitle = title.indexOf(t) >= 0, inEn = en.indexOf(t) >= 0,
            inTags = tags.indexOf(t) >= 0, inSum = summary.indexOf(t) >= 0,
            inBody = body.indexOf(t) >= 0;
        if (!(inTitle || inEn || inTags || inSum || inBody)) s -= 100;
        if (inTitle) s += 12;
        if (inEn) s += 6;
        if (inTags) s += 8;
        if (inSum) s += 5;
        if (inBody) s += Math.min(body.split(t).length - 1, 10);
      });
      return s;
    }
    function run() {
      var q = input.value.trim();
      var terms = termsOf(q);
      var rows = data.filter(function (d) { return filter === "all" || d.group === filter; });
      if (terms.length) {
        rows = rows.map(function (d) { d._s = score(d, terms); return d; })
          .filter(function (d) { return d._s > 0; })
          .sort(function (a, b) { return b._s - a._s; });
      }
      if (!rows.length) {
        out.innerHTML = '<div class="callout callout--warn"><b>沒有符合的結果。</b>可改用更短的關鍵詞，或點上方熱門標籤：熱釋光、年款、來源。</div>';
        document.getElementById("search-count").textContent = "0";
        return;
      }
      document.getElementById("search-count").textContent = String(rows.length);
      out.innerHTML = rows.map(function (d) {
        var snippet = d.summary || "";
        if (terms.length && norm(snippet).indexOf(terms[0]) < 0 && d.text) {
          var idx = norm(d.text).indexOf(terms[0]);
          if (idx >= 0) snippet = "…" + d.text.slice(Math.max(0, idx - 40), idx + 100) + "…";
        }
        var tagHtml = d.tags.split(",").filter(Boolean).map(function (t) {
          var tt = t.trim();
          return '<a class="tag" href="search.html?q=' + encodeURIComponent(tt) + '">' + esc(tt) + "</a>";
        }).join("");
        return '<div class="result"><div class="path">' + esc(d.groupName) + " / " + esc(d.type) + "</div>" +
          "<h3><a href=\"" + d.url + "\">" + mark(d.title, terms) + "</a></h3>" +
          "<p>" + mark(snippet, terms) + "</p>" +
          "<div>" + tagHtml + "</div></div>";
      }).join("");
    }
    var t;
    input.addEventListener("input", function () { clearTimeout(t); t = setTimeout(run, 120); });
    var params = new URLSearchParams(location.search);
    if (params.get("q")) input.value = params.get("q");
    if (params.get("group")) {
      filter = params.get("group");
      chips.forEach(function (o) { o.setAttribute("aria-pressed", String(o.getAttribute("data-search-filter") === filter)); });
    }
    run();
  }

  /* ---------- 7. 首頁快速檢索跳轉 ---------- */
  function initQuickSearch() {
    document.querySelectorAll("[data-quick-search]").forEach(function (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var v = form.querySelector("input").value.trim();
        location.href = "search.html" + (v ? "?q=" + encodeURIComponent(v) : "");
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initMegamenu(); initTabs(); initSort(); initViewSwitch();
    initFavs(); initSearch(); initQuickSearch();
  });
})();
