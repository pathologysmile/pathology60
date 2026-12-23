/* ============================================================
   病理学 60 讲 · 学习站  —  交互脚本（原生 JS，无依赖）
   ============================================================ */
(function () {
  "use strict";

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------------- 侧栏抽屉 ---------------- */
  var burger = $(".burger");
  if (burger) {
    burger.addEventListener("click", function () {
      document.body.classList.toggle("nav-open");
    });
  }
  var veil = $(".veil");
  if (veil) veil.addEventListener("click", function () { document.body.classList.remove("nav-open"); });

  /* 侧栏快速过滤 */
  var sideSearch = $("#sideSearch");
  if (sideSearch) {
    sideSearch.addEventListener("input", function () {
      var q = this.value.trim().toLowerCase();
      $$(".tree .tree-lect").forEach(function (el) {
        var t = (el.textContent || "").toLowerCase();
        el.style.display = (!q || t.indexOf(q) >= 0) ? "" : "none";
      });
      $$(".tree-ch").forEach(function (ch) {
        var vis = $$(".tree-lect", ch).some(function (el) { return el.style.display !== "none"; });
        if (q) {
          ch.open = vis;
          ch.style.display = vis ? "" : "none";
        } else {
          ch.style.display = "";
        }
      });
    });
  }

  /* ---------------- 标签页 ---------------- */
  var tabs = $$(".tab");
  function showTab(name, push) {
    if (!name) return;
    var ok = false;
    tabs.forEach(function (t) {
      var on = t.getAttribute("data-tab") === name;
      t.classList.toggle("on", on);
      if (on) ok = true;
    });
    $$(".panel").forEach(function (p) {
      p.classList.toggle("on", p.getAttribute("data-panel") === name);
    });
    if (ok && push && history.replaceState) {
      history.replaceState(null, "", "#" + name);
    }
    return ok;
  }
  if (tabs.length) {
    tabs.forEach(function (t) {
      t.addEventListener("click", function (e) {
        e.preventDefault();
        showTab(t.getAttribute("data-tab"), true);
        if (window.innerWidth < 980) window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
    var init = (location.hash || "").replace("#", "");
    if (init && showTab(init, false)) { /* 保留 hash */ }
    else {
      // 深链到节级锚点：先切到该锚点所在的 panel，再滚过去（术语表「出处」用）
      var target = init && document.getElementById(decodeURIComponent(init));
      var host = target && target.closest ? target.closest(".panel") : null;
      if (host) {
        showTab(host.getAttribute("data-panel"), false);
        var jump = function () { target.scrollIntoView({ block: "start" }); };
        setTimeout(jump, 120);
        window.addEventListener("load", function () { setTimeout(jump, 120); });
      } else {
        showTab(tabs[0].getAttribute("data-tab"), false);
      }
    }
  }

  /* ---------------- 幻灯片阅读器 ---------------- */
  function Reader(el) {
    var data = window.SLIDES || [];
    if (!data.length) return;
    var idx = 0;
    var img = $("#slideImg"), no = $("#slideNo"), title = $("#slideTitle"),
        bullets = $("#slideBullets"), narr = $("#slideNarr"), strip = $("#strip"),
        pg = $("#slidePage"), slice = $("#slideSlice");
    if (strip) {
      strip.innerHTML = data.map(function (s, i) {
        return '<button type="button" data-i="' + i + '" class="' + (i === 0 ? "on" : "") + '">' +
          '<img src="' + s.src + '" alt="第' + s.no + '页" loading="lazy"><span>' + s.no + "</span></button>";
      }).join("");
      strip.addEventListener("click", function (e) {
        var b = e.target.closest("button[data-i]");
        if (b) set(parseInt(b.getAttribute("data-i"), 10));
      });
    }
    function set(i) {
      idx = (i + data.length) % data.length;
      var s = data[idx];
      if (img) img.src = s.src;
      if (no) no.textContent = "PAGE " + String(s.no).padStart(2, "0");
      if (pg) pg.textContent = "第 " + s.no + " 页 / " + data.length;
      if (title) title.textContent = s.title;
      if (bullets) bullets.innerHTML = (s.bullets || []).map(function (b) { return "<li>" + b + "</li>"; }).join("");
      if (narr) narr.textContent = s.narration || "";
      if (slice) {
        if (s.sliceUrl) {
          slice.style.display = "";
          slice.innerHTML = '<a class="btn small ghost" href="' + s.sliceUrl + '">▶ 本页竖版短视频</a>';
        } else { slice.style.display = "none"; }
      }
      $$("#strip button").forEach(function (b, k) { b.classList.toggle("on", k === idx); });
    }
    $(".rr-prev") && $(".rr-prev").addEventListener("click", function () { set(idx - 1); });
    $(".rr-next") && $(".rr-next").addEventListener("click", function () { set(idx + 1); });
    document.addEventListener("keydown", function (e) {
      if (!document.querySelector(".panel[data-panel='pages'].on")) return;
      if (e.key === "ArrowLeft") set(idx - 1);
      if (e.key === "ArrowRight") set(idx + 1);
    });
    set(0);
  }
  Reader();

  /* ---------------- 灯箱 ---------------- */
  var lb = $("#lightbox");
  if (lb) {
    var lbImg = $("#lbImg"), lbCap = $("#lbCap");
    $$(".fig .im").forEach(function (im) {
      im.addEventListener("click", function () {
        var f = im.closest(".fig");
        lbImg.src = $("img", im).src;
        lbCap.innerHTML = f.getAttribute("data-caption") || "";
        lb.classList.add("on");
      });
    });
    lb.addEventListener("click", function (e) {
      if (e.target === lb || e.target.classList.contains("x")) lb.classList.remove("on");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") lb.classList.remove("on");
    });
  }

  /* ---------------- 视频切换 ---------------- */
  $$("[data-vseg]").forEach(function (seg) {
    seg.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      $$("button", seg).forEach(function (x) { x.classList.remove("on"); });
      b.classList.add("on");
      var wrap = seg.closest(".vbox") || seg.parentElement;
      var v = $("video", wrap) || $("video", seg.parentElement);
      if (!v) return;
      var src = b.getAttribute("data-src");
      var track = $("track", v);
      v.pause();
      v.innerHTML = '<source src="' + src + '" type="video/mp4">' +
        (track && b.getAttribute("data-sub") !== "none"
          ? '<track kind="subtitles" src="' + b.getAttribute("data-sub") + '" srclang="zh" label="中文" default>'
          : "");
      v.load();
    });
  });

  /* ---------------- 习题引擎 ---------------- */
  var TYPES = ["名词解释", "判断题", "选择题", "问答题"];

  function Quiz(root, data, cfg) {
    cfg = cfg || {};
    var state = { type: "全部", i: 0, lang: "zh", list: data.slice(), shown: false, answers: {} };
    var elStem = $(".qstem", root), elOpts = $(".opts", root), elMeta = $(".qmeta", root),
        elAns = $(".answer", root), elProg = $(".progress i", root),
        elScore = $(".score", root), elCard = $(".qcard", root);

    function pool() {
      if (cfg.chapter && cfg.chapter !== "all") {
        var chs = data.filter(function (q) { return q.ch === cfg.chapter; });
        if (chs.length) return chs;
      }
      return data;
    }
    function refilter() {
      var base = pool();
      state.list = state.type === "全部" ? base.slice() : base.filter(function (q) { return q.type === state.type; });
      if (cfg.shuffle) {
        state.list = shuffle(state.list);
        if (cfg.limit) state.list = state.list.slice(0, cfg.limit);
      }
      state.i = 0;
      render();
    }
    function shuffle(a) {
      a = a.slice();
      for (var i = a.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var t = a[i]; a[i] = a[j]; a[j] = t;
      }
      return a;
    }
    function esc(s) {
      return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
      });
    }

    function render() {
      var list = state.list;
      if (elProg) elProg.style.width = list.length ? ((state.i + 1) / list.length * 100) + "%" : "0";
      if (!list.length) {
        elCard.style.display = "none";
        var empty = $(".qempty", root);
        if (!empty) {
          empty = document.createElement("div");
          empty.className = "qempty";
          elCard.parentNode.insertBefore(empty, elCard);
        }
        empty.textContent = "该筛选条件下暂无题目。";
        empty.style.display = "";
        return;
      }
      var empty2 = $(".qempty", root);
      if (empty2) empty2.style.display = "none";
      elCard.style.display = "";
      var q = list[state.i];
      state.shown = false;
      var isChoice = q.type === "选择题" || q.type === "判断题";
      var stem = state.lang === "en" ? (q.stemEn || q.stem) : q.stem;
      var stemOther = state.lang === "en" ? q.stem : (q.stemEn || "");
      var typeTxt = q.type + (q.type === "选择题" ? "（单选）" : q.type === "判断题" ? "（A 对 / B 错）" : "");

      elMeta.innerHTML = '<span class="t">' + q.type + "</span>" +
        '<span>' + (cfg.chapterLabel || q.chLabel || "") + "</span>" +
        '<span>第 ' + (state.i + 1) + " / " + list.length + " 题</span>" +
        (q.code ? "<span>〔" + q.code + "〕</span>" : "") +
        (q.lecture ? '<a href="' + q.url + '" style="margin-left:auto;color:var(--accent)">出自本讲 →</a>' : "");

      elStem.innerHTML = esc(stem) + (state.lang === "zh" && stemOther ? '<span class="en">' + esc(stemOther) + "</span>" : "");

      if (isChoice && q.opts && q.opts.length) {
        var opts = state.lang === "en" && q.optsEn && q.optsEn.length === q.opts.length ? q.optsEn : q.opts;
        elOpts.style.display = "";
        elOpts.innerHTML = opts.map(function (o, k) {
          return '<button class="opt" type="button" data-k="' + o.k + '" data-i="' + k + '">' +
            '<span class="k">' + o.k + "</span><span>" + esc(o.t) + "</span></button>";
        }).join("");
        $$(".opt", elOpts).forEach(function (b) {
          b.addEventListener("click", function () { pick(q, b); });
        });
      } else if (q.type === "判断题") {
        elOpts.style.display = "";
        elOpts.innerHTML = ["A", "B"].map(function (k) {
          return '<button class="opt" type="button" data-k="' + k + '"><span class="k">' + k +
            "</span><span>" + (k === "A" ? "正确" : "错误") + "</span></button>";
        }).join("");
        $$(".opt", elOpts).forEach(function (b) {
          b.addEventListener("click", function () { pick(q, b); });
        });
      } else {
        elOpts.style.display = "none";
        elOpts.innerHTML = "";
      }
      elAns.classList.remove("on");
      elAns.innerHTML = "";
      updateScore();
    }

    function pick(q, btn) {
      if (state.shown) return;
      state.shown = true;
      var k = btn.getAttribute("data-k");
      var right = (q.ans || "").trim().toUpperCase().slice(0, 1);
      $$(".opt", elOpts).forEach(function (b) {
        b.disabled = true;
        if (b.getAttribute("data-k") === right) b.classList.add("right");
        else if (b.getAttribute("data-k") === k) b.classList.add("wrong");
      });
      var correct = k === right;
      state.answers[q.id] = correct;
      reveal(q, correct);
      updateScore();
    }

    function reveal(q, correct) {
      var isTF = q.type === "判断题";
      var head = correct === true ? "回答正确" : correct === false ? (isTF ? "回答错误" : "回答错误 · 正确答案 " + q.ans) : (isTF ? "参考答案" : "参考答案 · " + q.ans);
      var html = '<span class="lab">' + head + "</span>" +
        esc(state.lang === "en" ? (q.ansTextEn || q.ansText || "") : (q.ansText || ""));
      if (state.lang !== "en" && (q.why || (q.wrong && Object.keys(q.wrong).length))) {
        var wr = q.wrong || {}, ks = Object.keys(wr).sort();
        html += '<div class="explain">';
        if (q.why) html += '<div class="ex-why"><b>为什么对</b>' + esc(q.why) + "</div>";
        if (ks.length) {
          html += '<div class="ex-h"><b>' + (isTF ? "另一侧为什么不成立" : "为什么不是别项") + '</b></div><ul class="ex-list">';
          ks.forEach(function (k) { html += "<li>" + (isTF ? "" : '<i class="ex-k">' + esc(k) + "</i>") + esc(wr[k]) + "</li>"; });
          html += "</ul>";
        }
        html += "</div>";
      }
      elAns.innerHTML = html;
      elAns.classList.add("on");
    }

    function updateScore() {
      if (!elScore) return;
      var keys = Object.keys(state.answers);
      var ok = keys.filter(function (k) { return state.answers[k]; }).length;
      elScore.innerHTML = "已答 <b>" + keys.length + "</b> 题 · 正确 <b>" + ok + "</b>" +
        (keys.length ? " · 正确率 <b>" + Math.round(ok / keys.length * 100) + "%</b>" : "");
    }

    /* 控件 */
    $$("[data-qtype]", root).forEach(function (b) {
      b.addEventListener("click", function () {
        $$("[data-qtype]", root).forEach(function (x) { x.classList.remove("on"); });
        b.classList.add("on");
        state.type = b.getAttribute("data-qtype");
        refilter();
      });
    });
    $$("[data-qlang]", root).forEach(function (b) {
      b.addEventListener("click", function () {
        $$("[data-qlang]", root).forEach(function (x) { x.classList.remove("on"); });
        b.classList.add("on");
        state.lang = b.getAttribute("data-qlang");
        render();
      });
    });
    $("#qPrev", root) && $("#qPrev").addEventListener("click", function () {
      if (state.i > 0) { state.i--; render(); }
    });
    $("#qNext", root) && $("#qNext").addEventListener("click", function () {
      if (state.i < state.list.length - 1) { state.i++; render(); }
    });
    $("#qReveal", root) && $("#qReveal").addEventListener("click", function () {
      var q = state.list[state.i];
      if (!q) return;
      reveal(q);
    });
    $("#qRandom", root) && $("#qRandom").addEventListener("click", function () {
      state.list = shuffle(state.list);
      state.i = 0;
      render();
    });

    refilter();
    return {
      reset: refilter,
      set: function (opts) {
        for (var k in opts) cfg[k] = opts[k];
        refilter();
      }
    };
  }

  if (window.QUIZ && $("#quizRoot")) Quiz($("#quizRoot"), window.QUIZ, window.QUIZ_CFG || {});
  if (window.QUIZ_ALL && $("#quizAll")) {
    var qa = Quiz($("#quizAll"), window.QUIZ_ALL, { shuffle: true, limit: 20 });
    var sel = $("#qChapter");
    if (sel) {
      sel.addEventListener("change", function () {
        qa.set({
          chapter: sel.value,
          chapterLabel: sel.options[sel.selectedIndex].text
        });
      });
    }
  }

  /* ---------------- 学习进度 ---------------- */
  var KEY = "patho.done.v1";
  function readDone() {
    try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch (e) { return []; }
  }
  function writeDone(a) {
    try { localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) {}
  }
  var doneBtn = $("#doneBtn");
  if (doneBtn) {
    var slug = doneBtn.getAttribute("data-slug");
    var done = readDone();
    var isOn = done.indexOf(slug) >= 0;
    doneBtn.classList.toggle("on", isOn);
    doneBtn.querySelector("em").textContent = isOn ? "已学" : "标记为已学";
    doneBtn.addEventListener("click", function () {
      var d = readDone(), k = d.indexOf(slug);
      if (k >= 0) d.splice(k, 1); else d.push(slug);
      writeDone(d);
      var on = k < 0;
      doneBtn.classList.toggle("on", on);
      doneBtn.querySelector("em").textContent = on ? "已学" : "标记为已学";
      if (window.PROGRESS_RING) updateRing();
    });
  }
  function updateRing() {
    var d = readDone();
    var total = window.TOTAL_LECTURES || 0;
    var n = d.filter(function (s) { return window.LECTURE_SLUGS && window.LECTURE_SLUGS.indexOf(s) >= 0; }).length;
    var p = total ? Math.round(n / total * 100) : 0;
    $$("[data-progress]").forEach(function (el) {
      el.textContent = n + " / " + total + " 讲已学（" + p + "%）";
    });
    $$("[data-progress-bar]").forEach(function (el) { el.style.width = p + "%"; });
  }
  updateRing();

  /* ---------------- 搜索 ---------------- */
  function hi(text, q) {
    if (!q) return esc(text);
    var i = text.toLowerCase().indexOf(q.toLowerCase());
    if (i < 0) return esc(text);
    return esc(text.slice(0, i)) + "<mark>" + esc(text.slice(i, i + q.length)) + "</mark>" + esc(text.slice(i + q.length));
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function runSearch(q, box) {
    var idx = window.IDX || [];
    q = (q || "").trim();
    if (!q) { box.innerHTML = '<p class="empty">输入关键词：如“异型性”“血栓”“肾小球”。</p>'; return; }
    var hits = [];
    idx.forEach(function (it) {
      var hay = (it.t + " " + (it.k || "")).toLowerCase();
      var i = hay.indexOf(q.toLowerCase());
      if (i >= 0) hits.push({ it: it, score: i });
    });
    hits.sort(function (a, b) { return a.score - b.score; });
    if (!hits.length) { box.innerHTML = '<p class="empty">没有找到“' + esc(q) + '”。可尝试更短的关键词，或换个术语（含英文）。</p>'; return; }
    box.innerHTML = hits.slice(0, 80).map(function (h) {
      var it = h.it;
      return '<a class="resitem" href="' + it.u + '"><span class="ty">' + it.ty + "</span><div><h4>" +
        hi(it.t, q) + "</h4><p>" + esc(it.s || "") + "</p></div></a>";
    }).join("") + '<p class="note">共 ' + hits.length + " 条结果" + (hits.length > 80 ? "，仅显示前 80 条" : "") + "</p>";
  }
  var sBox = $("#searchResults");
  if (sBox) {
    var sInput = $("#searchInput");
    var q0 = new URLSearchParams(location.search).get("q") || "";
    if (q0) sInput.value = q0;
    sInput.addEventListener("input", function () { runSearch(this.value, sBox); });
    sInput.addEventListener("keydown", function (e) {
      if (e.key === "Enter") { e.preventDefault(); runSearch(this.value, sBox); }
    });
    runSearch(q0, sBox);
    sInput.focus();
  }

  /* ---------------- 术语过滤 ---------------- */
  var gq = $("#glossQ");
  if (gq) {
    var rows = $$(".gtable tbody tr");
    function gf() {
      var q = gq.value.trim().toLowerCase();
      var grp = $("[data-gon].on");
      var g = grp ? grp.getAttribute("data-gon") : "all";
      var n = 0;
      rows.forEach(function (r) {
        var okQ = !q || (r.textContent || "").toLowerCase().indexOf(q) >= 0;
        var okG = g === "all" || r.getAttribute("data-g") === g;
        r.style.display = (okQ && okG) ? "" : "none";
        if (okQ && okG) n++;
      });
      var cnt = $("#glossCount");
      if (cnt) cnt.textContent = "显示 " + n + " 条";
    }
    gq.addEventListener("input", gf);
    $$("[data-gon]").forEach(function (b) {
      b.addEventListener("click", function () {
        $$("[data-gon]").forEach(function (x) { x.classList.remove("on"); });
        b.classList.add("on");
        gf();
      });
    });
    gf();
  }

  /* ---------------- Muir 图谱过滤 ---------------- */
  var mq = $("#muirQ");
  if (mq) {
    var msecs = $$(".muir-ch");
    var mbtns = $$("#muirChips [data-mch]");
    var mtotal = $$(".muir-ch .fig").length;
    function mf() {
      var q = mq.value.trim().toLowerCase();
      var sel = $("#muirChips [data-mch].on");
      var ch = sel ? sel.getAttribute("data-mch") : "all";
      var n = 0;
      msecs.forEach(function (sec) {
        var cards = $$(".fig", sec);
        var show = 0;
        cards.forEach(function (c) {
          var okQ = !q || (c.textContent || "").toLowerCase().indexOf(q) >= 0;
          c.style.display = okQ ? "" : "none";
          if (okQ) show++;
        });
        var okCh = ch === "all" || sec.getAttribute("data-mch") === ch;
        sec.style.display = (okCh && show) ? "" : "none";
        if (okCh) n += show;
      });
      var cnt = $("#muirCount");
      if (cnt) cnt.textContent = "显示 " + n + " / " + mtotal + " 图";
    }
    mq.addEventListener("input", mf);
    mbtns.forEach(function (b) {
      b.addEventListener("click", function () {
        mbtns.forEach(function (x) { x.classList.remove("on"); });
        b.classList.add("on");
        mf();
      });
    });
    mf();
  }

  /* ---------------- 术语高亮跳转（讲稿内） ---------------- */
  $$("[data-jump]").forEach(function (a) {
    a.addEventListener("click", function () {});
  });

  /* ---------------- P2·术语 hover 卡 ---------------- */
  var card = null;
  function cardEl() {
    if (card) return card;
    card = document.createElement("div");
    card.id = "kgCard";
    document.body.appendChild(card);
    return card;
  }
  function fillCard(id, t) {
    var c = cardEl();
    c.innerHTML = "<b>" + t.z + "</b><span class=\"en\">" + (t.e || "") + "</span>" +
      "<div class=\"meta\">" + (t.c || "术语") + (t.d ? " · 覆盖 " + t.d + " 讲" : "") + "</div>" +
      (t.n ? "<p>" + t.n + "</p>" : "") +
      "<a href=\"../glossary.html#" + id + "\">在术语表中查看 →</a>";
    return c;
  }
  function place(el, c) {
    var r = el.getBoundingClientRect();
    var w = 290, h = c.offsetHeight || 120;
    var left = Math.max(8, Math.min(r.left, window.innerWidth - w - 12));
    var top = r.bottom + 8;
    if (top + h > window.innerHeight - 8) top = Math.max(8, r.top - h - 8);
    c.style.left = left + "px";
    c.style.top = top + "px";
    c.style.display = "block";
  }
  document.addEventListener("mouseover", function (e) {
    var el = e.target.closest ? e.target.closest(".kg-t") : null;
    if (!el) return;
    var t = (window.KG_T || {})[el.getAttribute("data-t")];
    if (!t) return;
    place(el, fillCard(el.getAttribute("data-t"), t));
  });
  document.addEventListener("mouseout", function (e) {
    var el = e.target.closest ? e.target.closest(".kg-t") : null;
    if (el && card) card.style.display = "none";
  });
  document.addEventListener("click", function (e) {
    var el = e.target.closest ? e.target.closest(".kg-t") : null;
    if (el) location.href = "../glossary.html#" + el.getAttribute("data-t");
  });
})();
