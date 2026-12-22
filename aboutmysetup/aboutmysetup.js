/* About My Setup - card builder component.
 * Plain JavaScript, no dependencies. Requires window.AML_CATALOG (catalog.js).
 */
(function () {
  "use strict";

  var VERSION = "2.2.4";
  var DEFAULT_STORAGE_KEY = "lgl-aboutmysetup:v2";
  var STORAGE_VERSION = 2;
  var MAX_LEN = 32;
  var MAX_LOGO_BYTES = 2 * 1024 * 1024;
  var MAX_STORED_LOGO_CHARS = 2000000;
  var LOGO_SIZE = 256;
  var LOGO_TYPES = ["image/png", "image/jpeg", "image/webp", "image/svg+xml", "image/gif"];
  var DESIGN = 720;
  var SCALE = 2;
  var TILE_W = 162;
  var TILE_H = 190;
  var TILE_X = [18, 192, 366, 540];
  var TILE_Y = [108, 310, 512, 714];
  var CANVAS_H_BASE = 922;
  var CANVAS_H_FOOTER = 986;
  var FOOTER_Y = 916;
  var FOOTER_H = 52;
  var EXPORT_NAME = "about-my-setup.png";
  var PROBE_PNG_B64 = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNgYGBgAAAABQABeqhXUAAAAABJRU5ErkJggg==";

  var ACTIVE = [];
  var INSTANCE_SEQ = 0;
  var LOGOS = {};
  var LOGO_ERRORS = {};
  var CAT_INDEX = {};

  var SCRIPT_BASE = (function () {
    try {
      var cs = document.currentScript;
      if (cs && cs.src) return new URL(".", cs.src).href;
    } catch (e) {}
    try {
      var scripts = document.getElementsByTagName("script");
      for (var i = scripts.length - 1; i >= 0; i--) {
        var src = scripts[i].src || "";
        if (/aboutmysetup\.js(?:[?#]|$)/.test(src)) return new URL(".", src).href;
      }
      var base = document.baseURI || (window.location && window.location.href) || "";
      if (base) return new URL("aboutmysetup/", base).href;
    } catch (e2) {}
    return "";
  })();

  function getCatalog() {
    return window.AML_CATALOG || null;
  }

  function normalizeKey(value) {
    return String(value == null ? "" : value)
      .replace(/\s+/g, " ")
      .replace(/[\u0000-\u001F\u007F]/g, "")
      .trim()
      .toLowerCase();
  }

  function normalizeText(value, maxLen) {
    var s = String(value == null ? "" : value)
      .replace(/\s+/g, " ")
      .replace(/[\u0000-\u001F\u007F]/g, "")
      .trim();
    if (maxLen && s.length > maxLen) s = s.slice(0, maxLen).trim();
    return s;
  }

  function normalizeUsername(value) {
    var s = String(value == null ? "" : value).replace(/[\u0000-\u001F\u007F]/g, "");
    s = s.replace(/\s+/g, "").replace(/^@+/, "");
    if (s.length > MAX_LEN) s = s.slice(0, MAX_LEN);
    return s;
  }

  function compareLabels(a, b) {
    return String(a).localeCompare(String(b), "en", { sensitivity: "base", numeric: true });
  }

  function getIndex(catId) {
    if (CAT_INDEX[catId]) return CAT_INDEX[catId];
    var cat = getCatalog();
    var entries = (cat && cat.catalogs && cat.catalogs[catId]) || [];
    var labelMap = Object.create(null);
    var aliasMap = Object.create(null);
    var i, j, entry, key;
    for (i = 0; i < entries.length; i++) {
      entry = entries[i];
      key = normalizeKey(entry.label);
      if (!(key in labelMap)) labelMap[key] = entry;
    }
    for (i = 0; i < entries.length; i++) {
      entry = entries[i];
      var aliases = entry.aliases || [];
      for (j = 0; j < aliases.length; j++) {
        key = normalizeKey(aliases[j]);
        if (!key || key in labelMap || key in aliasMap) continue;
        aliasMap[key] = entry;
      }
    }
    CAT_INDEX[catId] = { entries: entries, labelMap: labelMap, aliasMap: aliasMap };
    return CAT_INDEX[catId];
  }

  function resolveEntry(catId, text) {
    var key = normalizeKey(text);
    if (!key) return null;
    var idx = getIndex(catId);
    return idx.labelMap[key] || idx.aliasMap[key] || null;
  }

  function filterEntries(catId, query) {
    var idx = getIndex(catId);
    var q = normalizeKey(query);
    var tokens = q ? q.split(" ") : [];
    var out = [];
    for (var i = 0; i < idx.entries.length; i++) {
      var entry = idx.entries[i];
      if (tokens.length) {
        var hay = [normalizeKey(entry.label)];
        var aliases = entry.aliases || [];
        for (var j = 0; j < aliases.length; j++) hay.push(normalizeKey(aliases[j]));
        var ok = true;
        for (var t = 0; t < tokens.length; t++) {
          var token = tokens[t];
          var found = false;
          for (var h = 0; h < hay.length; h++) {
            if (hay[h].indexOf(token) !== -1) { found = true; break; }
          }
          if (!found) { ok = false; break; }
        }
        if (!ok) continue;
      }
      out.push(entry);
    }
    out.sort(function (a, b) { return compareLabels(a.label, b.label); });
    return out;
  }

  function initials(text) {
    var s = normalizeText(text, 0);
    if (!s) return "--";
    var words = s.split(" ").filter(Boolean);
    var out;
    if (words.length >= 2) {
      out = Array.from(words[0])[0] + Array.from(words[1])[0];
    } else {
      out = Array.from(s).slice(0, 2).join("");
    }
    out = out.toUpperCase();
    return out || "--";
  }

  function pad2(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function normalizeBase(base) {
    var b = String(base == null ? "" : base);
    if (!b) return "";
    return b.charAt(b.length - 1) === "/" ? b : b + "/";
  }

  function base64ToBytes(b64) {
    var bin = atob(b64);
    var out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  function isPngDataUrl(value) {
    if (typeof value !== "string") return false;
    if (value.length > MAX_STORED_LOGO_CHARS) return false;
    if (!/^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(value)) return false;
    try {
      var bin = atob(value.slice("data:image/png;base64,".length));
      return bin.length > 8 && bin.charCodeAt(0) === 137 && bin.charCodeAt(1) === 80 &&
        bin.charCodeAt(2) === 78 && bin.charCodeAt(3) === 71;
    } catch (e) {
      return false;
    }
  }

  function reportLogoError(url) {
    if (LOGO_ERRORS[url]) return;
    LOGO_ERRORS[url] = true;
    var shown = url.indexOf("data:") === 0 ? "custom logo data URL" : url;
    try { console.error("LGLAboutMe: failed to load logo " + shown); } catch (e) {}
  }

  function getLogo(url) {
    if (LOGOS[url]) return LOGOS[url];
    var img = new Image();
    var rec = { status: "loading", img: img, url: url, waiters: [] };
    LOGOS[url] = rec;
    img.decoding = "async";
    img.onload = function () {
      rec.status = "loaded";
      var list = rec.waiters.splice(0);
      for (var i = 0; i < list.length; i++) list[i](rec);
      notifyLogoChange();
    };
    img.onerror = function () {
      rec.status = "error";
      reportLogoError(url);
      var list = rec.waiters.splice(0);
      for (var i = 0; i < list.length; i++) list[i](rec);
      notifyLogoChange();
    };
    img.src = url;
    return rec;
  }

  function notifyLogoChange() {
    for (var i = 0; i < ACTIVE.length; i++) {
      if (ACTIVE[i] && ACTIVE[i].scheduleDraw) ACTIVE[i].scheduleDraw();
    }
  }

  function waitForLogo(rec) {
    if (!rec || rec.status !== "loading") return Promise.resolve(rec);
    return new Promise(function (resolve) { rec.waiters.push(resolve); });
  }

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }

  function svgEl(tag, attrs) {
    var node = document.createElementNS("http://www.w3.org/2000/svg", tag);
    if (attrs) {
      for (var k in attrs) {
        if (Object.prototype.hasOwnProperty.call(attrs, k)) node.setAttribute(k, attrs[k]);
      }
    }
    return node;
  }

  function chevronSvg() {
    var svg = svgEl("svg", { viewBox: "0 0 12 12", width: "12", height: "12", "aria-hidden": "true", focusable: "false" });
    svg.appendChild(svgEl("path", { d: "M2.2 4.3 6 8.1l3.8-3.8", fill: "none", stroke: "currentColor", "stroke-width": "1.5", "stroke-linecap": "square" }));
    return svg;
  }

  function closeSvg() {
    var svg = svgEl("svg", { viewBox: "0 0 12 12", width: "11", height: "11", "aria-hidden": "true", focusable: "false" });
    svg.appendChild(svgEl("path", { d: "M2.5 2.5l7 7M9.5 2.5l-7 7", fill: "none", stroke: "currentColor", "stroke-width": "1.5", "stroke-linecap": "square" }));
    return svg;
  }

  function appendMonogram(container, text, isEmpty) {
    var span = el("span", "aml-mono" + (isEmpty ? " aml-mono--empty" : ""), text);
    container.appendChild(span);
  }

  /* ---------- colour + canvas drawing ---------- */

  function hexToRgb(hex) {
    var h = String(hex).replace(/^#/, "");
    if (h.length === 3) h = h.charAt(0) + h.charAt(0) + h.charAt(1) + h.charAt(1) + h.charAt(2) + h.charAt(2);
    if (h.length !== 6) return null;
    var n = parseInt(h, 16);
    if (isNaN(n)) return null;
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  function colorToRgba(color, alpha) {
    var c = String(color == null ? "" : color).trim();
    if (!c) return null;
    if (c.charAt(0) === "#") {
      var rgb = hexToRgb(c);
      if (!rgb) return null;
      return "rgba(" + rgb[0] + "," + rgb[1] + "," + rgb[2] + "," + alpha + ")";
    }
    var m = /^rgba?\(([^)]+)\)$/i.exec(c);
    if (m) {
      var parts = m[1].split(/[,\s\/]+/).filter(Boolean);
      var r = parseFloat(parts[0]);
      var g = parseFloat(parts[1]);
      var b = parseFloat(parts[2]);
      if (isFinite(r) && isFinite(g) && isFinite(b)) {
        return "rgba(" + r + "," + g + "," + b + "," + alpha + ")";
      }
    }
    return null;
  }

  function readPalette(node) {
    var cs = getComputedStyle(node);
    function v(name, fallback) {
      var raw = "";
      try { raw = cs.getPropertyValue(name); } catch (e) { raw = ""; }
      raw = raw ? raw.trim() : "";
      return raw || fallback;
    }
    return {
      bg: v("--bg", "#050505"),
      bg2: v("--bg-2", "#0b0b0b"),
      bg3: v("--bg-3", "#151515"),
      surface: v("--surface", "rgba(255,255,255,0.038)"),
      surface2: v("--surface-2", "rgba(255,255,255,0.06)"),
      line: v("--line", "rgba(255,255,255,0.14)"),
      lineStrong: v("--line-strong", "rgba(255,255,255,0.36)"),
      accent: v("--accent", "#f2f2f2"),
      accent2: v("--accent-2", "#c4c4c4"),
      accent3: v("--accent-3", "#6f6f6f"),
      accentSoft: v("--accent-soft", "rgba(255,255,255,0.10)"),
      ink: v("--ink", "#fbfbfb"),
      muted: v("--muted", "#b9b9b9"),
      faint: v("--faint", "#808080"),
      fontSans: v("--font-sans", 'Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif'),
      fontMono: v("--font-mono", '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace')
    };
  }

  function drawGlow(ctx, x, y, radius, color, alpha, height) {
    var c0 = colorToRgba(color, alpha);
    var c1 = colorToRgba(color, alpha * 0.35);
    var c2 = colorToRgba(color, 0);
    if (!c0 || !c1 || !c2) return;
    var g = ctx.createRadialGradient(x, y, radius * 0.04, x, y, radius);
    g.addColorStop(0, c0);
    g.addColorStop(0.55, c1);
    g.addColorStop(1, c2);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, DESIGN, height);
  }

  function drawHairlines(ctx, p, height) {
    var c = colorToRgba(p.ink, 0.03);
    if (!c) return;
    ctx.save();
    ctx.strokeStyle = c;
    ctx.lineWidth = 1;
    var ang = 25 * Math.PI / 180;
    var dx = Math.cos(ang);
    var dy = Math.sin(ang);
    var nx = -dy;
    var ny = dx;
    var midY = height / 2;
    for (var k = -1000; k <= 1000; k += 58) {
      var cx = 360 + nx * k;
      var cy = midY + ny * k;
      ctx.beginPath();
      ctx.moveTo(cx - dx * 700, cy - dy * 700);
      ctx.lineTo(cx + dx * 700, cy + dy * 700);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawCornerTicks(ctx, p, height) {
    var c = colorToRgba(p.accent, 0.55);
    if (!c) return;
    ctx.save();
    ctx.strokeStyle = c;
    ctx.lineWidth = 1.5;
    var len = 10;
    var bottom = height - 9;
    var corners = [[9, 9, 1, 1], [711, 9, -1, 1], [9, bottom, 1, -1], [711, bottom, -1, -1]];
    for (var i = 0; i < corners.length; i++) {
      var x = corners[i][0];
      var y = corners[i][1];
      var sx = corners[i][2];
      var sy = corners[i][3];
      ctx.beginPath();
      ctx.moveTo(x + sx * len, y);
      ctx.lineTo(x, y);
      ctx.lineTo(x, y + sy * len);
      ctx.stroke();
    }
    ctx.restore();
  }

  function fitSingleLine(ctx, text, maxW, maxSize, minSize, fontSans, weight) {
    var size;
    for (size = maxSize; size >= minSize; size--) {
      ctx.font = weight + " " + size + "px " + fontSans;
      if (ctx.measureText(text).width <= maxW) return { size: size, text: text };
    }
    size = minSize;
    ctx.font = weight + " " + size + "px " + fontSans;
    var chars = Array.from(text);
    var ell = "\u2026";
    while (chars.length > 1 && ctx.measureText(chars.join("") + ell).width > maxW) chars.pop();
    return { size: size, text: chars.join("") + ell };
  }

  function drawUsernameFooter(ctx, p, username) {
    var x = 18;
    var y = FOOTER_Y;
    var w = 684;
    var h = FOOTER_H;
    fillPanel(ctx, p, x, y, w, h);
    ctx.strokeStyle = p.line;
    ctx.lineWidth = 1;
    ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
    var cy = y + h / 2;

    var label = "USERNAME";
    var tracking = 1.8;
    ctx.font = "600 9px " + p.fontMono;
    var lw = trackedWidth(ctx, label, tracking);
    ctx.save();
    ctx.fillStyle = p.accent;
    ctx.textBaseline = "middle";
    ctx.textAlign = "left";
    var lx = x + 16;
    for (var i = 0; i < label.length; i++) {
      var ch = label.charAt(i);
      ctx.fillText(ch, lx, cy + 0.5);
      lx += ctx.measureText(ch).width + tracking;
    }
    var lineStart = x + 16 + lw + 12;
    var lineEnd = lineStart + 28;
    ctx.strokeStyle = p.accent;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(lineStart, cy);
    ctx.lineTo(lineEnd, cy);
    ctx.stroke();

    var right = x + w - 16;
    var text = "@" + username;
    var maxW = Math.max(60, right - (lineEnd + 16));
    var fit = fitSingleLine(ctx, text, maxW, 19, 11, p.fontSans, 800);
    ctx.font = "800 " + fit.size + "px " + p.fontSans;
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    ctx.fillStyle = p.ink;
    ctx.fillText(fit.text, right, cy + 1);
    if (fit.text.charAt(0) === "@" && fit.text.length > 1) {
      var fullW = ctx.measureText(fit.text).width;
      var atW = ctx.measureText("@").width;
      ctx.fillStyle = p.accent;
      ctx.fillText("@", right - (fullW - atW), cy + 1);
    }
    ctx.restore();
  }

  function trackedWidth(ctx, text, tracking) {
    var total = 0;
    for (var i = 0; i < text.length; i++) total += ctx.measureText(text.charAt(i)).width;
    return total + tracking * Math.max(0, text.length - 1);
  }

  function drawTracked(ctx, text, cx, y, tracking, color) {
    ctx.save();
    ctx.fillStyle = color;
    ctx.textBaseline = "alphabetic";
    ctx.textAlign = "left";
    var total = trackedWidth(ctx, text, tracking);
    var x = cx - total / 2;
    for (var i = 0; i < text.length; i++) {
      var ch = text.charAt(i);
      ctx.fillText(ch, x, y);
      x += ctx.measureText(ch).width + tracking;
    }
    ctx.restore();
  }

  function fillPanel(ctx, p, x, y, w, h) {
    ctx.fillStyle = p.bg2;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = p.surface;
    ctx.fillRect(x, y, w, h);
  }

  function drawHeader(ctx, p) {
    var x = 18, y = 18, w = 684, h = 78;
    fillPanel(ctx, p, x, y, w, h);
    ctx.strokeStyle = p.line;
    ctx.lineWidth = 1;
    ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);

    ctx.fillStyle = p.ink;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "800 32px " + p.fontSans;
    ctx.fillText("About My Setup", 360, 49);

    var sub = "LINUX GAMER LIFE EDITION";
    var tracking = 3.4;
    ctx.font = "600 11px " + p.fontMono;
    var tw = trackedWidth(ctx, sub, tracking);
    drawTracked(ctx, sub, 360, 76.5, tracking, p.accent);

    ctx.strokeStyle = p.line;
    ctx.lineWidth = 1;
    var lineY = 72.5;
    var gap = 22;
    var leftStart = 80;
    var leftEnd = 360 - tw / 2 - gap;
    var rightStart = 360 + tw / 2 + gap;
    var rightEnd = 640;
    if (leftEnd > leftStart) {
      ctx.beginPath();
      ctx.moveTo(leftStart, lineY);
      ctx.lineTo(leftEnd, lineY);
      ctx.stroke();
    }
    if (rightEnd > rightStart) {
      ctx.beginPath();
      ctx.moveTo(rightStart, lineY);
      ctx.lineTo(rightEnd, lineY);
      ctx.stroke();
    }
  }

  function wrapWords(ctx, text, maxW) {
    var words = text.split(/\s+/).filter(Boolean);
    var lines = [];
    var cur = "";
    for (var i = 0; i < words.length; i++) {
      var test = cur ? cur + " " + words[i] : words[i];
      if (!cur || ctx.measureText(test).width <= maxW) {
        cur = test;
      } else {
        lines.push(cur);
        cur = words[i];
      }
    }
    if (cur) lines.push(cur);
    return lines;
  }

  function ellipsizeText(ctx, text, maxW, maxLines) {
    var ell = "\u2026";
    var ellW = ctx.measureText(ell).width;
    var lines = [];
    var cur = "";
    var chars = Array.from(text);
    var truncated = false;
    for (var i = 0; i < chars.length; i++) {
      var ch = chars[i];
      var lastAllowed = lines.length === maxLines - 1;
      var limit = lastAllowed ? maxW - ellW : maxW;
      var test = cur + ch;
      if (cur && ctx.measureText(test).width > limit) {
        if (lastAllowed) { truncated = true; break; }
        lines.push(cur.replace(/\s+$/, ""));
        cur = ch === " " ? "" : ch;
      } else {
        if (!cur && ch === " ") continue;
        cur = test;
      }
    }
    if (truncated) {
      cur = cur.replace(/\s+$/, "");
      while (cur && ctx.measureText(cur + ell).width > maxW) cur = cur.slice(0, -1).replace(/\s+$/, "");
      cur = cur + ell;
    }
    if (cur) lines.push(cur);
    return lines.slice(0, maxLines);
  }

  function layoutValueText(ctx, text, maxW, maxLines, fontSans, weight) {
    var maxSize = 24;
    var minSize = 13;
    var size, lines, fits, i;
    for (size = maxSize; size >= minSize; size--) {
      ctx.font = weight + " " + size + "px " + fontSans;
      lines = wrapWords(ctx, text, maxW);
      fits = lines.length <= maxLines;
      if (fits) {
        for (i = 0; i < lines.length; i++) {
          if (ctx.measureText(lines[i]).width > maxW + 0.25) { fits = false; break; }
        }
      }
      if (fits) return { size: size, lines: lines };
    }
    size = minSize;
    ctx.font = weight + " " + size + "px " + fontSans;
    return { size: size, lines: ellipsizeText(ctx, text, maxW, maxLines) };
  }

  function drawMonogram(ctx, p, text, cx, cy, isEmpty) {
    var s = 46;
    ctx.fillStyle = p.surface2;
    ctx.fillRect(cx - s / 2, cy - s / 2, s, s);
    ctx.strokeStyle = p.lineStrong;
    ctx.lineWidth = 1;
    ctx.strokeRect(cx - s / 2 + 0.5, cy - s / 2 + 0.5, s - 1, s - 1);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    if (isEmpty) {
      ctx.font = "500 16px " + p.fontMono;
      ctx.fillStyle = p.faint;
      ctx.fillText("--", cx, cy + 0.5);
    } else {
      ctx.font = "800 17px " + p.fontSans;
      ctx.fillStyle = p.ink;
      ctx.fillText(text, cx, cy + 1);
    }
  }

  function drawContained(ctx, img, cx, cy, boxW, boxH) {
    var nw = img.naturalWidth || img.width || 1;
    var nh = img.naturalHeight || img.height || 1;
    var scale = Math.min(boxW / nw, boxH / nh);
    var dw = nw * scale;
    var dh = nh * scale;
    ctx.drawImage(img, cx - dw / 2, cy - dh / 2, dw, dh);
  }

  function drawTileIcon(ctx, p, entry, entryUrl, raw, customLogoUrl, cx, cy, boxW, boxH) {
    if (entry && entryUrl) {
      var rec = getLogo(entryUrl);
      if (rec.status === "loaded") {
        drawContained(ctx, rec.img, cx, cy, boxW, boxH);
        return;
      }
      drawMonogram(ctx, p, initials(entry.label), cx, cy, false);
      return;
    }
    var text = normalizeText(raw, 0);
    if (!text) {
      drawMonogram(ctx, p, "--", cx, cy, true);
      return;
    }
    if (customLogoUrl) {
      var crec = getLogo(customLogoUrl);
      if (crec.status === "loaded") {
        drawContained(ctx, crec.img, cx, cy, boxW, boxH);
        return;
      }
    }
    drawMonogram(ctx, p, initials(text), cx, cy, false);
  }

  /* ---------- mount ---------- */

  function mount(target, options) {
    if (typeof target === "string") target = document.querySelector(target);
    if (!target || target.nodeType !== 1) throw new Error("LGLAboutMe.mount: element not found.");
    if (target.__amlInstance) return target.__amlInstance;

    var cat = getCatalog();
    if (!cat || !cat.fields || !cat.catalogs) {
      throw new Error("LGLAboutMe: window.AML_CATALOG is missing. Load catalog.js before aboutmysetup.js.");
    }
    options = options || {};

    var fields = cat.fields.slice();
    var nFields = fields.length;
    var usernameDef = (cat.username && typeof cat.username === "object") ? cat.username : {
      key: "username", label: "Username", param: "aml-username", maxLength: MAX_LEN, placeholder: "optional"
    };
    var usernameKey = usernameDef.key || "username";
    var persist = options.persist !== undefined ? options.persist !== false : target.getAttribute("data-aml-persist") !== "false";
    var readQuery = options.readQuery !== undefined ? options.readQuery !== false : target.getAttribute("data-aml-query") !== "false";
    var storageKey = options.storageKey || target.getAttribute("data-aml-storage-key") || DEFAULT_STORAGE_KEY;
    var baseUrl = normalizeBase(options.baseUrl != null ? options.baseUrl : (target.getAttribute("data-aml-base") || SCRIPT_BASE));
    var seq = ++INSTANCE_SEQ;
    var idPrefix = "aml" + seq + "-";

    var fieldState = {};
    var usernameState = { raw: "" };
    var customLogos = {};
    var destroyed = false;
    var readyFired = false;
    var rafId = 0;
    var readyCallbacks = [];
    var clearArmed = false;
    var clearTimer = 0;
    var busy = false;
    var usedDraft = false;
    var mo = null;

    function logoUrlFor(path) {
      return baseUrl + path;
    }

    function exampleText(field) {
      return cat.example && typeof cat.example[field.key] === "string" ? cat.example[field.key] : "";
    }

    function exampleUsername() {
      return cat.example && typeof cat.example[usernameKey] === "string" ? normalizeUsername(cat.example[usernameKey]) : "";
    }

    function logicalCanvasHeight() {
      return usernameState.raw ? CANVAS_H_FOOTER : CANVAS_H_BASE;
    }

    function exportPixelHeight() {
      return logicalCanvasHeight() * SCALE;
    }

    function resolveRaw(field, text) {
      var clean = normalizeText(text, MAX_LEN);
      if (!clean) return "";
      var entry = resolveEntry(field.catalog, clean);
      return entry ? entry.label : clean;
    }

    function isCustomValue(field, raw) {
      return !!raw && !resolveEntry(field.catalog, raw);
    }

    /* ---------- storage ---------- */

    function readDraft() {
      if (!persist) return null;
      try {
        var raw = window.localStorage.getItem(storageKey);
        if (!raw) return null;
        var obj = JSON.parse(raw);
        if (!obj || typeof obj !== "object" || Array.isArray(obj)) return null;
        if (obj.version !== STORAGE_VERSION) return null;
        var ans = obj.answers;
        if (!ans || typeof ans !== "object" || Array.isArray(ans)) return null;
        var out = {};
        var found = false;
        for (var i = 0; i < nFields; i++) {
          var key = fields[i].key;
          if (Object.prototype.hasOwnProperty.call(ans, key) && typeof ans[key] === "string") {
            out[key] = ans[key];
            found = true;
          }
        }
        if (Object.prototype.hasOwnProperty.call(ans, usernameKey) && typeof ans[usernameKey] === "string") {
          out[usernameKey] = ans[usernameKey];
          found = true;
        }
        if (!found) return null;
        var logos = {};
        if (obj.logos && typeof obj.logos === "object" && !Array.isArray(obj.logos)) {
          for (var j = 0; j < nFields; j++) {
            var lk = fields[j].key;
            if (Object.prototype.hasOwnProperty.call(obj.logos, lk) && isPngDataUrl(obj.logos[lk])) {
              logos[lk] = obj.logos[lk];
            }
          }
        }
        return { answers: out, logos: logos };
      } catch (e) {
        return null;
      }
    }

    function persistDraft() {
      if (!persist) return false;
      var payload = { version: STORAGE_VERSION, answers: getAnswers(), logos: getCustomLogos() };
      try {
        window.localStorage.setItem(storageKey, JSON.stringify(payload));
        setSaved("AUTO-SAVED", false);
        return true;
      } catch (e) {
        setSaved("NOT SAVED", true);
        return false;
      }
    }

    function setSaved(text, isError) {
      inst.savedEl.textContent = text;
      inst.savedEl.classList.toggle("is-error", !!isError);
    }

    /* ---------- state ---------- */

    function getAnswers() {
      var out = {};
      for (var i = 0; i < nFields; i++) {
        var key = fields[i].key;
        out[key] = fieldState[key].raw;
      }
      out[usernameKey] = usernameState.raw;
      return out;
    }

    function applyLayer(answers, layer, prevLayerAnswers, logos) {
      var i, field;
      for (i = 0; i < nFields; i++) {
        field = fields[i];
        if (!Object.prototype.hasOwnProperty.call(layer, field.key)) continue;
        var val = layer[field.key];
        if (val === undefined) continue;
        if (val === null) { answers[field.key] = ""; val = ""; }
        else if (typeof val !== "string" && typeof val !== "number") continue;
        else val = String(val);
        answers[field.key] = resolveRaw(field, val);
        if (logos && Object.prototype.hasOwnProperty.call(logos, field.key)) {
          if (prevLayerAnswers && prevLayerAnswers[field.key] !== answers[field.key]) {
            delete logos[field.key];
          }
        }
      }
      if (Object.prototype.hasOwnProperty.call(layer, usernameKey)) {
        var uval = layer[usernameKey];
        if (uval === undefined) return;
        if (uval === null) uval = "";
        else if (typeof uval !== "string" && typeof uval !== "number") return;
        answers[usernameKey] = normalizeUsername(String(uval));
      }
    }

    function buildInitialState() {
      var answers = {};
      var i, field;
      for (i = 0; i < nFields; i++) {
        field = fields[i];
        answers[field.key] = "";
      }
      answers[usernameKey] = "";
      var draftLogos = {};
      var draftAnswers = null;
      if (persist) {
        var draft = readDraft();
        if (draft) {
          usedDraft = true;
          draftAnswers = {};
          for (i = 0; i < nFields; i++) {
            field = fields[i];
            if (Object.prototype.hasOwnProperty.call(draft.answers, field.key)) {
              answers[field.key] = resolveRaw(field, draft.answers[field.key]);
            }
            draftAnswers[field.key] = answers[field.key];
          }
          if (Object.prototype.hasOwnProperty.call(draft.answers, usernameKey)) {
            answers[usernameKey] = normalizeUsername(draft.answers[usernameKey]);
          }
          draftAnswers[usernameKey] = answers[usernameKey];
          for (i = 0; i < nFields; i++) {
            field = fields[i];
            if (draft.logos[field.key]) draftLogos[field.key] = draft.logos[field.key];
          }
        }
      }
      if (readQuery) {
        try {
          var params = new URLSearchParams(window.location.search);
          var qlayer = {};
          var hasQ = false;
          for (i = 0; i < nFields; i++) {
            field = fields[i];
            if (params.has(field.param)) {
              qlayer[field.key] = params.get(field.param);
              hasQ = true;
            }
          }
          if (params.has(usernameDef.param || "aml-username")) {
            qlayer[usernameKey] = params.get(usernameDef.param || "aml-username");
            hasQ = true;
          }
          if (hasQ) applyLayer(answers, qlayer, draftAnswers, draftLogos);
        } catch (e) {}
      }
      if (options.answers && typeof options.answers === "object") {
        applyLayer(answers, options.answers, draftAnswers, draftLogos);
      }
      for (i = 0; i < nFields; i++) {
        field = fields[i];
        fieldState[field.key] = { field: field, raw: answers[field.key] || "", ui: null };
      }
      usernameState.raw = answers[usernameKey] || "";
      for (i = 0; i < nFields; i++) {
        field = fields[i];
        if (draftLogos[field.key] && isCustomValue(field, answers[field.key])) {
          customLogos[field.key] = draftLogos[field.key];
        }
      }
    }

    /* ---------- events ---------- */

    function fire(name, detail) {
      var ev;
      var d = detail || { answers: getAnswers() };
      try {
        ev = new CustomEvent(name, { detail: d, bubbles: true });
      } catch (e) {
        ev = document.createEvent("CustomEvent");
        ev.initCustomEvent(name, true, false, d);
      }
      if (inst.root) inst.root.dispatchEvent(ev);
    }

    function dispatchChange() {
      fire("aml:change", { answers: getAnswers() });
    }

    /* ---------- status ---------- */

    function setStatus(message, isError) {
      inst.statusEl.textContent = message;
      inst.statusEl.classList.toggle("is-error", !!isError);
      if (message) inst.statusEl.classList.add("has-message");
      else inst.statusEl.classList.remove("has-message");
    }

    /* ---------- icons in DOM ---------- */

    function fillIcon(container, entry, rawText, customLogoUrl) {
      while (container.firstChild) container.removeChild(container.firstChild);
      if (entry && entry.logo) {
        var url = logoUrlFor(entry.logo);
        var rec = LOGOS[url];
        if (rec && rec.status === "error") {
          appendMonogram(container, initials(entry.label), false);
          return;
        }
        var img = document.createElement("img");
        img.alt = "";
        img.draggable = false;
        img.src = url;
        img.addEventListener("error", function () {
          reportLogoError(url);
          if (img.parentNode === container) {
            while (container.firstChild) container.removeChild(container.firstChild);
            appendMonogram(container, initials(entry.label), false);
          }
        });
        container.appendChild(img);
        return;
      }
      var text = normalizeText(rawText, 0);
      if (!text) {
        appendMonogram(container, "--", true);
        return;
      }
      if (customLogoUrl) {
        var cimg = document.createElement("img");
        cimg.alt = "";
        cimg.draggable = false;
        cimg.src = customLogoUrl;
        cimg.addEventListener("error", function () {
          if (cimg.parentNode === container) {
            while (container.firstChild) container.removeChild(container.firstChild);
            appendMonogram(container, initials(text), false);
          }
        });
        container.appendChild(cimg);
        return;
      }
      appendMonogram(container, initials(text), false);
    }

    /* ---------- logo control ---------- */

    function updateLogoControl(ui) {
      var field = ui.field;
      var fs = fieldState[field.key];
      var raw = fs.raw;
      var custom = isCustomValue(field, raw);
      var logo = custom ? customLogos[field.key] : null;
      ui.logoCtl.hidden = !custom;
      if (!custom) return;
      ui.logoCtl.setAttribute("aria-label", "Custom logo for " + field.label);
      fillIcon(ui.logoThumb, null, raw, logo || null);
      var has = !!logo;
      ui.logoAddBtn.textContent = has ? "Replace logo" : "Add logo";
      ui.logoAddBtn.setAttribute("aria-label", (has ? "Replace" : "Add") + " logo for " + field.label);
      ui.logoRemoveBtn.hidden = !has;
      ui.logoRemoveBtn.setAttribute("aria-label", "Remove logo for " + field.label);
      ui.logoFile.setAttribute("aria-label", "Upload a logo image for " + field.label);
    }

    function handleLogoFile(ui, file) {
      var field = ui.field;
      if (!file) return;
      var type = String(file.type || "").toLowerCase();
      if (LOGO_TYPES.indexOf(type) === -1) {
        setStatus("Logo not added: choose a PNG, JPEG, WebP, SVG or GIF image.", true);
        return;
      }
      if (!file.size || file.size > MAX_LOGO_BYTES) {
        setStatus("Logo not added: the file must be 2 MB or smaller.", true);
        return;
      }
      var reader = new FileReader();
      reader.onerror = function () {
        setStatus("Logo not added: the file could not be read.", true);
      };
      reader.onload = function () {
        var source = String(reader.result || "");
        if (!source) {
          setStatus("Logo not added: the file could not be read.", true);
          return;
        }
        var img = new Image();
        img.onerror = function () {
          setStatus("Logo not added: the file could not be decoded as an image.", true);
        };
        img.onload = function () {
          try {
            var w = img.naturalWidth || img.width;
            var h = img.naturalHeight || img.height;
            if (!w || !h) throw new Error("empty image");
            var canvas = document.createElement("canvas");
            canvas.width = LOGO_SIZE;
            canvas.height = LOGO_SIZE;
            var ctx = canvas.getContext("2d");
            ctx.clearRect(0, 0, LOGO_SIZE, LOGO_SIZE);
            ctx.imageSmoothingEnabled = true;
            ctx.imageSmoothingQuality = "high";
            var scale = Math.min(LOGO_SIZE / w, LOGO_SIZE / h);
            var dw = Math.max(1, Math.round(w * scale));
            var dh = Math.max(1, Math.round(h * scale));
            ctx.drawImage(img, Math.round((LOGO_SIZE - dw) / 2), Math.round((LOGO_SIZE - dh) / 2), dw, dh);
            var png = canvas.toDataURL("image/png");
            if (!isPngDataUrl(png)) throw new Error("encode failed");
            if (destroyed) return;
            var fs = fieldState[field.key];
            if (!isCustomValue(field, fs.raw)) {
              setStatus("Logo not added: the answer is no longer a custom value.", true);
              return;
            }
            var wasReplace = !!customLogos[field.key];
            customLogos[field.key] = png;
            getLogo(png);
            syncFieldUi(ui);
            scheduleDraw();
            var saved = persistDraft();
            if (!persist) {
              setStatus("Logo added for this session. Saving is off.");
            } else if (!saved) {
              setStatus("Logo added for this session, but it was not saved: browser storage is unavailable or full.", true);
            } else {
              setStatus(wasReplace ? "Logo replaced." : "Logo added.");
            }
          } catch (err) {
            setStatus("Logo not added: the image could not be processed.", true);
          }
        };
        img.src = source;
      };
      reader.readAsDataURL(file);
    }

    /* ---------- field display + lists ---------- */

    function syncFieldUi(ui) {
      var field = ui.field;
      var fs = fieldState[field.key];
      var entry = fs.raw ? resolveEntry(field.catalog, fs.raw) : null;
      if (!isCustomValue(field, fs.raw)) delete customLogos[field.key];
      if (ui.input.value !== fs.raw) ui.input.value = fs.raw;
      ui.clearBtn.hidden = !(fs.raw || ui.input.value);
      fillIcon(ui.iconEl, entry, fs.raw, entry ? null : customLogos[field.key]);
      updateLogoControl(ui);
    }

    function closeList(ui) {
      if (!ui.open) return;
      ui.open = false;
      ui.items = [];
      ui.activeIndex = -1;
      ui.listEl.hidden = true;
      ui.listEl.classList.remove("aml-combo__list--up");
      ui.listEl.style.maxHeight = "";
      while (ui.listEl.firstChild) ui.listEl.removeChild(ui.listEl.firstChild);
      ui.input.setAttribute("aria-expanded", "false");
      ui.input.removeAttribute("aria-activedescendant");
      ui.comboEl.classList.remove("is-open");
    }

    function buildItems(ui, filterText) {
      var field = ui.field;
      var fs = fieldState[field.key];
      var typed = normalizeText(ui.input.value, MAX_LEN);
      var exact = typed ? resolveEntry(field.catalog, typed) : null;
      var entries = filterEntries(field.catalog, filterText);
      var items = entries.map(function (entry) { return { entry: entry }; });
      if (typed && !exact) items.push({ custom: typed });
      return items;
    }

    function positionList(ui) {
      var list = ui.listEl;
      list.classList.remove("aml-combo__list--up");
      list.style.maxHeight = "";
      if (!ui.open || list.hidden || !ui.items.length) return;

      var top = 0;
      var bottom = window.innerHeight || document.documentElement.clientHeight || 0;
      var node = ui.comboEl.parentNode;
      while (node && node.nodeType === 1) {
        var style = window.getComputedStyle(node);
        var clips = (style.overflow && style.overflow !== "visible") ||
          (style.overflowX && style.overflowX !== "visible") ||
          (style.overflowY && style.overflowY !== "visible");
        if (clips) {
          var rect = node.getBoundingClientRect();
          if (rect.top > top) top = rect.top;
          if (rect.bottom < bottom) bottom = rect.bottom;
        }
        node = node.parentNode;
      }

      var combo = ui.comboEl.getBoundingClientRect();
      var desired = Math.min(270, list.scrollHeight);
      var below = Math.max(0, bottom - combo.bottom - 4);
      var above = Math.max(0, combo.top - top - 4);
      var up = desired > below && above > below;
      if (up) list.classList.add("aml-combo__list--up");
      var available = up ? above : below;
      list.style.maxHeight = Math.max(80, Math.min(270, available)) + "px";
    }

    function renderList(ui, items, activeIndex) {
      var field = ui.field;
      var fs = fieldState[field.key];
      ui.items = items;
      while (ui.listEl.firstChild) ui.listEl.removeChild(ui.listEl.firstChild);
      if (!items.length) {
        ui.activeIndex = -1;
        ui.input.removeAttribute("aria-activedescendant");
        positionList(ui);
        return;
      }
      if (activeIndex >= items.length) activeIndex = items.length - 1;
      if (activeIndex < -1) activeIndex = -1;
      ui.activeIndex = activeIndex;
      var currentKey = fs.raw ? normalizeKey(fs.raw) : "";
      for (var i = 0; i < items.length; i++) {
        var item = items[i];
        var li = el("li", "aml-option");
        li.id = idPrefix + field.key + "-opt-" + i;
        li.setAttribute("role", "option");
        li.setAttribute("aria-selected", i === activeIndex ? "true" : "false");
        if (i === activeIndex) li.classList.add("is-active");
        if (item.custom != null) li.classList.add("aml-option--custom");
        if (item.entry && currentKey && normalizeKey(item.entry.label) === currentKey) li.classList.add("is-current");
        var icon = el("span", "aml-option__icon");
        if (item.entry) fillIcon(icon, item.entry, "", null);
        else appendMonogram(icon, initials(item.custom), false);
        li.appendChild(icon);
        var label = el("span", "aml-option__label", item.entry ? item.entry.label : 'Use "' + item.custom + '"');
        li.appendChild(label);
        (function (index) {
          li.addEventListener("mousedown", function (e) { e.preventDefault(); });
          li.addEventListener("click", function () { chooseItem(ui, index); });
        })(i);
        ui.listEl.appendChild(li);
      }
      positionList(ui);
      if (activeIndex >= 0) setActive(ui, activeIndex, true);
      else ui.input.removeAttribute("aria-activedescendant");
    }

    function setActive(ui, index, noScroll) {
      if (!ui.items.length) return;
      if (index < 0) index = ui.items.length - 1;
      if (index >= ui.items.length) index = 0;
      ui.activeIndex = index;
      var children = ui.listEl.children;
      for (var i = 0; i < children.length; i++) {
        var on = i === index;
        children[i].setAttribute("aria-selected", on ? "true" : "false");
        children[i].classList.toggle("is-active", on);
        if (on) {
          ui.input.setAttribute("aria-activedescendant", children[i].id);
          if (!noScroll && children[i].scrollIntoView) {
            children[i].scrollIntoView({ block: "nearest" });
          }
        }
      }
    }

    function openList(ui, filterText, selectCurrent) {
      var field = ui.field;
      var fs = fieldState[field.key];
      ui.open = true;
      var items = buildItems(ui, filterText || "");
      var active = selectCurrent ? -1 : 0;
      if (selectCurrent && fs.raw) {
        var key = normalizeKey(fs.raw);
        for (var i = 0; i < items.length; i++) {
          if (items[i].entry && normalizeKey(items[i].entry.label) === key) { active = i; break; }
        }
        if (active === -1) {
          for (i = 0; i < items.length; i++) {
            if (items[i].custom != null) { active = i; break; }
          }
        }
        if (active === -1) active = 0;
      }
      ui.listEl.hidden = false;
      ui.input.setAttribute("aria-expanded", "true");
      ui.comboEl.classList.add("is-open");
      renderList(ui, items, active);
    }

    function updatePreviewMeta() {
      var dims = "1440 \u00D7 " + exportPixelHeight();
      if (inst.sizeEl) inst.sizeEl.textContent = dims + " PNG";
      if (inst.hintEl) inst.hintEl.textContent = "Live preview. Download, copy or share exports a " + dims + " PNG from this canvas.";
      if (inst.downloadBtn) inst.downloadBtn.title = "Download the " + dims + " PNG";
      if (inst.copyBtn) inst.copyBtn.title = "Copy the " + dims + " PNG to the clipboard";
      if (inst.shareBtn) inst.shareBtn.title = "Share the " + dims + " PNG";
    }

    function ensureCanvasSize() {
      var tw = DESIGN * SCALE;
      var th = logicalCanvasHeight() * SCALE;
      if (inst.canvas.width !== tw || inst.canvas.height !== th) {
        inst.canvas.width = tw;
        inst.canvas.height = th;
      }
    }

    function updateMeta() {
      var count = 0;
      var parts = [];
      for (var i = 0; i < nFields; i++) {
        var field = fields[i];
        var raw = fieldState[field.key].raw;
        if (raw) count++;
        parts.push(field.label + ": " + (raw || "Not set"));
      }
      inst.countEl.textContent = count + " / " + nFields + " answered";
      var dims = "1440 \u00D7 " + exportPixelHeight();
      var label = "About My Setup card preview (" + dims + " PNG). " + parts.join(". ") + ".";
      if (usernameState.raw) label += " Username: @" + usernameState.raw + ".";
      inst.canvas.setAttribute("aria-label", label);
      updatePreviewMeta();
    }

    function persistAndNotify(changed) {
      if (changed) {
        var saved = persistDraft();
        dispatchChange();
        return saved;
      }
      return true;
    }

    function commitField(ui, text, close) {
      var field = ui.field;
      var fs = fieldState[field.key];
      var newRaw = resolveRaw(field, text);
      var changed = newRaw !== fs.raw;
      if (changed) {
        delete customLogos[field.key];
        fs.raw = newRaw;
      }
      if (!isCustomValue(field, newRaw)) delete customLogos[field.key];
      syncFieldUi(ui);
      if (close) closeList(ui);
      updateMeta();
      scheduleDraw();
      if (changed) {
        persistAndNotify(true);
      }
    }

    function chooseItem(ui, index) {
      var item = ui.items[index];
      if (!item) return;
      var value = item.entry ? item.entry.label : item.custom;
      commitField(ui, value, true);
    }

    /* ---------- create field ---------- */

    function createField(field, number) {
      var fs = fieldState[field.key];
      var inputId = idPrefix + field.key + "-input";
      var listId = idPrefix + field.key + "-list";

      var wrap = el("div", "aml-field");
      wrap.setAttribute("data-field", field.key);

      var label = el("label", "aml-field__label");
      label.htmlFor = inputId;
      label.appendChild(el("span", "aml-field__num", "[" + pad2(number) + "]"));
      label.appendChild(el("span", "aml-field__name", field.label));
      wrap.appendChild(label);

      var combo = el("div", "aml-combo");
      var icon = el("span", "aml-combo__icon");
      icon.setAttribute("aria-hidden", "true");
      combo.appendChild(icon);

      var input = el("input", "aml-combo__input");
      input.type = "text";
      input.id = inputId;
      input.setAttribute("role", "combobox");
      input.setAttribute("aria-expanded", "false");
      input.setAttribute("aria-controls", listId);
      input.setAttribute("aria-autocomplete", "list");
      input.setAttribute("aria-haspopup", "listbox");
      input.setAttribute("autocomplete", "off");
      input.setAttribute("autocapitalize", "off");
      input.setAttribute("autocorrect", "off");
      input.setAttribute("spellcheck", "false");
      input.setAttribute("maxlength", String(MAX_LEN));
      input.setAttribute("placeholder", "Not set");
      combo.appendChild(input);

      var clearBtn = el("button", "aml-combo__clear");
      clearBtn.type = "button";
      clearBtn.tabIndex = -1;
      clearBtn.hidden = true;
      clearBtn.setAttribute("aria-label", "Clear " + field.label);
      clearBtn.appendChild(closeSvg());
      combo.appendChild(clearBtn);

      var toggleBtn = el("button", "aml-combo__toggle");
      toggleBtn.type = "button";
      toggleBtn.tabIndex = -1;
      toggleBtn.setAttribute("aria-label", "Show options for " + field.label);
      var chev = chevronSvg();
      chev.setAttribute("class", "aml-combo__chev");
      toggleBtn.appendChild(chev);
      combo.appendChild(toggleBtn);

      var listEl = el("ul", "aml-combo__list");
      listEl.id = listId;
      listEl.setAttribute("role", "listbox");
      listEl.setAttribute("aria-label", field.label + " options");
      listEl.hidden = true;
      combo.appendChild(listEl);
      wrap.appendChild(combo);

      var logoCtl = el("div", "aml-logoctl");
      logoCtl.hidden = true;
      logoCtl.setAttribute("role", "group");
      logoCtl.setAttribute("aria-label", "Custom logo for " + field.label);
      var logoThumb = el("span", "aml-logoctl__thumb");
      logoThumb.setAttribute("aria-hidden", "true");
      logoCtl.appendChild(logoThumb);
      var logoText = el("span", "aml-logoctl__label", "Local logo");
      logoCtl.appendChild(logoText);
      var logoActions = el("span", "aml-logoctl__actions");
      var logoAddBtn = el("button", "aml-logoctl__btn");
      logoAddBtn.type = "button";
      logoAddBtn.textContent = "Add logo";
      logoActions.appendChild(logoAddBtn);
      var logoRemoveBtn = el("button", "aml-logoctl__btn aml-logoctl__btn--remove");
      logoRemoveBtn.type = "button";
      logoRemoveBtn.textContent = "Remove logo";
      logoRemoveBtn.hidden = true;
      logoActions.appendChild(logoRemoveBtn);
      logoCtl.appendChild(logoActions);
      var logoFile = el("input", "aml-logoctl__file");
      logoFile.type = "file";
      logoFile.accept = "image/png,image/jpeg,image/webp,image/svg+xml,image/gif";
      logoFile.tabIndex = -1;
      logoFile.hidden = true;
      logoCtl.appendChild(logoFile);
      wrap.appendChild(logoCtl);

      var ui = {
        field: field, wrap: wrap, comboEl: combo, input: input, iconEl: icon,
        clearBtn: clearBtn, toggleBtn: toggleBtn, listEl: listEl,
        logoCtl: logoCtl, logoThumb: logoThumb, logoAddBtn: logoAddBtn,
        logoRemoveBtn: logoRemoveBtn, logoFile: logoFile,
        open: false, items: [], activeIndex: -1
      };

      function preventBlur(btn) {
        btn.addEventListener("mousedown", function (e) { e.preventDefault(); });
      }

      input.addEventListener("focus", function () {
        try { input.select(); } catch (e) {}
        openList(ui, "", true);
      });

      input.addEventListener("click", function () {
        if (!ui.open) openList(ui, "", true);
      });

      input.addEventListener("input", function () {
        clearBtn.hidden = !input.value;
        if (!ui.open) {
          ui.open = true;
          ui.listEl.hidden = false;
          input.setAttribute("aria-expanded", "true");
          combo.classList.add("is-open");
        }
        var items = buildItems(ui, input.value);
        renderList(ui, items, normalizeText(input.value, MAX_LEN) ? 0 : -1);
      });

      input.addEventListener("keydown", function (e) {
        if (e.isComposing) return;
        var key = e.key;
        if (key === "ArrowDown" || key === "ArrowUp") {
          e.preventDefault();
          if (!ui.open) { openList(ui, "", true); return; }
          if (!ui.items.length) return;
          setActive(ui, ui.activeIndex + (key === "ArrowDown" ? 1 : -1));
          return;
        }
        if (key === "Home" || key === "End") {
          if (!ui.open || !ui.items.length) return;
          e.preventDefault();
          setActive(ui, key === "Home" ? 0 : ui.items.length - 1);
          return;
        }
        if (key === "Enter") {
          e.preventDefault();
          if (ui.open && ui.activeIndex >= 0 && ui.items[ui.activeIndex]) {
            chooseItem(ui, ui.activeIndex);
          } else {
            commitField(ui, input.value, true);
          }
          return;
        }
        if (key === "Escape") {
          e.preventDefault();
          e.stopPropagation();
          input.value = fs.raw;
          syncFieldUi(ui);
          closeList(ui);
          return;
        }
        if (key === "Tab") {
          commitField(ui, input.value, true);
        }
      });

      input.addEventListener("blur", function (e) {
        var next = e.relatedTarget;
        if (next && combo.contains(next)) return;
        commitField(ui, input.value, true);
      });

      clearBtn.addEventListener("click", function () {
        commitField(ui, "", true);
        if (document.activeElement === input) input.focus();
      });
      preventBlur(clearBtn);

      toggleBtn.addEventListener("click", function () {
        if (ui.open) {
          commitField(ui, input.value, true);
        } else {
          input.focus();
          if (!ui.open) openList(ui, "", true);
        }
      });
      preventBlur(toggleBtn);

      logoAddBtn.addEventListener("click", function () {
        if (ui.logoCtl.hidden) return;
        try { logoFile.click(); } catch (e) {}
      });
      logoRemoveBtn.addEventListener("click", function () {
        var keyName = field.key;
        if (!customLogos[keyName]) return;
        delete customLogos[keyName];
        syncFieldUi(ui);
        scheduleDraw();
        var saved = persistDraft();
        if (!persist) setStatus("Logo removed for this session. Saving is off.");
        else if (!saved) setStatus("Logo removed for this session, but the change was not saved.", true);
        else setStatus("Logo removed.");
      });
      logoFile.addEventListener("change", function () {
        var file = logoFile.files && logoFile.files[0];
        logoFile.value = "";
        if (file) handleLogoFile(ui, file);
      });

      fs.ui = ui;
      return wrap;
    }

    /* ---------- instance skeleton ---------- */

    var inst = {
      el: target,
      root: null,
      canvas: null,
      ctx: null,
      countEl: null,
      savedEl: null,
      statusEl: null,
      sizeEl: null,
      hintEl: null,
      usernameInput: null,
      downloadBtn: null,
      copyBtn: null,
      shareBtn: null,
      exampleBtn: null,
      clearAllBtn: null,
      copySupported: false,
      shareSupported: false,
      scheduleDraw: function () { scheduleDraw(); }
    };

    buildInitialState();

    /* ---------- build DOM ---------- */

    var root = el("div", "aml");
    inst.root = root;

    var top = el("div", "aml__top");
    var titleWrap = el("div", "aml__title-wrap");
    titleWrap.appendChild(el("span", "aml__kicker", "LGL://TOOLS / ABOUT MY SETUP"));
    var heading = el("h2", "aml__title", "About My Setup Builder");
    titleWrap.appendChild(heading);
    top.appendChild(titleWrap);

    var meta = el("div", "aml__meta");
    var countEl = el("span", "aml__meta-item aml__count", "0 / " + nFields + " answered");
    var savedEl = el("span", "aml__meta-item aml__saved", persist ? "AUTO-SAVE ON" : "SAVING OFF");
    meta.appendChild(countEl);
    meta.appendChild(savedEl);
    top.appendChild(meta);
    root.appendChild(top);

    var layout = el("div", "aml__layout");
    var formEl = el("div", "aml__form");
    var profile = el("div", "aml-profile");
    var pLabel = el("label", "aml-field__label aml-profile__label");
    pLabel.htmlFor = idPrefix + "username-input";
    pLabel.appendChild(el("span", "aml-field__num", "[@]"));
    pLabel.appendChild(el("span", "aml-field__name", usernameDef.label || "Username"));
    pLabel.appendChild(el("span", "aml-profile__opt", "Optional"));
    profile.appendChild(pLabel);
    var pBox = el("div", "aml-profile__box");
    var pAt = el("span", "aml-profile__at", "@");
    pAt.setAttribute("aria-hidden", "true");
    pBox.appendChild(pAt);
    var usernameInput = el("input", "aml-profile__input");
    usernameInput.type = "text";
    usernameInput.id = idPrefix + "username-input";
    usernameInput.setAttribute("maxlength", String(usernameDef.maxLength || MAX_LEN));
    usernameInput.setAttribute("placeholder", usernameDef.placeholder || "optional");
    usernameInput.setAttribute("autocomplete", "off");
    usernameInput.setAttribute("autocapitalize", "off");
    usernameInput.setAttribute("autocorrect", "off");
    usernameInput.setAttribute("spellcheck", "false");
    pBox.appendChild(usernameInput);
    profile.appendChild(pBox);
    formEl.appendChild(profile);
    usernameInput.addEventListener("input", function () {
      var norm = normalizeUsername(usernameInput.value);
      if (usernameInput.value !== norm) usernameInput.value = norm;
      setUsername(norm, true);
    });
    usernameInput.addEventListener("blur", function () {
      var norm = normalizeUsername(usernameInput.value);
      if (usernameInput.value !== norm) usernameInput.value = norm;
      setUsername(norm, false);
    });

    var groups = cat.groups || [
      { id: "distros", label: "Distros", range: "01-04" },
      { id: "desktop", label: "Desktop", range: "05-08" },
      { id: "daily", label: "Daily tools", range: "09-12" },
      { id: "devices", label: "Devices & mobile", range: "13-16" }
    ];
    for (var gi = 0; gi < groups.length; gi++) {
      var group = groups[gi];
      var section = el("section", "aml__group");
      section.setAttribute("data-group", group.id);
      var ghead = el("div", "aml__group-head");
      ghead.appendChild(el("span", "aml__group-range", "[" + group.range + "]"));
      ghead.appendChild(el("h3", "aml__group-title", group.label));
      section.appendChild(ghead);
      var grid = el("div", "aml__grid");
      for (var fi = 0; fi < nFields; fi++) {
        if (fields[fi].group !== group.id) continue;
        grid.appendChild(createField(fields[fi], fi + 1));
      }
      section.appendChild(grid);
      formEl.appendChild(section);
    }
    layout.appendChild(formEl);

    var preview = el("aside", "aml__preview");
    var phead = el("div", "aml__preview-head");
    phead.appendChild(el("span", "aml__preview-tag", "LIVE PREVIEW"));
    var sizeEl = el("span", "aml__preview-size", "1440 \u00D7 " + (CANVAS_H_BASE * SCALE) + " PNG");
    phead.appendChild(sizeEl);
    preview.appendChild(phead);

    var pbody = el("div", "aml__preview-body");
    var canvasWrap = el("div", "aml__canvas-wrap");
    var canvas = document.createElement("canvas");
    canvas.className = "aml__canvas";
    canvas.width = DESIGN * SCALE;
    canvas.height = CANVAS_H_BASE * SCALE;
    canvas.setAttribute("role", "img");
    canvas.setAttribute("aria-label", "About My Setup card preview.");
    canvasWrap.appendChild(canvas);
    pbody.appendChild(canvasWrap);

    var controls = el("div", "aml__controls");
    var hintEl = el("p", "aml__hint", "");
    controls.appendChild(hintEl);

    var downloadBtn = el("button", "aml__btn aml__btn--primary", "Download PNG");
    downloadBtn.type = "button";
    var copyBtn = el("button", "aml__btn aml__btn--ghost", "Copy image");
    copyBtn.type = "button";
    copyBtn.hidden = true;
    var shareBtn = el("button", "aml__btn aml__btn--ghost", "Share");
    shareBtn.type = "button";
    shareBtn.hidden = true;
    var exampleBtn = el("button", "aml__btn aml__btn--soft", "Load example");
    exampleBtn.type = "button";
    var clearAllBtn = el("button", "aml__btn aml__btn--soft", "Clear all");
    clearAllBtn.type = "button";
    var actionsEl = el("div", "aml__actions");
    actionsEl.appendChild(downloadBtn);
    actionsEl.appendChild(copyBtn);
    actionsEl.appendChild(shareBtn);
    actionsEl.appendChild(exampleBtn);
    actionsEl.appendChild(clearAllBtn);
    controls.appendChild(actionsEl);

    var statusEl = el("p", "aml__status");
    statusEl.setAttribute("role", "status");
    statusEl.setAttribute("aria-live", "polite");
    statusEl.setAttribute("aria-atomic", "true");
    controls.appendChild(statusEl);

    pbody.appendChild(controls);
    preview.appendChild(pbody);
    layout.appendChild(preview);
    root.appendChild(layout);
    target.appendChild(root);

    inst.canvas = canvas;
    inst.ctx = canvas.getContext("2d");
    inst.countEl = countEl;
    inst.savedEl = savedEl;
    inst.statusEl = statusEl;
    inst.sizeEl = sizeEl;
    inst.hintEl = hintEl;
    inst.usernameInput = usernameInput;
    inst.downloadBtn = downloadBtn;
    inst.copyBtn = copyBtn;
    inst.shareBtn = shareBtn;
    inst.exampleBtn = exampleBtn;
    inst.clearAllBtn = clearAllBtn;

    usernameInput.value = usernameState.raw;

    if (usedDraft && persist) setSaved("DRAFT RESTORED", false);

    ACTIVE.push(inst);
    target.__amlInstance = inst;
    target.setAttribute("data-aml-mounted", "true");

    /* ---------- drawing ---------- */

    function draw() {
      if (destroyed || !inst.ctx) return;
      var ctx = inst.ctx;
      var p = readPalette(target);
      var logicalH = logicalCanvasHeight();
      ensureCanvasSize();
      ctx.setTransform(SCALE, 0, 0, SCALE, 0, 0);
      ctx.clearRect(0, 0, DESIGN, logicalH);
      ctx.fillStyle = p.bg;
      ctx.fillRect(0, 0, DESIGN, logicalH);
      drawGlow(ctx, 64, -44, 430, p.accent, 0.18, logicalH);
      drawGlow(ctx, 736, 52, 420, p.accent2, 0.15, logicalH);
      drawGlow(ctx, 310, logicalH + 72, 400, p.accent3, 0.22, logicalH);
      drawHairlines(ctx, p, logicalH);
      drawCornerTicks(ctx, p, logicalH);
      drawHeader(ctx, p);
      for (var i = 0; i < nFields; i++) {
        var field = fields[i];
        var fs = fieldState[field.key];
        var raw = fs.raw;
        var x = TILE_X[i % 4];
        var y = TILE_Y[Math.floor(i / 4)];
        fillPanel(ctx, p, x, y, TILE_W, TILE_H);
        ctx.strokeStyle = p.line;
        ctx.lineWidth = 1;
        ctx.strokeRect(x + 0.5, y + 0.5, TILE_W - 1, TILE_H - 1);

        ctx.font = "600 9px " + p.fontMono;
        ctx.fillStyle = p.faint;
        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        ctx.fillText("[" + pad2(i + 1) + "]", x + 11, y + 15);

        var entry = raw ? resolveEntry(field.catalog, raw) : null;
        var entryUrl = entry && entry.logo ? logoUrlFor(entry.logo) : null;
        var customUrl = (!entry && raw) ? customLogos[field.key] : null;
        drawTileIcon(ctx, p, entry, entryUrl, raw, customUrl || null, x + TILE_W / 2, y + 58, 62, 58);

        ctx.font = "500 13px " + p.fontSans;
        ctx.fillStyle = p.muted;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(field.label, x + TILE_W / 2, y + 106);

        var empty = !raw;
        var text = empty ? "Not set" : raw;
        var weight = empty ? 700 : 800;
        var layoutText = layoutValueText(ctx, text, TILE_W - 24, 2, p.fontSans, weight);
        ctx.font = weight + " " + layoutText.size + "px " + p.fontSans;
        ctx.fillStyle = empty ? p.muted : p.ink;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        var lineH = layoutText.size * 1.08;
        var centerY = y + 152;
        var startY = centerY - ((layoutText.lines.length - 1) * lineH) / 2;
        for (var li = 0; li < layoutText.lines.length; li++) {
          ctx.fillText(layoutText.lines[li], x + TILE_W / 2, startY + li * lineH);
        }
      }
      if (usernameState.raw) drawUsernameFooter(ctx, p, usernameState.raw);
    }

    function scheduleDraw(cb) {
      if (cb) readyCallbacks.push(cb);
      if (destroyed) return;
      if (rafId) return;
      rafId = requestAnimationFrame(function () {
        rafId = 0;
        if (destroyed) return;
        draw();
        var cbs = readyCallbacks;
        readyCallbacks = [];
        for (var i = 0; i < cbs.length; i++) {
          try { cbs[i](); } catch (e) { if (window.console) console.error(e); }
        }
      });
    }
    inst.scheduleDraw = function () { scheduleDraw(); };

    /* ---------- fonts + readiness ---------- */

    function waitForFonts() {
      var tasks = [];
      try {
        if (document.fonts) {
          if (document.fonts.load) {
            tasks.push(document.fonts.load("800 24px Inter").catch(function () {}));
            tasks.push(document.fonts.load("500 12.5px Inter").catch(function () {}));
            tasks.push(document.fonts.load('600 11px "JetBrains Mono"').catch(function () {}));
            tasks.push(document.fonts.load('500 8.5px "JetBrains Mono"').catch(function () {}));
          }
          if (document.fonts.ready) tasks.push(document.fonts.ready.catch(function () {}));
        }
      } catch (e) {}
      return Promise.all(tasks);
    }

    function waitForCurrentLogos() {
      var waits = [];
      for (var i = 0; i < nFields; i++) {
        var field = fields[i];
        var fs = fieldState[field.key];
        var raw = fs.raw;
        if (!raw) continue;
        var entry = resolveEntry(field.catalog, raw);
        var url = null;
        if (entry && entry.logo) url = logoUrlFor(entry.logo);
        else if (customLogos[field.key]) url = customLogos[field.key];
        if (!url) continue;
        var rec = getLogo(url);
        if (rec.status === "loading") waits.push(waitForLogo(rec));
      }
      return Promise.all(waits);
    }

    function fireReady() {
      if (readyFired || destroyed) return;
      readyFired = true;
      fire("aml:ready", { answers: getAnswers() });
    }

    function whenReady() {
      Promise.all([waitForFonts(), waitForCurrentLogos()]).then(function () {
        if (destroyed) return;
        detectSupport();
        scheduleDraw(fireReady);
      });
    }

    /* ---------- support detection ---------- */

    function detectSupport() {
      var canCopy = false;
      try {
        canCopy = !!(navigator.clipboard && typeof navigator.clipboard.write === "function" && typeof window.ClipboardItem === "function");
        if (canCopy && window.ClipboardItem.supports) {
          try { if (!window.ClipboardItem.supports("image/png")) canCopy = false; } catch (e) {}
        }
      } catch (e) { canCopy = false; }
      inst.copySupported = canCopy;
      copyBtn.hidden = !canCopy;

      var canShare = false;
      try {
        if (navigator.share && typeof navigator.canShare === "function" && typeof File === "function") {
          var probe = new File([base64ToBytes(PROBE_PNG_B64)], EXPORT_NAME, { type: "image/png" });
          canShare = !!navigator.canShare({ files: [probe] });
        }
      } catch (e) { canShare = false; }
      inst.shareSupported = canShare;
      shareBtn.hidden = !canShare;
    }

    /* ---------- export + actions ---------- */

    function exportErrorMessage(err) {
      if (err && (err.name === "SecurityError" || /tainted/i.test(String(err.message || "")))) {
        return "The card canvas is tainted, so it cannot be exported. Serve this page over HTTP(S) with local logo files.";
      }
      return (err && err.message) ? err.message : "PNG export failed. Serve this page over HTTP(S) and try again.";
    }

    function toBlob() {
      return new Promise(function (resolve, reject) {
        if (destroyed) { reject(new Error("This About My Setup builder has been destroyed.")); return; }
        Promise.all([waitForFonts(), waitForCurrentLogos()]).then(function () {
          if (destroyed) { reject(new Error("This About My Setup builder has been destroyed.")); return; }
          try {
            draw();
            try {
              inst.canvas.toBlob(function (result) {
                if (result) resolve(result);
                else reject(new Error("PNG export failed. Serve this page over HTTP(S) and try again."));
              }, "image/png");
            } catch (err) {
              reject(new Error(exportErrorMessage(err)));
            }
          } catch (err2) {
            reject(new Error(exportErrorMessage(err2)));
          }
        }, function (err3) {
          reject(new Error(exportErrorMessage(err3)));
        });
      });
    }

    function setBusy(state) {
      busy = !!state;
      downloadBtn.disabled = busy;
      copyBtn.disabled = busy;
      shareBtn.disabled = busy;
    }

    function downloadPng() {
      if (busy) return;
      setBusy(true);
      setStatus("Rendering PNG...");
      toBlob().then(function (blob) {
        var url = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = url;
        a.download = EXPORT_NAME;
        a.rel = "noopener";
        a.style.display = "none";
        document.body.appendChild(a);
        try { a.click(); } finally { a.remove(); }
        setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
        setStatus("PNG downloaded (1440 \u00D7 " + exportPixelHeight() + ").");
      }).catch(function (err) {
        setStatus(exportErrorMessage(err), true);
      }).then(function () { setBusy(false); });
    }

    function copyPng() {
      if (busy) return;
      if (!inst.copySupported) {
        setStatus("Copying images is not supported in this browser. Use Download PNG instead.", true);
        return;
      }
      setBusy(true);
      setStatus("Preparing image...");
      toBlob().then(function (blob) {
        var item = new ClipboardItem({ "image/png": blob });
        return navigator.clipboard.write([item]);
      }).then(function () {
        setStatus("Image copied to clipboard.");
      }).catch(function (err) {
        if (err && err.name === "NotAllowedError") {
          setStatus("Clipboard permission was blocked. Use Download PNG instead.", true);
        } else {
          setStatus("Copy failed: " + ((err && err.message) || "clipboard unavailable") + ".", true);
        }
      }).then(function () { setBusy(false); });
    }

    function sharePng() {
      if (busy) return;
      if (!inst.shareSupported) {
        setStatus("Sharing PNG files is not supported in this browser. Use Download PNG instead.", true);
        return;
      }
      setBusy(true);
      setStatus("Preparing share...");
      toBlob().then(function (blob) {
        var file = new File([blob], EXPORT_NAME, { type: "image/png" });
        if (typeof navigator.canShare === "function" && !navigator.canShare({ files: [file] })) {
          throw new Error("Sharing PNG files is not available right now");
        }
        return navigator.share({
          files: [file],
          title: "About My Setup | Linux Gamer Life Edition",
          text: "My Linux setup in 16 answers."
        });
      }).then(function () {
        setStatus("Shared.");
      }).catch(function (err) {
        if (err && err.name === "AbortError") {
          setStatus("Share cancelled.");
        } else {
          setStatus("Share failed: " + ((err && err.message) || "unavailable") + ".", true);
        }
      }).then(function () { setBusy(false); });
    }

    function setUsername(value, fromInput) {
      var norm = normalizeUsername(value);
      if (inst.usernameInput && !fromInput && inst.usernameInput.value !== norm) {
        inst.usernameInput.value = norm;
      }
      if (norm === usernameState.raw) return false;
      usernameState.raw = norm;
      updateMeta();
      scheduleDraw();
      persistDraft();
      dispatchChange();
      return true;
    }

    function syncAll() {
      for (var i = 0; i < nFields; i++) {
        var ui = fieldState[fields[i].key].ui;
        if (ui) syncFieldUi(ui);
      }
      if (inst.usernameInput && inst.usernameInput.value !== usernameState.raw) {
        inst.usernameInput.value = usernameState.raw;
      }
      updateMeta();
      scheduleDraw();
    }

    function setAnswers(partial) {
      if (!partial || typeof partial !== "object") return getAnswers();
      var touched = false;
      for (var i = 0; i < nFields; i++) {
        var field = fields[i];
        if (!Object.prototype.hasOwnProperty.call(partial, field.key)) continue;
        var val = partial[field.key];
        if (val === undefined) continue;
        if (val === null) val = "";
        else if (typeof val !== "string" && typeof val !== "number") continue;
        else val = String(val);
        var fs = fieldState[field.key];
        var newRaw = resolveRaw(field, val);
        if (newRaw !== fs.raw) {
          delete customLogos[field.key];
          fs.raw = newRaw;
        }
        if (!isCustomValue(field, fs.raw)) delete customLogos[field.key];
        touched = true;
      }
      if (Object.prototype.hasOwnProperty.call(partial, usernameKey)) {
        var uval = partial[usernameKey];
        if (uval !== undefined) {
          if (uval === null) uval = "";
          if (typeof uval === "string" || typeof uval === "number") {
            var unorm = normalizeUsername(String(uval));
            if (unorm !== usernameState.raw) {
              usernameState.raw = unorm;
            }
            touched = true;
          }
        }
      }
      if (!touched) return getAnswers();
      syncAll();
      persistDraft();
      dispatchChange();
      return getAnswers();
    }

    function loadExample() {
      resetClearArm();
      for (var i = 0; i < nFields; i++) {
        var field = fields[i];
        fieldState[field.key].raw = resolveRaw(field, exampleText(field));
      }
      usernameState.raw = exampleUsername();
      customLogos = {};
      syncAll();
      persistDraft();
      dispatchChange();
      setStatus("Example answers loaded.");
      return getAnswers();
    }

    function doClear() {
      for (var i = 0; i < nFields; i++) {
        fieldState[fields[i].key].raw = "";
      }
      usernameState.raw = "";
      customLogos = {};
      syncAll();
      persistDraft();
      dispatchChange();
      setStatus("All answers cleared.");
      return getAnswers();
    }

    function clear() {
      resetClearArm();
      return doClear();
    }

    function resetClearArm() {
      if (clearTimer) { clearTimeout(clearTimer); clearTimer = 0; }
      if (clearArmed) {
        clearArmed = false;
        clearAllBtn.textContent = "Clear all";
        clearAllBtn.classList.remove("is-danger");
        clearAllBtn.removeAttribute("data-armed");
      }
    }

    function getShareUrl() {
      var url = new URL(window.location.href);
      var i, field;
      for (i = 0; i < nFields; i++) url.searchParams.delete(fields[i].param);
      url.searchParams.delete(usernameDef.param || "aml-username");
      for (i = 0; i < nFields; i++) {
        field = fields[i];
        var raw = fieldState[field.key].raw;
        if (raw) url.searchParams.set(field.param, raw);
      }
      if (usernameState.raw) url.searchParams.set(usernameDef.param || "aml-username", usernameState.raw);
      return url.toString();
    }

    function getCustomLogo(fieldKey) { return customLogos[fieldKey] || null; }

    function setCustomLogo(fieldKey, dataUrl) {
      var field = null;
      for (var i = 0; i < nFields; i++) if (fields[i].key === fieldKey) { field = fields[i]; break; }
      if (!field || destroyed) return false;
      var fs = fieldState[fieldKey];
      if (!isCustomValue(field, fs.raw)) return false;
      if (!isPngDataUrl(dataUrl)) return false;
      customLogos[fieldKey] = dataUrl;
      getLogo(dataUrl);
      syncFieldUi(fs.ui);
      scheduleDraw();
      var saved = persistDraft();
      if (!persist) setStatus("Logo set for this session. Saving is off.");
      else if (!saved) setStatus("Logo set for this session, but it was not saved: browser storage is unavailable or full.", true);
      else setStatus("Logo updated.");
      return true;
    }

    function removeCustomLogo(fieldKey) {
      var field = null;
      for (var i = 0; i < nFields; i++) if (fields[i].key === fieldKey) { field = fields[i]; break; }
      if (!field || destroyed) return false;
      if (!customLogos[fieldKey]) return false;
      delete customLogos[fieldKey];
      syncFieldUi(fieldState[fieldKey].ui);
      scheduleDraw();
      var saved = persistDraft();
      if (!persist) setStatus("Logo removed for this session. Saving is off.");
      else if (!saved) setStatus("Logo removed for this session, but the change was not saved.", true);
      else setStatus("Logo removed.");
      return true;
    }

    function getCustomLogos() {
      var out = {};
      for (var i = 0; i < nFields; i++) {
        var field = fields[i];
        var fs = fieldState[field.key];
        if (customLogos[field.key] && isCustomValue(field, fs.raw)) out[field.key] = customLogos[field.key];
      }
      return out;
    }

    function getLogoFailures() {
      var out = [];
      var sawCustom = false;
      for (var url in LOGO_ERRORS) {
        if (!Object.prototype.hasOwnProperty.call(LOGO_ERRORS, url)) continue;
        if (url.indexOf("data:") === 0) { sawCustom = true; continue; }
        if (baseUrl && url.indexOf(baseUrl) !== 0) continue;
        if (!baseUrl && /^https?:/i.test(url)) continue;
        out.push(url);
      }
      if (sawCustom) out.push("custom-logo");
      return out;
    }

    /* ---------- listeners ---------- */

    downloadBtn.addEventListener("click", downloadPng);
    copyBtn.addEventListener("click", copyPng);
    shareBtn.addEventListener("click", sharePng);

    exampleBtn.addEventListener("click", function () { loadExample(); });

    clearAllBtn.addEventListener("click", function () {
      if (!clearArmed) {
        clearArmed = true;
        clearAllBtn.textContent = "Confirm clear";
        clearAllBtn.classList.add("is-danger");
        clearAllBtn.setAttribute("data-armed", "true");
        clearTimer = setTimeout(resetClearArm, 4000);
        setStatus("Click again to clear all 16 answers.");
        return;
      }
      resetClearArm();
      doClear();
    });
    clearAllBtn.addEventListener("blur", function () { if (clearArmed) resetClearArm(); });

    function onDocPointerDown(e) {
      for (var i = 0; i < nFields; i++) {
        var ui = fieldState[fields[i].key].ui;
        if (ui && ui.open && !ui.comboEl.contains(e.target)) {
          commitField(ui, ui.input.value, true);
        }
      }
    }
    document.addEventListener("pointerdown", onDocPointerDown, true);

    if (window.MutationObserver) {
      mo = new MutationObserver(function () { scheduleDraw(); });
      try {
        mo.observe(document.documentElement, { attributes: true, attributeFilter: ["style", "data-theme", "class"] });
        if (document.body) mo.observe(document.body, { attributes: true, attributeFilter: ["style", "data-theme", "class"] });
      } catch (e) {}
    }

    function onFontsDone() { scheduleDraw(); }
    try {
      if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener("loadingdone", onFontsDone);
    } catch (e) {}

    /* ---------- initial paint ---------- */

    syncAll();
    if (usedDraft && persist) setSaved("DRAFT RESTORED", false);
    detectSupport();
    scheduleDraw();
    whenReady();

    /* ---------- instance API ---------- */

    inst.getAnswers = getAnswers;
    inst.setAnswers = setAnswers;
    inst.loadExample = loadExample;
    inst.clear = clear;
    inst.toBlob = toBlob;
    inst.getShareUrl = getShareUrl;
    inst.getCustomLogos = getCustomLogos;
    inst.getCustomLogo = getCustomLogo;
    inst.setCustomLogo = setCustomLogo;
    inst.removeCustomLogo = removeCustomLogo;
    inst.getLogoFailures = getLogoFailures;
    inst.version = VERSION;

    inst.destroy = function () {
      if (destroyed) return;
      destroyed = true;
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
      if (clearTimer) { clearTimeout(clearTimer); clearTimer = 0; }
      document.removeEventListener("pointerdown", onDocPointerDown, true);
      if (mo) { try { mo.disconnect(); } catch (e) {} mo = null; }
      try {
        if (document.fonts && document.fonts.removeEventListener) document.fonts.removeEventListener("loadingdone", onFontsDone);
      } catch (e) {}
      for (var i = 0; i < nFields; i++) {
        var ui = fieldState[fields[i].key].ui;
        if (ui) closeList(ui);
      }
      var pos = ACTIVE.indexOf(inst);
      if (pos !== -1) ACTIVE.splice(pos, 1);
      if (root.parentNode) root.parentNode.removeChild(root);
      try { delete target.__amlInstance; } catch (e) { target.__amlInstance = null; }
      target.removeAttribute("data-aml-mounted");
    };

    return inst;
  }

  /* ---------- auto-mount + global API ---------- */

  function autoMount() {
    var nodes = document.querySelectorAll("[data-aml-app]");
    for (var i = 0; i < nodes.length; i++) {
      var node = nodes[i];
      if (node.__amlInstance) continue;
      var opts = {};
      if (node.getAttribute("data-aml-query") === "false") opts.readQuery = false;
      if (node.getAttribute("data-aml-persist") === "false") opts.persist = false;
      var sk = node.getAttribute("data-aml-storage-key");
      if (sk) opts.storageKey = sk;
      var bu = node.getAttribute("data-aml-base");
      if (bu) opts.baseUrl = bu;
      try {
        mount(node, opts);
      } catch (err) {
        if (window.console) console.error(err);
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", autoMount);
  } else {
    autoMount();
  }

  window.LGLAboutMe = {
    mount: mount,
    version: VERSION
  };
})();
