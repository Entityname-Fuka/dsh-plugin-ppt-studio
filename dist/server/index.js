// src/core/constants.ts
var SLIDE_CANVAS_WIDTH_PT = 960;
var SLIDE_CANVAS_HEIGHT_PT = 540;
var SLIDE_4_3_WIDTH_PT = 720;
var SLIDE_4_3_HEIGHT_PT = 540;
var PT_TO_PX_RATIO = 4 / 3;
var EMU_PER_PT = 12700;
var OOXML_WIDESCREEN_CX_EMU = 12192e3;
var OOXML_WIDESCREEN_CY_EMU = 6858e3;
var OOXML_STANDARD_4_3_CX_EMU = 9144e3;
var OOXML_STANDARD_4_3_CY_EMU = 6858e3;
var ASPECT_RATIO_16_9 = 2;
var ASPECT_RATIO_4_3 = 1;
var ZORDER_BRING_TO_FRONT_OP = 0;
var ZORDER_SEND_TO_BACK_OP = 1;
var ZORDER_BRING_FORWARD_OP = 2;
var ZORDER_SEND_BACKWARD_OP = 3;
var DEFAULT_FONT_FAMILY = "PingFang SC, Microsoft YaHei, Inter, Segoe UI, sans-serif";
var BUILTIN_THEMES = [
  {
    theme_id: "deep-ocean-tech",
    name: "\u6DF1\u6D77\u7B97\u529B\uFF08Deep Ocean Tech\uFF09",
    description: "\u6DF1\u6D77\u84DD\u5E95\u8272\u914D\u8367\u5149\u9752\u4E0E\u6570\u5B57\u7D2B\uFF0C\u9002\u5408\u7B97\u529B\u3001AI \u4E0E\u786C\u79D1\u6280\u53D1\u5E03\u4F1A\u6F14\u793A",
    background: "090D18",
    surface: "11182B",
    primary: "38E8D4",
    secondary: "846BFF",
    accent: "F59E0B",
    textPrimary: "F1F5F9",
    textSecondary: "94A3B8",
    border: "22304A",
    fontFamily: DEFAULT_FONT_FAMILY
  },
  {
    theme_id: "clean-daylight",
    name: "\u6781\u7B80\u767D\u663C\uFF08Clean Daylight\uFF09",
    description: "\u7EAF\u767D\u5E95\u8272\u4E0E\u79D1\u6280\u84DD\u5F3A\u8C03\u8272\uFF0C\u9002\u5408\u5B63\u5EA6\u590D\u76D8\u3001\u7BA1\u7406\u5C42\u6C47\u62A5\u4E0E\u4EA7\u54C1\u8BC4\u5BA1",
    background: "FFFFFF",
    surface: "F7F8FA",
    primary: "2563EB",
    secondary: "0EA5E9",
    accent: "10B981",
    textPrimary: "111827",
    textSecondary: "6B7280",
    border: "E5E7EB",
    fontFamily: DEFAULT_FONT_FAMILY
  },
  {
    theme_id: "midnight-slate",
    name: "\u6697\u591C\u77F3\u677F\uFF08Midnight Slate\uFF09",
    description: "\u6DF1\u7070\u84DD\u80CC\u666F\u914D\u5929\u84DD\u4E0E\u7425\u73C0\u91D1\uFF0C\u9002\u5408\u67B6\u6784\u8BC4\u5BA1\u4E0E\u6280\u672F\u8DEF\u7EBF\u6C47\u62A5",
    background: "0F172A",
    surface: "1E293B",
    primary: "38BDF8",
    secondary: "A78BFA",
    accent: "FBBF24",
    textPrimary: "F8FAFC",
    textSecondary: "94A3B8",
    border: "334155",
    fontFamily: DEFAULT_FONT_FAMILY
  },
  {
    theme_id: "warm-executive",
    name: "\u6696\u8C03\u9AD8\u7BA1\uFF08Warm Executive\uFF09",
    description: "\u8C61\u7259\u7C73\u767D\u5E95\u8272\u4E0E\u6DF1\u68D5\u91D1\u8C03\uFF0C\u9002\u5408\u6218\u7565\u89C4\u5212\u3001\u6295\u8D44\u8DEF\u6F14\u4E0E\u5E74\u5EA6\u62A5\u544A",
    background: "FAF8F5",
    surface: "F1ECE4",
    primary: "B45309",
    secondary: "1D4ED8",
    accent: "059669",
    textPrimary: "1C1917",
    textSecondary: "57534E",
    border: "E7E0D5",
    fontFamily: DEFAULT_FONT_FAMILY
  }
];
var BUILTIN_ANIM_TYPES = [
  { anim_type: "fadeIn", label: "\u6DE1\u5165", category: "entrance", subtypes: ["allAtOnce", "byParagraph"] },
  { anim_type: "flyIn", label: "\u98DE\u5165", category: "entrance", subtypes: ["fromBottom", "fromLeft", "fromRight"] },
  { anim_type: "zoomIn", label: "\u7F29\u653E\u8FDB\u5165", category: "entrance", subtypes: ["center", "slideCenter"] },
  { anim_type: "wipeIn", label: "\u64E6\u9664", category: "entrance", subtypes: ["fromLeft", "fromTop"] },
  { anim_type: "pulse", label: "\u8109\u51B2\u5F3A\u8C03", category: "emphasis", subtypes: ["soft", "strong"] },
  { anim_type: "growShrink", label: "\u653E\u5927/\u7F29\u5C0F", category: "emphasis", subtypes: ["110%", "90%"] },
  { anim_type: "fadeOut", label: "\u6DE1\u51FA", category: "exit", subtypes: ["allAtOnce"] },
  { anim_type: "flyOut", label: "\u98DE\u51FA", category: "exit", subtypes: ["toBottom", "toRight"] }
];
function pxToPt(px) {
  return px / PT_TO_PX_RATIO;
}
function ptToEmu(pt) {
  return Math.round(pt * EMU_PER_PT);
}
function emuToPt(emu) {
  return Math.round(emu / EMU_PER_PT * 100) / 100;
}
function normalizeColor(input, fallback = "000000") {
  if (!input) return fallback;
  const trimmed = String(input).trim();
  if (trimmed.toLowerCase() === "none" || trimmed.toLowerCase() === "transparent") {
    return "none";
  }
  const raw = trimmed.startsWith("#") ? trimmed.slice(1) : trimmed;
  if (/^[0-9a-fA-F]{6}$/.test(raw)) {
    return raw.toUpperCase();
  }
  if (/^[0-9a-fA-F]{3}$/.test(raw)) {
    return raw.split("").map((ch) => ch + ch).join("").toUpperCase();
  }
  if (/^[0-9a-fA-F]{8}$/.test(raw)) {
    return raw.slice(0, 6).toUpperCase();
  }
  throw new Error(`Invalid hex color "${input}": expected 6-digit RRGGBB or "none"`);
}

// src/core/deck-engine.ts
var MAX_AI_EDIT_HISTORY = 30;
var DesignGateError = class extends Error {
  constructor(message) {
    super(message);
    this.name = "DesignGateError";
  }
};
function cloneDeck(value) {
  return JSON.parse(JSON.stringify(value));
}
function generateId(prefix) {
  const rand = Math.random().toString(36).slice(2, 8);
  const ts = Date.now().toString(36).slice(-4);
  return `${prefix}_${ts}${rand}`;
}
function clamp(num, min, max) {
  return Math.max(min, Math.min(max, num));
}
function round2(n) {
  return Math.round(n * 100) / 100;
}
function createBlankSlide(slideId, title = "\u7A7A\u767D\u9875", bgColor = "FFFFFF") {
  return {
    slide_id: slideId ?? generateId("slide"),
    title,
    background: { color: normalizeColor(bgColor, "FFFFFF") },
    transition: { type: "none", durationMs: 350 },
    notes: "",
    elements: []
  };
}
function createEmptyDeck(params) {
  const aspect = params?.aspect_ratio ?? ASPECT_RATIO_16_9;
  const width_pt = aspect === ASPECT_RATIO_4_3 ? SLIDE_4_3_WIDTH_PT : SLIDE_CANVAS_WIDTH_PT;
  const height_pt = aspect === ASPECT_RATIO_4_3 ? SLIDE_4_3_HEIGHT_PT : SLIDE_CANVAS_HEIGHT_PT;
  const theme = BUILTIN_THEMES.find((t) => t.theme_id === params?.theme_id) ?? BUILTIN_THEMES[1];
  const fileName = params?.file_name ?? "\u65B0\u5EFA\u6F14\u793A\u6587\u7A3F.pptx";
  const fileId = params?.file_id ?? generateId("deck");
  const firstSlide = createBlankSlide("slide_1", params?.title ?? "\u6807\u9898\u9875", theme.background);
  firstSlide.elements.push(
    {
      shape_id: "s1_title",
      type: "text",
      name: "\u4E3B\u6807\u9898",
      role: "title",
      bounds: { x: 64, y: 170, w: width_pt - 128, h: 72 },
      zIndex: 0,
      text: {
        content: params?.title ?? "\u53CC\u51FB\u8F93\u5165\u6F14\u793A\u6587\u7A3F\u6807\u9898",
        fontName: theme.fontFamily,
        fontSize: 36,
        fontColor: theme.textPrimary,
        bold: true,
        align: "center",
        vAlign: "middle"
      }
    },
    {
      shape_id: "s1_subtitle",
      type: "text",
      name: "\u526F\u6807\u9898",
      role: "subtitle",
      bounds: { x: 120, y: 256, w: width_pt - 240, h: 40 },
      zIndex: 1,
      text: {
        content: "\u70B9\u51FB\u6DFB\u52A0\u526F\u6807\u9898\u6216\u4F7F\u7528\u81EA\u7531\u6846\u9009\u8BA9 AI \u534F\u52A9\u5B8C\u5584",
        fontName: theme.fontFamily,
        fontSize: 16,
        fontColor: theme.textSecondary,
        align: "center",
        vAlign: "middle"
      }
    }
  );
  return {
    file_id: fileId,
    file_name: fileName,
    file_path: params?.file_path ?? `/workspace/${fileName}`,
    aspect_ratio: aspect,
    width_pt,
    height_pt,
    theme_id: theme.theme_id,
    design_md: params?.design_md,
    version: 1,
    updated_at: Date.now(),
    slides: [firstSlide],
    sections: [],
    comments: [],
    ai_edits: []
  };
}
function parseJsxMarkup(markup) {
  const src = markup.trim();
  let pos = 0;
  function skipWs() {
    while (pos < src.length && /\s/.test(src[pos])) pos++;
  }
  function parseQuotedOrExpr() {
    skipWs();
    const ch = src[pos];
    if (ch === '"' || ch === "'") {
      const quote = ch;
      pos++;
      let out = "";
      while (pos < src.length && src[pos] !== quote) {
        if (src[pos] === "\\" && pos + 1 < src.length) {
          pos++;
        }
        out += src[pos++];
      }
      if (src[pos] === quote) pos++;
      return out;
    }
    if (ch === "{") {
      pos++;
      let depth = 1;
      const start = pos;
      let inStr = null;
      while (pos < src.length && depth > 0) {
        const c = src[pos];
        if (inStr) {
          if (c === "\\") pos++;
          else if (c === inStr) inStr = null;
        } else {
          if (c === '"' || c === "'") inStr = c;
          else if (c === "{") depth++;
          else if (c === "}") depth--;
        }
        pos++;
      }
      const raw = src.slice(start, pos - 1).trim();
      if (raw === "true") return true;
      if (raw === "false") return false;
      if (raw === "null") return null;
      if (/^-?\d+(\.\d+)?$/.test(raw)) return Number(raw);
      try {
        return JSON.parse(raw);
      } catch {
        try {
          const normalized = raw.replace(/([{,]\s*)([A-Za-z_][A-Za-z0-9_]*)\s*:/g, '$1"$2":').replace(/'/g, '"');
          return JSON.parse(normalized);
        } catch {
          return raw;
        }
      }
    }
    return true;
  }
  function parseNode() {
    skipWs();
    if (src[pos] !== "<") {
      throw new Error(`Expected '<' at position ${pos} in JSX markup`);
    }
    pos++;
    let tagName = "";
    while (pos < src.length && /[A-Za-z0-9_]/.test(src[pos])) {
      tagName += src[pos++];
    }
    const props = {};
    while (pos < src.length) {
      skipWs();
      if (src.slice(pos, pos + 2) === "/>") {
        pos += 2;
        return { tag: tagName, props, children: [] };
      }
      if (src[pos] === ">") {
        pos++;
        break;
      }
      let key = "";
      while (pos < src.length && /[A-Za-z0-9_-]/.test(src[pos])) {
        key += src[pos++];
      }
      if (!key) {
        pos++;
        continue;
      }
      skipWs();
      if (src[pos] === "=") {
        pos++;
        props[key] = parseQuotedOrExpr();
      } else {
        props[key] = true;
      }
    }
    const children = [];
    while (pos < src.length) {
      if (src.slice(pos, pos + 2) === "</") {
        pos += 2;
        while (pos < src.length && src[pos] !== ">") pos++;
        if (src[pos] === ">") pos++;
        break;
      }
      if (src[pos] === "<") {
        children.push(parseNode());
      } else {
        let txt = "";
        while (pos < src.length && src[pos] !== "<") {
          txt += src[pos++];
        }
        const trimmed = txt.trim();
        if (trimmed) children.push(trimmed);
      }
    }
    return { tag: tagName, props, children };
  }
  return parseNode();
}
function readNum(props, keys, fallback, convertPx = false) {
  if (!props) return fallback;
  for (const k of keys) {
    const val = props[k];
    if (typeof val === "number" && Number.isFinite(val)) {
      return convertPx ? round2(pxToPt(val)) : round2(val);
    }
  }
  return fallback;
}
function readStr(props, keys) {
  if (!props) return void 0;
  for (const k of keys) {
    const val = props[k];
    if (typeof val === "string") return val;
  }
  return void 0;
}
function readBool(props, keys, fallback) {
  if (!props) return fallback;
  for (const k of keys) {
    const val = props[k];
    if (typeof val === "boolean") return val;
  }
  return fallback;
}
function compileJsxPage(input, pageIndex, theme) {
  const root = typeof input === "string" ? parseJsxMarkup(input) : input;
  const activeTheme = theme ?? BUILTIN_THEMES[0];
  const rootProps = root.props ?? {};
  const convertPx = readStr(rootProps, ["unit"]) === "px";
  const slideBg = normalizeColor(
    readStr(rootProps, ["background", "bg", "bgColor"]) ?? activeTheme.background,
    activeTheme.background
  );
  const slideTitle = readStr(rootProps, ["title", "name"]) ?? `\u7B2C ${pageIndex + 1} \u9875`;
  const slideNotes = readStr(rootProps, ["notes"]) ?? "";
  const slideId = readStr(rootProps, ["slide_id", "id"]) ?? `slide_${pageIndex + 1}_${Date.now().toString(36).slice(-3)}`;
  const elements = [];
  const usedIds = /* @__PURE__ */ new Set();
  let seq = 0;
  function allocShapeId(explicitId, role, tag) {
    if (explicitId && !usedIds.has(explicitId)) {
      usedIds.add(explicitId);
      return explicitId;
    }
    const base = `s${pageIndex + 1}_${(role ?? tag).toLowerCase().replace(/[^a-z0-9_]/g, "_")}`;
    let candidate = `${base}_${++seq}`;
    while (usedIds.has(candidate)) {
      candidate = `${base}_${++seq}`;
    }
    usedIds.add(candidate);
    return candidate;
  }
  function collectText(node) {
    const p = node.props ?? {};
    const propText = readStr(p, ["content", "text"]);
    if (propText !== void 0) return propText;
    const parts = [];
    for (const c of node.children ?? []) {
      if (typeof c === "string") parts.push(c);
      else if (c.tag === "Text") parts.push(collectText(c));
    }
    return parts.join("\n");
  }
  function visit(node, offsetX, offsetY) {
    const p = node.props ?? {};
    const usePx = convertPx || readStr(p, ["unit"]) === "px";
    const x = round2(offsetX + readNum(p, ["x", "left"], 45, usePx));
    const y = round2(offsetY + readNum(p, ["y", "top"], 45, usePx));
    const w = round2(readNum(p, ["w", "width"], 240, usePx));
    const h = round2(readNum(p, ["h", "height"], 80, usePx));
    const role = readStr(p, ["role"]);
    const explicitId = readStr(p, ["shape_id", "id"]);
    const name2 = readStr(p, ["name"]);
    if (node.tag === "Slide") {
      for (const child of node.children ?? []) {
        if (typeof child !== "string") visit(child, 0, 0);
      }
      return;
    }
    if (node.tag === "Box") {
      const fillRaw = readStr(p, ["fill", "fillColor", "bg", "background"]);
      const borderRaw = readStr(p, ["border", "borderColor", "stroke"]);
      const shapeType = readStr(p, ["shapeType", "shape"]) ?? "roundRect";
      const cornerRadius = readNum(p, ["cornerRadius", "radius"], 8, usePx);
      const fillAlpha = readNum(p, ["fillAlpha", "alpha"], 0);
      const borderWidth = readNum(p, ["borderWidth", "strokeWidth"], 1);
      const boxText = readStr(p, ["text", "content"]);
      const el = {
        shape_id: allocShapeId(explicitId, role ?? "box", "box"),
        type: "shape",
        name: name2,
        role,
        bounds: { x, y, w, h },
        zIndex: elements.length,
        shapeType,
        cornerRadius,
        fill: fillRaw ? { color: normalizeColor(fillRaw), alpha: fillAlpha } : { color: activeTheme.surface, alpha: 0 },
        border: borderRaw ? { color: normalizeColor(borderRaw), width: borderWidth } : { color: activeTheme.border, width: 1 }
      };
      if (boxText) {
        el.text = {
          content: boxText,
          fontName: readStr(p, ["fontName"]) ?? activeTheme.fontFamily,
          fontSize: readNum(p, ["fontSize"], 13, usePx),
          fontColor: normalizeColor(
            readStr(p, ["fontColor", "color"]) ?? activeTheme.textPrimary
          ),
          bold: readBool(p, ["bold"], false),
          align: readStr(p, ["align"]) ?? "left",
          vAlign: readStr(p, ["vAlign"]) ?? "middle"
        };
      }
      elements.push(el);
      for (const child of node.children ?? []) {
        if (typeof child === "string") {
          if (!el.text) {
            el.text = {
              content: child,
              fontName: activeTheme.fontFamily,
              fontSize: readNum(p, ["fontSize"], 13, usePx),
              fontColor: normalizeColor(
                readStr(p, ["fontColor", "color"]) ?? activeTheme.textPrimary
              ),
              bold: readBool(p, ["bold"], false),
              align: readStr(p, ["align"]) ?? "left",
              vAlign: readStr(p, ["vAlign"]) ?? "middle"
            };
          }
        } else {
          const childRelative = readBool(child.props, ["relative"], false);
          visit(child, childRelative ? x : 0, childRelative ? y : 0);
        }
      }
      return;
    }
    if (node.tag === "Text") {
      const content = collectText(node);
      const fontColor = normalizeColor(
        readStr(p, ["fontColor", "color"]) ?? activeTheme.textPrimary
      );
      elements.push({
        shape_id: allocShapeId(explicitId, role ?? "text", "text"),
        type: "text",
        name: name2,
        role,
        bounds: { x, y, w, h },
        zIndex: elements.length,
        text: {
          content,
          fontName: readStr(p, ["fontName"]) ?? activeTheme.fontFamily,
          fontSize: readNum(p, ["fontSize"], 14, usePx),
          fontColor,
          bold: readBool(p, ["bold"], false),
          italic: readBool(p, ["italic"], false),
          underline: readBool(p, ["underline"], false),
          align: readStr(p, ["align"]) ?? "left",
          vAlign: readStr(p, ["vAlign"]) ?? "top",
          lineHeight: readNum(p, ["lineHeight"], 1.35)
        }
      });
      return;
    }
    if (node.tag === "Chart") {
      const categories = Array.isArray(p.categories) ? p.categories.map(String) : ["Q1", "Q2", "Q3", "Q4"];
      const seriesRaw = Array.isArray(p.series) ? p.series : [];
      const series = seriesRaw.map((s, idx) => {
        const obj = s;
        const palette = [
          activeTheme.primary,
          activeTheme.secondary,
          activeTheme.accent
        ];
        return {
          name: String(obj.name ?? `\u7CFB\u5217 ${idx + 1}`),
          values: Array.isArray(obj.values) ? obj.values.map((v) => Number(v) || 0) : [],
          color: normalizeColor(
            typeof obj.color === "string" ? obj.color : palette[idx % palette.length]
          )
        };
      });
      elements.push({
        shape_id: allocShapeId(explicitId, role ?? "chart", "chart"),
        type: "chart",
        name: name2 ?? readStr(p, ["title"]) ?? "\u56FE\u8868",
        role: role ?? "chart",
        bounds: { x, y, w, h },
        zIndex: elements.length,
        chart: {
          chartType: readStr(p, ["chartType", "type"]) ?? "bar",
          title: readStr(p, ["title"]),
          categories,
          series,
          showLegend: readBool(p, ["showLegend"], true),
          showGridlines: readBool(p, ["showGridlines"], true),
          showDataLabels: readBool(p, ["showDataLabels"], false),
          yAxisMax: typeof p.yAxisMax === "number" ? p.yAxisMax : void 0,
          yAxisStep: typeof p.yAxisStep === "number" ? p.yAxisStep : void 0,
          unit: readStr(p, ["unitLabel", "unit"])
        }
      });
      return;
    }
    if (node.tag === "Table") {
      const rowsData = Array.isArray(p.data) ? p.data : [["\u6307\u6807", "\u6570\u503C"], ["\u793A\u4F8B", "100%"]];
      const rows = rowsData.length;
      const cols = rows > 0 ? Math.max(...rowsData.map((r) => r.length)) : 1;
      const cells = rowsData.map(
        (row, rIdx) => Array.from({ length: cols }, (_, cIdx) => ({
          text: String(row[cIdx] ?? ""),
          bold: rIdx === 0,
          fontSize: rIdx === 0 ? 12 : 11,
          fontColor: rIdx === 0 ? activeTheme.textPrimary : activeTheme.textSecondary,
          bgColor: rIdx === 0 ? activeTheme.surface : void 0,
          align: cIdx === 0 ? "left" : "center",
          vAlign: "middle"
        }))
      );
      elements.push({
        shape_id: allocShapeId(explicitId, role ?? "table", "table"),
        type: "table",
        name: name2 ?? "\u8868\u683C",
        role: role ?? "table",
        bounds: { x, y, w, h },
        zIndex: elements.length,
        table: {
          rows,
          cols,
          cells,
          headerBg: normalizeColor(readStr(p, ["headerBg"]) ?? activeTheme.surface),
          borderColor: normalizeColor(
            readStr(p, ["borderColor"]) ?? activeTheme.border
          )
        }
      });
      return;
    }
    if (node.tag === "SVG") {
      elements.push({
        shape_id: allocShapeId(explicitId, role ?? "svg", "svg"),
        type: "svg",
        name: name2 ?? "\u77E2\u91CF\u56FE\u5F62",
        role,
        bounds: { x, y, w, h },
        zIndex: elements.length,
        svg: {
          viewBox: readStr(p, ["viewBox"]) ?? `0 0 ${w} ${h}`,
          markup: readStr(p, ["markup"]) ?? ""
        }
      });
      return;
    }
    if (node.tag === "Image") {
      elements.push({
        shape_id: allocShapeId(explicitId, role ?? "image", "image"),
        type: "image",
        name: name2 ?? "\u56FE\u7247",
        role,
        bounds: { x, y, w, h },
        zIndex: elements.length,
        image: {
          src: readStr(p, ["src"]) ?? "",
          alt: readStr(p, ["alt"]) ?? name2,
          objectFit: readStr(p, ["objectFit"]) ?? "contain"
        }
      });
      return;
    }
    if (node.tag === "Line") {
      const x1 = readNum(p, ["x1"], x, usePx);
      const y1 = readNum(p, ["y1"], y, usePx);
      const x2 = readNum(p, ["x2"], x + w, usePx);
      const y2 = readNum(p, ["y2"], y, usePx);
      const minX = Math.min(x1, x2);
      const minY = Math.min(y1, y2);
      elements.push({
        shape_id: allocShapeId(explicitId, role ?? "line", "line"),
        type: "line",
        name: name2,
        role: role ?? "decoration",
        bounds: {
          x: minX,
          y: minY,
          w: Math.max(1, Math.abs(x2 - x1)),
          h: Math.max(1, Math.abs(y2 - y1))
        },
        zIndex: elements.length,
        line: {
          x1,
          y1,
          x2,
          y2,
          lineType: readStr(p, ["lineType"]) ?? "line",
          color: normalizeColor(readStr(p, ["color"]) ?? activeTheme.primary),
          width: readNum(p, ["width", "strokeWidth"], 1.5),
          dash: readStr(p, ["dash"]) ?? "solid"
        }
      });
    }
  }
  visit(root, 0, 0);
  return {
    slide_id: slideId,
    title: slideTitle,
    background: { color: slideBg },
    transition: { type: "none", durationMs: 350 },
    notes: slideNotes,
    elements
  };
}
var DeckEngine = class {
  deck;
  options;
  undoStack = [];
  redoStack = [];
  transactionDepth = 0;
  transactionCaptured = false;
  constructor(initialDeck, options) {
    this.deck = initialDeck ? cloneDeck(initialDeck) : createEmptyDeck();
    this.options = {
      requireDesignMd: options?.requireDesignMd ?? false,
      maxHistory: options?.maxHistory ?? 100
    };
    this.reindexAllElements();
  }
  reindexSlide(slide) {
    slide.elements.forEach((el, idx) => {
      el.zIndex = idx;
    });
  }
  reindexAllElements() {
    for (const slide of this.deck.slides) {
      this.reindexSlide(slide);
    }
  }
  deckContentSignature(deck) {
    return JSON.stringify({
      file_name: deck.file_name,
      file_path: deck.file_path,
      aspect_ratio: deck.aspect_ratio,
      width_pt: deck.width_pt,
      height_pt: deck.height_pt,
      theme_id: deck.theme_id,
      design_md: deck.design_md,
      slides: deck.slides,
      sections: deck.sections,
      comments: deck.comments
    });
  }
  pushUndoSnapshot(label = "\u4FEE\u6539\u5E7B\u706F\u7247", pageIndex) {
    if (this.transactionDepth > 0) {
      if (this.transactionCaptured) return;
      this.transactionCaptured = true;
    }
    this.undoStack.push({
      id: generateId("hist"),
      label,
      page_index: pageIndex,
      timestamp: Date.now(),
      snapshot: JSON.stringify(this.deck)
    });
    if (this.undoStack.length > this.options.maxHistory) {
      this.undoStack.shift();
    }
    this.redoStack = [];
  }
  /**
   * Groups multiple DeckEngine mutations into a single atomic manual undo entry
   * with a human-readable label and page_index. No-op mutations do not push an entry.
   */
  runTransaction(label, fn, meta) {
    const isOuter = this.transactionDepth === 0;
    const beforeSig = isOuter ? this.deckContentSignature(this.deck) : "";
    const beforeSnapshot = isOuter ? JSON.stringify(this.deck) : "";
    const prevRedoStack = isOuter ? this.redoStack : null;
    this.transactionDepth += 1;
    if (isOuter) {
      this.transactionCaptured = true;
    }
    try {
      const result = fn();
      if (isOuter) {
        const afterSig = this.deckContentSignature(this.deck);
        if (afterSig !== beforeSig) {
          this.undoStack.push({
            id: generateId("hist"),
            label,
            page_index: meta?.page_index,
            timestamp: Date.now(),
            snapshot: beforeSnapshot
          });
          if (this.undoStack.length > this.options.maxHistory) {
            this.undoStack.shift();
          }
          this.redoStack = [];
        } else if (prevRedoStack) {
          this.redoStack = prevRedoStack;
        }
      }
      return result;
    } catch (err) {
      if (isOuter) {
        this.deck = JSON.parse(beforeSnapshot);
        this.reindexAllElements();
        if (prevRedoStack) this.redoStack = prevRedoStack;
      }
      throw err;
    } finally {
      this.transactionDepth -= 1;
      if (this.transactionDepth === 0) {
        this.transactionCaptured = false;
      }
    }
  }
  bumpVersion() {
    this.deck.version += 1;
    this.deck.updated_at = Date.now();
  }
  assertPageIndex(pageIndex) {
    if (!Number.isInteger(pageIndex) || pageIndex < 0 || pageIndex >= this.deck.slides.length) {
      throw new RangeError(
        `page_index ${pageIndex} out of bounds (0..${this.deck.slides.length - 1})`
      );
    }
    return this.deck.slides[pageIndex];
  }
  assertShapeIndex(slide, shapeIndex) {
    if (!Number.isInteger(shapeIndex) || shapeIndex < 0 || shapeIndex >= slide.elements.length) {
      throw new RangeError(
        `shape_index ${shapeIndex} out of bounds (0..${slide.elements.length - 1})`
      );
    }
    return slide.elements[shapeIndex];
  }
  assertDesignGate(bypass) {
    if (this.options.requireDesignMd && !bypass) {
      if (!this.deck.design_md || !this.deck.design_md.trim()) {
        throw new DesignGateError(
          "DESIGN.md contract is required before generating slides. Call slide_set_design first or pass bypassDesignGate."
        );
      }
    }
  }
  getDeck() {
    return cloneDeck(this.deck);
  }
  getDeckRef() {
    return this.deck;
  }
  loadDeck(deck, options) {
    if (options?.resetHistory) {
      this.resetToBaseline(deck);
      return;
    }
    this.pushUndoSnapshot();
    this.deck = cloneDeck(deck);
    this.reindexAllElements();
  }
  /**
   * Replaces the deck and establishes it as a fresh Manual Undo Baseline,
   * clearing manual undo/redo stacks without touching AI edit history.
   */
  resetToBaseline(deck) {
    this.deck = cloneDeck(deck);
    this.undoStack = [];
    this.redoStack = [];
    this.reindexAllElements();
  }
  setRequireDesignMd(require2) {
    this.options.requireDesignMd = require2;
  }
  getRequireDesignMd() {
    return this.options.requireDesignMd;
  }
  canUndo() {
    return this.undoStack.length > 0;
  }
  canRedo() {
    return this.redoStack.length > 0;
  }
  getManualHistory() {
    return {
      undo: [...this.undoStack].reverse().map(({ id, label, page_index, timestamp }) => ({
        id,
        label,
        page_index,
        timestamp
      })),
      redo: [...this.redoStack].reverse().map(({ id, label, page_index, timestamp }) => ({
        id,
        label,
        page_index,
        timestamp
      }))
    };
  }
  renameDeck(newName, newPath) {
    const trimmed = newName.trim();
    if (!trimmed) return this.getDeck();
    const targetPath = newPath !== void 0 ? newPath : this.deck.file_path;
    if (trimmed === this.deck.file_name && targetPath === this.deck.file_path) {
      return this.getDeck();
    }
    this.pushUndoSnapshot("\u91CD\u547D\u540D\u6587\u6863");
    this.deck.file_name = trimmed;
    this.deck.file_path = targetPath;
    this.bumpVersion();
    return this.getDeck();
  }
  undoWithMeta() {
    const prev = this.undoStack.pop();
    if (!prev) return { deck: this.getDeck(), entry: null };
    this.redoStack.push({
      id: prev.id,
      label: prev.label,
      page_index: prev.page_index,
      timestamp: prev.timestamp,
      snapshot: JSON.stringify(this.deck)
    });
    this.deck = JSON.parse(prev.snapshot);
    this.reindexAllElements();
    return {
      deck: this.getDeck(),
      entry: {
        id: prev.id,
        label: prev.label,
        page_index: prev.page_index,
        timestamp: prev.timestamp
      }
    };
  }
  redoWithMeta() {
    const next = this.redoStack.pop();
    if (!next) return { deck: this.getDeck(), entry: null };
    this.undoStack.push({
      id: next.id,
      label: next.label,
      page_index: next.page_index,
      timestamp: next.timestamp,
      snapshot: JSON.stringify(this.deck)
    });
    this.deck = JSON.parse(next.snapshot);
    this.reindexAllElements();
    return {
      deck: this.getDeck(),
      entry: {
        id: next.id,
        label: next.label,
        page_index: next.page_index,
        timestamp: next.timestamp
      }
    };
  }
  undoSteps(steps) {
    const n = Math.max(0, Math.min(Math.floor(steps), this.undoStack.length));
    let lastEntry = null;
    for (let i = 0; i < n; i++) {
      lastEntry = this.undoWithMeta().entry;
    }
    return { deck: this.getDeck(), count: n, lastEntry };
  }
  redoSteps(steps) {
    const n = Math.max(0, Math.min(Math.floor(steps), this.redoStack.length));
    let lastEntry = null;
    for (let i = 0; i < n; i++) {
      lastEntry = this.redoWithMeta().entry;
    }
    return { deck: this.getDeck(), count: n, lastEntry };
  }
  undo() {
    return this.undoWithMeta().deck;
  }
  redo() {
    return this.redoWithMeta().deck;
  }
  setDesign(designMd) {
    this.pushUndoSnapshot();
    this.deck.design_md = designMd;
    this.bumpVersion();
    return this.getDeck();
  }
  getInfo() {
    return {
      file_id: this.deck.file_id,
      file_name: this.deck.file_name,
      file_path: this.deck.file_path,
      aspect_ratio: this.deck.aspect_ratio,
      width_pt: this.deck.width_pt,
      height_pt: this.deck.height_pt,
      theme_id: this.deck.theme_id,
      has_design_md: Boolean(this.deck.design_md && this.deck.design_md.trim()),
      version: this.deck.version,
      slide_count: this.deck.slides.length,
      slides: this.deck.slides.map((s, idx) => ({
        page_index: idx,
        slide_id: s.slide_id,
        title: s.title,
        element_count: s.elements.length
      }))
    };
  }
  getPageInfo(pageIndex) {
    const slide = this.assertPageIndex(pageIndex);
    return {
      page_index: pageIndex,
      slide_id: slide.slide_id,
      title: slide.title,
      background: cloneDeck(slide.background),
      transition: slide.transition ? cloneDeck(slide.transition) : void 0,
      notes: slide.notes,
      elements: slide.elements.map((el, idx) => ({
        ...cloneDeck(el),
        shape_index: idx
      }))
    };
  }
  addSlide(params) {
    this.assertDesignGate(params?.bypassDesignGate);
    this.pushUndoSnapshot();
    const theme = BUILTIN_THEMES.find((t) => t.theme_id === this.deck.theme_id) ?? BUILTIN_THEMES[0];
    const insertAt = params?.insert_index !== void 0 ? clamp(params.insert_index, 0, this.deck.slides.length) : this.deck.slides.length;
    const slide = createBlankSlide(
      void 0,
      params?.title ?? `\u7B2C ${insertAt + 1} \u9875`,
      params?.background_color ?? theme.background
    );
    if (params?.notes) slide.notes = params.notes;
    this.deck.slides.splice(insertAt, 0, slide);
    this.bumpVersion();
    return { page_index: insertAt, slide: cloneDeck(slide) };
  }
  addPageWithJsx(params) {
    this.assertDesignGate(params.bypassDesignGate);
    this.pushUndoSnapshot();
    const theme = BUILTIN_THEMES.find((t) => t.theme_id === this.deck.theme_id) ?? BUILTIN_THEMES[0];
    const insertAt = params.insert_index !== void 0 ? clamp(params.insert_index, 0, this.deck.slides.length) : this.deck.slides.length;
    const compiled = compileJsxPage(params.jsx, insertAt, theme);
    this.reindexSlide(compiled);
    this.deck.slides.splice(insertAt, 0, compiled);
    this.bumpVersion();
    return { page_index: insertAt, slide: cloneDeck(compiled) };
  }
  duplicateSlide(pageIndex) {
    const src = this.assertPageIndex(pageIndex);
    this.pushUndoSnapshot();
    const copy = cloneDeck(src);
    copy.slide_id = generateId("slide");
    copy.title = `${src.title} (\u526F\u672C)`;
    copy.elements = copy.elements.map((el, idx) => ({
      ...el,
      shape_id: `${el.shape_id}_copy_${idx}_${Date.now().toString(36).slice(-3)}`
    }));
    const insertAt = pageIndex + 1;
    this.deck.slides.splice(insertAt, 0, copy);
    this.reindexSlide(copy);
    this.bumpVersion();
    return { page_index: insertAt, slide: cloneDeck(copy) };
  }
  removeSlide(pageIndex) {
    if (this.deck.slides.length <= 1) {
      throw new Error("Cannot remove the last remaining slide");
    }
    const target = this.assertPageIndex(pageIndex);
    this.pushUndoSnapshot();
    this.deck.slides.splice(pageIndex, 1);
    this.bumpVersion();
    return {
      removed_slide_id: target.slide_id,
      slide_count: this.deck.slides.length
    };
  }
  moveSlide(fromIndex, toIndex) {
    this.assertPageIndex(fromIndex);
    const dest = clamp(toIndex, 0, this.deck.slides.length - 1);
    if (fromIndex === dest) return this.getDeck();
    this.pushUndoSnapshot();
    const [moved] = this.deck.slides.splice(fromIndex, 1);
    this.deck.slides.splice(dest, 0, moved);
    this.bumpVersion();
    return this.getDeck();
  }
  setPageProperties(pageIndex, props) {
    const slide = this.assertPageIndex(pageIndex);
    this.pushUndoSnapshot();
    if (props.title !== void 0) slide.title = props.title;
    if (props.background_color !== void 0) {
      slide.background.color = normalizeColor(props.background_color);
    }
    if (props.background_gradient !== void 0) {
      slide.background.gradient = props.background_gradient;
    }
    if (props.transition_type !== void 0) {
      slide.transition = {
        type: props.transition_type,
        durationMs: props.transition_duration_ms ?? slide.transition?.durationMs ?? 350
      };
    } else if (props.transition_duration_ms !== void 0 && slide.transition) {
      slide.transition.durationMs = props.transition_duration_ms;
    }
    this.bumpVersion();
    return cloneDeck(slide);
  }
  setSlideSize(aspectRatio) {
    this.pushUndoSnapshot();
    this.deck.aspect_ratio = aspectRatio;
    this.deck.width_pt = aspectRatio === ASPECT_RATIO_4_3 ? SLIDE_4_3_WIDTH_PT : SLIDE_CANVAS_WIDTH_PT;
    this.deck.height_pt = aspectRatio === ASPECT_RATIO_4_3 ? SLIDE_4_3_HEIGHT_PT : SLIDE_CANVAS_HEIGHT_PT;
    this.bumpVersion();
    return this.getDeck();
  }
  getShapeInfo(pageIndex, shapeIndex, shapeId) {
    const slide = this.assertPageIndex(pageIndex);
    let idx = shapeIndex;
    if (idx === void 0 && shapeId) {
      idx = slide.elements.findIndex((e) => e.shape_id === shapeId);
    }
    if (idx === void 0 || idx < 0) {
      throw new Error(`Shape not found on page ${pageIndex}`);
    }
    const el = this.assertShapeIndex(slide, idx);
    return { ...cloneDeck(el), shape_index: idx };
  }
  nextShapeId(slide, pageIndex, prefix) {
    const existing = new Set(slide.elements.map((e) => e.shape_id));
    let i = slide.elements.length + 1;
    let candidate = `s${pageIndex + 1}_${prefix}_${i}`;
    while (existing.has(candidate)) {
      i++;
      candidate = `s${pageIndex + 1}_${prefix}_${i}`;
    }
    return candidate;
  }
  addShape(pageIndex, spec) {
    const slide = this.assertPageIndex(pageIndex);
    const fillColor = spec.fill_color ? normalizeColor(spec.fill_color) : void 0;
    const borderColor = spec.border_color ? normalizeColor(spec.border_color) : void 0;
    const hasFill = fillColor !== void 0 && fillColor !== "none";
    const hasBorder = borderColor !== void 0 && borderColor !== "none";
    if (!hasFill && !hasBorder) {
      throw new Error(
        'slide_add_shape requires at least one of fill_color or border_color (cannot both be omitted or "none")'
      );
    }
    this.pushUndoSnapshot();
    const shapeId = spec.shape_id ?? this.nextShapeId(slide, pageIndex, spec.role ?? "shape");
    const el = {
      shape_id: shapeId,
      type: "shape",
      name: spec.name,
      role: spec.role,
      bounds: {
        x: round2(spec.x),
        y: round2(spec.y),
        w: Math.max(1, round2(spec.w)),
        h: Math.max(1, round2(spec.h))
      },
      rotation: spec.rotation,
      zIndex: slide.elements.length,
      shapeType: spec.shape_type ?? "rect",
      cornerRadius: spec.corner_radius,
      fill: fillColor ? { color: fillColor, alpha: spec.fill_alpha ?? 0 } : void 0,
      border: borderColor ? {
        color: borderColor,
        width: spec.border_width ?? 1,
        dash: spec.border_dash ?? "solid"
      } : void 0
    };
    if (spec.text !== void 0) {
      el.text = {
        content: spec.text,
        fontName: DEFAULT_FONT_FAMILY,
        fontSize: spec.font_size ?? 13,
        fontColor: normalizeColor(spec.font_color, "F1F5F9"),
        bold: spec.bold ?? false,
        align: spec.align ?? "center",
        vAlign: "middle"
      };
    }
    slide.elements.push(el);
    this.reindexSlide(slide);
    this.bumpVersion();
    return {
      shape_index: slide.elements.length - 1,
      element: cloneDeck(el)
    };
  }
  addShapes(pageIndex, specs) {
    this.assertPageIndex(pageIndex);
    if (!specs.length) return [];
    const results = [];
    for (const s of specs) {
      results.push(this.addShape(pageIndex, s));
    }
    return results;
  }
  addLineShape(pageIndex, spec) {
    const slide = this.assertPageIndex(pageIndex);
    this.pushUndoSnapshot();
    const minX = Math.min(spec.x1, spec.x2);
    const minY = Math.min(spec.y1, spec.y2);
    const el = {
      shape_id: spec.shape_id ?? this.nextShapeId(slide, pageIndex, "line"),
      type: "line",
      name: spec.name ?? "\u8FDE\u63A5\u7EBF",
      role: "decoration",
      bounds: {
        x: round2(minX),
        y: round2(minY),
        w: Math.max(1, round2(Math.abs(spec.x2 - spec.x1))),
        h: Math.max(1, round2(Math.abs(spec.y2 - spec.y1)))
      },
      zIndex: slide.elements.length,
      line: {
        x1: round2(spec.x1),
        y1: round2(spec.y1),
        x2: round2(spec.x2),
        y2: round2(spec.y2),
        lineType: spec.line_type ?? "line",
        color: normalizeColor(spec.color, "38E8D4"),
        width: spec.width ?? 1.5,
        dash: spec.dash ?? "solid"
      }
    };
    slide.elements.push(el);
    this.reindexSlide(slide);
    this.bumpVersion();
    return {
      shape_index: slide.elements.length - 1,
      element: cloneDeck(el)
    };
  }
  setShapeProperties(pageIndex, params) {
    const slide = this.assertPageIndex(pageIndex);
    const resolveIndices = () => {
      if (params.shape_indices && params.shape_indices.length > 0) {
        return params.shape_indices;
      }
      if (params.shape_ids && params.shape_ids.length > 0) {
        return params.shape_ids.map((id) => {
          const idx = slide.elements.findIndex((e) => e.shape_id === id);
          if (idx < 0) throw new Error(`shape_id "${id}" not found on page ${pageIndex}`);
          return idx;
        });
      }
      if (params.shape_index !== void 0) return [params.shape_index];
      if (params.shape_id) {
        const idx = slide.elements.findIndex((e) => e.shape_id === params.shape_id);
        if (idx < 0) {
          throw new Error(`shape_id "${params.shape_id}" not found on page ${pageIndex}`);
        }
        return [idx];
      }
      throw new Error("Must provide shape_index, shape_id, shape_indices, or shape_ids");
    };
    const indices = resolveIndices();
    for (const idx of indices) this.assertShapeIndex(slide, idx);
    this.pushUndoSnapshot();
    const applyPatch = (el, patch) => {
      if (typeof patch.x === "number") el.bounds.x = round2(patch.x);
      if (typeof patch.y === "number") el.bounds.y = round2(patch.y);
      if (typeof patch.w === "number") el.bounds.w = Math.max(1, round2(patch.w));
      if (typeof patch.h === "number") el.bounds.h = Math.max(1, round2(patch.h));
      if (typeof patch.rotation === "number") el.rotation = patch.rotation;
      if (typeof patch.corner_radius === "number") el.cornerRadius = patch.corner_radius;
      if (typeof patch.name === "string") el.name = patch.name;
      if (typeof patch.fill_color === "string") {
        const c = normalizeColor(patch.fill_color);
        if (c === "none") {
          el.fill = void 0;
        } else {
          el.fill = {
            color: c,
            alpha: typeof patch.fill_alpha === "number" ? patch.fill_alpha : el.fill?.alpha ?? 0
          };
        }
      } else if (typeof patch.fill_alpha === "number" && el.fill) {
        el.fill.alpha = patch.fill_alpha;
      }
      if (typeof patch.border_color === "string") {
        const bc = normalizeColor(patch.border_color);
        if (bc === "none") {
          el.border = void 0;
        } else {
          el.border = {
            color: bc,
            width: typeof patch.border_width === "number" ? patch.border_width : el.border?.width ?? 1,
            dash: patch.border_dash ?? el.border?.dash ?? "solid"
          };
        }
      } else {
        if (typeof patch.border_width === "number" && el.border) {
          el.border.width = patch.border_width;
        }
        if (typeof patch.border_dash === "string" && el.border) {
          el.border.dash = patch.border_dash;
        }
      }
      if (el.type === "line" && el.line) {
        if (typeof patch.fill_color === "string" && patch.fill_color !== "none") {
          el.line.color = normalizeColor(patch.fill_color);
        }
        if (typeof patch.border_color === "string" && patch.border_color !== "none") {
          el.line.color = normalizeColor(patch.border_color);
        }
        if (typeof patch.border_width === "number") {
          el.line.width = patch.border_width;
        }
      }
    };
    if (params.updates && params.updates.length > 0) {
      if (params.updates.length !== indices.length) {
        throw new Error(
          `Batch updates length (${params.updates.length}) must match target shape count (${indices.length})`
        );
      }
      indices.forEach((idx, i) => {
        applyPatch(slide.elements[idx], params.updates[i]);
      });
    } else {
      const sharedPatch = {
        x: params.x,
        y: params.y,
        w: params.w,
        h: params.h,
        rotation: params.rotation,
        fill_color: params.fill_color,
        fill_alpha: params.fill_alpha,
        border_color: params.border_color,
        border_width: params.border_width,
        border_dash: params.border_dash,
        corner_radius: params.corner_radius,
        name: params.name
      };
      for (const idx of indices) {
        applyPatch(slide.elements[idx], sharedPatch);
      }
    }
    this.bumpVersion();
    return {
      updated_indices: indices,
      elements: indices.map((i) => cloneDeck(slide.elements[i]))
    };
  }
  removeShapes(pageIndex, shapeIndices) {
    const slide = this.assertPageIndex(pageIndex);
    const uniqueSorted = [...new Set(shapeIndices)].sort((a, b) => b - a);
    for (const idx of uniqueSorted) this.assertShapeIndex(slide, idx);
    this.pushUndoSnapshot();
    const removedIds = [];
    for (const idx of uniqueSorted) {
      const [removed] = slide.elements.splice(idx, 1);
      if (removed) removedIds.push(removed.shape_id);
    }
    this.reindexSlide(slide);
    this.bumpVersion();
    return {
      removed_ids: removedIds.reverse(),
      remaining_count: slide.elements.length
    };
  }
  reorderShape(pageIndex, shapeIndex, op) {
    const slide = this.assertPageIndex(pageIndex);
    this.assertShapeIndex(slide, shapeIndex);
    const len = slide.elements.length;
    let newIndex = shapeIndex;
    if (op === ZORDER_BRING_TO_FRONT_OP) newIndex = len - 1;
    else if (op === ZORDER_SEND_TO_BACK_OP) newIndex = 0;
    else if (op === ZORDER_BRING_FORWARD_OP) newIndex = Math.min(len - 1, shapeIndex + 1);
    else if (op === ZORDER_SEND_BACKWARD_OP) newIndex = Math.max(0, shapeIndex - 1);
    else throw new Error(`Invalid z-order op ${op}; expected 0, 1, 2, or 3`);
    if (newIndex !== shapeIndex) {
      this.pushUndoSnapshot();
      const [item] = slide.elements.splice(shapeIndex, 1);
      slide.elements.splice(newIndex, 0, item);
      this.reindexSlide(slide);
      this.bumpVersion();
    }
    return { old_index: shapeIndex, new_index: newIndex };
  }
  groupShapes(pageIndex, shapeIndices) {
    const slide = this.assertPageIndex(pageIndex);
    if (shapeIndices.length < 2) {
      throw new Error("At least 2 shapes are required to form a group");
    }
    for (const idx of shapeIndices) this.assertShapeIndex(slide, idx);
    this.pushUndoSnapshot();
    const groupId = generateId("grp");
    for (const idx of shapeIndices) {
      slide.elements[idx].groupId = groupId;
    }
    this.bumpVersion();
    return { group_id: groupId };
  }
  ungroupShapes(pageIndex, groupId) {
    const slide = this.assertPageIndex(pageIndex);
    this.pushUndoSnapshot();
    let count = 0;
    for (const el of slide.elements) {
      if (el.groupId === groupId) {
        delete el.groupId;
        count++;
      }
    }
    if (count > 0) this.bumpVersion();
    return { ungrouped_count: count };
  }
  getText(pageIndex, shapeIndex) {
    const slide = this.assertPageIndex(pageIndex);
    const el = this.assertShapeIndex(slide, shapeIndex);
    return el.text ? cloneDeck(el.text) : null;
  }
  addText(pageIndex, spec) {
    const slide = this.assertPageIndex(pageIndex);
    this.pushUndoSnapshot();
    const el = {
      shape_id: spec.shape_id ?? this.nextShapeId(slide, pageIndex, spec.role ?? "text"),
      type: "text",
      name: spec.name,
      role: spec.role ?? "body",
      bounds: {
        x: round2(spec.x),
        y: round2(spec.y),
        w: Math.max(10, round2(spec.w)),
        h: Math.max(10, round2(spec.h))
      },
      zIndex: slide.elements.length,
      text: {
        content: spec.content,
        fontName: spec.font_name ?? DEFAULT_FONT_FAMILY,
        fontSize: spec.font_size ?? 14,
        fontColor: normalizeColor(spec.font_color, "F1F5F9"),
        bold: spec.bold ?? false,
        italic: spec.italic ?? false,
        underline: spec.underline ?? false,
        align: spec.align ?? "left",
        vAlign: spec.v_align ?? "top",
        lineHeight: spec.line_height ?? 1.35
      }
    };
    slide.elements.push(el);
    this.reindexSlide(slide);
    this.bumpVersion();
    return {
      shape_index: slide.elements.length - 1,
      element: cloneDeck(el)
    };
  }
  setText(pageIndex, shapeIndex, content) {
    const slide = this.assertPageIndex(pageIndex);
    const el = this.assertShapeIndex(slide, shapeIndex);
    if (el.text && el.text.content === content) {
      return cloneDeck(el);
    }
    this.pushUndoSnapshot("\u4FEE\u6539\u6587\u672C\u5185\u5BB9", pageIndex);
    if (!el.text) {
      el.text = {
        content,
        fontName: DEFAULT_FONT_FAMILY,
        fontSize: 14,
        fontColor: "F1F5F9",
        align: "left",
        vAlign: "middle"
      };
    } else {
      el.text.content = content;
    }
    this.bumpVersion();
    return cloneDeck(el);
  }
  appendText(pageIndex, shapeIndex, extra) {
    const slide = this.assertPageIndex(pageIndex);
    const el = this.assertShapeIndex(slide, shapeIndex);
    this.pushUndoSnapshot();
    if (!el.text) {
      el.text = {
        content: extra,
        fontName: DEFAULT_FONT_FAMILY,
        fontSize: 14,
        fontColor: "F1F5F9",
        align: "left",
        vAlign: "middle"
      };
    } else {
      el.text.content = el.text.content ? `${el.text.content}
${extra}` : extra;
    }
    this.bumpVersion();
    return cloneDeck(el);
  }
  setTextProperty(pageIndex, shapeIndex, props) {
    const slide = this.assertPageIndex(pageIndex);
    const el = this.assertShapeIndex(slide, shapeIndex);
    if (!el.text) {
      throw new Error(`Element at shape_index ${shapeIndex} has no text container`);
    }
    this.pushUndoSnapshot();
    if (props.font_name !== void 0) el.text.fontName = props.font_name;
    if (props.font_size !== void 0) {
      el.text.fontSize = Math.max(6, Math.min(200, props.font_size));
    }
    if (props.font_color !== void 0) {
      el.text.fontColor = normalizeColor(props.font_color);
    }
    if (props.bold !== void 0) el.text.bold = props.bold;
    if (props.italic !== void 0) el.text.italic = props.italic;
    if (props.underline !== void 0) el.text.underline = props.underline;
    if (props.align !== void 0) el.text.align = props.align;
    if (props.v_align !== void 0) el.text.vAlign = props.v_align;
    if (props.line_height !== void 0) el.text.lineHeight = props.line_height;
    this.bumpVersion();
    return cloneDeck(el);
  }
  findText(query, pageIndex) {
    if (!query) return [];
    const results = [];
    const start = pageIndex !== void 0 ? pageIndex : 0;
    const end = pageIndex !== void 0 ? pageIndex + 1 : this.deck.slides.length;
    for (let p = start; p < end; p++) {
      const slide = this.assertPageIndex(p);
      slide.elements.forEach((el, sIdx) => {
        if (el.text && el.text.content.includes(query)) {
          results.push({
            page_index: p,
            shape_index: sIdx,
            shape_id: el.shape_id,
            matched_text: el.text.content
          });
        }
        if (el.table) {
          for (const row of el.table.cells) {
            for (const cell of row) {
              if (cell.text.includes(query)) {
                results.push({
                  page_index: p,
                  shape_index: sIdx,
                  shape_id: el.shape_id,
                  matched_text: cell.text
                });
              }
            }
          }
        }
      });
    }
    return results;
  }
  findReplaceText(find, replace, pageIndex) {
    if (!find) return { replacements: 0 };
    this.pushUndoSnapshot();
    let count = 0;
    const start = pageIndex !== void 0 ? pageIndex : 0;
    const end = pageIndex !== void 0 ? pageIndex + 1 : this.deck.slides.length;
    for (let p = start; p < end; p++) {
      const slide = this.assertPageIndex(p);
      for (const el of slide.elements) {
        if (el.text && el.text.content.includes(find)) {
          const parts = el.text.content.split(find);
          count += parts.length - 1;
          el.text.content = parts.join(replace);
        }
        if (el.table) {
          for (const row of el.table.cells) {
            for (const cell of row) {
              if (cell.text.includes(find)) {
                const parts = cell.text.split(find);
                count += parts.length - 1;
                cell.text = parts.join(replace);
              }
            }
          }
        }
      }
    }
    if (count > 0) this.bumpVersion();
    else this.undoStack.pop();
    return { replacements: count };
  }
  addTable(pageIndex, spec) {
    const slide = this.assertPageIndex(pageIndex);
    const data = spec.data;
    const rows = data ? data.length : Math.max(1, spec.rows ?? 3);
    const cols = data ? Math.max(1, ...data.map((r) => r.length)) : Math.max(1, spec.cols ?? 3);
    const headerBg = normalizeColor(spec.header_bg, "1A243D");
    const zebraBg = spec.zebra_bg ? normalizeColor(spec.zebra_bg) : void 0;
    const borderColor = normalizeColor(spec.border_color, "22304A");
    this.pushUndoSnapshot();
    const cells = Array.from(
      { length: rows },
      (_, r) => Array.from({ length: cols }, (_2, c) => ({
        text: data?.[r]?.[c] ?? "",
        bold: r === 0,
        fontSize: r === 0 ? 12 : 11,
        fontColor: r === 0 ? "F1F5F9" : "CBD5E1",
        bgColor: r === 0 ? headerBg : r % 2 === 1 ? zebraBg : void 0,
        align: c === 0 ? "left" : "center",
        vAlign: "middle"
      }))
    );
    const el = {
      shape_id: spec.shape_id ?? this.nextShapeId(slide, pageIndex, "table"),
      type: "table",
      name: spec.name ?? "\u6570\u636E\u8868",
      role: "table",
      bounds: {
        x: round2(spec.x),
        y: round2(spec.y),
        w: Math.max(40, round2(spec.w)),
        h: Math.max(30, round2(spec.h))
      },
      zIndex: slide.elements.length,
      table: {
        rows,
        cols,
        cells,
        headerBg,
        zebraBg,
        borderColor
      }
    };
    slide.elements.push(el);
    this.reindexSlide(slide);
    this.bumpVersion();
    return {
      shape_index: slide.elements.length - 1,
      element: cloneDeck(el)
    };
  }
  getTableInfo(pageIndex, shapeIndex) {
    const slide = this.assertPageIndex(pageIndex);
    const el = this.assertShapeIndex(slide, shapeIndex);
    if (!el.table) {
      throw new Error(`Element at shape_index ${shapeIndex} is not a table`);
    }
    return cloneDeck(el.table);
  }
  assertTableCell(table, row, col) {
    if (!Number.isInteger(row) || row < 0 || row >= table.rows || !Number.isInteger(col) || col < 0 || col >= table.cols) {
      throw new RangeError(
        `Table cell (${row}, ${col}) out of bounds (0..${table.rows - 1}, 0..${table.cols - 1})`
      );
    }
    return table.cells[row][col];
  }
  setCellText(pageIndex, shapeIndex, row, col, text) {
    const slide = this.assertPageIndex(pageIndex);
    const el = this.assertShapeIndex(slide, shapeIndex);
    if (!el.table) {
      throw new Error(`Element at shape_index ${shapeIndex} is not a table`);
    }
    const cell = this.assertTableCell(el.table, row, col);
    this.pushUndoSnapshot();
    cell.text = text;
    this.bumpVersion();
    return cloneDeck(el.table);
  }
  setCellStyle(pageIndex, shapeIndex, row, col, style) {
    const slide = this.assertPageIndex(pageIndex);
    const el = this.assertShapeIndex(slide, shapeIndex);
    if (!el.table) {
      throw new Error(`Element at shape_index ${shapeIndex} is not a table`);
    }
    const cell = this.assertTableCell(el.table, row, col);
    this.pushUndoSnapshot();
    if (style.bg_color !== void 0) {
      const bg = normalizeColor(style.bg_color);
      cell.bgColor = bg === "none" ? void 0 : bg;
    }
    if (style.font_color !== void 0) {
      cell.fontColor = normalizeColor(style.font_color);
    }
    if (style.font_size !== void 0) cell.fontSize = style.font_size;
    if (style.bold !== void 0) cell.bold = style.bold;
    if (style.italic !== void 0) cell.italic = style.italic;
    if (style.align !== void 0) cell.align = style.align;
    this.bumpVersion();
    return cloneDeck(el.table);
  }
  mergeTableCells(pageIndex, shapeIndex, startRow, startCol, endRow, endCol) {
    const slide = this.assertPageIndex(pageIndex);
    const el = this.assertShapeIndex(slide, shapeIndex);
    if (!el.table) {
      throw new Error(`Element at shape_index ${shapeIndex} is not a table`);
    }
    this.assertTableCell(el.table, startRow, startCol);
    this.assertTableCell(el.table, endRow, endCol);
    const r0 = Math.min(startRow, endRow);
    const r1 = Math.max(startRow, endRow);
    const c0 = Math.min(startCol, endCol);
    const c1 = Math.max(startCol, endCol);
    this.pushUndoSnapshot();
    const anchor = el.table.cells[r0][c0];
    anchor.rowSpan = r1 - r0 + 1;
    anchor.colSpan = c1 - c0 + 1;
    for (let r = r0; r <= r1; r++) {
      for (let c = c0; c <= c1; c++) {
        if (r === r0 && c === c0) continue;
        el.table.cells[r][c].mergedInto = { row: r0, col: c0 };
      }
    }
    this.bumpVersion();
    return cloneDeck(el.table);
  }
  addChart(pageIndex, spec) {
    const slide = this.assertPageIndex(pageIndex);
    this.pushUndoSnapshot();
    const palette = ["38E8D4", "846BFF", "F59E0B", "38BDF8"];
    const el = {
      shape_id: spec.shape_id ?? this.nextShapeId(slide, pageIndex, "chart"),
      type: "chart",
      name: spec.name ?? spec.title ?? "\u7EDF\u8BA1\u56FE\u8868",
      role: "chart",
      bounds: {
        x: round2(spec.x),
        y: round2(spec.y),
        w: Math.max(80, round2(spec.w)),
        h: Math.max(60, round2(spec.h))
      },
      zIndex: slide.elements.length,
      chart: {
        chartType: spec.chart_type,
        title: spec.title,
        categories: [...spec.categories],
        series: spec.series.map((s, idx) => ({
          name: s.name,
          values: [...s.values],
          color: normalizeColor(s.color, palette[idx % palette.length])
        })),
        showLegend: spec.show_legend ?? true,
        showGridlines: spec.show_gridlines ?? true,
        showDataLabels: spec.show_data_labels ?? false,
        yAxisMax: spec.y_axis_max,
        yAxisStep: spec.y_axis_step,
        unit: spec.unit
      }
    };
    slide.elements.push(el);
    this.reindexSlide(slide);
    this.bumpVersion();
    return {
      shape_index: slide.elements.length - 1,
      element: cloneDeck(el)
    };
  }
  getChartInfo(pageIndex, shapeIndex) {
    const slide = this.assertPageIndex(pageIndex);
    const el = this.assertShapeIndex(slide, shapeIndex);
    if (!el.chart) {
      throw new Error(`Element at shape_index ${shapeIndex} is not a chart`);
    }
    return cloneDeck(el.chart);
  }
  updateChartData(pageIndex, shapeIndex, data) {
    const slide = this.assertPageIndex(pageIndex);
    const el = this.assertShapeIndex(slide, shapeIndex);
    if (!el.chart) {
      throw new Error(`Element at shape_index ${shapeIndex} is not a chart`);
    }
    this.pushUndoSnapshot();
    if (data.title !== void 0) el.chart.title = data.title;
    if (data.categories !== void 0) el.chart.categories = [...data.categories];
    if (data.series !== void 0) {
      el.chart.series = data.series.map((s, idx) => ({
        name: s.name,
        values: [...s.values],
        color: s.color ? normalizeColor(s.color) : el.chart?.series[idx]?.color ?? "38E8D4"
      }));
    }
    if (data.unit !== void 0) el.chart.unit = data.unit;
    if (data.y_axis_max !== void 0) el.chart.yAxisMax = data.y_axis_max;
    if (data.y_axis_step !== void 0) el.chart.yAxisStep = data.y_axis_step;
    this.bumpVersion();
    return cloneDeck(el.chart);
  }
  changeChartType(pageIndex, shapeIndex, chartType) {
    const slide = this.assertPageIndex(pageIndex);
    const el = this.assertShapeIndex(slide, shapeIndex);
    if (!el.chart) {
      throw new Error(`Element at shape_index ${shapeIndex} is not a chart`);
    }
    this.pushUndoSnapshot();
    el.chart.chartType = chartType;
    this.bumpVersion();
    return cloneDeck(el.chart);
  }
  updateChartSeriesStyle(pageIndex, shapeIndex, seriesIndex, style) {
    const slide = this.assertPageIndex(pageIndex);
    const el = this.assertShapeIndex(slide, shapeIndex);
    if (!el.chart) {
      throw new Error(`Element at shape_index ${shapeIndex} is not a chart`);
    }
    if (!Number.isInteger(seriesIndex) || seriesIndex < 0 || seriesIndex >= el.chart.series.length) {
      throw new RangeError(`series_index ${seriesIndex} out of bounds`);
    }
    this.pushUndoSnapshot();
    const target = el.chart.series[seriesIndex];
    if (style.name !== void 0) target.name = style.name;
    if (style.color !== void 0) target.color = normalizeColor(style.color);
    this.bumpVersion();
    return cloneDeck(el.chart);
  }
  listAnimTypes() {
    return BUILTIN_ANIM_TYPES;
  }
  addAnim(pageIndex, shapeIndex, spec) {
    const slide = this.assertPageIndex(pageIndex);
    const el = this.assertShapeIndex(slide, shapeIndex);
    const meta = BUILTIN_ANIM_TYPES.find((a) => a.anim_type === spec.anim_type);
    this.pushUndoSnapshot();
    const anim = {
      anim_id: generateId("anim"),
      anim_type: spec.anim_type,
      anim_subtype: spec.anim_subtype ?? meta?.subtypes[0],
      category: spec.category ?? meta?.category ?? "entrance",
      trigger: spec.trigger ?? "onClick",
      durationMs: spec.duration_ms ?? 500,
      delayMs: spec.delay_ms ?? 0
    };
    if (!el.animations) el.animations = [];
    el.animations.push(anim);
    this.bumpVersion();
    return cloneDeck(anim);
  }
  removeAnim(pageIndex, shapeIndex, animId) {
    const slide = this.assertPageIndex(pageIndex);
    const el = this.assertShapeIndex(slide, shapeIndex);
    if (!el.animations || el.animations.length === 0) {
      return { removed_count: 0 };
    }
    this.pushUndoSnapshot();
    const before = el.animations.length;
    if (animId) {
      el.animations = el.animations.filter((a) => a.anim_id !== animId);
    } else {
      el.animations = [];
    }
    const removed = before - el.animations.length;
    if (removed > 0) this.bumpVersion();
    else this.undoStack.pop();
    return { removed_count: removed };
  }
  listBuiltinThemes() {
    return cloneDeck(BUILTIN_THEMES);
  }
  setTheme(themeId, applyToExistingSlides = true) {
    const theme = BUILTIN_THEMES.find((t) => t.theme_id === themeId);
    if (!theme) {
      throw new Error(`Unknown theme_id "${themeId}"`);
    }
    this.pushUndoSnapshot();
    this.deck.theme_id = theme.theme_id;
    if (applyToExistingSlides) {
      for (const slide of this.deck.slides) {
        slide.background.color = theme.background;
        for (const el of slide.elements) {
          if (el.role === "title" && el.text) {
            el.text.fontColor = theme.textPrimary;
          } else if (el.role === "subtitle" && el.text) {
            el.text.fontColor = theme.textSecondary;
          }
        }
      }
    }
    this.bumpVersion();
    return this.getDeck();
  }
  getNotesText(pageIndex) {
    return this.assertPageIndex(pageIndex).notes;
  }
  setNotesText(pageIndex, notes) {
    const slide = this.assertPageIndex(pageIndex);
    if (slide.notes === notes) {
      return cloneDeck(slide);
    }
    this.pushUndoSnapshot("\u7F16\u8F91\u6F14\u8BB2\u8005\u5907\u6CE8", pageIndex);
    slide.notes = notes;
    this.bumpVersion();
    return cloneDeck(slide);
  }
  /**
   * Executes a mutating callback as a tracked AI Edit, recording a full pre-edit snapshot
   * so slide_undo_ai_edit can revert cleanly.
   */
  runTrackedAiEdit(toolName, summary, fn, meta) {
    const beforeSnapshot = JSON.stringify({
      aspect_ratio: this.deck.aspect_ratio,
      width_pt: this.deck.width_pt,
      height_pt: this.deck.height_pt,
      theme_id: this.deck.theme_id,
      design_md: this.deck.design_md,
      slides: this.deck.slides,
      sections: this.deck.sections,
      comments: this.deck.comments
    });
    const result = fn();
    const edit = {
      edit_id: generateId("aiedit"),
      version: this.deck.version,
      timestamp: Date.now(),
      tool_name: toolName,
      summary,
      page_index: meta?.page_index,
      shape_ids: meta?.shape_ids,
      selection_range_id: meta?.selection_range_id,
      before_snapshot: beforeSnapshot,
      reverted: false
    };
    this.deck.ai_edits.push(edit);
    if (this.deck.ai_edits.length > MAX_AI_EDIT_HISTORY) {
      this.deck.ai_edits.splice(0, this.deck.ai_edits.length - MAX_AI_EDIT_HISTORY);
    }
    this.undoStack = [];
    this.redoStack = [];
    return { result, edit: cloneDeck(edit) };
  }
  listRecentAiEdits(limit = 20) {
    const items = this.deck.ai_edits.slice(-Math.max(1, limit)).reverse().map((e) => ({
      edit_id: e.edit_id,
      version: e.version,
      timestamp: e.timestamp,
      tool_name: e.tool_name,
      summary: e.summary,
      page_index: e.page_index,
      shape_ids: e.shape_ids ? [...e.shape_ids] : void 0,
      selection_range_id: e.selection_range_id,
      before_snapshot: e.before_snapshot,
      reverted: Boolean(e.reverted)
    }));
    return items;
  }
  undoAiEdit(editId) {
    const targetIdx = editId ? this.deck.ai_edits.findIndex((e) => e.edit_id === editId && !e.reverted) : (() => {
      for (let i = this.deck.ai_edits.length - 1; i >= 0; i--) {
        if (!this.deck.ai_edits[i].reverted) return i;
      }
      return -1;
    })();
    if (targetIdx < 0) {
      throw new Error(
        editId ? `No active AI edit found with edit_id "${editId}"` : "No AI edits available to undo"
      );
    }
    const target = this.deck.ai_edits[targetIdx];
    const restored = JSON.parse(target.before_snapshot);
    this.deck.aspect_ratio = restored.aspect_ratio;
    this.deck.width_pt = restored.width_pt;
    this.deck.height_pt = restored.height_pt;
    this.deck.theme_id = restored.theme_id;
    this.deck.design_md = restored.design_md;
    this.deck.slides = restored.slides;
    this.deck.sections = restored.sections;
    this.deck.comments = restored.comments;
    target.reverted = true;
    for (let i = targetIdx + 1; i < this.deck.ai_edits.length; i++) {
      this.deck.ai_edits[i].reverted = true;
    }
    this.reindexAllElements();
    this.bumpVersion();
    this.undoStack = [];
    this.redoStack = [];
    return {
      reverted_edit: cloneDeck(target),
      deck: this.getDeck()
    };
  }
};

// src/core/context-index.ts
function round4(n) {
  return Math.round(n * 1e4) / 1e4;
}
function round22(n) {
  return Math.round(n * 100) / 100;
}
function normalizeRectPt(rect) {
  const x = rect.w >= 0 ? rect.x : rect.x + rect.w;
  const y = rect.h >= 0 ? rect.y : rect.y + rect.h;
  const w = Math.abs(rect.w);
  const h = Math.abs(rect.h);
  return {
    x: round22(x),
    y: round22(y),
    w: round22(w),
    h: round22(h)
  };
}
function computeRectIntersection(a, b) {
  const ra = normalizeRectPt(a);
  const rb = normalizeRectPt(b);
  const x1 = Math.max(ra.x, rb.x);
  const y1 = Math.max(ra.y, rb.y);
  const x2 = Math.min(ra.x + ra.w, rb.x + rb.w);
  const y2 = Math.min(ra.y + ra.h, rb.y + rb.h);
  if (x2 <= x1 || y2 <= y1) return null;
  return {
    x: round22(x1),
    y: round22(y1),
    w: round22(x2 - x1),
    h: round22(y2 - y1)
  };
}
function computeOverlapRatio(elementBounds, queryRect) {
  const elRect = {
    x: elementBounds.x,
    y: elementBounds.y,
    w: Math.max(1, elementBounds.w),
    h: Math.max(1, elementBounds.h)
  };
  const inter = computeRectIntersection(elRect, queryRect);
  if (!inter) return 0;
  const elementArea = elRect.w * elRect.h;
  if (elementArea <= 0) return 0;
  const interArea = inter.w * inter.h;
  return Math.max(0, Math.min(1, round4(interArea / elementArea)));
}
function computeUnionBounds(boundsList) {
  if (boundsList.length === 0) {
    return { x: 0, y: 0, w: 0, h: 0 };
  }
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const b of boundsList) {
    minX = Math.min(minX, b.x);
    minY = Math.min(minY, b.y);
    maxX = Math.max(maxX, b.x + b.w);
    maxY = Math.max(maxY, b.y + b.h);
  }
  return {
    x: round22(minX),
    y: round22(minY),
    w: round22(Math.max(0, maxX - minX)),
    h: round22(Math.max(0, maxY - minY))
  };
}
function buildTextPreview(el) {
  if (el.text?.content) {
    const clean = el.text.content.replace(/\s+/g, " ").trim();
    return clean.length > 120 ? `${clean.slice(0, 117)}...` : clean;
  }
  if (el.chart) {
    const title = el.chart.title ?? el.name ?? "\u56FE\u8868";
    const seriesSummary = el.chart.series.map((s) => s.name).join(" / ");
    return `${title} [${el.chart.chartType}: ${seriesSummary}]`;
  }
  if (el.table) {
    const header = el.table.cells[0]?.map((c) => c.text).filter(Boolean).join(" | ");
    return `\u8868\u683C ${el.table.rows}x${el.table.cols}${header ? `: ${header}` : ""}`;
  }
  if (el.name) return el.name;
  return void 0;
}
function buildIndexedElementHit(el, shapeIndex, overlapRatio = 1, tableCells) {
  const hit = {
    shape_id: el.shape_id,
    shape_index: shapeIndex,
    type: el.type,
    role: el.role,
    bounds_pt: { ...el.bounds },
    overlap_ratio: overlapRatio,
    text_preview: buildTextPreview(el),
    style_summary: {
      fill_color: el.fill?.color,
      border_color: el.border?.color,
      font_size: el.text?.fontSize,
      font_color: el.text?.fontColor
    }
  };
  if (el.table) {
    hit.table_cells = tableCells ?? {
      start_row: 0,
      start_col: 0,
      end_row: Math.max(0, el.table.rows - 1),
      end_col: Math.max(0, el.table.cols - 1)
    };
  }
  if (el.chart) {
    hit.chart_summary = {
      chart_type: el.chart.chartType,
      title: el.chart.title,
      series_names: el.chart.series.map((s) => s.name),
      categories: [...el.chart.categories]
    };
  }
  return hit;
}
function recommendToolsForHits(hits) {
  const tools = /* @__PURE__ */ new Set();
  if (hits.length === 0) {
    tools.add("slide_add_shape");
    tools.add("slide_add_text");
    tools.add("slide_add_chart");
    tools.add("slide_set_page_properties");
    return Array.from(tools);
  }
  for (const hit of hits) {
    if (hit.type === "chart") {
      tools.add("slide_get_chart_info");
      tools.add("slide_update_chart_data");
      tools.add("slide_change_chart_type");
      tools.add("slide_update_chart_series_style");
    } else if (hit.type === "table") {
      tools.add("slide_get_table_info");
      tools.add("slide_set_cell_text");
      tools.add("slide_set_cell_style");
      tools.add("slide_merge_table_cells");
    } else if (hit.type === "text") {
      tools.add("slide_set_text");
      tools.add("slide_set_text_property");
      tools.add("slide_set_shape_properties");
    } else {
      tools.add("slide_set_shape_properties");
      if (hit.text_preview) {
        tools.add("slide_set_text");
        tools.add("slide_set_text_property");
      }
    }
  }
  tools.add("slide_remove_shapes");
  return Array.from(tools);
}
function querySlideRegion(deckOrSlide, pageIndex, bboxPt, options) {
  const slide = "slides" in deckOrSlide ? deckOrSlide.slides[pageIndex] : deckOrSlide;
  if (!slide) {
    throw new RangeError(`page_index ${pageIndex} not found`);
  }
  const normalizedBox = normalizeRectPt(bboxPt);
  const minOverlap = options?.minOverlapRatio ?? 0.05;
  const exclude = new Set(options?.excludeRoles ?? []);
  const hits = [];
  slide.elements.forEach((el, idx) => {
    if (el.role && exclude.has(el.role)) return;
    const ratio = computeOverlapRatio(el.bounds, normalizedBox);
    if (ratio >= minOverlap) {
      hits.push(buildIndexedElementHit(el, idx, ratio));
    }
  });
  hits.sort((a, b) => {
    if (b.overlap_ratio !== a.overlap_ratio) {
      return b.overlap_ratio - a.overlap_ratio;
    }
    return a.shape_index - b.shape_index;
  });
  const selectionMode = options?.selectionMode ?? "free-marquee";
  const textSummary = hits.map((h) => h.text_preview).filter((t) => Boolean(t)).join(" | ") || `\u7B2C ${pageIndex + 1} \u9875\u6846\u9009\u533A\u57DF (${normalizedBox.w}\xD7${normalizedBox.h} pt)`;
  return {
    page_index: pageIndex,
    slide_id: slide.slide_id,
    bbox_pt: normalizedBox,
    selection_mode: selectionMode,
    elements: hits,
    recommended_tools: recommendToolsForHits(hits),
    text_summary: textSummary
  };
}
function buildSelectionPayload(deck, pageIndex, params) {
  const slide = deck.slides[pageIndex];
  if (!slide) {
    throw new RangeError(`page_index ${pageIndex} not found`);
  }
  const timestamp = params.timestamp ?? Date.now();
  let hits = [];
  let bboxPt;
  let selectionMode;
  if (params.selection_mode === "whole-slide") {
    hits = slide.elements.map(
      (el, idx) => buildIndexedElementHit(el, idx, 1, params.table_cells)
    );
    bboxPt = {
      x: 0,
      y: 0,
      w: deck.width_pt,
      h: deck.height_pt
    };
    selectionMode = "whole-slide";
  } else if (params.bbox_pt) {
    const query = querySlideRegion(slide, pageIndex, params.bbox_pt, {
      minOverlapRatio: params.minOverlapRatio ?? 0.05,
      selectionMode: params.selection_mode ?? "free-marquee"
    });
    hits = query.elements;
    bboxPt = query.bbox_pt;
    selectionMode = params.selection_mode ?? "free-marquee";
  } else {
    const indexSet = /* @__PURE__ */ new Set();
    if (params.shape_indices) {
      for (const idx of params.shape_indices) {
        if (idx >= 0 && idx < slide.elements.length) indexSet.add(idx);
      }
    }
    if (params.shape_ids) {
      for (const id of params.shape_ids) {
        const idx = slide.elements.findIndex((e) => e.shape_id === id);
        if (idx >= 0) indexSet.add(idx);
      }
    }
    const sortedIndices = Array.from(indexSet).sort((a, b) => a - b);
    hits = sortedIndices.map(
      (idx) => buildIndexedElementHit(slide.elements[idx], idx, 1, params.table_cells)
    );
    bboxPt = computeUnionBounds(hits.map((h) => h.bounds_pt));
    selectionMode = params.selection_mode ?? (hits.length > 1 ? "multi-element" : "element");
  }
  const shapeIds = hits.map((h) => h.shape_id);
  const shapeIndices = hits.map((h) => h.shape_index);
  const previewJoined = hits.map((h) => h.text_preview).filter((t) => Boolean(t)).slice(0, 4).join(" \xB7 ");
  const summaryText = selectionMode === "whole-slide" ? previewJoined ? `\u6574\u9875\u300C${slide.title}\u300D\uFF1A${previewJoined}` : `\u6574\u9875\u300C${slide.title}\u300D(P${pageIndex + 1})` : previewJoined || `${slide.title} (P${pageIndex + 1})`;
  const rangeId = params.rangeId ?? (selectionMode === "whole-slide" ? `sel_p${pageIndex}_whole_slide_${timestamp.toString(36)}` : `sel_p${pageIndex}_${shapeIds.slice(0, 2).join("_") || "region"}_${timestamp.toString(36)}`);
  const recommendedTools = selectionMode === "whole-slide" ? Array.from(
    /* @__PURE__ */ new Set([
      "slide_get_page_info",
      "slide_set_page_properties",
      "slide_update_page_with_jsx",
      "slide_set_notes_text",
      "slide_add_text",
      "slide_add_shape",
      ...recommendToolsForHits(hits)
    ])
  ) : recommendToolsForHits(hits);
  return {
    rangeId,
    text: summaryText,
    description: params.description ?? (selectionMode === "whole-slide" ? `\u7B2C ${pageIndex + 1} \u9875 \xB7 \u6574\u9875\uFF08${slide.title}\uFF0C\u5171 ${hits.length} \u4E2A\u5143\u7D20\uFF09` : `\u7B2C ${pageIndex + 1} \u9875 (${hits.length} \u4E2A\u5143\u7D20, ${selectionMode})`),
    timestamp,
    fileId: deck.file_id,
    title: selectionMode === "whole-slide" ? `${deck.file_name} \xB7 \u7B2C ${pageIndex + 1} \u9875\uFF08\u6574\u9875\uFF09` : `${deck.file_name} \xB7 P${pageIndex + 1}`,
    page_index: pageIndex,
    slide_id: slide.slide_id,
    selection_mode: selectionMode,
    shape_ids: shapeIds,
    shape_indices: shapeIndices,
    bbox_pt: bboxPt,
    elements: hits,
    recommended_tools: recommendedTools,
    aiPrompt: params.aiPrompt
  };
}

// src/core/ooxml.ts
import JSZip from "jszip";
function escapeXml(str) {
  return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
function unescapeXml(str) {
  return String(str).replace(/&apos;/g, "'").replace(/&quot;/g, '"').replace(/&gt;/g, ">").replace(/&lt;/g, "<").replace(/&amp;/g, "&");
}
var RELS_XML = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="ppt/presentation.xml"/>
</Relationships>`;
var THEME_XML = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<a:theme xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" name="DSH Studio Theme">
  <a:themeElements>
    <a:clrScheme name="DSH">
      <a:dk1><a:srgbClr val="090D18"/></a:dk1>
      <a:lt1><a:srgbClr val="FFFFFF"/></a:lt1>
      <a:dk2><a:srgbClr val="11182B"/></a:dk2>
      <a:lt2><a:srgbClr val="F1F5F9"/></a:lt2>
      <a:accent1><a:srgbClr val="38E8D4"/></a:accent1>
      <a:accent2><a:srgbClr val="846BFF"/></a:accent2>
      <a:accent3><a:srgbClr val="F59E0B"/></a:accent3>
      <a:accent4><a:srgbClr val="38BDF8"/></a:accent4>
      <a:accent5><a:srgbClr val="10B981"/></a:accent5>
      <a:accent6><a:srgbClr val="EC4899"/></a:accent6>
      <a:hlink><a:srgbClr val="38E8D4"/></a:hlink>
      <a:folHlink><a:srgbClr val="846BFF"/></a:folHlink>
    </a:clrScheme>
    <a:fontScheme name="DSH">
      <a:majorFont><a:latin typeface="Microsoft YaHei"/><a:ea typeface="Microsoft YaHei"/><a:cs typeface="Microsoft YaHei"/></a:majorFont>
      <a:minorFont><a:latin typeface="Microsoft YaHei"/><a:ea typeface="Microsoft YaHei"/><a:cs typeface="Microsoft YaHei"/></a:minorFont>
    </a:fontScheme>
    <a:fmtScheme name="DSH">
      <a:fillStyleLst><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:fillStyleLst>
      <a:lnStyleLst><a:ln w="9525"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln><a:ln w="19050"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln><a:ln w="25400"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln></a:lnStyleLst>
      <a:effectStyleLst><a:effectStyle><a:effectLst/></a:effectStyle><a:effectStyle><a:effectLst/></a:effectStyle><a:effectStyle><a:effectLst/></a:effectStyle></a:effectStyleLst>
      <a:bgFillStyleLst><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:bgFillStyleLst>
    </a:fmtScheme>
  </a:themeElements>
</a:theme>`;
var SLIDE_MASTER_XML = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:sldMaster xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main">
  <p:cSld>
    <p:spTree>
      <p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>
      <p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>
    </p:spTree>
  </p:cSld>
  <p:clrMap bg1="lt1" tx1="dk1" bg2="lt2" tx2="dk2" accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" hlink="hlink" folHlink="folHlink"/>
  <p:sldLayoutIdLst><p:sldLayoutId id="2147483649" r:id="rId1"/></p:sldLayoutIdLst>
</p:sldMaster>`;
var SLIDE_MASTER_RELS_XML = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideLayout" Target="../slideLayouts/slideLayout1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme" Target="../theme/theme1.xml"/>
</Relationships>`;
var SLIDE_LAYOUT_XML = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:sldLayout xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" type="blank" preserve="1">
  <p:cSld name="Blank">
    <p:spTree>
      <p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>
      <p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>
    </p:spTree>
  </p:cSld>
</p:sldLayout>`;
var SLIDE_LAYOUT_RELS_XML = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideMaster" Target="../slideMasters/slideMaster1.xml"/>
</Relationships>`;
function mapShapeKindToPrst(kind) {
  switch (kind) {
    case "roundRect":
      return "roundRect";
    case "ellipse":
      return "ellipse";
    case "triangle":
      return "triangle";
    case "rightArrow":
      return "rightArrow";
    case "leftArrow":
      return "leftArrow";
    case "diamond":
      return "diamond";
    default:
      return "rect";
  }
}
function buildTextBodyXml(el) {
  const txt = el.text;
  if (!txt) {
    return `<p:txBody><a:bodyPr/><a:lstStyle/><a:p><a:endParaRPr lang="zh-CN"/></a:p></p:txBody>`;
  }
  const algn = txt.align === "center" ? "ctr" : txt.align === "right" ? "r" : "l";
  const anchor = txt.vAlign === "middle" ? "ctr" : txt.vAlign === "bottom" ? "b" : "t";
  const sz = Math.round((txt.fontSize || 14) * 100);
  const color = normalizeColor(txt.fontColor, "F1F5F9");
  const fontColorXml = color === "none" ? "" : `<a:solidFill><a:srgbClr val="${color}"/></a:solidFill>`;
  const bAttr = txt.bold ? ' b="1"' : "";
  const iAttr = txt.italic ? ' i="1"' : "";
  const uAttr = txt.underline ? ' u="sng"' : "";
  const paragraphs = (txt.content || "").split(/\r?\n/);
  const pXml = paragraphs.map(
    (line) => `<a:p><a:pPr algn="${algn}"/><a:r><a:rPr lang="zh-CN" sz="${sz}"${bAttr}${iAttr}${uAttr} dirty="0">${fontColorXml}</a:rPr><a:t>${escapeXml(line)}</a:t></a:r></a:p>`
  ).join("");
  return `<p:txBody><a:bodyPr wrap="square" anchor="${anchor}"/><a:lstStyle/>${pXml}</p:txBody>`;
}
function buildChartGroupXml(el, allocId) {
  const chart = el.chart;
  const bx = el.bounds.x;
  const by = el.bounds.y;
  const bw = el.bounds.w;
  const bh = el.bounds.h;
  const xEmu = ptToEmu(bx);
  const yEmu = ptToEmu(by);
  const cxEmu = Math.max(12700, ptToEmu(bw));
  const cyEmu = Math.max(12700, ptToEmu(bh));
  const children = [];
  const pushRect = (name2, x, y, w, h, fillHex, borderHex, prst = "rect") => {
    const id = allocId();
    const ln = borderHex ? `<a:ln w="9525"><a:solidFill><a:srgbClr val="${normalizeColor(borderHex)}"/></a:solidFill></a:ln>` : "";
    children.push(`<p:sp>
      <p:nvSpPr><p:cNvPr id="${id}" name="${escapeXml(name2)}"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr>
      <p:spPr>
        <a:xfrm><a:off x="${ptToEmu(x)}" y="${ptToEmu(y)}"/><a:ext cx="${Math.max(12700, ptToEmu(w))}" cy="${Math.max(12700, ptToEmu(h))}"/></a:xfrm>
        <a:prstGeom prst="${prst}"><a:avLst/></a:prstGeom>
        <a:solidFill><a:srgbClr val="${normalizeColor(fillHex)}"/></a:solidFill>
        ${ln}
      </p:spPr>
      <p:txBody><a:bodyPr/><a:lstStyle/><a:p><a:endParaRPr lang="zh-CN"/></a:p></p:txBody>
    </p:sp>`);
  };
  const pushLabel = (name2, x, y, w, h, text, fontSize, colorHex, align = "ctr", bold = false) => {
    const id = allocId();
    const sz = Math.round(fontSize * 100);
    children.push(`<p:sp>
      <p:nvSpPr><p:cNvPr id="${id}" name="${escapeXml(name2)}"/><p:cNvSpPr txBox="1"/><p:nvPr/></p:nvSpPr>
      <p:spPr>
        <a:xfrm><a:off x="${ptToEmu(x)}" y="${ptToEmu(y)}"/><a:ext cx="${Math.max(12700, ptToEmu(w))}" cy="${Math.max(12700, ptToEmu(h))}"/></a:xfrm>
        <a:prstGeom prst="rect"><a:avLst/></a:prstGeom>
        <a:noFill/>
      </p:spPr>
      <p:txBody>
        <a:bodyPr wrap="square" anchor="ctr" lIns="0" tIns="0" rIns="0" bIns="0"/>
        <a:lstStyle/>
        <a:p><a:pPr algn="${align}"/><a:r><a:rPr lang="zh-CN" sz="${sz}"${bold ? ' b="1"' : ""} dirty="0"><a:solidFill><a:srgbClr val="${normalizeColor(colorHex)}"/></a:solidFill></a:rPr><a:t>${escapeXml(text)}</a:t></a:r></a:p>
      </p:txBody>
    </p:sp>`);
  };
  pushRect(
    `${el.shape_id}_bg`,
    bx,
    by,
    bw,
    bh,
    el.fill?.color && el.fill.color !== "none" ? el.fill.color : "11182B",
    el.border?.color && el.border.color !== "none" ? el.border.color : "253759",
    "roundRect"
  );
  if (chart.title) {
    pushLabel(`${el.shape_id}_title`, bx + 16, by + 12, bw - 32, 24, chart.title, 13, "F8FAFC", "l", true);
  }
  const defaultColors = ["38E8D4", "846BFF", "F59E0B", "10B981", "38BDF8"];
  const series = chart.series ?? [];
  const categories = chart.categories ?? [];
  let legendX = bx + 16;
  const legendY = by + (chart.title ? 40 : 14);
  series.forEach((s, si) => {
    const color = s.color || defaultColors[si % defaultColors.length];
    pushRect(`${el.shape_id}_lg_sw_${si}`, legendX, legendY + 4, 10, 10, color);
    const lblW = Math.min(140, Math.max(54, s.name.length * 11 + 14));
    pushLabel(`${el.shape_id}_lg_tx_${si}`, legendX + 14, legendY, lblW, 18, s.name, 10, "CBD5E1", "l");
    legendX += lblW + 22;
  });
  const plotX = bx + 28;
  const plotY = legendY + 26;
  const plotW = Math.max(80, bw - 56);
  const plotH = Math.max(60, bh - (plotY - by) - 42);
  const maxVal = Math.max(
    1,
    chart.yAxisMax ?? 0,
    ...series.flatMap((s) => s.values.map((v) => Number.isFinite(v) ? v : 0))
  );
  for (let g = 0; g <= 3; g++) {
    const gy = plotY + plotH * g / 3;
    pushRect(`${el.shape_id}_grid_${g}`, plotX, gy, plotW, g === 3 ? 1.2 : 0.6, g === 3 ? "334155" : "1E293B");
  }
  const catCount = Math.max(1, categories.length);
  const serCount = Math.max(1, series.length);
  const groupW = plotW / catCount;
  const barGap = 4;
  const barW = Math.max(8, Math.min(34, (groupW * 0.68 - barGap * (serCount - 1)) / serCount));
  const totalBarsW = barW * serCount + barGap * (serCount - 1);
  categories.forEach((cat, ci) => {
    const groupStartX = plotX + ci * groupW + (groupW - totalBarsW) / 2;
    series.forEach((s, si) => {
      const val = Number(s.values[ci] ?? 0);
      const ratio = Math.max(0.03, Math.min(1, val / maxVal));
      const barH = Math.max(4, plotH * ratio);
      const xBar = groupStartX + si * (barW + barGap);
      const yBar = plotY + plotH - barH;
      const color = s.color || defaultColors[si % defaultColors.length];
      pushRect(`${el.shape_id}_bar_${ci}_${si}`, xBar, yBar, barW, barH, color);
      pushLabel(
        `${el.shape_id}_val_${ci}_${si}`,
        xBar - 6,
        Math.max(plotY - 14, yBar - 16),
        barW + 12,
        14,
        `${val}${chart.unit ?? ""}`,
        9,
        "E2E8F0",
        "ctr",
        true
      );
    });
    pushLabel(
      `${el.shape_id}_cat_${ci}`,
      plotX + ci * groupW,
      plotY + plotH + 6,
      groupW,
      24,
      cat,
      10,
      "CBD5E1",
      "ctr"
    );
  });
  const grpId = allocId();
  return `<p:grpSp>
    <p:nvGrpSpPr>
      <p:cNvPr id="${grpId}" name="${escapeXml(el.shape_id)}"/>
      <p:cNvGrpSpPr/>
      <p:nvPr/>
    </p:nvGrpSpPr>
    <p:grpSpPr>
      <a:xfrm>
        <a:off x="${xEmu}" y="${yEmu}"/>
        <a:ext cx="${cxEmu}" cy="${cyEmu}"/>
        <a:chOff x="${xEmu}" y="${yEmu}"/>
        <a:chExt cx="${cxEmu}" cy="${cyEmu}"/>
      </a:xfrm>
    </p:grpSpPr>
    ${children.join("\n")}
  </p:grpSp>`;
}
function buildShapeXml(el, allocId) {
  if (el.type === "chart" && el.chart) {
    return buildChartGroupXml(el, allocId);
  }
  const numericId = allocId();
  const x = ptToEmu(el.bounds.x);
  const y = ptToEmu(el.bounds.y);
  const cx = Math.max(12700, ptToEmu(el.bounds.w));
  const cy = Math.max(12700, ptToEmu(el.bounds.h));
  const isTextOnly = el.type === "text";
  const prst = mapShapeKindToPrst(el.shapeType);
  const rotAttr = el.rotation ? ` rot="${Math.round(el.rotation * 6e4)}"` : "";
  let fillXml = "<a:noFill/>";
  if (el.fill && el.fill.color !== "none") {
    const color = normalizeColor(el.fill.color);
    const alphaAttr = el.fill.alpha && el.fill.alpha > 0 ? `<a:alpha val="${Math.round((100 - el.fill.alpha) * 1e3)}"/>` : "";
    fillXml = `<a:solidFill><a:srgbClr val="${color}">${alphaAttr}</a:srgbClr></a:solidFill>`;
  }
  let lnXml = "";
  if (el.type === "line" && el.line) {
    const lc = normalizeColor(el.line.color, "38E8D4");
    const lw = ptToEmu(el.line.width || 1.5);
    lnXml = `<a:ln w="${lw}"><a:solidFill><a:srgbClr val="${lc}"/></a:solidFill></a:ln>`;
  } else if (el.border && el.border.color !== "none") {
    const bc = normalizeColor(el.border.color);
    const bw = ptToEmu(el.border.width ?? 1);
    lnXml = `<a:ln w="${bw}"><a:solidFill><a:srgbClr val="${bc}"/></a:solidFill></a:ln>`;
  }
  if (el.type === "table" && el.table) {
    return buildTableGraphicFrameXml(el, numericId);
  }
  return `<p:sp>
    <p:nvSpPr>
      <p:cNvPr id="${numericId}" name="${escapeXml(el.shape_id)}"/>
      <p:cNvSpPr${isTextOnly ? ' txBox="1"' : ""}/>
      <p:nvPr/>
    </p:nvSpPr>
    <p:spPr>
      <a:xfrm${rotAttr}><a:off x="${x}" y="${y}"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm>
      <a:prstGeom prst="${prst}"><a:avLst/></a:prstGeom>
      ${fillXml}
      ${lnXml}
    </p:spPr>
    ${buildTextBodyXml(el)}
  </p:sp>`;
}
function buildTableGraphicFrameXml(el, numericId) {
  const table = el.table;
  const x = ptToEmu(el.bounds.x);
  const y = ptToEmu(el.bounds.y);
  const cx = Math.max(12700, ptToEmu(el.bounds.w));
  const cy = Math.max(12700, ptToEmu(el.bounds.h));
  const colW = Math.round(cx / Math.max(1, table.cols));
  const rowH = Math.round(cy / Math.max(1, table.rows));
  const gridCols = Array.from(
    { length: table.cols },
    () => `<a:gridCol w="${colW}"/>`
  ).join("");
  const rowsXml = table.cells.map((row) => {
    const cellsXml = row.map((cell) => {
      const fill = cell.bgColor ? `<a:solidFill><a:srgbClr val="${normalizeColor(cell.bgColor)}"/></a:solidFill>` : "<a:noFill/>";
      const sz = Math.round((cell.fontSize ?? 11) * 100);
      const fc = normalizeColor(cell.fontColor, "F1F5F9");
      const bAttr = cell.bold ? ' b="1"' : "";
      return `<a:tc>
            <a:txBody>
              <a:bodyPr/>
              <a:lstStyle/>
              <a:p><a:r><a:rPr lang="zh-CN" sz="${sz}"${bAttr}><a:solidFill><a:srgbClr val="${fc}"/></a:solidFill></a:rPr><a:t>${escapeXml(cell.text)}</a:t></a:r></a:p>
            </a:txBody>
            <a:tcPr>${fill}</a:tcPr>
          </a:tc>`;
    }).join("");
    return `<a:tr h="${rowH}">${cellsXml}</a:tr>`;
  }).join("");
  return `<p:graphicFrame>
    <p:nvGraphicFramePr>
      <p:cNvPr id="${numericId}" name="${escapeXml(el.shape_id)}"/>
      <p:cNvGraphicFramePr><a:graphicFrameLocks noGrp="1"/></p:cNvGraphicFramePr>
      <p:nvPr/>
    </p:nvGraphicFramePr>
    <p:xfrm><a:off x="${x}" y="${y}"/><a:ext cx="${cx}" cy="${cy}"/></p:xfrm>
    <a:graphic>
      <a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/table">
        <a:tbl>
          <a:tblPr firstRow="1" bandRow="1"/>
          <a:tblGrid>${gridCols}</a:tblGrid>
          ${rowsXml}
        </a:tbl>
      </a:graphicData>
    </a:graphic>
  </p:graphicFrame>`;
}
function buildSlideXml(slide) {
  const bgHex = normalizeColor(slide.background?.color, "FFFFFF");
  const bgXml = bgHex === "none" ? "" : `<p:bg><p:bgPr><a:solidFill><a:srgbClr val="${bgHex}"/></a:solidFill><a:effectLst/></p:bgPr></p:bg>`;
  let nextId = 2;
  const allocId = () => nextId++;
  const shapesXml = slide.elements.map((el) => buildShapeXml(el, allocId)).join("\n");
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:sld xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main">
  <p:cSld name="${escapeXml(slide.title)}">
    ${bgXml}
    <p:spTree>
      <p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>
      <p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>
      ${shapesXml}
    </p:spTree>
  </p:cSld>
</p:sld>`;
}
function buildNotesSlideXml(notes) {
  const paragraphs = (notes || "").split(/\r?\n/);
  const pXml = paragraphs.map(
    (line) => `<a:p><a:r><a:rPr lang="zh-CN"/><a:t>${escapeXml(line)}</a:t></a:r></a:p>`
  ).join("");
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:notes xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main">
  <p:cSld>
    <p:spTree>
      <p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>
      <p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>
      <p:sp>
        <p:nvSpPr><p:cNvPr id="2" name="Notes Placeholder"/><p:cNvSpPr><a:spLocks noGrp="1"/></p:cNvSpPr><p:nvPr><p:ph type="body" idx="1"/></p:nvPr></p:nvSpPr>
        <p:spPr/>
        <p:txBody><a:bodyPr/><a:lstStyle/>${pXml}</p:txBody>
      </p:sp>
    </p:spTree>
  </p:cSld>
</p:notes>`;
}
async function exportDeckToPptxBuffer(deck) {
  const zip = new JSZip();
  const cx = deck.aspect_ratio === ASPECT_RATIO_4_3 ? OOXML_STANDARD_4_3_CX_EMU : OOXML_WIDESCREEN_CX_EMU;
  const cy = deck.aspect_ratio === ASPECT_RATIO_4_3 ? OOXML_STANDARD_4_3_CY_EMU : OOXML_WIDESCREEN_CY_EMU;
  const szType = deck.aspect_ratio === ASPECT_RATIO_4_3 ? "screen4x3" : "screen16x9";
  const slideCount = deck.slides.length;
  const slideOverrides = deck.slides.map(
    (_, i) => `  <Override PartName="/ppt/slides/slide${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>
  <Override PartName="/ppt/notesSlides/notesSlide${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.notesSlide+xml"/>`
  ).join("\n");
  const contentTypesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Default Extension="json" ContentType="application/json"/>
  <Override PartName="/ppt/presentation.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml"/>
  <Override PartName="/ppt/slideMasters/slideMaster1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideMaster+xml"/>
  <Override PartName="/ppt/slideLayouts/slideLayout1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideLayout+xml"/>
  <Override PartName="/ppt/theme/theme1.xml" ContentType="application/vnd.openxmlformats-officedocument.theme+xml"/>
${slideOverrides}
</Types>`;
  const sldIdLst = deck.slides.map(
    (_, i) => `<p:sldId id="${256 + i}" r:id="rId${i + 3}"/>`
  ).join("");
  const presentationXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:presentation xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main">
  <p:sldMasterIdLst><p:sldMasterId id="2147483648" r:id="rId1"/></p:sldMasterIdLst>
  <p:sldIdLst>${sldIdLst}</p:sldIdLst>
  <p:sldSz cx="${cx}" cy="${cy}" type="${szType}"/>
  <p:notesSz cx="6858000" cy="9144000"/>
</p:presentation>`;
  const slideRelsEntries = deck.slides.map(
    (_, i) => `  <Relationship Id="rId${i + 3}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide" Target="slides/slide${i + 1}.xml"/>`
  ).join("\n");
  const presentationRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideMaster" Target="slideMasters/slideMaster1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme" Target="theme/theme1.xml"/>
${slideRelsEntries}
</Relationships>`;
  zip.file("[Content_Types].xml", contentTypesXml);
  zip.file("_rels/.rels", RELS_XML);
  zip.file("ppt/presentation.xml", presentationXml);
  zip.file("ppt/_rels/presentation.xml.rels", presentationRelsXml);
  zip.file("ppt/theme/theme1.xml", THEME_XML);
  zip.file("ppt/slideMasters/slideMaster1.xml", SLIDE_MASTER_XML);
  zip.file("ppt/slideMasters/_rels/slideMaster1.xml.rels", SLIDE_MASTER_RELS_XML);
  zip.file("ppt/slideLayouts/slideLayout1.xml", SLIDE_LAYOUT_XML);
  zip.file("ppt/slideLayouts/_rels/slideLayout1.xml.rels", SLIDE_LAYOUT_RELS_XML);
  for (let i = 0; i < slideCount; i++) {
    const slide = deck.slides[i];
    const num = i + 1;
    zip.file(`ppt/slides/slide${num}.xml`, buildSlideXml(slide));
    zip.file(
      `ppt/slides/_rels/slide${num}.xml.rels`,
      `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideLayout" Target="../slideLayouts/slideLayout1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/notesSlide" Target="../notesSlides/notesSlide${num}.xml"/>
</Relationships>`
    );
    zip.file(`ppt/notesSlides/notesSlide${num}.xml`, buildNotesSlideXml(slide.notes));
    zip.file(
      `ppt/notesSlides/_rels/notesSlide${num}.xml.rels`,
      `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide" Target="../slides/slide${num}.xml"/>
</Relationships>`
    );
  }
  const sidecarDeck = cloneDeck(deck);
  sidecarDeck.ai_edits = [];
  zip.file("ppt/dshStudio/index.json", JSON.stringify(sidecarDeck, null, 2));
  return zip.generateAsync({
    type: "uint8array",
    compression: "DEFLATE",
    compressionOptions: { level: 6 }
  });
}
function extractAttr(tag, attrName) {
  const re = new RegExp(`\\b${attrName}="([^"]*)"`, "i");
  const m = tag.match(re);
  return m ? unescapeXml(m[1]) : void 0;
}
function extractAllTextFromXml(xmlFragment) {
  const paragraphs = [];
  const pMatches = xmlFragment.match(/<a:p\b[\s\S]*?<\/a:p>/g);
  if (pMatches && pMatches.length > 0) {
    for (const p of pMatches) {
      const tMatches2 = [...p.matchAll(/<a:t(?:\s[^>]*)?>([\s\S]*?)<\/a:t>/g)];
      paragraphs.push(tMatches2.map((m) => unescapeXml(m[1])).join(""));
    }
    return paragraphs.join("\n").trim();
  }
  const tMatches = [...xmlFragment.matchAll(/<a:t(?:\s[^>]*)?>([\s\S]*?)<\/a:t>/g)];
  return tMatches.map((m) => unescapeXml(m[1])).join("").trim();
}
function parseSlideXmlToPage(slideXml, slideIndex, notesText) {
  const cSldTag = slideXml.match(/<p:cSld\b[^>]*>/)?.[0] ?? "";
  const slideTitle = extractAttr(cSldTag, "name") || `\u5E7B\u706F\u7247 ${slideIndex + 1}`;
  const bgMatch = slideXml.match(/<p:bg>[\s\S]*?<\/p:bg>/);
  const bgColorMatch = bgMatch?.[0].match(/<a:srgbClr\s+val="([0-9a-fA-F]{6})"/);
  const bgColor = bgColorMatch ? bgColorMatch[1].toUpperCase() : "FFFFFF";
  const elements = [];
  const spMatches = slideXml.match(/<p:sp\b[\s\S]*?<\/p:sp>/g) ?? [];
  spMatches.forEach((sp, idx) => {
    const cNvPr = sp.match(/<p:cNvPr\b[^>]*>/)?.[0] ?? "";
    const shapeName = extractAttr(cNvPr, "name");
    const cNvSpPr = sp.match(/<p:cNvSpPr\b[^>]*>/)?.[0] ?? "";
    const isTxBox = extractAttr(cNvSpPr, "txBox") === "1";
    const offTag = sp.match(/<a:off\b[^>]*>/)?.[0] ?? "";
    const extTag = sp.match(/<a:ext\b[^>]*>/)?.[0] ?? "";
    const x = emuToPt(Number(extractAttr(offTag, "x") ?? 0));
    const y = emuToPt(Number(extractAttr(offTag, "y") ?? 0));
    const w = Math.max(10, emuToPt(Number(extractAttr(extTag, "cx") ?? 127e3)));
    const h = Math.max(10, emuToPt(Number(extractAttr(extTag, "cy") ?? 127e3)));
    const prstTag = sp.match(/<a:prstGeom\b[^>]*>/)?.[0] ?? "";
    const prst = extractAttr(prstTag, "prst") ?? "rect";
    const spPrBlock = sp.match(/<p:spPr>[\s\S]*?<\/p:spPr>/)?.[0] ?? "";
    const fillBlock = spPrBlock.match(/<a:solidFill>[\s\S]*?<\/a:solidFill>/)?.[0];
    const fillHex = fillBlock?.match(/val="([0-9a-fA-F]{6})"/)?.[1];
    const lnBlock = spPrBlock.match(/<a:ln\b[\s\S]*?<\/a:ln>/)?.[0];
    const borderHex = lnBlock?.match(/val="([0-9a-fA-F]{6})"/)?.[1];
    const lnTag = lnBlock?.match(/<a:ln\b[^>]*>/)?.[0] ?? "";
    const borderWidthEmu = Number(extractAttr(lnTag, "w") ?? 12700);
    const txBody = sp.match(/<p:txBody>[\s\S]*?<\/p:txBody>/)?.[0] ?? "";
    const textContent = extractAllTextFromXml(txBody);
    const rPrTag = txBody.match(/<a:rPr\b[^>]*>/)?.[0] ?? "";
    const szAttr = extractAttr(rPrTag, "sz");
    const fontSize = szAttr ? Math.round(Number(szAttr) / 100) : 14;
    const bold = extractAttr(rPrTag, "b") === "1";
    const italic = extractAttr(rPrTag, "i") === "1";
    const fontHex = txBody.match(/<a:rPr\b[\s\S]*?<a:srgbClr\s+val="([0-9a-fA-F]{6})"/)?.[1] ?? (bgColor === "FFFFFF" ? "111827" : "F1F5F9");
    const el = {
      shape_id: shapeName && /^[A-Za-z0-9_-]+$/.test(shapeName) ? shapeName : `s${slideIndex + 1}_el_${idx + 1}`,
      type: isTxBox || !fillHex && !borderHex && textContent ? "text" : "shape",
      name: shapeName || void 0,
      bounds: { x, y, w, h },
      zIndex: elements.length,
      shapeType: prst,
      fill: fillHex ? { color: fillHex.toUpperCase(), alpha: 0 } : void 0,
      border: borderHex ? { color: borderHex.toUpperCase(), width: emuToPt(borderWidthEmu) } : void 0
    };
    if (textContent) {
      el.text = {
        content: textContent,
        fontName: DEFAULT_FONT_FAMILY,
        fontSize,
        fontColor: fontHex.toUpperCase(),
        bold,
        italic,
        align: "left",
        vAlign: "top"
      };
    }
    elements.push(el);
  });
  const gfMatches = slideXml.match(/<p:graphicFrame\b[\s\S]*?<\/p:graphicFrame>/g) ?? [];
  gfMatches.forEach((gf, idx) => {
    const tbl = gf.match(/<a:tbl>[\s\S]*?<\/a:tbl>/)?.[0];
    if (!tbl) return;
    const offTag = gf.match(/<a:off\b[^>]*>/)?.[0] ?? "";
    const extTag = gf.match(/<a:ext\b[^>]*>/)?.[0] ?? "";
    const x = emuToPt(Number(extractAttr(offTag, "x") ?? 0));
    const y = emuToPt(Number(extractAttr(offTag, "y") ?? 0));
    const w = Math.max(40, emuToPt(Number(extractAttr(extTag, "cx") ?? 254e4)));
    const h = Math.max(30, emuToPt(Number(extractAttr(extTag, "cy") ?? 127e4)));
    const trMatches = tbl.match(/<a:tr\b[\s\S]*?<\/a:tr>/g) ?? [];
    const cells = trMatches.map((tr, rIdx) => {
      const tcMatches = tr.match(/<a:tc\b[\s\S]*?<\/a:tc>/g) ?? [];
      return tcMatches.map((tc) => ({
        text: extractAllTextFromXml(tc),
        bold: rIdx === 0,
        fontSize: rIdx === 0 ? 12 : 11,
        fontColor: "111827",
        align: "left",
        vAlign: "middle"
      }));
    });
    const rows = cells.length || 1;
    const cols = rows > 0 ? Math.max(1, ...cells.map((r) => r.length)) : 1;
    elements.push({
      shape_id: `s${slideIndex + 1}_table_${idx + 1}`,
      type: "table",
      name: "\u5BFC\u5165\u8868\u683C",
      role: "table",
      bounds: { x, y, w, h },
      zIndex: elements.length,
      table: {
        rows,
        cols,
        cells
      }
    });
  });
  return {
    slide_id: `slide_${slideIndex + 1}`,
    title: slideTitle,
    background: { color: bgColor },
    transition: { type: "none", durationMs: 350 },
    notes: notesText,
    elements
  };
}
async function importDeckFromPptxBuffer(data, options) {
  const zip = await JSZip.loadAsync(data);
  const preferSidecar = options?.preferSidecar ?? true;
  if (preferSidecar) {
    const sidecarFile = zip.file("ppt/dshStudio/index.json");
    if (sidecarFile) {
      const jsonText = await sidecarFile.async("string");
      const parsed = JSON.parse(jsonText);
      if (options?.fileName) parsed.file_name = options.fileName;
      if (options?.filePath) parsed.file_path = options.filePath;
      return parsed;
    }
  }
  let aspectRatio = ASPECT_RATIO_16_9;
  let widthPt = SLIDE_CANVAS_WIDTH_PT;
  let heightPt = SLIDE_CANVAS_HEIGHT_PT;
  const presFile = zip.file("ppt/presentation.xml");
  if (presFile) {
    const presXml = await presFile.async("string");
    const sldSz = presXml.match(/<p:sldSz\b[^>]*>/)?.[0];
    if (sldSz) {
      const cx = Number(extractAttr(sldSz, "cx") ?? OOXML_WIDESCREEN_CX_EMU);
      const cy = Number(extractAttr(sldSz, "cy") ?? OOXML_WIDESCREEN_CY_EMU);
      if (cx > 0 && cy > 0) {
        const ratio = cx / cy;
        if (Math.abs(ratio - 4 / 3) < 0.1) {
          aspectRatio = ASPECT_RATIO_4_3;
          widthPt = SLIDE_4_3_WIDTH_PT;
          heightPt = SLIDE_4_3_HEIGHT_PT;
        } else {
          aspectRatio = ASPECT_RATIO_16_9;
          widthPt = emuToPt(cx);
          heightPt = emuToPt(cy);
        }
      }
    }
  }
  const slideFiles = Object.keys(zip.files).map((p) => {
    const m = p.match(/^ppt\/slides\/slide(\d+)\.xml$/i);
    return m ? { path: p, num: Number(m[1]) } : null;
  }).filter((v) => v !== null).sort((a, b) => a.num - b.num);
  const slides = [];
  for (let i = 0; i < slideFiles.length; i++) {
    const sf = slideFiles[i];
    const slideXml = await zip.file(sf.path).async("string");
    let notesText = "";
    const notesFile = zip.file(`ppt/notesSlides/notesSlide${sf.num}.xml`);
    if (notesFile) {
      const notesXml = await notesFile.async("string");
      notesText = extractAllTextFromXml(notesXml);
    }
    slides.push(parseSlideXmlToPage(slideXml, i, notesText));
  }
  const fileName = options?.fileName ?? "\u5BFC\u5165\u7684\u6F14\u793A\u6587\u7A3F.pptx";
  const deck = createEmptyDeck({
    file_name: fileName,
    file_path: options?.filePath ?? `/workspace/${fileName}`,
    aspect_ratio: aspectRatio
  });
  deck.width_pt = widthPt;
  deck.height_pt = heightPt;
  if (slides.length > 0) {
    deck.slides = slides;
  }
  return deck;
}

// src/core/sample-deck.ts
var SAMPLE_DESIGN_MD = `# DESIGN.md \xB7 \u672A\u6765\u7B97\u529B\u4E0E\u667A\u80FD\u4F53\u8D8B\u52BF\u7B80\u62A5

- **\u753B\u5E03\u89C4\u8303**\uFF1A16:9\uFF08960 \xD7 540 pt\uFF09\uFF0C\u4E09\u533A\u7248\u5F0F\uFF08\u6807\u9898\u533A 0..90pt\uFF0C\u5185\u5BB9\u533A 90..495pt\uFF0C\u9875\u811A\u533A 495..540pt\uFF09\uFF0C\u6C34\u5E73\u5B89\u5168\u8FB9\u8DDD 45pt\u3002
- **\u89C6\u89C9\u6BCD\u9898**\uFF1A\u6DF1\u6D77\u7B97\u529B\uFF08Deep Ocean Tech\uFF09\u2014\u2014\u6DF1\u6D77\u84DD #090D18 \u5E95\u8272\u3001\u6697\u591C\u5361\u7247 #11182B\u3001\u5FAE\u4EAE\u63CF\u8FB9 #22304A\u3001\u8367\u5149\u9752 #38E8D4 \u4E3B\u5F3A\u8C03\u3001\u6570\u5B57\u7D2B #846BFF \u8F85\u5F3A\u8C03\u3002
- **\u6392\u7248\u94C1\u5F8B**\uFF1A\u4E3B\u6807\u9898 22~26pt \u52A0\u7C97\uFF0CKPI \u6570\u5B57 42~56pt \u7A81\u51FA\uFF0C\u6B63\u6587 11~14pt \u7559\u8DB3\u884C\u8DDD\uFF1B\u56FE\u8868/\u8868\u683C\u6BCF\u9875\u4E0D\u8D85\u8FC7 1 \u4E2A\u89C6\u89C9\u7126\u70B9\u3002
`;
function makeHeaderElements(pageNum, kicker, title, subtitle) {
  const prefix = `s${pageNum}`;
  return [
    {
      shape_id: `${prefix}_kicker`,
      type: "text",
      name: "\u7AE0\u8282\u6807\u7B7E",
      role: "badge",
      bounds: { x: 42, y: 22, w: 320, h: 18 },
      zIndex: 0,
      text: {
        content: kicker,
        fontName: DEFAULT_FONT_FAMILY,
        fontSize: 10,
        fontColor: "38E8D4",
        bold: true,
        align: "left",
        vAlign: "middle"
      }
    },
    {
      shape_id: `${prefix}_title`,
      type: "text",
      name: "\u9875\u9762\u4E3B\u6807\u9898",
      role: "title",
      bounds: { x: 42, y: 40, w: 780, h: 34 },
      zIndex: 1,
      text: {
        content: title,
        fontName: DEFAULT_FONT_FAMILY,
        fontSize: 23,
        fontColor: "F1F5F9",
        bold: true,
        align: "left",
        vAlign: "middle"
      }
    },
    {
      shape_id: `${prefix}_subtitle`,
      type: "text",
      name: "\u9875\u9762\u526F\u6807\u9898",
      role: "subtitle",
      bounds: { x: 42, y: 74, w: 840, h: 22 },
      zIndex: 2,
      text: {
        content: subtitle,
        fontName: DEFAULT_FONT_FAMILY,
        fontSize: 12,
        fontColor: "94A3B8",
        align: "left",
        vAlign: "middle"
      }
    }
  ];
}
function makeFooterElements(pageNum, totalPages = 12) {
  const prefix = `s${pageNum}`;
  const pageStr = `${String(pageNum).padStart(2, "0")} / ${String(totalPages).padStart(2, "0")}`;
  return [
    {
      shape_id: `${prefix}_footer_brand`,
      type: "text",
      name: "\u9875\u811A\u6765\u6E90",
      role: "footer",
      bounds: { x: 42, y: 512, w: 420, h: 18 },
      zIndex: 90,
      text: {
        content: "DSH Research \xB7 2026 \u7B97\u529B\u4E0E\u667A\u80FD\u4F53\u8D8B\u52BF\u7814\u62A5",
        fontName: DEFAULT_FONT_FAMILY,
        fontSize: 9,
        fontColor: "64748B",
        align: "left",
        vAlign: "middle"
      }
    },
    {
      shape_id: `${prefix}_footer_page`,
      type: "text",
      name: "\u9875\u7801",
      role: "footer",
      bounds: { x: 820, y: 512, w: 98, h: 18 },
      zIndex: 91,
      text: {
        content: pageStr,
        fontName: DEFAULT_FONT_FAMILY,
        fontSize: 9,
        fontColor: "64748B",
        align: "right",
        vAlign: "middle"
      }
    }
  ];
}
function reindexSlide(slide) {
  slide.elements.forEach((el, idx) => {
    el.zIndex = idx;
  });
  return slide;
}
function createSampleDeck() {
  const slides = [
    // Page 1: Cover
    reindexSlide({
      slide_id: "slide_1",
      title: "\u5C01\u9762\uFF1A2026 \u672A\u6765\u7B97\u529B\u4E0E\u667A\u80FD\u4F53\u8D8B\u52BF\u7B80\u62A5",
      background: { color: "090D18" },
      transition: { type: "fade", durationMs: 400 },
      notes: "\u5F00\u573A\u4ECB\u7ECD\uFF1A\u4ECA\u5929\u5411\u5927\u5BB6\u6C47\u62A5\u300A2026 \u672A\u6765\u7B97\u529B\u4E0E\u667A\u80FD\u4F53\u8D8B\u52BF\u7B80\u62A5\u300B\u3002\u672C\u6B21\u5206\u6790\u805A\u7126\u63A8\u7406\u8D1F\u8F7D\u8DC3\u8FC1\u3001\u7AEF\u4E91\u534F\u540C\u67B6\u6784\u4E0E\u7EC6\u7C92\u5EA6\u5DE5\u5177\u7F16\u6392\u4E09\u5927\u6838\u5FC3\u53D8\u5316\u3002",
      elements: [
        {
          shape_id: "s1_glow_card",
          type: "shape",
          name: "\u5C01\u9762\u88C5\u9970\u5361\u7247",
          role: "decoration",
          bounds: { x: 42, y: 42, w: 876, h: 456 },
          zIndex: 0,
          shapeType: "roundRect",
          cornerRadius: 16,
          fill: { color: "11182B", alpha: 0 },
          border: { color: "22304A", width: 1.2 }
        },
        {
          shape_id: "s1_badge",
          type: "shape",
          name: "\u5E74\u5EA6\u62A5\u544A\u5FBD\u7AE0",
          role: "badge",
          bounds: { x: 84, y: 98, w: 224, h: 30 },
          zIndex: 1,
          shapeType: "roundRect",
          cornerRadius: 15,
          fill: { color: "132A38", alpha: 0 },
          border: { color: "38E8D4", width: 1 },
          text: {
            content: "ANNUAL TECH BRIEF \xB7 2026",
            fontName: DEFAULT_FONT_FAMILY,
            fontSize: 10,
            fontColor: "38E8D4",
            bold: true,
            align: "center",
            vAlign: "middle"
          }
        },
        {
          shape_id: "s1_title",
          type: "text",
          name: "\u4E3B\u6807\u9898",
          role: "title",
          bounds: { x: 84, y: 150, w: 780, h: 96 },
          zIndex: 2,
          text: {
            content: "\u672A\u6765\u7B97\u529B\u4E0E\u667A\u80FD\u4F53\n\u5DE5\u7A0B\u5316\u8D8B\u52BF\u7B80\u62A5",
            fontName: DEFAULT_FONT_FAMILY,
            fontSize: 38,
            fontColor: "F1F5F9",
            bold: true,
            align: "left",
            vAlign: "middle",
            lineHeight: 1.22
          }
        },
        {
          shape_id: "s1_subtitle",
          type: "text",
          name: "\u526F\u6807\u9898",
          role: "subtitle",
          bounds: { x: 84, y: 266, w: 680, h: 48 },
          zIndex: 3,
          text: {
            content: "\u4ECE\u5355\u8F6E\u95EE\u7B54\u5230\u957F\u7A0B\u63A8\u7406\u4E0E\u591A\u5DE5\u5177\u7CBE\u51C6\u534F\u540C\uFF1A\u7B97\u529B\u57FA\u7840\u8BBE\u65BD\u4E0E\u684C\u9762\u667A\u80FD\u4F53\u7684\u4E0B\u4E00\u4EE3\u6F14\u8FDB\u8DEF\u5F84",
            fontName: DEFAULT_FONT_FAMILY,
            fontSize: 14,
            fontColor: "94A3B8",
            align: "left",
            vAlign: "top",
            lineHeight: 1.5
          }
        },
        {
          shape_id: "s1_accent_line",
          type: "line",
          name: "\u4E3B\u9898\u5206\u5272\u7EBF",
          role: "decoration",
          bounds: { x: 84, y: 344, w: 180, h: 3 },
          zIndex: 4,
          line: {
            x1: 84,
            y1: 344,
            x2: 264,
            y2: 344,
            lineType: "line",
            color: "38E8D4",
            width: 3
          }
        },
        {
          shape_id: "s1_meta_box",
          type: "text",
          name: "\u53D1\u5E03\u4FE1\u606F",
          role: "footer",
          bounds: { x: 84, y: 374, w: 520, h: 64 },
          zIndex: 5,
          text: {
            content: "\u7F16\u5236\u56E2\u961F\uFF1ADSH \u7CFB\u7EDF\u67B6\u6784\u7814\u7A76\u7EC4\n\u9002\u7528\u5BF9\u8C61\uFF1A\u6280\u672F\u51B3\u7B56\u5C42 / AI \u57FA\u7840\u8BBE\u65BD\u5DE5\u7A0B\u5E08 / \u4EA7\u54C1\u8D1F\u8D23\u4EBA",
            fontName: DEFAULT_FONT_FAMILY,
            fontSize: 12,
            fontColor: "CBD5E1",
            align: "left",
            vAlign: "top",
            lineHeight: 1.6
          }
        },
        {
          shape_id: "s1_side_pill",
          type: "shape",
          name: "\u5173\u952E\u6570\u636E\u9884\u89C8\u5361",
          role: "kpi",
          bounds: { x: 650, y: 344, w: 224, h: 110 },
          zIndex: 6,
          shapeType: "roundRect",
          cornerRadius: 12,
          fill: { color: "151D34", alpha: 0 },
          border: { color: "846BFF", width: 1.2 },
          text: {
            content: "70%+\n2026 \u63A8\u7406\u7B97\u529B\u5360\u6BD4\u9884\u671F",
            fontName: DEFAULT_FONT_FAMILY,
            fontSize: 16,
            fontColor: "38E8D4",
            bold: true,
            align: "center",
            vAlign: "middle",
            lineHeight: 1.5
          }
        }
      ]
    }),
    // Page 2: Core KPI Overview
    reindexSlide({
      slide_id: "slide_2",
      title: "\u6838\u5FC3\u6307\u6807\u603B\u89C8\uFF1A\u56DB\u7EF4\u6F14\u8FDB\u4FE1\u53F7",
      background: { color: "090D18" },
      transition: { type: "fade", durationMs: 350 },
      notes: "\u672C\u9875\u5C55\u793A\u63A8\u52A8 2026 \u5E74\u667A\u80FD\u4F53\u666E\u53CA\u7684\u56DB\u7EC4\u5173\u952E\u6307\u6807\uFF1A\u63A8\u7406\u541E\u5410\u63D0\u5347 3.8 \u500D\u3001\u63A8\u7406\u7B97\u529B\u5360\u6BD4\u7A81\u7834 70%\u3001\u5355\u4F4D Token \u63A8\u7406\u6210\u672C\u4E0B\u964D 64%\uFF0C\u4EE5\u53CA\u7AEF\u4E91\u9996\u5305\u54CD\u5E94\u538B\u4F4E\u81F3 18.5 \u6BEB\u79D2\u3002",
      elements: [
        ...makeHeaderElements(
          2,
          "EXECUTIVE SUMMARY \xB7 KEY METRICS",
          "\u6838\u5FC3\u6307\u6807\u603B\u89C8\uFF1A\u667A\u80FD\u4F53\u843D\u5730\u8FDB\u5165\u62D0\u70B9",
          "\u6027\u80FD\u3001\u6210\u672C\u4E0E\u5EF6\u8FDF\u4E09\u5927\u7EA6\u675F\u540C\u6B65\u6539\u5584\uFF0C\u9A71\u52A8\u957F\u7A0B\u4EFB\u52A1\u4ECE\u5B9E\u9A8C\u8D70\u5411\u751F\u4EA7\u5E38\u6001"
        ),
        ...[
          {
            id: "s2_kpi_1",
            x: 42,
            num: "3.8\xD7",
            label: "\u63A8\u7406\u541E\u5410\u5BC6\u5EA6\u63D0\u5347",
            desc: "FP8 \u91CF\u5316\u4E0E KV-Cache \u590D\u7528\u5E26\u6765\u96C6\u7FA4\u541E\u5410\u8DC3\u5347",
            color: "38E8D4"
          },
          {
            id: "s2_kpi_2",
            x: 264,
            num: "70%+",
            label: "\u63A8\u7406\u7B97\u529B\u5168\u5C40\u5360\u6BD4",
            desc: "\u957F\u601D\u7EF4\u94FE\u4E0E\u591A\u6B65\u5DE5\u5177\u8C03\u7528\u6210\u4E3A\u7B97\u529B\u6D88\u8D39\u4E3B\u529B",
            color: "846BFF"
          },
          {
            id: "s2_kpi_3",
            x: 486,
            num: "-64%",
            label: "\u767E\u4E07 Token \u7EFC\u5408\u6210\u672C",
            desc: "MoE \u7A00\u758F\u6FC0\u6D3B\u4E0E\u6295\u673A\u89E3\u7801\u5927\u5E45\u538B\u4F4E\u8FB9\u9645\u6210\u672C",
            color: "38E8D4"
          },
          {
            id: "s2_kpi_4",
            x: 708,
            num: "18.5 ms",
            label: "\u7AEF\u4FA7\u5C40\u90E8\u7D22\u5F15\u5EF6\u8FDF",
            desc: "\u672C\u5730\u5411\u91CF/\u7A7A\u95F4\u9009\u533A\u5B9E\u65F6\u900F\u4F20\u81F3 Agent \u4E0A\u4E0B\u6587",
            color: "F59E0B"
          }
        ].flatMap((card) => [
          {
            shape_id: `${card.id}_card`,
            type: "shape",
            name: `${card.label}\u5361\u7247`,
            role: "kpi",
            bounds: { x: card.x, y: 124, w: 206, h: 256 },
            zIndex: 10,
            shapeType: "roundRect",
            cornerRadius: 12,
            fill: { color: "11182B", alpha: 0 },
            border: { color: "22304A", width: 1 }
          },
          {
            shape_id: `${card.id}_value`,
            type: "text",
            name: `${card.label}\u6570\u503C`,
            role: "kpi",
            bounds: { x: card.x + 16, y: 152, w: 174, h: 64 },
            zIndex: 11,
            text: {
              content: card.num,
              fontName: DEFAULT_FONT_FAMILY,
              fontSize: 38,
              fontColor: card.color,
              bold: true,
              align: "left",
              vAlign: "middle"
            }
          },
          {
            shape_id: `${card.id}_title`,
            type: "text",
            name: `${card.label}\u6807\u9898`,
            role: "body",
            bounds: { x: card.x + 16, y: 224, w: 174, h: 32 },
            zIndex: 12,
            text: {
              content: card.label,
              fontName: DEFAULT_FONT_FAMILY,
              fontSize: 14,
              fontColor: "F1F5F9",
              bold: true,
              align: "left",
              vAlign: "middle"
            }
          },
          {
            shape_id: `${card.id}_desc`,
            type: "text",
            name: `${card.label}\u8BF4\u660E`,
            role: "body",
            bounds: { x: card.x + 16, y: 266, w: 174, h: 86 },
            zIndex: 13,
            text: {
              content: card.desc,
              fontName: DEFAULT_FONT_FAMILY,
              fontSize: 11,
              fontColor: "94A3B8",
              align: "left",
              vAlign: "top",
              lineHeight: 1.5
            }
          }
        ]),
        {
          shape_id: "s2_bottom_note",
          type: "shape",
          name: "\u5E95\u90E8\u6D1E\u5BDF\u6761",
          role: "callout",
          bounds: { x: 42, y: 412, w: 876, h: 70 },
          zIndex: 30,
          shapeType: "roundRect",
          cornerRadius: 10,
          fill: { color: "11182B", alpha: 0 },
          border: { color: "38E8D4", width: 1 },
          text: {
            content: "\u6838\u5FC3\u7ED3\u8BBA\uFF1A2026 \u5E74\u7ADE\u4E89\u7126\u70B9\u5DF2\u4ECE\u201C\u57FA\u7840\u6A21\u578B\u53C2\u6570\u7ADE\u8D5B\u201D\u8F6C\u5411\u201C\u63A8\u7406\u65F6\u8BA1\u7B97\u6548\u7387 + \u684C\u9762\u573A\u666F\u7CBE\u51C6\u4E0A\u4E0B\u6587\u63A7\u5236\u201D\u3002",
            fontName: DEFAULT_FONT_FAMILY,
            fontSize: 13,
            fontColor: "E2E8F0",
            bold: true,
            align: "left",
            vAlign: "middle"
          }
        },
        ...makeFooterElements(2)
      ]
    }),
    // Page 3: Agenda / TOC
    reindexSlide({
      slide_id: "slide_3",
      title: "\u8BAE\u7A0B\u5BFC\u822A\uFF1A\u56DB\u5927\u7814\u7A76\u6A21\u5757",
      background: { color: "090D18" },
      transition: { type: "fade", durationMs: 350 },
      notes: "\u7B80\u62A5\u5206\u4E3A\u56DB\u4E2A\u90E8\u5206\uFF1A\u63A8\u7406\u8303\u5F0F\u6F14\u8FDB\u3001Token \u4EF7\u503C\u7ED3\u6784\u3001\u7AEF\u4E91\u534F\u540C\u5DE5\u7A0B\u4EE5\u53CA 2026 \u843D\u5730\u8DEF\u7EBF\u56FE\u3002",
      elements: [
        ...makeHeaderElements(
          3,
          "AGENDA \xB7 REPORT STRUCTURE",
          "\u62A5\u544A\u8BAE\u7A0B\u4E0E\u6838\u5FC3\u7814\u7A76\u6846\u67B6",
          "\u56F4\u7ED5\u7B97\u529B\u7ED3\u6784\u3001\u8F6F\u4EF6\u534F\u8BAE\u4E0E\u573A\u666F\u95ED\u73AF\u5C55\u5F00\u7CFB\u7EDF\u6027\u8BC4\u4F30"
        ),
        ...[
          {
            idx: "01",
            y: 124,
            title: "\u63A8\u7406\u8303\u5F0F\u8DC3\u8FC1\uFF1A\u4ECE\u5355\u8F6E\u8865\u5168\u5230\u957F\u7A0B\u667A\u80FD\u4F53\u89C4\u5212",
            sub: "\u591A\u6B65\u601D\u8003\u3001\u5DE5\u5177\u8C03\u7528\u5FAA\u73AF\u4E0E\u4E0A\u4E0B\u6587\u72B6\u6001\u673A\u6F14\u8FDB",
            accent: "38E8D4"
          },
          {
            idx: "02",
            y: 214,
            title: "Token \u4EF7\u503C\u7ED3\u6784\u91CD\u5851\uFF1A70%+ \u7B97\u529B\u5411\u63A8\u7406\u4FA7\u503E\u659C",
            sub: "2023\u20132026 \u9884\u8BAD\u7EC3 vs \u63A8\u7406\u8D1F\u8F7D\u5360\u6BD4\u5B9E\u8BC1\u4E0E\u9884\u6D4B",
            accent: "846BFF"
          },
          {
            idx: "03",
            y: 304,
            title: "\u7EC6\u7C92\u5EA6\u4E0A\u4E0B\u6587\u7D22\u5F15\uFF1A\u81EA\u7531\u6846\u9009\u4E0E 0-based \u7CBE\u51C6\u4FEE\u6539",
            sub: "\u7AEF\u4FA7\u9009\u533A\u534F\u8BAE\u4E0E atomic slide_* \u5DE5\u5177\u96F6\u8BEF\u5DEE\u534F\u540C",
            accent: "38E8D4"
          },
          {
            idx: "04",
            y: 394,
            title: "2026 \u843D\u5730\u8DEF\u7EBF\u56FE\u4E0E\u57FA\u7840\u8BBE\u65BD\u6295\u8D44\u4F18\u5148\u7EA7\u5EFA\u8BAE",
            sub: "Q1\u2013Q4 \u5173\u952E\u91CC\u7A0B\u7891\u3001ROI \u8BC4\u4F30\u4E0E\u56E2\u961F\u7EC4\u7EC7\u5EFA\u8BAE",
            accent: "F59E0B"
          }
        ].flatMap((item) => [
          {
            shape_id: `s3_row_${item.idx}`,
            type: "shape",
            name: `\u76EE\u5F55\u9879${item.idx}`,
            role: "body",
            bounds: { x: 42, y: item.y, w: 876, h: 74 },
            zIndex: 10,
            shapeType: "roundRect",
            cornerRadius: 10,
            fill: { color: "11182B", alpha: 0 },
            border: { color: "22304A", width: 1 }
          },
          {
            shape_id: `s3_num_${item.idx}`,
            type: "text",
            name: `\u7F16\u53F7${item.idx}`,
            role: "badge",
            bounds: { x: 64, y: item.y + 14, w: 68, h: 46 },
            zIndex: 11,
            text: {
              content: item.idx,
              fontName: DEFAULT_FONT_FAMILY,
              fontSize: 26,
              fontColor: item.accent,
              bold: true,
              align: "left",
              vAlign: "middle"
            }
          },
          {
            shape_id: `s3_title_${item.idx}`,
            type: "text",
            name: `\u7AE0\u8282\u540D${item.idx}`,
            role: "body",
            bounds: { x: 146, y: item.y + 12, w: 720, h: 26 },
            zIndex: 12,
            text: {
              content: item.title,
              fontName: DEFAULT_FONT_FAMILY,
              fontSize: 15,
              fontColor: "F1F5F9",
              bold: true,
              align: "left",
              vAlign: "middle"
            }
          },
          {
            shape_id: `s3_sub_${item.idx}`,
            type: "text",
            name: `\u7AE0\u8282\u7B80\u4ECB${item.idx}`,
            role: "subtitle",
            bounds: { x: 146, y: item.y + 40, w: 720, h: 22 },
            zIndex: 13,
            text: {
              content: item.sub,
              fontName: DEFAULT_FONT_FAMILY,
              fontSize: 11,
              fontColor: "94A3B8",
              align: "left",
              vAlign: "middle"
            }
          }
        ]),
        ...makeFooterElements(3)
      ]
    }),
    // Page 4: Section Divider
    reindexSlide({
      slide_id: "slide_4",
      title: "\u7AE0\u8282\u8FC7\u6E21\uFF1A01 \u63A8\u7406\u8303\u5F0F\u4E0E\u5DE5\u7A0B\u95ED\u73AF",
      background: { color: "090D18" },
      transition: { type: "push", durationMs: 400 },
      notes: "\u8FDB\u5165\u7B2C\u4E00\u90E8\u5206\uFF1A\u89E3\u6790\u65B0\u4E00\u4EE3\u667A\u80FD\u4F53\u5982\u4F55\u628A\u81EA\u7136\u8BED\u8A00\u610F\u56FE\u8F6C\u5316\u4E3A\u53EF\u5BA1\u8BA1\u3001\u53EF\u56DE\u6EDA\u7684\u539F\u5B50\u7EA7\u5DE5\u4F5C\u533A\u64CD\u4F5C\u3002",
      elements: [
        {
          shape_id: "s4_panel",
          type: "shape",
          name: "\u7AE0\u8282\u80CC\u666F\u6846",
          role: "decoration",
          bounds: { x: 42, y: 64, w: 876, h: 412 },
          zIndex: 0,
          shapeType: "roundRect",
          cornerRadius: 16,
          fill: { color: "11182B", alpha: 0 },
          border: { color: "22304A", width: 1 }
        },
        {
          shape_id: "s4_section_num",
          type: "text",
          name: "\u7AE0\u8282\u53F7",
          role: "badge",
          bounds: { x: 96, y: 134, w: 220, h: 68 },
          zIndex: 1,
          text: {
            content: "SECTION 01",
            fontName: DEFAULT_FONT_FAMILY,
            fontSize: 16,
            fontColor: "38E8D4",
            bold: true,
            align: "left",
            vAlign: "middle"
          }
        },
        {
          shape_id: "s4_title",
          type: "text",
          name: "\u7AE0\u8282\u5927\u6807\u9898",
          role: "title",
          bounds: { x: 96, y: 196, w: 740, h: 92 },
          zIndex: 2,
          text: {
            content: "\u63A8\u7406\u8303\u5F0F\u8DC3\u8FC1\uFF1A\n\u4ECE\u751F\u6210\u6574\u9875\u5230\u201C\u6846\u9009\u5373\u6539\u201D\u7684\u7CBE\u51C6\u95ED\u73AF",
            fontName: DEFAULT_FONT_FAMILY,
            fontSize: 30,
            fontColor: "F1F5F9",
            bold: true,
            align: "left",
            vAlign: "middle",
            lineHeight: 1.3
          }
        },
        {
          shape_id: "s4_desc",
          type: "text",
          name: "\u7AE0\u8282\u5BFC\u8BED",
          role: "subtitle",
          bounds: { x: 96, y: 312, w: 680, h: 64 },
          zIndex: 3,
          text: {
            content: "\u7528\u6237\u4E0D\u518D\u6EE1\u8DB3\u4E8E\u201C\u91CD\u65B0\u751F\u6210\u4E00\u6574\u4EFD\u6587\u6863\u201D\uFF0C\u800C\u662F\u8981\u6C42\u667A\u80FD\u4F53\u7CBE\u51C6\u7406\u89E3\u753B\u5E03\u9009\u533A\u5750\u6807\u4E0E\u5143\u7D20\u8BED\u4E49\uFF0C\u505A\u5230\u5C40\u90E8\u65E0\u635F\u4FEE\u6539\u4E0E\u4E00\u952E\u53EF\u9006\u64A4\u9500\u3002",
            fontName: DEFAULT_FONT_FAMILY,
            fontSize: 14,
            fontColor: "94A3B8",
            align: "left",
            vAlign: "top",
            lineHeight: 1.6
          }
        },
        ...makeFooterElements(4)
      ]
    }),
    // Page 5: Architecture Flow
    reindexSlide({
      slide_id: "slide_5",
      title: "\u667A\u80FD\u4F53\u7EC6\u7C92\u5EA6\u7F16\u6392\u67B6\u6784\u6D41\u7A0B",
      background: { color: "090D18" },
      transition: { type: "fade", durationMs: 350 },
      notes: "\u67B6\u6784\u95ED\u73AF\u5171\u5206\u56DB\u6B65\uFF1A\u753B\u5E03\u6846\u9009\u89E6\u53D1\u7A7A\u95F4\u7D22\u5F15 -> \u5E8F\u5217\u5316\u4E3A tdoc-selection XML \u4E0A\u4E0B\u6587 -> \u6A21\u578B\u8DEF\u7531\u8C03\u7528 slide_* \u539F\u5B50\u5DE5\u5177 -> \u7248\u672C\u5FEB\u7167\u843D\u76D8\u5E76\u5B9E\u65F6\u91CD\u7ED8\u753B\u5E03\u3002",
      elements: [
        ...makeHeaderElements(
          5,
          "ARCHITECTURE \xB7 CLOSED-LOOP PIPELINE",
          "\u7AEF\u4E91\u534F\u540C\uFF1A\u7EC6\u7C92\u5EA6\u9009\u533A\u611F\u77E5\u4E0E\u539F\u5B50\u6267\u884C\u95ED\u73AF",
          "\u901A\u8FC7 0-based \u5750\u6807\u5BF9\u9F50\u4E0E\u7ED3\u6784\u5316\u4E0A\u4E0B\u6587\u900F\u4F20\uFF0C\u5C06\u201C\u5C40\u90E8\u4FEE\u6539\u5E7B\u706F\u7247\u201D\u7684\u8BEF\u6539\u7387\u964D\u81F3\u63A5\u8FD1\u96F6"
        ),
        ...[
          {
            x: 42,
            step: "STEP 01",
            title: "\u81EA\u7531\u6846\u9009 / \u70B9\u9009",
            body: "\u753B\u5E03\u6355\u83B7 bbox_pt \u4E0E\u547D\u4E2D\u7684 0-based shape_index\uFF0C\u8BA1\u7B97 overlap_ratio\u3002",
            color: "38E8D4"
          },
          {
            x: 266,
            step: "STEP 02",
            title: "\u4E0A\u4E0B\u6587\u534F\u8BAE\u900F\u4F20",
            body: "\u751F\u6210 tdoc-selection:// \u82AF\u7247\u4E0E <tencent_docs_selection> \u7ED3\u6784\u5316\u8F7D\u8377\u3002",
            color: "846BFF"
          },
          {
            x: 490,
            step: "STEP 03",
            title: "\u539F\u5B50\u5DE5\u5177\u7CBE\u51C6\u6267\u884C",
            body: "Agent \u6309\u63A8\u8350\u5DE5\u5177\u6E05\u5355\u8C03\u7528 slide_set_shape_properties \u7B49 30+ \u5DE5\u5177\u3002",
            color: "38E8D4"
          },
          {
            x: 714,
            step: "STEP 04",
            title: "\u5373\u65F6\u91CD\u7ED8\u4E0E\u53EF\u9006\u64A4\u9500",
            body: "\u753B\u5E03 60fps \u66F4\u65B0\u5E76\u5199\u5165 ai_edits \u7248\u672C\u6808\uFF0C\u652F\u6301 slide_undo_ai_edit \u56DE\u9000\u3002",
            color: "F59E0B"
          }
        ].flatMap((node, idx) => {
          const items = [
            {
              shape_id: `s5_node_${idx + 1}`,
              type: "shape",
              name: node.title,
              role: "body",
              bounds: { x: node.x, y: 146, w: 200, h: 204 },
              zIndex: 10 + idx * 4,
              shapeType: "roundRect",
              cornerRadius: 12,
              fill: { color: "11182B", alpha: 0 },
              border: { color: node.color, width: 1.2 }
            },
            {
              shape_id: `s5_step_${idx + 1}`,
              type: "text",
              name: node.step,
              role: "badge",
              bounds: { x: node.x + 16, y: 164, w: 168, h: 22 },
              zIndex: 11 + idx * 4,
              text: {
                content: node.step,
                fontName: DEFAULT_FONT_FAMILY,
                fontSize: 11,
                fontColor: node.color,
                bold: true,
                align: "left",
                vAlign: "middle"
              }
            },
            {
              shape_id: `s5_node_title_${idx + 1}`,
              type: "text",
              name: `${node.title}\u6807\u9898`,
              role: "body",
              bounds: { x: node.x + 16, y: 194, w: 168, h: 32 },
              zIndex: 12 + idx * 4,
              text: {
                content: node.title,
                fontName: DEFAULT_FONT_FAMILY,
                fontSize: 15,
                fontColor: "F1F5F9",
                bold: true,
                align: "left",
                vAlign: "middle"
              }
            },
            {
              shape_id: `s5_node_body_${idx + 1}`,
              type: "text",
              name: `${node.title}\u8BF4\u660E`,
              role: "body",
              bounds: { x: node.x + 16, y: 234, w: 168, h: 96 },
              zIndex: 13 + idx * 4,
              text: {
                content: node.body,
                fontName: DEFAULT_FONT_FAMILY,
                fontSize: 11,
                fontColor: "94A3B8",
                align: "left",
                vAlign: "top",
                lineHeight: 1.55
              }
            }
          ];
          if (idx < 3) {
            items.push({
              shape_id: `s5_arrow_${idx + 1}`,
              type: "line",
              name: `\u6D41\u7A0B\u7BAD\u5934${idx + 1}`,
              role: "decoration",
              bounds: { x: node.x + 202, y: 244, w: 20, h: 2 },
              zIndex: 30 + idx,
              line: {
                x1: node.x + 202,
                y1: 245,
                x2: node.x + 222,
                y2: 245,
                lineType: "arrow",
                color: "38E8D4",
                width: 2
              }
            });
          }
          return items;
        }),
        {
          shape_id: "s5_protocol_bar",
          type: "shape",
          name: "\u534F\u8BAE\u6458\u8981\u680F",
          role: "callout",
          bounds: { x: 42, y: 386, w: 876, h: 92 },
          zIndex: 40,
          shapeType: "roundRect",
          cornerRadius: 10,
          fill: { color: "11182B", alpha: 0 },
          border: { color: "22304A", width: 1 },
          text: {
            content: "\u5DE5\u7A0B\u4FDD\u969C\uFF1A\u5168\u94FE\u8DEF\u7EDF\u4E00\u91C7\u7528 960 \xD7 540 pt \u903B\u8F91\u753B\u5E03\uFF081 pt = 12700 EMU\uFF09\uFF0Cpage_index / shape_index / table row-col \u5168\u7A0B 0-based\uFF0C\u65E0\u9700\u4EFB\u4F55\u4E0B\u6807\u6362\u7B97\u3002",
            fontName: DEFAULT_FONT_FAMILY,
            fontSize: 13,
            fontColor: "CBD5E1",
            align: "center",
            vAlign: "middle"
          }
        },
        ...makeFooterElements(5)
      ]
    }),
    // Page 6 (page_index = 5): Default Active Slide! Grouped Bar Chart + 70%+ KPI Insight
    reindexSlide({
      slide_id: "slide_6",
      title: "\u63A8\u7406\u8D1F\u8F7D\u8DC3\u8FC1\u4E0E Token \u4EF7\u503C\u7ED3\u6784",
      background: { color: "090D18" },
      transition: { type: "fade", durationMs: 350 },
      notes: "\u3010\u7B2C 6 \u9875\u91CD\u70B9\u8BB2\u89E3\u3011\u4ECE 2023 Q4 \u5230 2026 E\uFF0C\u5B9E\u65F6\u63A8\u7406\u4E0E\u591A\u667A\u80FD\u4F53\u534F\u540C\u7B97\u529B\u5360\u6BD4\u7531 32% \u8DC3\u5347\u81F3 76%\uFF0C\u8DE8\u8FC7 70%+ \u5173\u952E\u4E34\u754C\u70B9\u3002\u5EFA\u8BAE\u7528\u9F20\u6807\u5F00\u542F\u53F3\u4E0A\u89D2\u201C\u81EA\u7531\u6846\u9009\u6A21\u5F0F\u201D\u6846\u9009\u5DE6\u4FA7\u67F1\u72B6\u56FE\u6216\u53F3\u4FA7 70%+ \u5361\u7247\uFF0C\u6D4B\u8BD5 AI \u7CBE\u51C6\u6539\u8272\u6216\u6539\u6570\u636E\u3002",
      elements: [
        ...makeHeaderElements(
          6,
          "CHAPTER 02 \xB7 WORKLOAD & VALUE SHIFT",
          "\u63A8\u7406\u8D1F\u8F7D\u8DC3\u8FC1\u4E0E Token \u4EF7\u503C\u7ED3\u6784",
          "2023\u20132026 \u5E74\u5168\u5C40\u7B97\u529B\u5206\u914D\u4E2D\u201C\u957F\u601D\u7EF4\u94FE\u63A8\u7406\u201D\u4E0E\u201C\u591A\u667A\u80FD\u4F53\u534F\u540C\u201D\u5360\u6BD4\u663E\u8457\u62AC\u5347"
        ),
        {
          shape_id: "s6_chart_card",
          type: "shape",
          name: "\u56FE\u8868\u80CC\u666F\u5BB9\u5668",
          role: "decoration",
          bounds: { x: 42, y: 112, w: 560, h: 326 },
          zIndex: 3,
          shapeType: "roundRect",
          cornerRadius: 12,
          fill: { color: "11182B", alpha: 0 },
          border: { color: "22304A", width: 1 }
        },
        {
          shape_id: "s6_chart_workload",
          type: "chart",
          name: "\u9884\u8BAD\u7EC3\u4E0E\u63A8\u7406\u7B97\u529B\u5360\u6BD4\u67F1\u72B6\u56FE",
          role: "chart",
          bounds: { x: 58, y: 126, w: 528, h: 298 },
          zIndex: 4,
          chart: {
            chartType: "bar",
            title: "\u5168\u5C40\u6570\u636E\u4E2D\u5FC3 AI \u7B97\u529B\u8D1F\u8F7D\u7ED3\u6784\u6F14\u8FDB\uFF08%\uFF09",
            categories: ["2023 Q4", "2024 Q4", "2025 Q4", "2026 E"],
            series: [
              {
                name: "\u9884\u8BAD\u7EC3\u7B97\u529B\u5360\u6BD4",
                values: [68, 52, 34, 24],
                color: "846BFF"
              },
              {
                name: "\u5B9E\u65F6\u63A8\u7406\u4E0E Agent \u5360\u6BD4",
                values: [32, 48, 66, 76],
                color: "38E8D4"
              }
            ],
            showLegend: true,
            showGridlines: true,
            showDataLabels: true,
            yAxisMax: 100,
            yAxisStep: 25,
            unit: "%"
          }
        },
        {
          shape_id: "s6_kpi_card",
          type: "shape",
          name: "\u53F3\u4FA7 KPI \u6D1E\u5BDF\u5361\u7247",
          role: "kpi",
          bounds: { x: 622, y: 112, w: 296, h: 326 },
          zIndex: 5,
          shapeType: "roundRect",
          cornerRadius: 12,
          fill: { color: "11182B", alpha: 0 },
          border: { color: "264058", width: 1.2 }
        },
        {
          shape_id: "s6_kpi_badge",
          type: "shape",
          name: "\u6D1E\u5BDF\u5FBD\u7AE0",
          role: "badge",
          bounds: { x: 644, y: 132, w: 96, h: 24 },
          zIndex: 6,
          shapeType: "roundRect",
          cornerRadius: 12,
          fill: { color: "132F3B", alpha: 0 },
          border: { color: "38E8D4", width: 1 },
          text: {
            content: "KEY INSIGHT",
            fontName: DEFAULT_FONT_FAMILY,
            fontSize: 9,
            fontColor: "38E8D4",
            bold: true,
            align: "center",
            vAlign: "middle"
          }
        },
        {
          shape_id: "s6_kpi_70pct",
          type: "text",
          name: "\u6838\u5FC3\u6307\u6807 70%+",
          role: "kpi",
          bounds: { x: 644, y: 164, w: 252, h: 72 },
          zIndex: 7,
          text: {
            content: "70%+",
            fontName: DEFAULT_FONT_FAMILY,
            fontSize: 54,
            fontColor: "38E8D4",
            bold: true,
            align: "left",
            vAlign: "middle"
          }
        },
        {
          shape_id: "s6_kpi_headline",
          type: "text",
          name: "\u6D1E\u5BDF\u4E3B\u7ED3\u8BBA",
          role: "body",
          bounds: { x: 644, y: 240, w: 252, h: 44 },
          zIndex: 8,
          text: {
            content: "2026 \u5E74\u63A8\u7406\u4FA7\u7B97\u529B\u9700\u6C42\u5C06\u8DE8\u8FC7\u4E03\u6210\u4E34\u754C\u70B9",
            fontName: DEFAULT_FONT_FAMILY,
            fontSize: 15,
            fontColor: "F1F5F9",
            bold: true,
            align: "left",
            vAlign: "top",
            lineHeight: 1.35
          }
        },
        {
          shape_id: "s6_kpi_bullets",
          type: "text",
          name: "\u6D1E\u5BDF\u8981\u70B9\u5217\u8868",
          role: "body",
          bounds: { x: 644, y: 294, w: 252, h: 126 },
          zIndex: 9,
          text: {
            content: "\u2022 \u601D\u8003\u94FE\u6269\u5BB9\uFF1A\u5355\u6B21\u590D\u6742\u4EFB\u52A1\u63A8\u7406 Token \u6D88\u8017\u8F83 2024 \u5E74\u63D0\u5347 6.4 \u500D\n\u2022 \u5DE5\u5177\u591A\u8F6E\u53CD\u9988\uFF1A\u4EE3\u7801\u4E0E\u6587\u6863\u7F16\u8F91\u5668\u9AD8\u9891\u5F80\u8FD4\u62C9\u52A8\u9AD8\u5E76\u53D1\u5C0F\u5305\u9700\u6C42\n\u2022 \u4EF7\u503C\u8FC1\u79FB\uFF1A\u9AD8\u9644\u52A0\u503C\u8F93\u51FA\u96C6\u4E2D\u5728\u7ED3\u6784\u5316\u5DE5\u5177\u6267\u884C\u4E0E\u8D28\u91CF\u6821\u9A8C",
            fontName: DEFAULT_FONT_FAMILY,
            fontSize: 11,
            fontColor: "94A3B8",
            align: "left",
            vAlign: "top",
            lineHeight: 1.55
          }
        },
        {
          shape_id: "s6_verdict_bar",
          type: "shape",
          name: "\u5E95\u90E8\u6838\u5FC3\u5224\u65AD\u6761",
          role: "callout",
          bounds: { x: 42, y: 454, w: 876, h: 46 },
          zIndex: 10,
          shapeType: "roundRect",
          cornerRadius: 8,
          fill: { color: "11182B", alpha: 0 },
          border: { color: "846BFF", width: 1 },
          text: {
            content: "\u6838\u5FC3\u5224\u65AD\uFF1A\u7B97\u529B\u5EFA\u8BBE\u91CD\u5FC3\u6B63\u4ECE\u201C\u5355\u6B21\u5343\u4EBF\u53C2\u6570\u8BAD\u7EC3\u201D\u8F6C\u5411\u201C\u4F4E\u5EF6\u8FDF\u9AD8\u5E76\u53D1\u63A8\u7406\u96C6\u7FA4\u4E0E\u7AEF\u4FA7\u534F\u540C\u8C03\u5EA6\u201D\u3002",
            fontName: DEFAULT_FONT_FAMILY,
            fontSize: 12,
            fontColor: "E2E8F0",
            bold: true,
            align: "left",
            vAlign: "middle"
          }
        },
        ...makeFooterElements(6)
      ]
    }),
    // Page 7: Comparison Table
    reindexSlide({
      slide_id: "slide_7",
      title: "\u7AEF\u4E91\u6DF7\u5408\u63A8\u7406\u90E8\u7F72\u6A21\u5F0F\u5BF9\u6BD4",
      background: { color: "090D18" },
      transition: { type: "fade", durationMs: 350 },
      notes: "\u7AEF\u3001\u8FB9\u3001\u4E91\u4E09\u5C42\u534F\u540C\u90E8\u7F72\uFF1A\u5C40\u90E8\u9690\u79C1\u68C0\u7D22\u4E0E\u754C\u9762\u9009\u533A\u7D22\u5F15\u653E\u5728\u7AEF\u4FA7 NPU\uFF0C\u5E38\u89C4\u591A\u6B65\u7F16\u6392\u7531\u8FB9\u7F18/\u4E91\u7AEF\u5F39\u6027\u627F\u63A5\u3002",
      elements: [
        ...makeHeaderElements(
          7,
          "DEPLOYMENT MATRIX \xB7 HYBRID TOPOLOGY",
          "\u7AEF\u4E91\u6DF7\u5408\u63A8\u7406\u90E8\u7F72\u67B6\u6784\u5BF9\u6BD4\u8BC4\u4F30",
          "\u7EFC\u5408\u9996\u5305\u5EF6\u8FDF\u3001\u6570\u636E\u9690\u79C1\u3001\u5E76\u53D1\u5F39\u6027\u4E0E\u5355\u6B21\u8C03\u7528\u6210\u672C\u56DB\u7EF4\u6307\u6807"
        ),
        {
          shape_id: "s7_comparison_table",
          type: "table",
          name: "\u7AEF\u4E91\u90E8\u7F72\u5BF9\u6BD4\u8868",
          role: "table",
          bounds: { x: 42, y: 122, w: 876, h: 274 },
          zIndex: 4,
          table: {
            rows: 5,
            cols: 5,
            headerBg: "17223B",
            zebraBg: "0E1526",
            borderColor: "22304A",
            cells: [
              [
                { text: "\u8BC4\u4F30\u7EF4\u5EA6", bold: true, fontColor: "38E8D4", bgColor: "17223B", align: "left" },
                { text: "\u7EAF\u7AEF\u4FA7 NPU", bold: true, fontColor: "F1F5F9", bgColor: "17223B", align: "center" },
                { text: "\u4F01\u4E1A\u8FB9\u7F18\u5FAE\u96C6\u7FA4", bold: true, fontColor: "F1F5F9", bgColor: "17223B", align: "center" },
                { text: "\u4E91\u7AEF\u65D7\u8230\u63A8\u7406\u96C6\u7FA4", bold: true, fontColor: "F1F5F9", bgColor: "17223B", align: "center" },
                { text: "DSH \u7AEF\u4E91\u6DF7\u5408\u6A21\u5F0F", bold: true, fontColor: "38E8D4", bgColor: "132A38", align: "center" }
              ],
              [
                { text: "\u9996\u5305\u54CD\u5E94\u5EF6\u8FDF (TTFT)", bold: true, fontColor: "E2E8F0", align: "left" },
                { text: "15 ~ 35 ms", fontColor: "CBD5E1", align: "center" },
                { text: "60 ~ 140 ms", fontColor: "CBD5E1", align: "center" },
                { text: "280 ~ 650 ms", fontColor: "CBD5E1", align: "center" },
                { text: "< 80 ms\uFF08\u7AEF\u4FA7\u8DEF\u7531\uFF09", bold: true, fontColor: "38E8D4", align: "center" }
              ],
              [
                { text: "\u590D\u6742\u5DE5\u5177\u89C4\u5212\u51C6\u786E\u7387", bold: true, fontColor: "E2E8F0", align: "left" },
                { text: "74.2%", fontColor: "94A3B8", align: "center" },
                { text: "86.8%", fontColor: "CBD5E1", align: "center" },
                { text: "96.4%", fontColor: "CBD5E1", align: "center" },
                { text: "96.1%\uFF08\u6309\u9700\u5347\u6863\uFF09", bold: true, fontColor: "38E8D4", align: "center" }
              ],
              [
                { text: "\u672C\u5730\u6587\u6863\u9690\u79C1\u4FDD\u62A4", bold: true, fontColor: "E2E8F0", align: "left" },
                { text: "\u5B8C\u5168\u79BB\u7EBF\u4E0D\u51FA\u57DF", fontColor: "CBD5E1", align: "center" },
                { text: "\u5185\u7F51\u9694\u79BB", fontColor: "CBD5E1", align: "center" },
                { text: "\u4F9D\u8D56\u4F20\u8F93\u52A0\u5BC6", fontColor: "94A3B8", align: "center" },
                { text: "\u6700\u5C0F\u9009\u533A\u5207\u7247\u8131\u654F", bold: true, fontColor: "846BFF", align: "center" }
              ],
              [
                { text: "\u7EFC\u5408\u6BCF\u5343\u6B21\u7F16\u8F91\u6210\u672C", bold: true, fontColor: "E2E8F0", align: "left" },
                { text: "\u7535\u8D39\u7EA7\uFF08\u8FD1\u96F6\u8FB9\u9645\uFF09", fontColor: "CBD5E1", align: "center" },
                { text: "\uFFE51.8 / \u5343\u6B21", fontColor: "CBD5E1", align: "center" },
                { text: "\uFFE54.6 / \u5343\u6B21", fontColor: "CBD5E1", align: "center" },
                { text: "\uFFE51.4 / \u5343\u6B21\uFF08\u6700\u4F18\uFF09", bold: true, fontColor: "38E8D4", align: "center" }
              ]
            ]
          }
        },
        {
          shape_id: "s7_takeaway",
          type: "shape",
          name: "\u8868\u683C\u7ED3\u8BBA\u5361",
          role: "callout",
          bounds: { x: 42, y: 416, w: 876, h: 70 },
          zIndex: 5,
          shapeType: "roundRect",
          cornerRadius: 10,
          fill: { color: "11182B", alpha: 0 },
          border: { color: "22304A", width: 1 },
          text: {
            content: "\u67B6\u6784\u5EFA\u8BAE\uFF1A\u901A\u8FC7\u9009\u533A\u5207\u7247\u53EA\u5411\u4E91\u7AEF\u6A21\u578B\u53D1\u9001\u547D\u4E2D\u5143\u7D20 JSON\uFF08\u7EA6 0.5 KB\uFF09\uFF0C\u65E2\u4FDD\u62A4\u5168\u6587\u9690\u79C1\uFF0C\u53C8\u5C06\u63A8\u7406\u6210\u672C\u538B\u7F29 68% \u4EE5\u4E0A\u3002",
            fontName: DEFAULT_FONT_FAMILY,
            fontSize: 12,
            fontColor: "CBD5E1",
            align: "left",
            vAlign: "middle"
          }
        },
        ...makeFooterElements(7)
      ]
    }),
    // Page 8: Market Forecast Line Chart
    reindexSlide({
      slide_id: "slide_8",
      title: "\u5E02\u573A\u9884\u6D4B\uFF1A\u667A\u80FD\u4F53\u8C03\u7528\u89C4\u6A21\u4E0E\u6210\u672C\u66F2\u7EBF",
      background: { color: "090D18" },
      transition: { type: "fade", durationMs: 350 },
      notes: "\u6298\u7EBF\u56FE\u6E05\u6670\u5C55\u793A\u4E86\u526A\u5200\u5DEE\u6548\u5E94\uFF1A\u4F01\u4E1A\u7EA7\u667A\u80FD\u4F53\u65E5\u5747\u8C03\u7528\u91CF\u6307\u6570\u7EA7\u589E\u957F\uFF0C\u800C\u6BCF\u767E\u4E07\u63A8\u7406 Token \u4EF7\u683C\u6301\u7EED\u4E0B\u63A2\u3002",
      elements: [
        ...makeHeaderElements(
          8,
          "MARKET FORECAST \xB7 SCALING ECONOMICS",
          "\u4F01\u4E1A\u7EA7\u667A\u80FD\u4F53\u8C03\u7528\u6307\u6570\u4E0E\u8FB9\u9645\u6210\u672C\u526A\u5200\u5DEE",
          "2023\u20132027 \u5E74\u5355\u4F4D\u63A8\u7406\u6210\u672C\u4E0B\u964D\u91CA\u653E\u4E07\u4EBF\u7EA7\u684C\u9762\u5DE5\u4F5C\u6D41\u81EA\u52A8\u5316\u9700\u6C42"
        ),
        {
          shape_id: "s8_chart_card",
          type: "shape",
          name: "\u6298\u7EBF\u56FE\u5361\u7247",
          role: "decoration",
          bounds: { x: 42, y: 114, w: 616, h: 368 },
          zIndex: 3,
          shapeType: "roundRect",
          cornerRadius: 12,
          fill: { color: "11182B", alpha: 0 },
          border: { color: "22304A", width: 1 }
        },
        {
          shape_id: "s8_line_chart",
          type: "chart",
          name: "\u667A\u80FD\u4F53\u8C03\u7528\u4E0E\u6210\u672C\u8D8B\u52BF\u6298\u7EBF\u56FE",
          role: "chart",
          bounds: { x: 58, y: 128, w: 584, h: 340 },
          zIndex: 4,
          chart: {
            chartType: "line",
            title: "2023\u20132027 \u8C03\u7528\u6307\u6570 vs \u63A8\u7406\u6210\u672C\u6307\u6570\uFF08\u57FA\u671F 2023 = 100\uFF09",
            categories: ["2023", "2024", "2025", "2026 E", "2027 E"],
            series: [
              {
                name: "\u684C\u9762\u667A\u80FD\u4F53\u8C03\u7528\u6307\u6570",
                values: [100, 185, 340, 590, 880],
                color: "38E8D4"
              },
              {
                name: "\u63A8\u7406\u5355\u4F4D\u6210\u672C\u6307\u6570",
                values: [100, 62, 38, 22, 14],
                color: "846BFF"
              }
            ],
            showLegend: true,
            showGridlines: true,
            showDataLabels: true
          }
        },
        {
          shape_id: "s8_side_stat_1",
          type: "shape",
          name: "\u5E74\u590D\u5408\u589E\u901F\u5361",
          role: "kpi",
          bounds: { x: 678, y: 114, w: 240, h: 174 },
          zIndex: 5,
          shapeType: "roundRect",
          cornerRadius: 12,
          fill: { color: "11182B", alpha: 0 },
          border: { color: "38E8D4", width: 1 },
          text: {
            content: "72.4%\n\n\u667A\u80FD\u4F53\u5DE5\u5177\u8C03\u7528\u91CF 4 \u5E74 CAGR",
            fontName: DEFAULT_FONT_FAMILY,
            fontSize: 15,
            fontColor: "38E8D4",
            bold: true,
            align: "center",
            vAlign: "middle"
          }
        },
        {
          shape_id: "s8_side_stat_2",
          type: "shape",
          name: "\u6210\u672C\u964D\u5E45\u5361",
          role: "kpi",
          bounds: { x: 678, y: 308, w: 240, h: 174 },
          zIndex: 6,
          shapeType: "roundRect",
          cornerRadius: 12,
          fill: { color: "11182B", alpha: 0 },
          border: { color: "846BFF", width: 1 },
          text: {
            content: "86%\n\n\u81F3 2027 \u5E74\u5355\u6B21\u63A8\u7406\u6210\u672C\u9884\u671F\u964D\u5E45",
            fontName: DEFAULT_FONT_FAMILY,
            fontSize: 15,
            fontColor: "846BFF",
            bold: true,
            align: "center",
            vAlign: "middle"
          }
        },
        ...makeFooterElements(8)
      ]
    }),
    // Page 9: Protocol & Three Entry Pillars
    reindexSlide({
      slide_id: "slide_9",
      title: "\u684C\u9762\u63D2\u4EF6\u5DE5\u7A0B\u6807\u51C6\uFF1A\u4E09\u5165\u53E3\u4E0E\u7A7A\u95F4\u7D22\u5F15",
      background: { color: "090D18" },
      transition: { type: "fade", durationMs: 350 },
      notes: "\u4ECB\u7ECD DSH Desktop \u63D2\u4EF6\u7684\u4E09\u4E00\u81F4\u5165\u53E3\u8BBE\u8BA1\u4E0E tdoc-selection:// \u9009\u533A\u82AF\u7247\u901A\u4FE1\u534F\u8BAE\u3002",
      elements: [
        ...makeHeaderElements(
          9,
          "ENGINEERING STANDARD \xB7 WORKSPACE PROTOCOL",
          "\u529E\u516C\u667A\u80FD\u4F53\u63D2\u4EF6\u4E09\u5927\u6838\u5FC3\u80FD\u529B\u652F\u67F1",
          "\u4EE5\u53EF\u7EC4\u5408\u7684 Cordis \u63D2\u4EF6\u67B6\u6784\u7EDF\u4E00\u5BF9\u63A5\u670D\u52A1\u7AEF\u5DE5\u5177\u96C6\u4E0E\u684C\u9762\u4EA4\u4E92\u4FA7\u680F"
        ),
        ...[
          {
            x: 42,
            badge: "PILLAR 01",
            title: "\u4E09\u5165\u53E3\u65E0\u611F\u534F\u540C",
            items: "\u2022 \u5BF9\u8BDD\u6D41 .pptx \u4EA7\u7269\u5361\u7247\u4E00\u952E\u5524\u8D77\n\u2022 \u53F3\u4FA7\u591A\u6807\u7B7E\u680F + \u65B0\u5EFA/\u5BFC\u5165\n\u2022 \u8F93\u5165\u6846\u9009\u533A\u82AF\u7247\u70B9\u51FB\u7CBE\u51C6\u56DE\u8DF3",
            border: "38E8D4"
          },
          {
            x: 344,
            badge: "PILLAR 02",
            title: "\u81EA\u7531\u6846\u9009\u7A7A\u95F4\u7D22\u5F15",
            items: "\u2022 960\xD7540 pt \u77E9\u5F62\u76F8\u4EA4\u67E5\u8BE2\n\u2022 \u81EA\u52A8\u8BA1\u7B97 overlap_ratio \u91CD\u53E0\u5EA6\n\u2022 \u667A\u80FD\u63A8\u8350\u4E0B\u4E00\u6B65 slide_* \u5DE5\u5177",
            border: "846BFF"
          },
          {
            x: 646,
            badge: "PILLAR 03",
            title: "OOXML \u65E0\u635F\u53CC\u5C42\u5C01\u88C5",
            items: "\u2022 \u5B8C\u6574\u4EA7\u51FA\u6807\u51C6 slides/notes XML\n\u2022 \u5185\u5D4C ppt/dshStudio/index.json\n\u2022 \u517C\u987E\u5916\u90E8 Office \u6253\u5F00\u4E0E\u7F16\u8F91\u4FDD\u771F",
            border: "F59E0B"
          }
        ].flatMap((col, idx) => [
          {
            shape_id: `s9_card_${idx + 1}`,
            type: "shape",
            name: col.title,
            role: "body",
            bounds: { x: col.x, y: 132, w: 272, h: 330 },
            zIndex: 5 + idx * 4,
            shapeType: "roundRect",
            cornerRadius: 12,
            fill: { color: "11182B", alpha: 0 },
            border: { color: col.border, width: 1.2 }
          },
          {
            shape_id: `s9_badge_${idx + 1}`,
            type: "text",
            name: col.badge,
            role: "badge",
            bounds: { x: col.x + 20, y: 154, w: 232, h: 22 },
            zIndex: 6 + idx * 4,
            text: {
              content: col.badge,
              fontName: DEFAULT_FONT_FAMILY,
              fontSize: 11,
              fontColor: col.border,
              bold: true,
              align: "left",
              vAlign: "middle"
            }
          },
          {
            shape_id: `s9_title_${idx + 1}`,
            type: "text",
            name: `${col.title}\u6807\u9898`,
            role: "body",
            bounds: { x: col.x + 20, y: 186, w: 232, h: 34 },
            zIndex: 7 + idx * 4,
            text: {
              content: col.title,
              fontName: DEFAULT_FONT_FAMILY,
              fontSize: 17,
              fontColor: "F1F5F9",
              bold: true,
              align: "left",
              vAlign: "middle"
            }
          },
          {
            shape_id: `s9_items_${idx + 1}`,
            type: "text",
            name: `${col.title}\u5217\u8868`,
            role: "body",
            bounds: { x: col.x + 20, y: 236, w: 232, h: 200 },
            zIndex: 8 + idx * 4,
            text: {
              content: col.items,
              fontName: DEFAULT_FONT_FAMILY,
              fontSize: 12.5,
              fontColor: "CBD5E1",
              align: "left",
              vAlign: "top",
              lineHeight: 1.8
            }
          }
        ]),
        ...makeFooterElements(9)
      ]
    }),
    // Page 10: Industry Scenario Pie Chart
    reindexSlide({
      slide_id: "slide_10",
      title: "\u884C\u4E1A\u843D\u5730\u573A\u666F\u7B97\u529B\u5206\u5E03",
      background: { color: "090D18" },
      transition: { type: "fade", durationMs: 350 },
      notes: "\u4EE3\u7801\u7814\u53D1\u3001\u529E\u516C\u6587\u6863\u7F16\u6392\u4E0E\u6570\u636E\u5206\u6790\u5408\u8BA1\u8D21\u732E\u4E86\u8D85\u8FC7\u4E03\u6210\u7684\u684C\u9762\u667A\u80FD\u4F53\u9AD8\u9891\u63A8\u7406\u573A\u666F\u3002",
      elements: [
        ...makeHeaderElements(
          10,
          "ADOPTION MIX \xB7 VERTICAL SCENARIOS",
          "2026 \u4F01\u4E1A\u684C\u9762\u667A\u80FD\u4F53\u9AD8\u9891\u5E94\u7528\u573A\u666F\u5360\u6BD4",
          "\u9AD8\u9891\u4EA4\u4E92\u578B\u77E5\u8BC6\u5DE5\u4F5C\u6D41\u6B63\u7387\u5148\u8DD1\u901A\u4EBA\u673A\u534F\u540C ROI \u6B63\u5FAA\u73AF"
        ),
        {
          shape_id: "s10_pie_card",
          type: "shape",
          name: "\u997C\u56FE\u5BB9\u5668",
          role: "decoration",
          bounds: { x: 42, y: 118, w: 496, h: 364 },
          zIndex: 3,
          shapeType: "roundRect",
          cornerRadius: 12,
          fill: { color: "11182B", alpha: 0 },
          border: { color: "22304A", width: 1 }
        },
        {
          shape_id: "s10_pie_chart",
          type: "chart",
          name: "\u573A\u666F\u5360\u6BD4\u997C\u56FE",
          role: "chart",
          bounds: { x: 58, y: 132, w: 464, h: 336 },
          zIndex: 4,
          chart: {
            chartType: "pie",
            title: "\u9AD8\u9891\u63A8\u7406\u4EFB\u52A1\u573A\u666F\u5206\u5E03\uFF08%\uFF09",
            categories: ["\u4EE3\u7801\u7814\u53D1\u4E0E\u8C03\u8BD5", "\u6F14\u793A\u6587\u7A3F\u4E0E\u6587\u6863\u7CBE\u4FEE", "\u5546\u4E1A\u6570\u636E\u5206\u6790", "\u5BA2\u670D\u4E0E\u8FD0\u8425\u534F\u540C"],
            series: [
              {
                name: "\u5360\u6BD4",
                values: [36, 28, 22, 14],
                color: "38E8D4"
              }
            ],
            showLegend: true,
            showDataLabels: true,
            unit: "%"
          }
        },
        {
          shape_id: "s10_insight_box",
          type: "shape",
          name: "\u573A\u666F\u6D1E\u5BDF\u5361\u7247",
          role: "callout",
          bounds: { x: 558, y: 118, w: 360, h: 364 },
          zIndex: 5,
          shapeType: "roundRect",
          cornerRadius: 12,
          fill: { color: "11182B", alpha: 0 },
          border: { color: "22304A", width: 1 }
        },
        {
          shape_id: "s10_insight_title",
          type: "text",
          name: "\u91CD\u70B9\u8D5B\u9053\u8BF4\u660E\u6807\u9898",
          role: "body",
          bounds: { x: 582, y: 142, w: 312, h: 32 },
          zIndex: 6,
          text: {
            content: "\u4E3A\u4EC0\u4E48\u201C\u6587\u6863\u7CBE\u4FEE\u201D\u8DC3\u5C45\u7B2C\u4E8C\uFF1F",
            fontName: DEFAULT_FONT_FAMILY,
            fontSize: 17,
            fontColor: "38E8D4",
            bold: true,
            align: "left",
            vAlign: "middle"
          }
        },
        {
          shape_id: "s10_insight_text",
          type: "text",
          name: "\u91CD\u70B9\u8D5B\u9053\u8BF4\u660E\u6B63\u6587",
          role: "body",
          bounds: { x: 582, y: 188, w: 312, h: 270 },
          zIndex: 7,
          text: {
            content: "1. \u6240\u89C1\u5373\u6240\u5F97\u7684\u753B\u5E03\u53CD\u9988\uFF1APPT/\u6587\u6863\u4FEE\u6539\u7ED3\u679C\u53EF\u5728 1 \u79D2\u5185\u53EF\u89C6\u5316\u6821\u9A8C\u3002\n\n2. \u5C40\u90E8\u4FEE\u6539\u521A\u9700\u6781\u5F3A\uFF1A90% \u7684\u65E5\u5E38\u5DE5\u4F5C\u4E0D\u662F\u201C\u4ECE\u96F6\u751F\u6210\u201D\uFF0C\u800C\u662F\u4FEE\u6539\u67D0\u5F20\u56FE\u8868\u914D\u8272\u3001\u8C03\u6574\u67D0\u6BB5\u5B57\u4F53\u6216\u66F4\u65B0\u5B63\u5EA6\u6570\u636E\u3002\n\n3. \u9009\u533A\u8BED\u4E49\u7ED1\u5B9A\uFF1A\u5C06\u81EA\u7531\u6846\u9009\u533A\u57DF\u76F4\u63A5\u6620\u5C04\u5230\u540E\u7AEF\u539F\u5B50\u5DE5\u5177\uFF0C\u6D88\u9664\u6A21\u578B\u201C\u5E7B\u89C9\u6539\u9519\u9875\u201D\u7684\u75DB\u70B9\u3002",
            fontName: DEFAULT_FONT_FAMILY,
            fontSize: 12.5,
            fontColor: "CBD5E1",
            align: "left",
            vAlign: "top",
            lineHeight: 1.65
          }
        },
        ...makeFooterElements(10)
      ]
    }),
    // Page 11: Roadmap
    reindexSlide({
      slide_id: "slide_11",
      title: "2026 \u5E74\u5EA6\u6F14\u8FDB\u4E0E\u5B9E\u65BD\u8DEF\u7EBF\u56FE",
      background: { color: "090D18" },
      transition: { type: "fade", durationMs: 350 },
      notes: "\u56DB\u4E2A\u5B63\u5EA6\u7684\u6F14\u8FDB\u8DEF\u5F84\u6E05\u6670\u53EF\u843D\u5730\uFF1AQ1 \u6253\u901A\u5DE5\u5177\u57FA\u5EA7\uFF0CQ2 \u843D\u5730\u6DF7\u5408\u8DEF\u7531\uFF0CQ3 \u5B8C\u5584\u591A\u6587\u6863\u8054\u52A8\uFF0CQ4 \u5B9E\u73B0\u4F01\u4E1A\u7EA7\u81EA\u4E3B\u4F18\u5316\u3002",
      elements: [
        ...makeHeaderElements(
          11,
          "ROADMAP \xB7 2026 EXECUTION PLAN",
          "2026 Q1\u2013Q4 \u7B97\u529B\u4E0E\u667A\u80FD\u4F53\u5DE5\u7A0B\u5316\u8DEF\u7EBF\u56FE",
          "\u5206\u9636\u6BB5\u5B8C\u6210\u539F\u5B50\u5DE5\u5177\u57FA\u5EA7\u3001\u7AEF\u4E91\u63A8\u7406\u8C03\u5EA6\u4E0E\u7EC4\u7EC7\u7EA7\u5DE5\u4F5C\u6D41\u95ED\u73AF"
        ),
        ...[
          {
            q: "2026 Q1",
            title: "\u63D2\u4EF6\u57FA\u5EA7\u4E0E\u5DE5\u5177\u7EDF\u4E00",
            desc: "\u4E0A\u7EBF Cordis \u53CC\u9762\u63D2\u4EF6\u300132+ slide_* \u539F\u5B50\u5DE5\u5177\u53CA 0-based \u7A7A\u95F4\u7D22\u5F15\u534F\u8BAE\u3002",
            x: 42,
            y: 136,
            color: "38E8D4"
          },
          {
            q: "2026 Q2",
            title: "\u7AEF\u4E91\u5206\u5C42\u63A8\u7406\u8C03\u5EA6",
            desc: "\u5B9E\u73B0\u9AD8\u9891\u9009\u533A\u95EE\u7B54\u7AEF\u4FA7\u6BEB\u79D2\u54CD\u5E94\uFF0C\u590D\u6742\u6392\u7248\u751F\u6210\u52A8\u6001\u8DEF\u7531\u81F3\u9AD8\u63A8\u7406\u96C6\u7FA4\u3002",
            x: 266,
            y: 190,
            color: "846BFF"
          },
          {
            q: "2026 Q3",
            title: "\u8DE8\u6587\u6863\u591A\u6A21\u6001\u534F\u540C",
            desc: "\u6253\u901A\u8868\u683C/\u6587\u6863/PPT \u4E4B\u95F4\u7684\u6570\u636E\u8054\u52A8\u66F4\u65B0\u4E0E\u54C1\u724C DESIGN.md \u81EA\u52A8\u5408\u89C4\u5DE1\u68C0\u3002",
            x: 490,
            y: 244,
            color: "38BDF8"
          },
          {
            q: "2026 Q4",
            title: "\u81EA\u9002\u5E94\u7EC4\u7EC7\u77E5\u8BC6\u98DE\u8F6E",
            desc: "\u57FA\u4E8E\u5386\u53F2 AI \u7F16\u8F91\u4E0E\u64A4\u9500\u504F\u597D\u65E5\u5FD7\uFF0C\u81EA\u52A8\u6C89\u6DC0\u56E2\u961F\u4E13\u5C5E\u89C6\u89C9\u6A21\u677F\u4E0E\u63D0\u793A\u8BCD\u7B56\u7565\u3002",
            x: 714,
            y: 298,
            color: "F59E0B"
          }
        ].flatMap((m, idx) => [
          {
            shape_id: `s11_q${idx + 1}_card`,
            type: "shape",
            name: `${m.q}\u91CC\u7A0B\u7891`,
            role: "body",
            bounds: { x: m.x, y: m.y, w: 204, h: 176 },
            zIndex: 5 + idx * 3,
            shapeType: "roundRect",
            cornerRadius: 12,
            fill: { color: "11182B", alpha: 0 },
            border: { color: m.color, width: 1.2 }
          },
          {
            shape_id: `s11_q${idx + 1}_tag`,
            type: "text",
            name: `${m.q}\u65F6\u95F4\u6807\u7B7E`,
            role: "badge",
            bounds: { x: m.x + 16, y: m.y + 16, w: 172, h: 24 },
            zIndex: 6 + idx * 3,
            text: {
              content: `${m.q} \xB7 ${m.title}`,
              fontName: DEFAULT_FONT_FAMILY,
              fontSize: 12,
              fontColor: m.color,
              bold: true,
              align: "left",
              vAlign: "middle"
            }
          },
          {
            shape_id: `s11_q${idx + 1}_desc`,
            type: "text",
            name: `${m.q}\u8BE6\u60C5`,
            role: "body",
            bounds: { x: m.x + 16, y: m.y + 52, w: 172, h: 108 },
            zIndex: 7 + idx * 3,
            text: {
              content: m.desc,
              fontName: DEFAULT_FONT_FAMILY,
              fontSize: 11.5,
              fontColor: "CBD5E1",
              align: "left",
              vAlign: "top",
              lineHeight: 1.55
            }
          }
        ]),
        ...makeFooterElements(11)
      ]
    }),
    // Page 12: Summary & Closing
    reindexSlide({
      slide_id: "slide_12",
      title: "\u603B\u7ED3\u4E0E\u884C\u52A8\u5EFA\u8BAE",
      background: { color: "090D18" },
      transition: { type: "fade", durationMs: 400 },
      notes: "\u603B\u7ED3\u4E09\u6761\u7ACB\u5373\u843D\u5730\u7684\u884C\u52A8\u5EFA\u8BAE\uFF0C\u5E76\u9080\u8BF7\u4E0E\u4F1A\u56E2\u961F\u5C31\u63A8\u7406\u57FA\u7840\u8BBE\u65BD\u9884\u7B97\u548C\u63D2\u4EF6\u8BD5\u70B9\u573A\u666F\u63D0\u95EE\u8BA8\u8BBA\u3002",
      elements: [
        ...makeHeaderElements(
          12,
          "CONCLUSION \xB7 STRATEGIC ACTIONS",
          "\u603B\u7ED3\uFF1A\u628A\u63E1\u63A8\u7406\u65F6\u4EE3\u7684\u4E09\u5927\u786E\u5B9A\u6027\u673A\u4F1A",
          "\u4EE5\u9AD8\u8D28\u91CF\u4E0A\u4E0B\u6587\u534F\u8BAE\u4E0E\u53EF\u9006\u4EBA\u673A\u534F\u4F5C\u754C\u9762\uFF0C\u6700\u5927\u5316\u91CA\u653E\u7B97\u529B\u6295\u8D44\u56DE\u62A5"
        ),
        ...[
          {
            y: 126,
            idx: "01",
            title: "\u6309 70%+ \u63A8\u7406\u5360\u6BD4\u91CD\u6784\u7B97\u529B\u9884\u7B97\u7ED3\u6784",
            desc: "\u4F18\u5148\u6269\u5BB9\u9AD8\u663E\u5B58\u5E26\u5BBD\u63A8\u7406\u5361\u4E0E KV-Cache \u6C60\u5316\u80FD\u529B\uFF0C\u964D\u4F4E\u957F\u4E0A\u4E0B\u6587\u591A\u8F6E\u5BF9\u8BDD\u7684\u5C3E\u5EF6\u8FDF\u3002",
            color: "38E8D4"
          },
          {
            y: 234,
            idx: "02",
            title: "\u5168\u9762\u63A8\u884C\u201C\u9009\u533A\u5373\u4E0A\u4E0B\u6587\u201D\u4EA4\u4E92\u6807\u51C6",
            desc: "\u5728\u684C\u9762\u529E\u516C\u63D2\u4EF6\u4E2D\u6807\u914D\u81EA\u7531\u6846\u9009\u4E0E 0-based \u5143\u7D20\u7D22\u5F15\uFF0C\u8BA9\u7528\u6237\u4E0E Agent \u6240\u6307\u5373\u6240\u5F97\u3002",
            color: "846BFF"
          },
          {
            y: 342,
            idx: "03",
            title: "\u5EFA\u7ACB DESIGN.md \u5951\u7EA6\u95E8\u7981\u4E0E AI \u7248\u672C\u64A4\u9500\u6808",
            desc: "\u4EE5\u5DE5\u7A0B\u7EA7\u7EA6\u675F\u5B88\u4F4F\u6392\u7248\u7F8E\u5B66\u5E95\u7EBF\uFF0C\u5E76\u7528\u53EF\u8FFD\u6EAF\u5FEB\u7167\u8D4B\u4E88\u7528\u6237\u5145\u5206\u7684\u63A7\u5236\u611F\u4E0E\u5B89\u5168\u611F\u3002",
            color: "F59E0B"
          }
        ].flatMap((row, idx) => [
          {
            shape_id: `s12_action_${idx + 1}`,
            type: "shape",
            name: `\u884C\u52A8\u5EFA\u8BAE${idx + 1}`,
            role: "body",
            bounds: { x: 42, y: Number(row.y), w: 876, h: 90 },
            zIndex: 5 + idx * 3,
            shapeType: "roundRect",
            cornerRadius: 12,
            fill: { color: "11182B", alpha: 0 },
            border: { color: "22304A", width: 1 }
          },
          {
            shape_id: `s12_action_title_${idx + 1}`,
            type: "text",
            name: `\u5EFA\u8BAE\u6807\u9898${idx + 1}`,
            role: "body",
            bounds: { x: 68, y: Number(row.y) + 14, w: 820, h: 28 },
            zIndex: 6 + idx * 3,
            text: {
              content: `${row.idx}  |  ${row.title}`,
              fontName: DEFAULT_FONT_FAMILY,
              fontSize: 15,
              fontColor: row.color,
              bold: true,
              align: "left",
              vAlign: "middle"
            }
          },
          {
            shape_id: `s12_action_desc_${idx + 1}`,
            type: "text",
            name: `\u5EFA\u8BAE\u63CF\u8FF0${idx + 1}`,
            role: "body",
            bounds: { x: 68, y: Number(row.y) + 46, w: 820, h: 32 },
            zIndex: 7 + idx * 3,
            text: {
              content: row.desc,
              fontName: DEFAULT_FONT_FAMILY,
              fontSize: 12,
              fontColor: "CBD5E1",
              align: "left",
              vAlign: "middle"
            }
          }
        ]),
        {
          shape_id: "s12_thanks",
          type: "text",
          name: "\u611F\u8C22\u4E0E Q&A",
          role: "footer",
          bounds: { x: 42, y: 454, w: 876, h: 38 },
          zIndex: 20,
          text: {
            content: "\u611F\u8C22\u8046\u542C \xB7 \u6B22\u8FCE\u6846\u9009\u4EFB\u610F\u9875\u9762\u5143\u7D20\u5411 DSH Agent \u63D0\u95EE\u6216\u53D1\u8D77\u7CBE\u51C6\u4FEE\u6539",
            fontName: DEFAULT_FONT_FAMILY,
            fontSize: 13,
            fontColor: "94A3B8",
            bold: true,
            align: "center",
            vAlign: "middle"
          }
        },
        ...makeFooterElements(12)
      ]
    })
  ];
  return {
    file_id: "deck_future_compute_2026",
    file_name: "\u672A\u6765\u7B97\u529B\u4E0E\u667A\u80FD\u4F53\u8D8B\u52BF\u7B80\u62A5.pptx",
    file_path: "/workspace/\u672A\u6765\u7B97\u529B\u4E0E\u667A\u80FD\u4F53\u8D8B\u52BF\u7B80\u62A5.pptx",
    aspect_ratio: ASPECT_RATIO_16_9,
    width_pt: SLIDE_CANVAS_WIDTH_PT,
    height_pt: SLIDE_CANVAS_HEIGHT_PT,
    theme_id: "deep-ocean-tech",
    design_md: SAMPLE_DESIGN_MD,
    version: 1,
    updated_at: 176383e7,
    slides,
    sections: [
      { section_id: "sec_1", title: "\u6838\u5FC3\u6D1E\u5BDF\u4E0E\u67B6\u6784", start_page_index: 0 },
      { section_id: "sec_2", title: "\u63A8\u7406\u8D1F\u8F7D\u4E0E\u7ECF\u6D4E\u6027", start_page_index: 5 },
      { section_id: "sec_3", title: "\u5DE5\u7A0B\u6807\u51C6\u4E0E\u8DEF\u7EBF\u56FE", start_page_index: 8 }
    ],
    comments: [],
    ai_edits: []
  };
}

// src/server/dsh-compat.ts
var SUPPORTED_SCHEMA_TYPES = /* @__PURE__ */ new Set([
  "object",
  "array",
  "string",
  "number",
  "integer",
  "boolean",
  "null"
]);
var CONSTRAINT_KEYWORDS = /* @__PURE__ */ new Set([
  "type",
  "oneOf",
  "properties",
  "required",
  "additionalProperties",
  "items",
  "enum",
  "const"
]);
var ANNOTATION_KEYWORDS = /* @__PURE__ */ new Set([
  "description",
  "title",
  "default",
  "examples"
]);
var ONE_OF_SIBLING_KEYWORDS = [
  "properties",
  "required",
  "additionalProperties",
  "items",
  "enum",
  "const"
];
function isPlainRecord(value) {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }
  const proto = Object.getPrototypeOf(value);
  return proto === null || proto === Object.prototype;
}
function isLosslessJsonValue(value, seen = /* @__PURE__ */ new Set()) {
  if (value === null || typeof value === "string" || typeof value === "boolean") {
    return true;
  }
  if (typeof value === "number") {
    return Number.isFinite(value) && !Object.is(value, -0);
  }
  if (typeof value !== "object") {
    return false;
  }
  if (seen.has(value)) return false;
  seen.add(value);
  if (Array.isArray(value)) {
    const ok = value.every((item) => isLosslessJsonValue(item, seen));
    seen.delete(value);
    return ok;
  }
  if (!isPlainRecord(value)) {
    seen.delete(value);
    return false;
  }
  for (const val of Object.values(value)) {
    if (!isLosslessJsonValue(val, seen)) {
      seen.delete(value);
      return false;
    }
  }
  seen.delete(value);
  return true;
}
function scalarMatchesType(type, value) {
  switch (type) {
    case "string":
      return typeof value === "string";
    case "number":
      return typeof value === "number" && Number.isFinite(value) && !Object.is(value, -0);
    case "integer":
      return typeof value === "number" && Number.isFinite(value) && !Object.is(value, -0) && Number.isInteger(value);
    case "boolean":
      return typeof value === "boolean";
    case "null":
      return value === null;
    default:
      return false;
  }
}
function normalizeJsonSchemaNode(rawNode, path = "schema", seen = /* @__PURE__ */ new Set(), isRoot = false) {
  if (!isPlainRecord(rawNode)) {
    throw new Error(`${path} must be a plain JSON schema object`);
  }
  if (seen.has(rawNode)) {
    throw new Error(`${path} contains a circular schema reference`);
  }
  seen.add(rawNode);
  try {
    for (const key of Object.keys(rawNode)) {
      if (!CONSTRAINT_KEYWORDS.has(key) && !ANNOTATION_KEYWORDS.has(key)) {
        throw new Error(`${path}.${key} is not a supported JSON schema keyword`);
      }
    }
    const out = {};
    if (Object.hasOwn(rawNode, "description")) {
      if (typeof rawNode.description !== "string") {
        throw new Error(`${path}.description must be a string`);
      }
      out.description = rawNode.description;
    }
    if (Object.hasOwn(rawNode, "title")) {
      if (typeof rawNode.title !== "string") {
        throw new Error(`${path}.title must be a string`);
      }
      out.title = rawNode.title;
    }
    if (Object.hasOwn(rawNode, "default")) {
      if (!isLosslessJsonValue(rawNode.default)) {
        throw new Error(`${path}.default must be lossless JSON`);
      }
      out.default = rawNode.default;
    }
    if (Object.hasOwn(rawNode, "examples")) {
      if (!isLosslessJsonValue(rawNode.examples)) {
        throw new Error(`${path}.examples must be lossless JSON`);
      }
      out.examples = rawNode.examples;
    }
    const hasType = Object.hasOwn(rawNode, "type");
    const hasOneOf = Object.hasOwn(rawNode, "oneOf");
    if (hasType && hasOneOf) {
      throw new Error(`${path} cannot declare both type and oneOf`);
    }
    if (!hasType && !hasOneOf) {
      for (const kw of ONE_OF_SIBLING_KEYWORDS) {
        if (Object.hasOwn(rawNode, kw)) {
          throw new Error(`${path}.${kw} requires type or oneOf`);
        }
      }
      if (isRoot) {
        throw new Error(`${path}.type must be "object"`);
      }
      return out;
    }
    if (hasOneOf) {
      for (const kw of ONE_OF_SIBLING_KEYWORDS) {
        if (Object.hasOwn(rawNode, kw)) {
          throw new Error(`${path}.${kw} is not supported beside oneOf`);
        }
      }
      if (!Array.isArray(rawNode.oneOf) || rawNode.oneOf.length < 2) {
        throw new Error(`${path}.oneOf must be an array of at least two schemas`);
      }
      if (isRoot) {
        throw new Error(`${path}.type must be "object"`);
      }
      out.oneOf = rawNode.oneOf.map(
        (branch, idx) => normalizeJsonSchemaNode(branch, `${path}.oneOf[${idx}]`, seen, false)
      );
      return out;
    }
    const schemaType = rawNode.type;
    if (typeof schemaType !== "string" || !SUPPORTED_SCHEMA_TYPES.has(schemaType)) {
      throw new Error(`${path}.type has unsupported value ${JSON.stringify(schemaType)}`);
    }
    const typed = schemaType;
    out.type = typed;
    const allowedByType = {
      properties: ["object"],
      required: ["object"],
      additionalProperties: ["object"],
      items: ["array"],
      enum: ["string", "number", "integer", "boolean", "null"],
      const: ["string", "number", "integer", "boolean", "null"]
    };
    for (const [kw, validTypes] of Object.entries(allowedByType)) {
      if (Object.hasOwn(rawNode, kw) && !validTypes.includes(typed)) {
        throw new Error(`${path}.${kw} is not supported on type "${typed}"`);
      }
    }
    switch (typed) {
      case "object": {
        const hasProps = Object.hasOwn(rawNode, "properties");
        const normalizedProps = {};
        if (hasProps) {
          if (!isPlainRecord(rawNode.properties)) {
            throw new Error(`${path}.properties must be a plain object`);
          }
          for (const [propKey, propSchema] of Object.entries(rawNode.properties)) {
            normalizedProps[propKey] = normalizeJsonSchemaNode(
              propSchema,
              `${path}.properties.${propKey}`,
              seen,
              false
            );
          }
        }
        out.properties = normalizedProps;
        if (Object.hasOwn(rawNode, "required")) {
          if (!Array.isArray(rawNode.required) || rawNode.required.some((r) => typeof r !== "string")) {
            throw new Error(`${path}.required must be an array of strings`);
          }
          for (const reqKey of rawNode.required) {
            if (!Object.hasOwn(normalizedProps, reqKey)) {
              throw new Error(
                `${path}.required names "${reqKey}" which is not in properties`
              );
            }
          }
          if (rawNode.required.length > 0) {
            out.required = [...rawNode.required];
          }
        }
        if (Object.hasOwn(rawNode, "additionalProperties")) {
          if (typeof rawNode.additionalProperties !== "boolean") {
            throw new Error(`${path}.additionalProperties must be a boolean`);
          }
          out.additionalProperties = rawNode.additionalProperties;
        } else {
          out.additionalProperties = hasProps || isRoot ? false : true;
        }
        break;
      }
      case "array": {
        if (Object.hasOwn(rawNode, "items")) {
          out.items = normalizeJsonSchemaNode(
            rawNode.items,
            `${path}.items`,
            seen,
            false
          );
        }
        break;
      }
      case "string":
      case "number":
      case "integer":
      case "boolean":
      case "null": {
        if (Object.hasOwn(rawNode, "enum")) {
          if (!Array.isArray(rawNode.enum) || rawNode.enum.length === 0 || !rawNode.enum.every((entry) => scalarMatchesType(typed, entry))) {
            throw new Error(`${path}.enum must be a non-empty array of ${typed} values`);
          }
          out.enum = [...rawNode.enum];
        }
        if (Object.hasOwn(rawNode, "const")) {
          if (!scalarMatchesType(typed, rawNode.const)) {
            throw new Error(`${path}.const must be a ${typed} value`);
          }
          if (out.enum && !out.enum.includes(rawNode.const)) {
            throw new Error(`${path}.const must be included in ${path}.enum`);
          }
          out.const = rawNode.const;
        }
        break;
      }
    }
    return out;
  } finally {
    seen.delete(rawNode);
  }
}
function normalizeToolParametersSchema(rawSchema, path = "parameters") {
  const normalized = normalizeJsonSchemaNode(
    rawSchema,
    path,
    /* @__PURE__ */ new Set(),
    true
  );
  if (normalized.type !== "object" || !normalized.properties) {
    throw new Error(`${path} must be an object schema with properties`);
  }
  return normalized;
}
var DEFAULT_TOOL_OUTPUT_SCHEMA = {
  type: "object",
  additionalProperties: true,
  properties: {
    ok: { type: "boolean" }
  },
  required: ["ok"]
};
function stripUndefinedDeep(value, seen = /* @__PURE__ */ new WeakSet()) {
  if (value === null || value === void 0) return value;
  if (typeof value === "number") {
    if (!Number.isFinite(value)) return null;
    return Object.is(value, -0) ? 0 : value;
  }
  if (typeof value !== "object") return value;
  if (value instanceof Uint8Array || value instanceof ArrayBuffer) return value;
  if (seen.has(value)) return value;
  seen.add(value);
  if (Array.isArray(value)) {
    return value.map(
      (item) => item === void 0 ? null : stripUndefinedDeep(item, seen)
    );
  }
  if (!isPlainRecord(value)) return value;
  const out = {};
  for (const [k, v] of Object.entries(value)) {
    if (v === void 0) continue;
    out[k] = stripUndefinedDeep(v, seen);
  }
  return out;
}
function defineTool(definition) {
  const rawSchema = definition.parameters ?? definition.inputSchema;
  if (!rawSchema) {
    throw new Error(
      `defineTool(${definition.name}): parameters or inputSchema is required`
    );
  }
  const normalizedParameters = normalizeToolParametersSchema(
    rawSchema,
    `${definition.name}.parameters`
  );
  const output = definition.output ? {
    schema: normalizeJsonSchemaNode(
      definition.output.schema,
      `${definition.name}.output.schema`
    ),
    render: definition.output.render,
    ...definition.output.presentationMeta ? { presentationMeta: definition.output.presentationMeta } : {}
  } : {
    schema: DEFAULT_TOOL_OUTPUT_SCHEMA,
    render: (_args, value) => [
      {
        type: "text",
        text: typeof value === "string" ? value : JSON.stringify(value)
      }
    ]
  };
  const userExecute = definition.execute;
  return {
    name: definition.name,
    description: definition.description,
    parameters: normalizedParameters,
    inputSchema: normalizedParameters,
    output,
    ...definition.deferLoading === true ? { deferLoading: true } : {},
    ...definition.timeoutMs !== void 0 ? { timeoutMs: definition.timeoutMs } : {},
    ...definition.isConcurrencySafe ? { isConcurrencySafe: definition.isConcurrencySafe } : {},
    execute: (args, toolCtx) => {
      const safeArgs = args ?? {};
      const result = userExecute(safeArgs, toolCtx);
      if (result !== null && (typeof result === "object" || typeof result === "function") && typeof result.then === "function") {
        return result.then(
          (resolved) => stripUndefinedDeep(resolved)
        );
      }
      return Promise.resolve(stripUndefinedDeep(result));
    }
  };
}
var DeckRegistry = class {
  engines = /* @__PURE__ */ new Map();
  selections = /* @__PURE__ */ new Map();
  activeFileId = null;
  listeners = /* @__PURE__ */ new Set();
  defaultOptions;
  constructor(options) {
    this.defaultOptions = {
      requireDesignMd: options?.requireDesignMd ?? false
    };
    if (options?.loadSampleDeck === true) {
      const sample = createSampleDeck();
      this.registerDeck(sample, this.defaultOptions);
      this.activeFileId = sample.file_id;
    }
  }
  registerDeck(deck, options) {
    const engine = new DeckEngine(deck, {
      ...this.defaultOptions,
      ...options
    });
    this.engines.set(deck.file_id, engine);
    if (!this.activeFileId) {
      this.activeFileId = deck.file_id;
    }
    this.notifyChange(deck.file_id);
    return engine;
  }
  registerEngine(engine) {
    const deck = engine.getDeckRef();
    this.engines.set(deck.file_id, engine);
    if (!this.activeFileId) {
      this.activeFileId = deck.file_id;
    }
    this.notifyChange(deck.file_id);
    return engine;
  }
  getEngine(fileId) {
    const targetId = fileId ?? this.activeFileId;
    if (targetId && this.engines.has(targetId)) {
      return this.engines.get(targetId);
    }
    const first = this.engines.values().next().value;
    if (first) return first;
    const sample = createSampleDeck();
    return this.registerDeck(sample, this.defaultOptions);
  }
  hasDeck(fileId) {
    return this.engines.has(fileId);
  }
  setActiveFileId(fileId) {
    if (this.engines.has(fileId)) {
      this.activeFileId = fileId;
    }
  }
  getActiveFileId() {
    return this.activeFileId;
  }
  listDecks() {
    return Array.from(this.engines.values()).map((eng) => eng.getDeck());
  }
  removeDeck(fileId) {
    const deleted = this.engines.delete(fileId);
    if (this.activeFileId === fileId) {
      const next = this.engines.keys().next().value ?? null;
      this.activeFileId = next;
    }
    return deleted;
  }
  recordSelection(payload) {
    this.selections.set(payload.rangeId, payload);
    if (this.selections.size > 200) {
      const oldestKey = this.selections.keys().next().value;
      if (oldestKey) this.selections.delete(oldestKey);
    }
  }
  getRecordedSelection(rangeId) {
    const cleanId = rangeId.startsWith("tdoc-selection://") ? decodeURIComponent(rangeId.slice("tdoc-selection://".length)) : rangeId;
    return this.selections.get(cleanId);
  }
  onDeckChange(listener) {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }
  notifyChange(fileId) {
    const engine = this.engines.get(fileId);
    if (!engine) return;
    const snapshot = engine.getDeck();
    for (const listener of this.listeners) {
      listener(fileId, snapshot);
    }
  }
};
var defaultDeckRegistry = new DeckRegistry({
  loadSampleDeck: false
});

// src/server/routes.ts
var PPT_STUDIO_API_PREFIX = "/dsh-ppt-studio/api";
var MAX_JSON_BODY_BYTES = 50 * 1024 * 1024;
var PRESENTATION_EXTENSIONS = /* @__PURE__ */ new Set([
  ".pptx",
  ".ppt",
  ".potx",
  ".ppsx",
  ".pptm",
  ".potm",
  ".ppsm",
  ".odp",
  ".key"
]);
var IMAGE_EXTENSIONS = /* @__PURE__ */ new Set([
  ".png",
  ".jpg",
  ".jpeg",
  ".gif",
  ".webp",
  ".svg",
  ".bmp",
  ".ico",
  ".avif"
]);
function isPresentationFile(filePath, pathMod) {
  return PRESENTATION_EXTENSIONS.has(pathMod.extname(filePath).toLowerCase());
}
function isImageFile(filePath, pathMod) {
  return IMAGE_EXTENSIONS.has(pathMod.extname(filePath).toLowerCase());
}
function normalizeDirForCompare(dirPath, pathMod) {
  const resolved = pathMod.resolve(dirPath);
  return process.platform === "win32" ? resolved.toLowerCase() : resolved;
}
function isPathWithinAllowedDirs(absPath, allowedDirs, pathMod) {
  const target = normalizeDirForCompare(absPath, pathMod);
  for (const dir of allowedDirs) {
    if (!dir || !dir.trim()) continue;
    const base = normalizeDirForCompare(dir, pathMod);
    const rel = pathMod.relative(base, target);
    if (rel === "" || !rel.startsWith("..") && !pathMod.isAbsolute(rel)) {
      return true;
    }
  }
  return false;
}
function stripDeckForWire(deck) {
  if (!Array.isArray(deck.ai_edits) || deck.ai_edits.length === 0) {
    return deck;
  }
  return {
    ...deck,
    ai_edits: deck.ai_edits.map((edit) => ({
      ...edit,
      before_snapshot: ""
    }))
  };
}
async function loadNodeFs() {
  const specifier = "node:fs/promises";
  return import(
    /* @vite-ignore */
    specifier
  );
}
async function loadNodePath() {
  const specifier = "node:path";
  return import(
    /* @vite-ignore */
    specifier
  );
}
async function loadNodeChildProcess() {
  const specifier = "node:child_process";
  return import(
    /* @vite-ignore */
    specifier
  );
}
function getOptionalService(ctx, key) {
  try {
    if (typeof ctx.get === "function") {
      const val = ctx.get(key);
      if (val !== void 0) return val;
    }
  } catch {
  }
  try {
    return ctx[key];
  } catch {
    return void 0;
  }
}
function extractCwdFromRecord(record) {
  if (!record || typeof record !== "object") return void 0;
  const obj = record;
  const candidates = [
    obj.cwd,
    obj.workspaceRoot,
    obj.header?.cwd,
    obj.meta?.cwd,
    obj.session?.cwd,
    obj.session?.header?.cwd,
    obj.agent?.session?.cwd,
    obj.agent?.session?.header?.cwd
  ];
  for (const cand of candidates) {
    if (typeof cand === "string" && cand.trim()) {
      return cand.trim();
    }
  }
  return void 0;
}
async function resolveTargetFilePath(ctx, filePath, sessionId, pathMod) {
  const trimmed = filePath.trim();
  if (pathMod.isAbsolute(trimmed)) {
    return pathMod.resolve(trimmed);
  }
  if (sessionId && sessionId.trim()) {
    const sid = sessionId.trim();
    let sessionCwd;
    const sessions = getOptionalService(ctx, "sessions");
    if (sessions) {
      try {
        if (typeof sessions.get === "function") {
          const found = await Promise.resolve(sessions.get(sid));
          sessionCwd = extractCwdFromRecord(found);
        }
        if (!sessionCwd && typeof sessions.list === "function") {
          const list = await Promise.resolve(sessions.list());
          if (Array.isArray(list)) {
            const match = list.find(
              (item) => item?.id === sid || item?.header?.id === sid
            );
            sessionCwd = extractCwdFromRecord(match);
          }
        }
      } catch {
      }
    }
    const sessionController = getOptionalService(ctx, "sessionController");
    if (!sessionCwd && sessionController) {
      try {
        for (const method of ["getSession", "get", "resolveAgent"]) {
          if (typeof sessionController[method] === "function") {
            const res = await Promise.resolve(sessionController[method](sid));
            sessionCwd = extractCwdFromRecord(res);
            if (sessionCwd) break;
          }
        }
      } catch {
      }
    }
    const sessionQuery = getOptionalService(ctx, "sessionQuery");
    if (!sessionCwd && sessionQuery) {
      try {
        if (typeof sessionQuery.readHeader === "function") {
          const header = await Promise.resolve(sessionQuery.readHeader(sid));
          sessionCwd = extractCwdFromRecord(header);
        }
      } catch {
      }
    }
    const workspaceFiles = getOptionalService(ctx, "workspaceFiles");
    if (workspaceFiles) {
      try {
        if (!sessionCwd && typeof workspaceFiles.getWorkspaceRoot === "function") {
          const root = await Promise.resolve(workspaceFiles.getWorkspaceRoot(sid));
          if (typeof root === "string" && root.trim()) {
            sessionCwd = root.trim();
          }
        }
        if (typeof workspaceFiles.resolve === "function") {
          const resolved = await Promise.resolve(
            workspaceFiles.resolve(sid, trimmed, sessionCwd)
          );
          if (typeof resolved === "string" && resolved.trim()) {
            return pathMod.resolve(resolved.trim());
          }
        }
        if (typeof workspaceFiles.stat === "function") {
          const st = await Promise.resolve(
            workspaceFiles.stat(
              { sessionId: sid, ...sessionCwd ? { workspaceRoot: sessionCwd } : {} },
              trimmed
            )
          );
          if (typeof st?.absolutePath === "string" && st.absolutePath.trim()) {
            return pathMod.resolve(st.absolutePath.trim());
          }
        }
      } catch {
      }
    }
    if (sessionCwd) {
      return pathMod.resolve(sessionCwd, trimmed);
    }
  }
  return pathMod.resolve(trimmed);
}
async function resolveSessionCwd(ctx, sessionId) {
  if (!sessionId || !sessionId.trim()) return void 0;
  const sid = sessionId.trim();
  let sessionCwd;
  const sessions = getOptionalService(ctx, "sessions");
  if (sessions) {
    try {
      if (typeof sessions.get === "function") {
        const found = await Promise.resolve(sessions.get(sid));
        sessionCwd = extractCwdFromRecord(found);
      }
      if (!sessionCwd && typeof sessions.list === "function") {
        const list = await Promise.resolve(sessions.list());
        if (Array.isArray(list)) {
          const match = list.find(
            (item) => item?.id === sid || item?.header?.id === sid
          );
          sessionCwd = extractCwdFromRecord(match);
        }
      }
    } catch {
    }
  }
  const sessionController = getOptionalService(ctx, "sessionController");
  if (!sessionCwd && sessionController) {
    try {
      for (const method of ["getSession", "get", "resolveAgent"]) {
        if (typeof sessionController[method] === "function") {
          const res = await Promise.resolve(sessionController[method](sid));
          sessionCwd = extractCwdFromRecord(res);
          if (sessionCwd) break;
        }
      }
    } catch {
    }
  }
  const sessionQuery = getOptionalService(ctx, "sessionQuery");
  if (!sessionCwd && sessionQuery) {
    try {
      if (typeof sessionQuery.readHeader === "function") {
        const header = await Promise.resolve(sessionQuery.readHeader(sid));
        sessionCwd = extractCwdFromRecord(header);
      }
    } catch {
    }
  }
  const workspaceFiles = getOptionalService(ctx, "workspaceFiles");
  if (!sessionCwd && workspaceFiles && typeof workspaceFiles.getWorkspaceRoot === "function") {
    try {
      const root = await Promise.resolve(workspaceFiles.getWorkspaceRoot(sid));
      if (typeof root === "string" && root.trim()) {
        sessionCwd = root.trim();
      }
    } catch {
    }
  }
  return sessionCwd;
}
async function openFileWithOsDefaultApp(absPath) {
  const { spawn } = await loadNodeChildProcess();
  let command;
  let args;
  let env;
  if (process.platform === "win32") {
    command = "powershell.exe";
    args = [
      "-NoProfile",
      "-NonInteractive",
      "-WindowStyle",
      "Hidden",
      "-Command",
      "Start-Process -LiteralPath $env:DSH_PPT_OPEN_PATH"
    ];
    env = { ...process.env, DSH_PPT_OPEN_PATH: absPath };
  } else if (process.platform === "darwin") {
    command = "open";
    args = [absPath];
  } else {
    command = "xdg-open";
    args = [absPath];
  }
  await new Promise((resolve, reject) => {
    try {
      const child = spawn(command, args, {
        detached: true,
        stdio: "ignore",
        windowsHide: true,
        ...env ? { env } : {}
      });
      let settled = false;
      child.once("error", (err) => {
        if (!settled) {
          settled = true;
          reject(err);
        }
      });
      child.once("spawn", () => {
        if (!settled) {
          settled = true;
          child.unref();
          resolve();
        }
      });
      queueMicrotask(() => {
        if (!settled) {
          settled = true;
          try {
            child.unref?.();
          } catch {
          }
          resolve();
        }
      });
    } catch (err) {
      reject(err);
    }
  });
}
function getSingleHeader(headers, name2) {
  const value = headers[name2.toLowerCase()];
  if (typeof value === "string") return value;
  if (Array.isArray(value) && value.length > 0 && typeof value[0] === "string") {
    return value[0];
  }
  return void 0;
}
function isLoopbackHostname(hostname) {
  const normalized = hostname.toLowerCase();
  if (normalized === "localhost" || normalized === "[::1]" || normalized === "::1") {
    return true;
  }
  const parts = normalized.split(".");
  return parts.length === 4 && parts[0] === "127" && parts.every((part) => /^\d{1,3}$/.test(part) && Number(part) <= 255);
}
function isLoopbackSocketAddress(remoteAddress) {
  if (!remoteAddress) return true;
  const normalized = remoteAddress.toLowerCase();
  if (normalized === "::1" || normalized === "::ffff:127.0.0.1") return true;
  if (normalized.startsWith("::ffff:")) {
    return isLoopbackHostname(normalized.slice("::ffff:".length));
  }
  return isLoopbackHostname(normalized);
}
function parseAuthority(authority, scheme = "http:") {
  try {
    return new URL(`${scheme}//${authority}`);
  } catch {
    return void 0;
  }
}
function isTrustedLoopbackRequest(req, protocol = "http:") {
  if (!isLoopbackSocketAddress(req.socket?.remoteAddress)) {
    return false;
  }
  const host = getSingleHeader(req.headers, "host");
  if (!host) return false;
  const hostUrl = parseAuthority(host, protocol);
  if (!hostUrl || !isLoopbackHostname(hostUrl.hostname)) {
    return false;
  }
  const secFetchSite = getSingleHeader(req.headers, "sec-fetch-site")?.trim().toLowerCase();
  if (secFetchSite === "cross-site") {
    return false;
  }
  const origin = getSingleHeader(req.headers, "origin");
  if (!origin) return true;
  let originUrl;
  try {
    originUrl = new URL(origin);
  } catch {
    return false;
  }
  if (originUrl.protocol !== "http:" && originUrl.protocol !== "https:") {
    return false;
  }
  if (!isLoopbackHostname(originUrl.hostname)) {
    return false;
  }
  const hostForScheme = parseAuthority(host, originUrl.protocol);
  return hostForScheme !== void 0 && originUrl.host === hostForScheme.host;
}
function sendJson(res, status, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store"
  });
  res.end(body);
}
async function readJsonBody(req) {
  const declared = getSingleHeader(req.headers, "content-length");
  if (declared !== void 0 && Number(declared) > MAX_JSON_BODY_BYTES) {
    throw Object.assign(new Error("Request payload too large"), { status: 413 });
  }
  const chunks = [];
  let totalBytes = 0;
  for await (const chunk of req) {
    const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    totalBytes += buf.byteLength;
    if (totalBytes > MAX_JSON_BODY_BYTES) {
      throw Object.assign(new Error("Request payload too large"), { status: 413 });
    }
    chunks.push(buf);
  }
  const rawText = Buffer.concat(chunks).toString("utf8").trim();
  if (!rawText) return {};
  try {
    const parsed = JSON.parse(rawText);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      throw Object.assign(new Error("Request body must be a JSON object"), {
        status: 400
      });
    }
    return parsed;
  } catch (err) {
    if (err instanceof Error && "status" in err) throw err;
    throw Object.assign(new Error("Malformed JSON request body"), { status: 400 });
  }
}
function decodeSegment(segment) {
  try {
    return decodeURIComponent(segment);
  } catch {
    throw Object.assign(new Error("Invalid URL path encoding"), { status: 400 });
  }
}
function buildContentDisposition(fileName) {
  const finalName = fileName.toLowerCase().endsWith(".pptx") ? fileName : `${fileName}.pptx`;
  const asciiFallback = finalName.replace(/[^\x20-\x7E]/g, "_").replace(/["\\]/g, "_");
  const utf8Encoded = encodeURIComponent(finalName);
  return `attachment; filename="${asciiFallback}"; filename*=UTF-8''${utf8Encoded}`;
}
function registerPptStudioRoutes(ctx, registry, toolsByName, options) {
  const sseClients = /* @__PURE__ */ new Set();
  const configuredAllowedDirs = (options?.allowedDirectories ?? []).filter(
    (d) => typeof d === "string" && d.trim().length > 0
  );
  const sessionAllowedDirs = /* @__PURE__ */ new Set();
  let unsubDeckChange = null;
  let currentWebServer = null;
  let currentRouteDisposer = null;
  let injectHandle = null;
  let disposed = false;
  const collectAllowedDirs = async (sessionId, pathMod, extraDirs) => {
    const dirs = /* @__PURE__ */ new Set();
    const sessionCwd = await resolveSessionCwd(ctx, sessionId);
    if (sessionCwd) {
      dirs.add(pathMod.resolve(sessionCwd));
    } else if (configuredAllowedDirs.length === 0) {
      dirs.add(pathMod.resolve(process.cwd()));
    }
    for (const d of configuredAllowedDirs) {
      dirs.add(pathMod.resolve(d));
    }
    for (const d of sessionAllowedDirs) {
      dirs.add(pathMod.resolve(d));
    }
    for (const deck of registry.listDecks()) {
      if (deck.file_path && pathMod.isAbsolute(deck.file_path)) {
        dirs.add(pathMod.dirname(pathMod.resolve(deck.file_path)));
      }
    }
    if (extraDirs) {
      for (const d of extraDirs) {
        if (d && d.trim()) {
          dirs.add(pathMod.resolve(d));
        }
      }
    }
    return dirs;
  };
  const broadcastSse = (event, data) => {
    if (sseClients.size === 0) return;
    const frame = `event: ${event}
data: ${JSON.stringify(data)}

`;
    for (const client of Array.from(sseClients)) {
      if (client.destroyed || client.writableEnded) {
        sseClients.delete(client);
        continue;
      }
      try {
        client.write(frame);
      } catch {
        sseClients.delete(client);
        try {
          client.end();
        } catch {
        }
      }
    }
  };
  const closeAllSse = () => {
    if (unsubDeckChange) {
      unsubDeckChange();
      unsubDeckChange = null;
    }
    for (const client of Array.from(sseClients)) {
      try {
        client.end();
      } catch {
      }
    }
    sseClients.clear();
  };
  const handleRequest = async (req, res) => {
    const protocol = currentWebServer?.protocol ?? "http:";
    if (!isTrustedLoopbackRequest(req, protocol)) {
      sendJson(res, 403, { ok: false, error: "Forbidden" });
      return;
    }
    const method = (req.method ?? "GET").toUpperCase();
    const url = new URL(req.url ?? "/", "http://127.0.0.1");
    const pathname = url.pathname;
    if (pathname !== PPT_STUDIO_API_PREFIX && !pathname.startsWith(`${PPT_STUDIO_API_PREFIX}/`)) {
      sendJson(res, 404, { ok: false, error: "Not found" });
      return;
    }
    let subPath = pathname.slice(PPT_STUDIO_API_PREFIX.length) || "/";
    if (subPath.length > 1 && subPath.endsWith("/")) {
      subPath = subPath.slice(0, -1);
    }
    try {
      if (method === "GET" && subPath === "/decks") {
        sendJson(res, 200, {
          ok: true,
          activeFileId: registry.getActiveFileId(),
          decks: registry.listDecks()
        });
        return;
      }
      if (method === "POST" && subPath === "/decks") {
        const body = await readJsonBody(req);
        const rawDeck = body.deck;
        if (!rawDeck || typeof rawDeck !== "object" || typeof rawDeck.file_id !== "string" || !rawDeck.file_id || !Array.isArray(rawDeck.slides)) {
          sendJson(res, 400, {
            ok: false,
            error: "Invalid body: expected { deck: PresentationDeck }"
          });
          return;
        }
        if (registry.hasDeck(rawDeck.file_id)) {
          registry.getEngine(rawDeck.file_id).loadDeck(rawDeck);
          registry.notifyChange(rawDeck.file_id);
        } else {
          registry.registerDeck(rawDeck);
        }
        if (body.makeActive === true) {
          registry.setActiveFileId(rawDeck.file_id);
        }
        sendJson(res, 200, {
          ok: true,
          deck: registry.getEngine(rawDeck.file_id).getDeck()
        });
        return;
      }
      if (method === "POST" && subPath === "/decks/open-file") {
        const body = await readJsonBody(req);
        const rawFilePath = typeof body.filePath === "string" ? body.filePath : typeof body.file_path === "string" ? body.file_path : "";
        const filePath = rawFilePath.trim();
        const sessionId = typeof body.sessionId === "string" && body.sessionId.trim() ? body.sessionId.trim() : void 0;
        if (!filePath || /[\0\r\n]/.test(filePath)) {
          sendJson(res, 400, {
            ok: false,
            error: "Invalid body: expected { filePath: string }"
          });
          return;
        }
        const [fsMod, pathMod] = await Promise.all([loadNodeFs(), loadNodePath()]);
        const absPath = await resolveTargetFilePath(ctx, filePath, sessionId, pathMod);
        if (!isPresentationFile(absPath, pathMod)) {
          sendJson(res, 403, {
            ok: false,
            error: `\u62D2\u7EDD\u6253\u5F00\u975E\u6F14\u793A\u6587\u7A3F\u6587\u4EF6\uFF1A${pathMod.basename(absPath)}`
          });
          return;
        }
        const userInitiated = body.userInitiated === true;
        const allowedDirs = await collectAllowedDirs(sessionId, pathMod);
        if (!userInitiated && !isPathWithinAllowedDirs(absPath, allowedDirs, pathMod)) {
          sendJson(res, 403, {
            ok: false,
            error: "\u8DEF\u5F84\u8D85\u51FA\u6587\u4EF6\u4FE1\u4EFB\u8FB9\u754C\uFF1A\u8BF7\u5C06\u8BE5\u76EE\u5F55\u52A0\u5165\u63D2\u4EF6\u914D\u7F6E allowedDirectories\uFF0C\u6216\u901A\u8FC7\u754C\u9762\u663E\u5F0F\u6253\u5F00\u6F14\u793A\u6587\u7A3F"
          });
          return;
        }
        let fileBuf;
        try {
          fileBuf = await fsMod.readFile(absPath);
        } catch (err) {
          const code = err?.code;
          sendJson(res, code === "ENOENT" ? 404 : 400, {
            ok: false,
            error: err instanceof Error ? err.message : String(err)
          });
          return;
        }
        if (userInitiated) {
          sessionAllowedDirs.add(pathMod.dirname(absPath));
        }
        const imported = await importDeckFromPptxBuffer(new Uint8Array(fileBuf), {
          fileName: pathMod.basename(absPath),
          filePath: absPath
        });
        const existingByPath = registry.listDecks().find((d) => d.file_path === absPath);
        if (existingByPath && !registry.hasDeck(imported.file_id)) {
          imported.file_id = existingByPath.file_id;
        }
        if (registry.hasDeck(imported.file_id)) {
          registry.getEngine(imported.file_id).loadDeck(imported, { resetHistory: true });
          registry.notifyChange(imported.file_id);
        } else {
          registry.registerDeck(imported);
        }
        registry.setActiveFileId(imported.file_id);
        sendJson(res, 200, {
          ok: true,
          deck: registry.getEngine(imported.file_id).getDeck()
        });
        return;
      }
      if (method === "POST" && subPath === "/decks/open-external") {
        const body = await readJsonBody(req);
        const rawFilePath = typeof body.filePath === "string" ? body.filePath : typeof body.file_path === "string" ? body.file_path : "";
        const filePath = rawFilePath.trim();
        const sessionId = typeof body.sessionId === "string" && body.sessionId.trim() ? body.sessionId.trim() : void 0;
        if (!filePath || /[\0\r\n]/.test(filePath)) {
          sendJson(res, 400, {
            ok: false,
            error: "Invalid body: expected { filePath: string }"
          });
          return;
        }
        const [fsMod, pathMod] = await Promise.all([loadNodeFs(), loadNodePath()]);
        const absPath = await resolveTargetFilePath(ctx, filePath, sessionId, pathMod);
        let statRes;
        try {
          statRes = await fsMod.stat(absPath);
        } catch (err) {
          const code = err?.code;
          sendJson(res, code === "ENOENT" || code === "ENOTDIR" ? 404 : 400, {
            ok: false,
            error: err instanceof Error ? err.message : String(err)
          });
          return;
        }
        if (!statRes.isFile()) {
          sendJson(res, 400, {
            ok: false,
            error: `Target path is not a file: ${absPath}`
          });
          return;
        }
        if (!isPresentationFile(absPath, pathMod)) {
          sendJson(res, 403, {
            ok: false,
            error: `\u4EC5\u5141\u8BB8\u5916\u90E8\u6253\u5F00\u6F14\u793A\u6587\u7A3F\u6587\u4EF6\uFF1A${pathMod.basename(absPath)}`
          });
          return;
        }
        const allowedDirs = await collectAllowedDirs(sessionId, pathMod);
        if (!isPathWithinAllowedDirs(absPath, allowedDirs, pathMod)) {
          sendJson(res, 403, {
            ok: false,
            error: "\u8DEF\u5F84\u8D85\u51FA\u6587\u4EF6\u4FE1\u4EFB\u8FB9\u754C\uFF1A\u62D2\u7EDD\u901A\u8FC7\u5916\u90E8\u5E94\u7528\u6253\u5F00\u672A\u6388\u6743\u76EE\u5F55\u4E2D\u7684\u6587\u4EF6"
          });
          return;
        }
        await openFileWithOsDefaultApp(absPath);
        sendJson(res, 200, {
          ok: true,
          filePath: absPath
        });
        return;
      }
      const saveMatch = subPath.match(/^\/decks\/([^/]+)\/save-file$/);
      if (method === "POST" && saveMatch) {
        const fileId = decodeSegment(saveMatch[1]);
        if (!registry.hasDeck(fileId)) {
          sendJson(res, 404, {
            ok: false,
            error: `Deck "${fileId}" not found`
          });
          return;
        }
        const body = await readJsonBody(req);
        const engine = registry.getEngine(fileId);
        const deck = engine.getDeck();
        const rawPath = typeof body.filePath === "string" && body.filePath.trim() ? body.filePath.trim() : deck.file_path;
        if (!rawPath) {
          sendJson(res, 400, { ok: false, error: "Missing target filePath" });
          return;
        }
        const [fsMod, pathMod] = await Promise.all([loadNodeFs(), loadNodePath()]);
        const sessionId = typeof body.sessionId === "string" && body.sessionId.trim() ? body.sessionId.trim() : void 0;
        const absPath = await resolveTargetFilePath(ctx, rawPath, sessionId, pathMod);
        if (!isPresentationFile(absPath, pathMod)) {
          sendJson(res, 403, {
            ok: false,
            error: `\u4EC5\u5141\u8BB8\u4FDD\u5B58\u4E3A\u6F14\u793A\u6587\u7A3F\u6587\u4EF6\uFF1A${pathMod.basename(absPath)}`
          });
          return;
        }
        const deckDir = deck.file_path && pathMod.isAbsolute(deck.file_path) ? pathMod.dirname(pathMod.resolve(deck.file_path)) : void 0;
        const allowedDirs = await collectAllowedDirs(sessionId, pathMod, [deckDir]);
        if (!isPathWithinAllowedDirs(absPath, allowedDirs, pathMod)) {
          sendJson(res, 403, {
            ok: false,
            error: "\u4FDD\u5B58\u8DEF\u5F84\u8D85\u51FA\u6587\u4EF6\u4FE1\u4EFB\u8FB9\u754C\uFF1A\u8BF7\u5728\u4F1A\u8BDD\u5DE5\u4F5C\u76EE\u5F55\u6216\u63D2\u4EF6 allowedDirectories \u6388\u6743\u76EE\u5F55\u5185\u4FDD\u5B58"
          });
          return;
        }
        await fsMod.mkdir(pathMod.dirname(absPath), { recursive: true });
        const buffer = await exportDeckToPptxBuffer(deck);
        await fsMod.writeFile(absPath, buffer);
        engine.getDeckRef().file_path = absPath;
        sendJson(res, 200, {
          ok: true,
          filePath: absPath,
          bytes: buffer.byteLength
        });
        return;
      }
      const exportMatch = subPath.match(/^\/decks\/([^/]+)\/export$/);
      if (method === "GET" && exportMatch) {
        const fileId = decodeSegment(exportMatch[1]);
        if (!registry.hasDeck(fileId)) {
          sendJson(res, 404, {
            ok: false,
            error: `Deck "${fileId}" not found`
          });
          return;
        }
        const deck = registry.getEngine(fileId).getDeck();
        const buffer = await exportDeckToPptxBuffer(deck);
        res.writeHead(200, {
          "content-type": "application/vnd.openxmlformats-officedocument.presentationml.presentation",
          "content-length": String(buffer.byteLength),
          "content-disposition": buildContentDisposition(deck.file_name),
          "cache-control": "no-store"
        });
        res.end(Buffer.from(buffer));
        return;
      }
      const deckMatch = subPath.match(/^\/decks\/([^/]+)$/);
      if (deckMatch) {
        const fileId = decodeSegment(deckMatch[1]);
        if (method === "GET") {
          if (!registry.hasDeck(fileId)) {
            sendJson(res, 404, {
              ok: false,
              error: `Deck "${fileId}" not found`
            });
            return;
          }
          sendJson(res, 200, {
            ok: true,
            deck: registry.getEngine(fileId).getDeck()
          });
          return;
        }
        if (method === "DELETE") {
          const removed = registry.removeDeck(fileId);
          sendJson(res, 200, {
            ok: true,
            removed,
            activeFileId: registry.getActiveFileId()
          });
          return;
        }
      }
      if (method === "POST" && subPath === "/tool") {
        const body = await readJsonBody(req);
        const toolName = typeof body.name === "string" ? body.name.trim() : "";
        if (!toolName) {
          sendJson(res, 400, {
            ok: false,
            error: "Invalid body: expected { name: string, args?: object }"
          });
          return;
        }
        const tool = toolsByName.get(toolName) ?? ctx.tools?.get?.(toolName);
        if (!tool) {
          sendJson(res, 404, {
            ok: false,
            error: `Tool "${toolName}" is not registered`
          });
          return;
        }
        const toolArgs = body.args && typeof body.args === "object" && !Array.isArray(body.args) ? body.args : {};
        const result = await tool.execute(toolArgs);
        sendJson(res, 200, { ok: true, result });
        return;
      }
      if (method === "GET" && subPath === "/asset") {
        const rawPath = (url.searchParams.get("path") ?? "").trim();
        const deckId = (url.searchParams.get("deckId") ?? "").trim();
        if (!rawPath || /[\0]/.test(rawPath)) {
          sendJson(res, 400, { ok: false, error: "Missing path" });
          return;
        }
        const [fsMod, pathMod] = await Promise.all([loadNodeFs(), loadNodePath()]);
        let targetPath = rawPath;
        let deckDir;
        if (deckId && registry.hasDeck(deckId)) {
          const deck = registry.getEngine(deckId).getDeck();
          if (deck?.file_path) {
            deckDir = pathMod.dirname(pathMod.resolve(deck.file_path));
          }
        }
        if (!pathMod.isAbsolute(targetPath)) {
          if (deckDir) {
            targetPath = pathMod.resolve(deckDir, targetPath);
          } else {
            try {
              targetPath = await resolveTargetFilePath(ctx, targetPath, void 0, pathMod);
            } catch {
            }
          }
        } else {
          targetPath = pathMod.resolve(targetPath);
        }
        if (!isImageFile(targetPath, pathMod)) {
          sendJson(res, 403, {
            ok: false,
            error: `\u56FE\u7247\u8D44\u6E90\u63A5\u53E3\u4EC5\u5141\u8BB8\u8BFB\u53D6\u53D7\u652F\u6301\u7684\u56FE\u7247\u683C\u5F0F\uFF1A${pathMod.basename(targetPath)}`
          });
          return;
        }
        const allowedDirs = await collectAllowedDirs(void 0, pathMod, [deckDir]);
        if (!isPathWithinAllowedDirs(targetPath, allowedDirs, pathMod)) {
          sendJson(res, 403, {
            ok: false,
            error: "\u56FE\u7247\u8DEF\u5F84\u8D85\u51FA\u6587\u4EF6\u4FE1\u4EFB\u8FB9\u754C"
          });
          return;
        }
        let buf;
        try {
          buf = await fsMod.readFile(targetPath);
        } catch (err) {
          const code = err?.code;
          sendJson(res, code === "ENOENT" ? 404 : 400, {
            ok: false,
            error: err instanceof Error ? err.message : String(err)
          });
          return;
        }
        const ext = pathMod.extname(targetPath).toLowerCase();
        const mime = ext === ".png" ? "image/png" : ext === ".jpg" || ext === ".jpeg" ? "image/jpeg" : ext === ".gif" ? "image/gif" : ext === ".webp" ? "image/webp" : ext === ".svg" ? "image/svg+xml" : ext === ".bmp" ? "image/bmp" : "application/octet-stream";
        res.writeHead(200, {
          "content-type": mime,
          "content-length": String(buf.byteLength),
          "cache-control": "no-store"
        });
        res.end(buf);
        return;
      }
      if (method === "POST" && subPath === "/selections") {
        const body = await readJsonBody(req);
        const selection = body.selection;
        if (!selection || typeof selection !== "object" || typeof selection.rangeId !== "string" || !selection.rangeId) {
          sendJson(res, 400, {
            ok: false,
            error: "Invalid body: expected { selection: SlideSelectionPayload }"
          });
          return;
        }
        registry.recordSelection(selection);
        broadcastSse("selection-updated", {
          rangeId: selection.rangeId,
          selection
        });
        sendJson(res, 200, { ok: true, rangeId: selection.rangeId });
        return;
      }
      const selectionMatch = subPath.match(/^\/selections\/([^/]+)$/);
      if (method === "GET" && selectionMatch) {
        const rangeId = decodeSegment(selectionMatch[1]);
        const selection = registry.getRecordedSelection(rangeId);
        if (!selection) {
          sendJson(res, 404, {
            ok: false,
            error: `Selection "${rangeId}" not found`
          });
          return;
        }
        sendJson(res, 200, { ok: true, selection });
        return;
      }
      if (method === "GET" && subPath === "/events") {
        if (!unsubDeckChange) {
          unsubDeckChange = registry.onDeckChange((fileId, deck) => {
            broadcastSse("deck-updated", { fileId, deck: stripDeckForWire(deck) });
          });
        }
        res.writeHead(200, {
          "content-type": "text/event-stream; charset=utf-8",
          "cache-control": "no-cache, no-transform",
          connection: "keep-alive",
          "x-accel-buffering": "no"
        });
        res.flushHeaders?.();
        res.write(": connected\n\n");
        sseClients.add(res);
        const cleanupClient = () => {
          sseClients.delete(res);
        };
        req.once("close", cleanupClient);
        res.once("close", cleanupClient);
        res.once("error", cleanupClient);
        return;
      }
      sendJson(res, 404, { ok: false, error: "Not found" });
    } catch (err) {
      const status = typeof err?.status === "number" ? err.status : 400;
      const message = err instanceof Error ? err.message : String(err);
      if (!res.headersSent) {
        sendJson(res, status, { ok: false, error: message });
      } else if (!res.destroyed && !res.writableEnded) {
        res.end();
      }
    }
  };
  const unmountWebServer = () => {
    closeAllSse();
    if (currentRouteDisposer) {
      try {
        currentRouteDisposer();
      } catch {
      }
      currentRouteDisposer = null;
    }
    currentWebServer = null;
  };
  const mountOnWebServer = (ws) => {
    if (disposed) return;
    if (currentWebServer === ws && currentRouteDisposer) return;
    unmountWebServer();
    currentWebServer = ws;
    unsubDeckChange = registry.onDeckChange((fileId, deck) => {
      broadcastSse("deck-updated", { fileId, deck: stripDeckForWire(deck) });
    });
    currentRouteDisposer = ws.register({
      kind: "prefix",
      path: PPT_STUDIO_API_PREFIX,
      handler: handleRequest
    });
  };
  const immediateWebServer = typeof ctx.get === "function" ? ctx.get("webServer") : ctx.webServer;
  if (immediateWebServer) {
    mountOnWebServer(immediateWebServer);
  }
  if (typeof ctx.inject === "function") {
    injectHandle = ctx.inject(["webServer"], (webCtx) => {
      if (disposed) return;
      const ws = webCtx.webServer ?? (typeof webCtx.get === "function" ? webCtx.get("webServer") : void 0);
      if (!ws) return;
      mountOnWebServer(ws);
      const cleanup = () => {
        if (currentWebServer === ws) {
          unmountWebServer();
        }
      };
      if (typeof webCtx.effect === "function") {
        webCtx.effect(() => cleanup, "dsh-plugin-ppt-studio: routes");
        return;
      }
      return cleanup;
    });
  }
  return () => {
    if (disposed) return;
    disposed = true;
    unmountWebServer();
    if (typeof injectHandle === "function") {
      injectHandle();
    } else if (injectHandle && typeof injectHandle.dispose === "function") {
      injectHandle.dispose();
    }
    injectHandle = null;
  };
}

// src/server/slide-tools.ts
function okResult(payload) {
  return { ok: true, ...payload };
}
function getTargetEngine(registry, args) {
  return registry.getEngine(args.file_id);
}
function runTrackedMutation(registry, engine, toolName, summary, fn, meta) {
  const { result, edit } = engine.runTrackedAiEdit(toolName, summary, fn, meta);
  registry.notifyChange(engine.getDeckRef().file_id);
  return {
    data: result,
    edit_id: edit.edit_id,
    version: engine.getDeckRef().version
  };
}
function createSlideTools(registry, options) {
  const requireDesignDefault = options?.requireDesignMd ?? false;
  return [
    // 1. slide_create_deck
    defineTool({
      name: "slide_create_deck",
      description: "Create a new blank 16:9 or 4:3 presentation deck and register it in DSH Studio.",
      inputSchema: {
        type: "object",
        properties: {
          file_id: { type: "string" },
          file_name: { type: "string" },
          title: { type: "string" },
          aspect_ratio: { type: "integer", enum: [1, 2], description: "2 = 16:9 (960x540pt), 1 = 4:3 (720x540pt)" },
          theme_id: { type: "string" },
          design_md: { type: "string" },
          require_design_md: { type: "boolean" }
        }
      },
      execute: (args) => {
        const deck = createEmptyDeck({
          file_id: args.file_id,
          file_name: args.file_name,
          title: args.title,
          aspect_ratio: args.aspect_ratio ?? 2,
          theme_id: args.theme_id,
          design_md: args.design_md
        });
        const engine = registry.registerDeck(deck, {
          requireDesignMd: typeof args.require_design_md === "boolean" ? args.require_design_md : requireDesignDefault
        });
        registry.setActiveFileId(deck.file_id);
        return okResult({
          file_id: deck.file_id,
          file_name: deck.file_name,
          info: engine.getInfo()
        });
      }
    }),
    // 2. slide_set_design
    defineTool({
      name: "slide_set_design",
      description: "Set or update the DESIGN.md contract on a presentation deck before generating slides.",
      inputSchema: {
        type: "object",
        properties: {
          file_id: { type: "string" },
          design_md: { type: "string" }
        },
        required: ["design_md"]
      },
      execute: (args) => {
        const engine = getTargetEngine(registry, args);
        const deck = engine.setDesign(String(args.design_md ?? ""));
        registry.notifyChange(deck.file_id);
        return okResult({
          file_id: deck.file_id,
          version: deck.version,
          has_design_md: true
        });
      }
    }),
    // 3. slide_get_info
    defineTool({
      name: "slide_get_info",
      description: "Get presentation metadata, canvas dimensions (pt), theme, and 0-based slide list.",
      inputSchema: {
        type: "object",
        properties: {
          file_id: { type: "string" }
        }
      },
      execute: (args) => {
        const engine = getTargetEngine(registry, args);
        return okResult({ info: engine.getInfo() });
      }
    }),
    // 4. slide_get_page_info
    defineTool({
      name: "slide_get_page_info",
      description: "Get full 0-based element listing, bounds in pt, notes, and metadata for a slide page.",
      inputSchema: {
        type: "object",
        properties: {
          file_id: { type: "string" },
          page_index: { type: "integer", description: "0-based page index" }
        },
        required: ["page_index"]
      },
      execute: (args) => {
        const engine = getTargetEngine(registry, args);
        return okResult({
          page: engine.getPageInfo(Number(args.page_index))
        });
      }
    }),
    // 5. slide_add_slide
    defineTool({
      name: "slide_add_slide",
      description: "Insert a blank slide at an optional 0-based insert_index (or append to end).",
      inputSchema: {
        type: "object",
        properties: {
          file_id: { type: "string" },
          insert_index: { type: "integer" },
          title: { type: "string" },
          background_color: { type: "string" },
          notes: { type: "string" },
          bypass_design_gate: { type: "boolean" }
        }
      },
      execute: (args) => {
        const engine = getTargetEngine(registry, args);
        const tracked = runTrackedMutation(
          registry,
          engine,
          "slide_add_slide",
          `\u65B0\u589E\u5E7B\u706F\u7247\u300C${args.title ?? "\u7A7A\u767D\u9875"}\u300D`,
          () => engine.addSlide({
            insert_index: args.insert_index,
            title: args.title,
            background_color: args.background_color,
            notes: args.notes,
            bypassDesignGate: args.bypass_design_gate
          })
        );
        return okResult({
          ...tracked.data,
          edit_id: tracked.edit_id,
          version: tracked.version
        });
      }
    }),
    // 6. slide_add_page_with_jsx
    defineTool({
      name: "slide_add_page_with_jsx",
      description: "Compile a declarative <Slide>/<Box>/<Text>/<Chart>/<Table>/<SVG>/<Image> JSX string or JSON AST into a 960x540pt slide.",
      inputSchema: {
        type: "object",
        properties: {
          file_id: { type: "string" },
          jsx: { type: "string", description: "JSX markup string or structured JsxPageNode JSON object" },
          ast: {
            type: "object",
            properties: {},
            additionalProperties: true,
            description: "Optional structured JsxPageNode AST"
          },
          insert_index: { type: "integer" },
          bypass_design_gate: { type: "boolean" }
        }
      },
      execute: (args) => {
        const engine = getTargetEngine(registry, args);
        const input = args.ast ?? args.jsx;
        if (!input) {
          throw new Error("Must provide jsx markup string or ast object");
        }
        const tracked = runTrackedMutation(
          registry,
          engine,
          "slide_add_page_with_jsx",
          "\u901A\u8FC7\u58F0\u660E\u5F0F JSX \u7F16\u6392\u751F\u6210\u65B0\u5E7B\u706F\u7247",
          () => engine.addPageWithJsx({
            jsx: input,
            insert_index: args.insert_index,
            bypassDesignGate: args.bypass_design_gate
          })
        );
        return okResult({
          ...tracked.data,
          edit_id: tracked.edit_id,
          version: tracked.version
        });
      }
    }),
    // 7. slide_duplicate_slide
    defineTool({
      name: "slide_duplicate_slide",
      description: "Duplicate an existing slide at 0-based page_index.",
      inputSchema: {
        type: "object",
        properties: {
          file_id: { type: "string" },
          page_index: { type: "integer" }
        },
        required: ["page_index"]
      },
      execute: (args) => {
        const engine = getTargetEngine(registry, args);
        const pageIndex = Number(args.page_index);
        const tracked = runTrackedMutation(
          registry,
          engine,
          "slide_duplicate_slide",
          `\u590D\u5236\u7B2C ${pageIndex + 1} \u9875\u5E7B\u706F\u7247`,
          () => engine.duplicateSlide(pageIndex),
          { page_index: pageIndex }
        );
        return okResult({
          ...tracked.data,
          edit_id: tracked.edit_id,
          version: tracked.version
        });
      }
    }),
    // 8. slide_remove_slide
    defineTool({
      name: "slide_remove_slide",
      description: "Remove the slide at 0-based page_index.",
      inputSchema: {
        type: "object",
        properties: {
          file_id: { type: "string" },
          page_index: { type: "integer" }
        },
        required: ["page_index"]
      },
      execute: (args) => {
        const engine = getTargetEngine(registry, args);
        const pageIndex = Number(args.page_index);
        const tracked = runTrackedMutation(
          registry,
          engine,
          "slide_remove_slide",
          `\u5220\u9664\u7B2C ${pageIndex + 1} \u9875\u5E7B\u706F\u7247`,
          () => engine.removeSlide(pageIndex),
          { page_index: pageIndex }
        );
        return okResult({
          ...tracked.data,
          edit_id: tracked.edit_id,
          version: tracked.version
        });
      }
    }),
    // 9. slide_move_slide
    defineTool({
      name: "slide_move_slide",
      description: "Move a slide from 0-based from_index to 0-based to_index.",
      inputSchema: {
        type: "object",
        properties: {
          file_id: { type: "string" },
          from_index: { type: "integer" },
          to_index: { type: "integer" }
        },
        required: ["from_index", "to_index"]
      },
      execute: (args) => {
        const engine = getTargetEngine(registry, args);
        const fromIdx = Number(args.from_index);
        const toIdx = Number(args.to_index);
        const tracked = runTrackedMutation(
          registry,
          engine,
          "slide_move_slide",
          `\u79FB\u52A8\u5E7B\u706F\u7247 P${fromIdx + 1} -> P${toIdx + 1}`,
          () => engine.moveSlide(fromIdx, toIdx)
        );
        return okResult({
          slide_count: tracked.data.slides.length,
          edit_id: tracked.edit_id,
          version: tracked.version
        });
      }
    }),
    // 10. slide_set_page_properties
    defineTool({
      name: "slide_set_page_properties",
      description: "Update slide title, background color/gradient, or transition effect.",
      inputSchema: {
        type: "object",
        properties: {
          file_id: { type: "string" },
          page_index: { type: "integer" },
          title: { type: "string" },
          background_color: { type: "string" },
          background_gradient: { type: "string" },
          transition_type: { type: "string", enum: ["none", "fade", "push", "wipe", "zoom"] },
          transition_duration_ms: { type: "integer" }
        },
        required: ["page_index"]
      },
      execute: (args) => {
        const engine = getTargetEngine(registry, args);
        const pageIndex = Number(args.page_index);
        const tracked = runTrackedMutation(
          registry,
          engine,
          "slide_set_page_properties",
          `\u4FEE\u6539\u7B2C ${pageIndex + 1} \u9875\u5C5E\u6027`,
          () => engine.setPageProperties(pageIndex, {
            title: args.title,
            background_color: args.background_color,
            background_gradient: args.background_gradient,
            transition_type: args.transition_type,
            transition_duration_ms: args.transition_duration_ms
          }),
          { page_index: pageIndex }
        );
        return okResult({
          slide: tracked.data,
          edit_id: tracked.edit_id,
          version: tracked.version
        });
      }
    }),
    // 11. slide_set_slide_size
    defineTool({
      name: "slide_set_slide_size",
      description: "Switch slide aspect ratio: 2 for 16:9 (960x540pt) or 1 for 4:3 (720x540pt).",
      inputSchema: {
        type: "object",
        properties: {
          file_id: { type: "string" },
          aspect_ratio: { type: "integer", enum: [1, 2] }
        },
        required: ["aspect_ratio"]
      },
      execute: (args) => {
        const engine = getTargetEngine(registry, args);
        const aspect = Number(args.aspect_ratio);
        const tracked = runTrackedMutation(
          registry,
          engine,
          "slide_set_slide_size",
          `\u8C03\u6574\u753B\u5E03\u6BD4\u4F8B\u4E3A ${aspect === 1 ? "4:3" : "16:9"}`,
          () => engine.setSlideSize(aspect)
        );
        return okResult({
          aspect_ratio: tracked.data.aspect_ratio,
          width_pt: tracked.data.width_pt,
          height_pt: tracked.data.height_pt,
          edit_id: tracked.edit_id,
          version: tracked.version
        });
      }
    }),
    // 12. slide_get_shape_info
    defineTool({
      name: "slide_get_shape_info",
      description: "Inspect detailed bounds, styles, and text/table/chart payload of one element by 0-based shape_index or shape_id.",
      inputSchema: {
        type: "object",
        properties: {
          file_id: { type: "string" },
          page_index: { type: "integer" },
          shape_index: { type: "integer" },
          shape_id: { type: "string" }
        },
        required: ["page_index"]
      },
      execute: (args) => {
        const engine = getTargetEngine(registry, args);
        const element = engine.getShapeInfo(
          Number(args.page_index),
          args.shape_index,
          args.shape_id
        );
        return okResult({ element });
      }
    }),
    // 13. slide_add_shape
    defineTool({
      name: "slide_add_shape",
      description: "Add a geometric shape (rect/roundRect/ellipse/triangle/rightArrow/leftArrow/diamond) in pt. Must supply fill_color or border_color.",
      inputSchema: {
        type: "object",
        properties: {
          file_id: { type: "string" },
          page_index: { type: "integer" },
          shape_id: { type: "string" },
          name: { type: "string" },
          role: { type: "string" },
          shape_type: { type: "string", enum: ["rect", "roundRect", "ellipse", "triangle", "rightArrow", "leftArrow", "diamond"] },
          x: { type: "number" },
          y: { type: "number" },
          w: { type: "number" },
          h: { type: "number" },
          fill_color: { type: "string" },
          fill_alpha: { type: "number" },
          border_color: { type: "string" },
          border_width: { type: "number" },
          border_dash: { type: "string", enum: ["solid", "dash", "dot"] },
          corner_radius: { type: "number" },
          rotation: { type: "number" },
          text: { type: "string" },
          font_size: { type: "number" },
          font_color: { type: "string" },
          bold: { type: "boolean" },
          align: { type: "string", enum: ["left", "center", "right"] }
        },
        required: ["page_index", "x", "y", "w", "h"]
      },
      execute: (args) => {
        const engine = getTargetEngine(registry, args);
        const pageIndex = Number(args.page_index);
        const tracked = runTrackedMutation(
          registry,
          engine,
          "slide_add_shape",
          `\u5728\u7B2C ${pageIndex + 1} \u9875\u6DFB\u52A0\u5F62\u72B6`,
          () => engine.addShape(pageIndex, {
            shape_id: args.shape_id,
            name: args.name,
            role: args.role,
            shape_type: args.shape_type,
            x: Number(args.x),
            y: Number(args.y),
            w: Number(args.w),
            h: Number(args.h),
            fill_color: args.fill_color,
            fill_alpha: args.fill_alpha,
            border_color: args.border_color,
            border_width: args.border_width,
            border_dash: args.border_dash,
            corner_radius: args.corner_radius,
            rotation: args.rotation,
            text: args.text,
            font_size: args.font_size,
            font_color: args.font_color,
            bold: args.bold,
            align: args.align
          }),
          { page_index: pageIndex }
        );
        return okResult({
          ...tracked.data,
          edit_id: tracked.edit_id,
          version: tracked.version
        });
      }
    }),
    // 14. slide_add_shapes
    defineTool({
      name: "slide_add_shapes",
      description: "Batch insert multiple shapes onto a slide.",
      inputSchema: {
        type: "object",
        properties: {
          file_id: { type: "string" },
          page_index: { type: "integer" },
          shapes: {
            type: "array",
            items: {
              type: "object",
              properties: {},
              additionalProperties: true
            }
          }
        },
        required: ["page_index", "shapes"]
      },
      execute: (args) => {
        const engine = getTargetEngine(registry, args);
        const pageIndex = Number(args.page_index);
        const specs = args.shapes ?? [];
        const tracked = runTrackedMutation(
          registry,
          engine,
          "slide_add_shapes",
          `\u5728\u7B2C ${pageIndex + 1} \u9875\u6279\u91CF\u6DFB\u52A0 ${specs.length} \u4E2A\u5F62\u72B6`,
          () => engine.addShapes(pageIndex, specs),
          { page_index: pageIndex }
        );
        return okResult({
          created: tracked.data,
          edit_id: tracked.edit_id,
          version: tracked.version
        });
      }
    }),
    // 15. slide_add_line_shape
    defineTool({
      name: "slide_add_line_shape",
      description: "Add a line or arrow connector between (x1,y1) and (x2,y2) in pt.",
      inputSchema: {
        type: "object",
        properties: {
          file_id: { type: "string" },
          page_index: { type: "integer" },
          shape_id: { type: "string" },
          name: { type: "string" },
          x1: { type: "number" },
          y1: { type: "number" },
          x2: { type: "number" },
          y2: { type: "number" },
          line_type: { type: "string", enum: ["line", "arrow", "doubleArrow"] },
          color: { type: "string" },
          width: { type: "number" },
          dash: { type: "string", enum: ["solid", "dash", "dot"] }
        },
        required: ["page_index", "x1", "y1", "x2", "y2"]
      },
      execute: (args) => {
        const engine = getTargetEngine(registry, args);
        const pageIndex = Number(args.page_index);
        const tracked = runTrackedMutation(
          registry,
          engine,
          "slide_add_line_shape",
          `\u5728\u7B2C ${pageIndex + 1} \u9875\u6DFB\u52A0\u7EBF\u6761`,
          () => engine.addLineShape(pageIndex, {
            shape_id: args.shape_id,
            name: args.name,
            x1: Number(args.x1),
            y1: Number(args.y1),
            x2: Number(args.x2),
            y2: Number(args.y2),
            line_type: args.line_type,
            color: args.color,
            width: args.width,
            dash: args.dash
          }),
          { page_index: pageIndex }
        );
        return okResult({
          ...tracked.data,
          edit_id: tracked.edit_id,
          version: tracked.version
        });
      }
    }),
    // 16. slide_set_shape_properties
    defineTool({
      name: "slide_set_shape_properties",
      description: "Update geometry, fill, border, or rotation for one shape (Mode A), 1-to-1 batch updates (Mode B), or shared patch across multiple shapes (Mode C).",
      inputSchema: {
        type: "object",
        properties: {
          file_id: { type: "string" },
          page_index: { type: "integer" },
          shape_index: { type: "integer" },
          shape_id: { type: "string" },
          shape_indices: { type: "array", items: { type: "integer" } },
          shape_ids: { type: "array", items: { type: "string" } },
          updates: {
            type: "array",
            items: {
              type: "object",
              properties: {},
              additionalProperties: true
            }
          },
          x: { type: "number" },
          y: { type: "number" },
          w: { type: "number" },
          h: { type: "number" },
          rotation: { type: "number" },
          fill_color: { type: "string" },
          fill_alpha: { type: "number" },
          border_color: { type: "string" },
          border_width: { type: "number" },
          border_dash: { type: "string", enum: ["solid", "dash", "dot"] },
          corner_radius: { type: "number" },
          name: { type: "string" }
        },
        required: ["page_index"]
      },
      execute: (args) => {
        const engine = getTargetEngine(registry, args);
        const pageIndex = Number(args.page_index);
        const tracked = runTrackedMutation(
          registry,
          engine,
          "slide_set_shape_properties",
          `\u4FEE\u6539\u7B2C ${pageIndex + 1} \u9875\u5143\u7D20\u6837\u5F0F/\u4F4D\u7F6E`,
          () => engine.setShapeProperties(pageIndex, {
            shape_index: args.shape_index,
            shape_id: args.shape_id,
            shape_indices: args.shape_indices,
            shape_ids: args.shape_ids,
            updates: args.updates,
            x: args.x,
            y: args.y,
            w: args.w,
            h: args.h,
            rotation: args.rotation,
            fill_color: args.fill_color,
            fill_alpha: args.fill_alpha,
            border_color: args.border_color,
            border_width: args.border_width,
            border_dash: args.border_dash,
            corner_radius: args.corner_radius,
            name: args.name
          }),
          {
            page_index: pageIndex,
            shape_ids: args.shape_ids
          }
        );
        return okResult({
          ...tracked.data,
          edit_id: tracked.edit_id,
          version: tracked.version
        });
      }
    }),
    // 17. slide_remove_shapes
    defineTool({
      name: "slide_remove_shapes",
      description: "Remove one or more elements by 0-based shape_indices (or shape_ids).",
      inputSchema: {
        type: "object",
        properties: {
          file_id: { type: "string" },
          page_index: { type: "integer" },
          shape_indices: { type: "array", items: { type: "integer" } },
          shape_ids: { type: "array", items: { type: "string" } }
        },
        required: ["page_index"]
      },
      execute: (args) => {
        const engine = getTargetEngine(registry, args);
        const pageIndex = Number(args.page_index);
        const page = engine.getPageInfo(pageIndex);
        let indices = Array.isArray(args.shape_indices) ? args.shape_indices : [];
        if (indices.length === 0 && Array.isArray(args.shape_ids)) {
          const idSet = new Set(args.shape_ids);
          indices = page.elements.filter((el) => idSet.has(el.shape_id)).map((el) => el.shape_index);
        }
        const tracked = runTrackedMutation(
          registry,
          engine,
          "slide_remove_shapes",
          `\u5220\u9664\u7B2C ${pageIndex + 1} \u9875 ${indices.length} \u4E2A\u5143\u7D20`,
          () => engine.removeShapes(pageIndex, indices),
          { page_index: pageIndex }
        );
        return okResult({
          ...tracked.data,
          edit_id: tracked.edit_id,
          version: tracked.version
        });
      }
    }),
    // 18. slide_reorder_shape
    defineTool({
      name: "slide_reorder_shape",
      description: "Reorder element z-index: op 0=bringToFront, 1=sendToBack, 2=bringForward, 3=sendBackward.",
      inputSchema: {
        type: "object",
        properties: {
          file_id: { type: "string" },
          page_index: { type: "integer" },
          shape_index: { type: "integer" },
          op: { type: "integer", enum: [0, 1, 2, 3] }
        },
        required: ["page_index", "shape_index", "op"]
      },
      execute: (args) => {
        const engine = getTargetEngine(registry, args);
        const pageIndex = Number(args.page_index);
        const tracked = runTrackedMutation(
          registry,
          engine,
          "slide_reorder_shape",
          `\u8C03\u6574\u7B2C ${pageIndex + 1} \u9875\u5143\u7D20\u5C42\u7EA7`,
          () => engine.reorderShape(
            pageIndex,
            Number(args.shape_index),
            Number(args.op)
          ),
          { page_index: pageIndex }
        );
        return okResult({
          ...tracked.data,
          edit_id: tracked.edit_id,
          version: tracked.version
        });
      }
    }),
    // 19. slide_group_shapes
    defineTool({
      name: "slide_group_shapes",
      description: "Group 2 or more elements on a slide into a shared group_id.",
      inputSchema: {
        type: "object",
        properties: {
          file_id: { type: "string" },
          page_index: { type: "integer" },
          shape_indices: { type: "array", items: { type: "integer" } }
        },
        required: ["page_index", "shape_indices"]
      },
      execute: (args) => {
        const engine = getTargetEngine(registry, args);
        const pageIndex = Number(args.page_index);
        const tracked = runTrackedMutation(
          registry,
          engine,
          "slide_group_shapes",
          `\u7EC4\u5408\u7B2C ${pageIndex + 1} \u9875\u5143\u7D20`,
          () => engine.groupShapes(pageIndex, args.shape_indices),
          { page_index: pageIndex }
        );
        return okResult({
          ...tracked.data,
          edit_id: tracked.edit_id,
          version: tracked.version
        });
      }
    }),
    // 20. slide_ungroup_shapes
    defineTool({
      name: "slide_ungroup_shapes",
      description: "Ungroup elements belonging to group_id.",
      inputSchema: {
        type: "object",
        properties: {
          file_id: { type: "string" },
          page_index: { type: "integer" },
          group_id: { type: "string" }
        },
        required: ["page_index", "group_id"]
      },
      execute: (args) => {
        const engine = getTargetEngine(registry, args);
        const pageIndex = Number(args.page_index);
        const tracked = runTrackedMutation(
          registry,
          engine,
          "slide_ungroup_shapes",
          `\u53D6\u6D88\u7EC4\u5408\u7B2C ${pageIndex + 1} \u9875\u5143\u7D20`,
          () => engine.ungroupShapes(pageIndex, String(args.group_id)),
          { page_index: pageIndex }
        );
        return okResult({
          ...tracked.data,
          edit_id: tracked.edit_id,
          version: tracked.version
        });
      }
    }),
    // 21. slide_get_text
    defineTool({
      name: "slide_get_text",
      description: "Read text content and typography properties from an element.",
      inputSchema: {
        type: "object",
        properties: {
          file_id: { type: "string" },
          page_index: { type: "integer" },
          shape_index: { type: "integer" }
        },
        required: ["page_index", "shape_index"]
      },
      execute: (args) => {
        const engine = getTargetEngine(registry, args);
        return okResult({
          text: engine.getText(Number(args.page_index), Number(args.shape_index))
        });
      }
    }),
    // 22. slide_add_text
    defineTool({
      name: "slide_add_text",
      description: "Add a text box element at (x, y, w, h) in pt.",
      inputSchema: {
        type: "object",
        properties: {
          file_id: { type: "string" },
          page_index: { type: "integer" },
          shape_id: { type: "string" },
          name: { type: "string" },
          role: { type: "string" },
          x: { type: "number" },
          y: { type: "number" },
          w: { type: "number" },
          h: { type: "number" },
          content: { type: "string" },
          font_name: { type: "string" },
          font_size: { type: "number" },
          font_color: { type: "string" },
          bold: { type: "boolean" },
          italic: { type: "boolean" },
          underline: { type: "boolean" },
          align: { type: "string", enum: ["left", "center", "right"] },
          v_align: { type: "string", enum: ["top", "middle", "bottom"] },
          line_height: { type: "number" }
        },
        required: ["page_index", "x", "y", "w", "h", "content"]
      },
      execute: (args) => {
        const engine = getTargetEngine(registry, args);
        const pageIndex = Number(args.page_index);
        const tracked = runTrackedMutation(
          registry,
          engine,
          "slide_add_text",
          `\u5728\u7B2C ${pageIndex + 1} \u9875\u6DFB\u52A0\u6587\u672C\u6846`,
          () => engine.addText(pageIndex, {
            shape_id: args.shape_id,
            name: args.name,
            role: args.role,
            x: Number(args.x),
            y: Number(args.y),
            w: Number(args.w),
            h: Number(args.h),
            content: String(args.content),
            font_name: args.font_name,
            font_size: args.font_size,
            font_color: args.font_color,
            bold: args.bold,
            italic: args.italic,
            underline: args.underline,
            align: args.align,
            v_align: args.v_align,
            line_height: args.line_height
          }),
          { page_index: pageIndex }
        );
        return okResult({
          ...tracked.data,
          edit_id: tracked.edit_id,
          version: tracked.version
        });
      }
    }),
    // 23. slide_set_text
    defineTool({
      name: "slide_set_text",
      description: "Replace the text content of an element at 0-based page_index and shape_index.",
      inputSchema: {
        type: "object",
        properties: {
          file_id: { type: "string" },
          page_index: { type: "integer" },
          shape_index: { type: "integer" },
          content: { type: "string" }
        },
        required: ["page_index", "shape_index", "content"]
      },
      execute: (args) => {
        const engine = getTargetEngine(registry, args);
        const pageIndex = Number(args.page_index);
        const shapeIndex = Number(args.shape_index);
        const tracked = runTrackedMutation(
          registry,
          engine,
          "slide_set_text",
          `\u66F4\u65B0\u7B2C ${pageIndex + 1} \u9875\u5143\u7D20 #${shapeIndex} \u6587\u672C`,
          () => engine.setText(pageIndex, shapeIndex, String(args.content)),
          { page_index: pageIndex }
        );
        return okResult({
          element: tracked.data,
          edit_id: tracked.edit_id,
          version: tracked.version
        });
      }
    }),
    // 24. slide_append_text
    defineTool({
      name: "slide_append_text",
      description: "Append a new line of text to an element.",
      inputSchema: {
        type: "object",
        properties: {
          file_id: { type: "string" },
          page_index: { type: "integer" },
          shape_index: { type: "integer" },
          text: { type: "string" }
        },
        required: ["page_index", "shape_index", "text"]
      },
      execute: (args) => {
        const engine = getTargetEngine(registry, args);
        const pageIndex = Number(args.page_index);
        const shapeIndex = Number(args.shape_index);
        const tracked = runTrackedMutation(
          registry,
          engine,
          "slide_append_text",
          `\u5411\u7B2C ${pageIndex + 1} \u9875\u5143\u7D20 #${shapeIndex} \u8FFD\u52A0\u6587\u672C`,
          () => engine.appendText(pageIndex, shapeIndex, String(args.text)),
          { page_index: pageIndex }
        );
        return okResult({
          element: tracked.data,
          edit_id: tracked.edit_id,
          version: tracked.version
        });
      }
    }),
    // 25. slide_set_text_property
    defineTool({
      name: "slide_set_text_property",
      description: "Update typography properties (font_size, font_color, bold, italic, underline, align, etc.).",
      inputSchema: {
        type: "object",
        properties: {
          file_id: { type: "string" },
          page_index: { type: "integer" },
          shape_index: { type: "integer" },
          font_name: { type: "string" },
          font_size: { type: "number" },
          font_color: { type: "string" },
          bold: { type: "boolean" },
          italic: { type: "boolean" },
          underline: { type: "boolean" },
          align: { type: "string", enum: ["left", "center", "right"] },
          v_align: { type: "string", enum: ["top", "middle", "bottom"] },
          line_height: { type: "number" }
        },
        required: ["page_index", "shape_index"]
      },
      execute: (args) => {
        const engine = getTargetEngine(registry, args);
        const pageIndex = Number(args.page_index);
        const shapeIndex = Number(args.shape_index);
        const tracked = runTrackedMutation(
          registry,
          engine,
          "slide_set_text_property",
          `\u4FEE\u6539\u7B2C ${pageIndex + 1} \u9875\u5143\u7D20 #${shapeIndex} \u5B57\u4F53\u6837\u5F0F`,
          () => engine.setTextProperty(pageIndex, shapeIndex, {
            font_name: args.font_name,
            font_size: args.font_size,
            font_color: args.font_color,
            bold: args.bold,
            italic: args.italic,
            underline: args.underline,
            align: args.align,
            v_align: args.v_align,
            line_height: args.line_height
          }),
          { page_index: pageIndex }
        );
        return okResult({
          element: tracked.data,
          edit_id: tracked.edit_id,
          version: tracked.version
        });
      }
    }),
    // 26. slide_find_text
    defineTool({
      name: "slide_find_text",
      description: "Search text across all slides or a specific 0-based page_index.",
      inputSchema: {
        type: "object",
        properties: {
          file_id: { type: "string" },
          query: { type: "string" },
          page_index: { type: "integer" }
        },
        required: ["query"]
      },
      execute: (args) => {
        const engine = getTargetEngine(registry, args);
        const matches = engine.findText(
          String(args.query),
          args.page_index
        );
        return okResult({ matches, count: matches.length });
      }
    }),
    // 27. slide_find_replace_text
    defineTool({
      name: "slide_find_replace_text",
      description: "Find and replace text across the deck or on a single slide.",
      inputSchema: {
        type: "object",
        properties: {
          file_id: { type: "string" },
          find: { type: "string" },
          replace: { type: "string" },
          page_index: { type: "integer" }
        },
        required: ["find", "replace"]
      },
      execute: (args) => {
        const engine = getTargetEngine(registry, args);
        const tracked = runTrackedMutation(
          registry,
          engine,
          "slide_find_replace_text",
          `\u6279\u91CF\u66FF\u6362\u6587\u672C\u300C${args.find}\u300D->\u300C${args.replace}\u300D`,
          () => engine.findReplaceText(
            String(args.find),
            String(args.replace),
            args.page_index
          ),
          { page_index: args.page_index }
        );
        return okResult({
          ...tracked.data,
          edit_id: tracked.edit_id,
          version: tracked.version
        });
      }
    }),
    // 28. slide_add_table
    defineTool({
      name: "slide_add_table",
      description: "Add a table element with 0-based rows/cols or initial 2D string data array.",
      inputSchema: {
        type: "object",
        properties: {
          file_id: { type: "string" },
          page_index: { type: "integer" },
          shape_id: { type: "string" },
          name: { type: "string" },
          x: { type: "number" },
          y: { type: "number" },
          w: { type: "number" },
          h: { type: "number" },
          rows: { type: "integer" },
          cols: { type: "integer" },
          data: {
            type: "array",
            items: {
              type: "array",
              items: { type: "string" }
            }
          },
          header_bg: { type: "string" },
          zebra_bg: { type: "string" },
          border_color: { type: "string" }
        },
        required: ["page_index", "x", "y", "w", "h"]
      },
      execute: (args) => {
        const engine = getTargetEngine(registry, args);
        const pageIndex = Number(args.page_index);
        const tracked = runTrackedMutation(
          registry,
          engine,
          "slide_add_table",
          `\u5728\u7B2C ${pageIndex + 1} \u9875\u6DFB\u52A0\u8868\u683C`,
          () => engine.addTable(pageIndex, {
            shape_id: args.shape_id,
            name: args.name,
            x: Number(args.x),
            y: Number(args.y),
            w: Number(args.w),
            h: Number(args.h),
            rows: args.rows,
            cols: args.cols,
            data: args.data,
            header_bg: args.header_bg,
            zebra_bg: args.zebra_bg,
            border_color: args.border_color
          }),
          { page_index: pageIndex }
        );
        return okResult({
          ...tracked.data,
          edit_id: tracked.edit_id,
          version: tracked.version
        });
      }
    }),
    // 29. slide_get_table_info
    defineTool({
      name: "slide_get_table_info",
      description: "Inspect table rows, cols, and cell matrix.",
      inputSchema: {
        type: "object",
        properties: {
          file_id: { type: "string" },
          page_index: { type: "integer" },
          shape_index: { type: "integer" }
        },
        required: ["page_index", "shape_index"]
      },
      execute: (args) => {
        const engine = getTargetEngine(registry, args);
        return okResult({
          table: engine.getTableInfo(
            Number(args.page_index),
            Number(args.shape_index)
          )
        });
      }
    }),
    // 30. slide_set_cell_text
    defineTool({
      name: "slide_set_cell_text",
      description: "Update text in a table cell using 0-based row and col.",
      inputSchema: {
        type: "object",
        properties: {
          file_id: { type: "string" },
          page_index: { type: "integer" },
          shape_index: { type: "integer" },
          row: { type: "integer" },
          col: { type: "integer" },
          text: { type: "string" }
        },
        required: ["page_index", "shape_index", "row", "col", "text"]
      },
      execute: (args) => {
        const engine = getTargetEngine(registry, args);
        const pageIndex = Number(args.page_index);
        const tracked = runTrackedMutation(
          registry,
          engine,
          "slide_set_cell_text",
          `\u4FEE\u6539\u7B2C ${pageIndex + 1} \u9875\u5355\u5143\u683C (${args.row}, ${args.col}) \u6587\u672C`,
          () => engine.setCellText(
            pageIndex,
            Number(args.shape_index),
            Number(args.row),
            Number(args.col),
            String(args.text)
          ),
          { page_index: pageIndex }
        );
        return okResult({
          table: tracked.data,
          edit_id: tracked.edit_id,
          version: tracked.version
        });
      }
    }),
    // 31. slide_set_cell_style
    defineTool({
      name: "slide_set_cell_style",
      description: "Style a table cell at 0-based (row, col).",
      inputSchema: {
        type: "object",
        properties: {
          file_id: { type: "string" },
          page_index: { type: "integer" },
          shape_index: { type: "integer" },
          row: { type: "integer" },
          col: { type: "integer" },
          bg_color: { type: "string" },
          font_color: { type: "string" },
          font_size: { type: "number" },
          bold: { type: "boolean" },
          italic: { type: "boolean" },
          align: { type: "string", enum: ["left", "center", "right"] }
        },
        required: ["page_index", "shape_index", "row", "col"]
      },
      execute: (args) => {
        const engine = getTargetEngine(registry, args);
        const pageIndex = Number(args.page_index);
        const tracked = runTrackedMutation(
          registry,
          engine,
          "slide_set_cell_style",
          `\u4FEE\u6539\u7B2C ${pageIndex + 1} \u9875\u5355\u5143\u683C (${args.row}, ${args.col}) \u6837\u5F0F`,
          () => engine.setCellStyle(
            pageIndex,
            Number(args.shape_index),
            Number(args.row),
            Number(args.col),
            {
              bg_color: args.bg_color,
              font_color: args.font_color,
              font_size: args.font_size,
              bold: args.bold,
              italic: args.italic,
              align: args.align
            }
          ),
          { page_index: pageIndex }
        );
        return okResult({
          table: tracked.data,
          edit_id: tracked.edit_id,
          version: tracked.version
        });
      }
    }),
    // 32. slide_merge_table_cells
    defineTool({
      name: "slide_merge_table_cells",
      description: "Merge a rectangular range of table cells (0-based inclusive indices).",
      inputSchema: {
        type: "object",
        properties: {
          file_id: { type: "string" },
          page_index: { type: "integer" },
          shape_index: { type: "integer" },
          start_row: { type: "integer" },
          start_col: { type: "integer" },
          end_row: { type: "integer" },
          end_col: { type: "integer" }
        },
        required: [
          "page_index",
          "shape_index",
          "start_row",
          "start_col",
          "end_row",
          "end_col"
        ]
      },
      execute: (args) => {
        const engine = getTargetEngine(registry, args);
        const pageIndex = Number(args.page_index);
        const tracked = runTrackedMutation(
          registry,
          engine,
          "slide_merge_table_cells",
          `\u5408\u5E76\u7B2C ${pageIndex + 1} \u9875\u8868\u683C\u5355\u5143\u683C`,
          () => engine.mergeTableCells(
            pageIndex,
            Number(args.shape_index),
            Number(args.start_row),
            Number(args.start_col),
            Number(args.end_row),
            Number(args.end_col)
          ),
          { page_index: pageIndex }
        );
        return okResult({
          table: tracked.data,
          edit_id: tracked.edit_id,
          version: tracked.version
        });
      }
    }),
    // 33. slide_add_chart
    defineTool({
      name: "slide_add_chart",
      description: "Add a vector chart (bar/line/pie/area) at (x, y, w, h) pt.",
      inputSchema: {
        type: "object",
        properties: {
          file_id: { type: "string" },
          page_index: { type: "integer" },
          shape_id: { type: "string" },
          name: { type: "string" },
          x: { type: "number" },
          y: { type: "number" },
          w: { type: "number" },
          h: { type: "number" },
          chart_type: { type: "string", enum: ["bar", "line", "pie", "area"] },
          title: { type: "string" },
          categories: { type: "array", items: { type: "string" } },
          series: {
            type: "array",
            items: {
              type: "object",
              properties: {
                name: { type: "string" },
                values: { type: "array", items: { type: "number" } },
                color: { type: "string" }
              },
              required: ["name", "values"],
              additionalProperties: true
            }
          },
          show_legend: { type: "boolean" },
          show_gridlines: { type: "boolean" },
          show_data_labels: { type: "boolean" },
          y_axis_max: { type: "number" },
          y_axis_step: { type: "number" },
          unit: { type: "string" }
        },
        required: ["page_index", "x", "y", "w", "h", "chart_type", "categories", "series"]
      },
      execute: (args) => {
        const engine = getTargetEngine(registry, args);
        const pageIndex = Number(args.page_index);
        const tracked = runTrackedMutation(
          registry,
          engine,
          "slide_add_chart",
          `\u5728\u7B2C ${pageIndex + 1} \u9875\u6DFB\u52A0\u56FE\u8868`,
          () => engine.addChart(pageIndex, {
            shape_id: args.shape_id,
            name: args.name,
            x: Number(args.x),
            y: Number(args.y),
            w: Number(args.w),
            h: Number(args.h),
            chart_type: args.chart_type,
            title: args.title,
            categories: args.categories ?? [],
            series: args.series ?? [],
            show_legend: args.show_legend,
            show_gridlines: args.show_gridlines,
            show_data_labels: args.show_data_labels,
            y_axis_max: args.y_axis_max,
            y_axis_step: args.y_axis_step,
            unit: args.unit
          }),
          { page_index: pageIndex }
        );
        return okResult({
          ...tracked.data,
          edit_id: tracked.edit_id,
          version: tracked.version
        });
      }
    }),
    // 34. slide_get_chart_info
    defineTool({
      name: "slide_get_chart_info",
      description: "Read chart type, categories, and series data.",
      inputSchema: {
        type: "object",
        properties: {
          file_id: { type: "string" },
          page_index: { type: "integer" },
          shape_index: { type: "integer" }
        },
        required: ["page_index", "shape_index"]
      },
      execute: (args) => {
        const engine = getTargetEngine(registry, args);
        return okResult({
          chart: engine.getChartInfo(
            Number(args.page_index),
            Number(args.shape_index)
          )
        });
      }
    }),
    // 35. slide_update_chart_data
    defineTool({
      name: "slide_update_chart_data",
      description: "Update chart categories, series values, title, or axis limits.",
      inputSchema: {
        type: "object",
        properties: {
          file_id: { type: "string" },
          page_index: { type: "integer" },
          shape_index: { type: "integer" },
          title: { type: "string" },
          categories: { type: "array", items: { type: "string" } },
          series: {
            type: "array",
            items: {
              type: "object",
              properties: {
                name: { type: "string" },
                values: { type: "array", items: { type: "number" } },
                color: { type: "string" }
              },
              required: ["name", "values"],
              additionalProperties: true
            }
          },
          unit: { type: "string" },
          y_axis_max: { type: "number" },
          y_axis_step: { type: "number" }
        },
        required: ["page_index", "shape_index"]
      },
      execute: (args) => {
        const engine = getTargetEngine(registry, args);
        const pageIndex = Number(args.page_index);
        const tracked = runTrackedMutation(
          registry,
          engine,
          "slide_update_chart_data",
          `\u66F4\u65B0\u7B2C ${pageIndex + 1} \u9875\u56FE\u8868\u6570\u636E`,
          () => engine.updateChartData(pageIndex, Number(args.shape_index), {
            title: args.title,
            categories: args.categories,
            series: args.series,
            unit: args.unit,
            y_axis_max: args.y_axis_max,
            y_axis_step: args.y_axis_step
          }),
          { page_index: pageIndex }
        );
        return okResult({
          chart: tracked.data,
          edit_id: tracked.edit_id,
          version: tracked.version
        });
      }
    }),
    // 36. slide_change_chart_type
    defineTool({
      name: "slide_change_chart_type",
      description: "Switch chart visualization type between bar, line, pie, and area.",
      inputSchema: {
        type: "object",
        properties: {
          file_id: { type: "string" },
          page_index: { type: "integer" },
          shape_index: { type: "integer" },
          chart_type: { type: "string", enum: ["bar", "line", "pie", "area"] }
        },
        required: ["page_index", "shape_index", "chart_type"]
      },
      execute: (args) => {
        const engine = getTargetEngine(registry, args);
        const pageIndex = Number(args.page_index);
        const chartType = args.chart_type;
        const tracked = runTrackedMutation(
          registry,
          engine,
          "slide_change_chart_type",
          `\u5C06\u7B2C ${pageIndex + 1} \u9875\u56FE\u8868\u5207\u6362\u4E3A ${chartType}`,
          () => engine.changeChartType(
            pageIndex,
            Number(args.shape_index),
            chartType
          ),
          { page_index: pageIndex }
        );
        return okResult({
          chart: tracked.data,
          edit_id: tracked.edit_id,
          version: tracked.version
        });
      }
    }),
    // 37. slide_update_chart_series_style
    defineTool({
      name: "slide_update_chart_series_style",
      description: "Update chart series display name or hex color (0-based series_index).",
      inputSchema: {
        type: "object",
        properties: {
          file_id: { type: "string" },
          page_index: { type: "integer" },
          shape_index: { type: "integer" },
          series_index: { type: "integer" },
          name: { type: "string" },
          color: { type: "string" }
        },
        required: ["page_index", "shape_index", "series_index"]
      },
      execute: (args) => {
        const engine = getTargetEngine(registry, args);
        const pageIndex = Number(args.page_index);
        const tracked = runTrackedMutation(
          registry,
          engine,
          "slide_update_chart_series_style",
          `\u66F4\u65B0\u7B2C ${pageIndex + 1} \u9875\u56FE\u8868\u7CFB\u5217 #${args.series_index} \u914D\u8272`,
          () => engine.updateChartSeriesStyle(
            pageIndex,
            Number(args.shape_index),
            Number(args.series_index),
            {
              name: args.name,
              color: args.color
            }
          ),
          { page_index: pageIndex }
        );
        return okResult({
          chart: tracked.data,
          edit_id: tracked.edit_id,
          version: tracked.version
        });
      }
    }),
    // 38. slide_list_anim_types
    defineTool({
      name: "slide_list_anim_types",
      description: "List supported slide animation types and subtypes.",
      inputSchema: {
        type: "object",
        properties: {}
      },
      execute: () => {
        const engine = registry.getEngine();
        return okResult({ anim_types: engine.listAnimTypes() });
      }
    }),
    // 39. slide_add_anim
    defineTool({
      name: "slide_add_anim",
      description: "Attach an entrance/emphasis/exit animation to a slide element.",
      inputSchema: {
        type: "object",
        properties: {
          file_id: { type: "string" },
          page_index: { type: "integer" },
          shape_index: { type: "integer" },
          anim_type: { type: "string" },
          anim_subtype: { type: "string" },
          category: { type: "string", enum: ["entrance", "emphasis", "exit", "motion"] },
          trigger: { type: "string", enum: ["onClick", "withPrevious", "afterPrevious"] },
          duration_ms: { type: "integer" },
          delay_ms: { type: "integer" }
        },
        required: ["page_index", "shape_index", "anim_type"]
      },
      execute: (args) => {
        const engine = getTargetEngine(registry, args);
        const pageIndex = Number(args.page_index);
        const tracked = runTrackedMutation(
          registry,
          engine,
          "slide_add_anim",
          `\u4E3A\u7B2C ${pageIndex + 1} \u9875\u5143\u7D20 #${args.shape_index} \u6DFB\u52A0\u52A8\u753B`,
          () => engine.addAnim(pageIndex, Number(args.shape_index), {
            anim_type: String(args.anim_type),
            anim_subtype: args.anim_subtype,
            category: args.category,
            trigger: args.trigger,
            duration_ms: args.duration_ms,
            delay_ms: args.delay_ms
          }),
          { page_index: pageIndex }
        );
        return okResult({
          animation: tracked.data,
          edit_id: tracked.edit_id,
          version: tracked.version
        });
      }
    }),
    // 40. slide_remove_anim
    defineTool({
      name: "slide_remove_anim",
      description: "Remove a specific animation by anim_id or all animations on an element.",
      inputSchema: {
        type: "object",
        properties: {
          file_id: { type: "string" },
          page_index: { type: "integer" },
          shape_index: { type: "integer" },
          anim_id: { type: "string" }
        },
        required: ["page_index", "shape_index"]
      },
      execute: (args) => {
        const engine = getTargetEngine(registry, args);
        const pageIndex = Number(args.page_index);
        const tracked = runTrackedMutation(
          registry,
          engine,
          "slide_remove_anim",
          `\u79FB\u9664\u7B2C ${pageIndex + 1} \u9875\u5143\u7D20 #${args.shape_index} \u52A8\u753B`,
          () => engine.removeAnim(
            pageIndex,
            Number(args.shape_index),
            args.anim_id
          ),
          { page_index: pageIndex }
        );
        return okResult({
          ...tracked.data,
          edit_id: tracked.edit_id,
          version: tracked.version
        });
      }
    }),
    // 41. slide_list_builtin_themes
    defineTool({
      name: "slide_list_builtin_themes",
      description: "List built-in presentation color themes.",
      inputSchema: {
        type: "object",
        properties: {}
      },
      execute: () => {
        const engine = registry.getEngine();
        return okResult({ themes: engine.listBuiltinThemes() });
      }
    }),
    // 42. slide_set_theme
    defineTool({
      name: "slide_set_theme",
      description: "Apply a built-in theme across the presentation.",
      inputSchema: {
        type: "object",
        properties: {
          file_id: { type: "string" },
          theme_id: { type: "string" },
          apply_to_existing_slides: { type: "boolean" }
        },
        required: ["theme_id"]
      },
      execute: (args) => {
        const engine = getTargetEngine(registry, args);
        const tracked = runTrackedMutation(
          registry,
          engine,
          "slide_set_theme",
          `\u5207\u6362\u5168\u7BC7\u4E3B\u9898\u4E3A ${args.theme_id}`,
          () => engine.setTheme(
            String(args.theme_id),
            args.apply_to_existing_slides
          )
        );
        return okResult({
          theme_id: tracked.data.theme_id,
          edit_id: tracked.edit_id,
          version: tracked.version
        });
      }
    }),
    // 43. slide_get_notes_text
    defineTool({
      name: "slide_get_notes_text",
      description: "Read speaker notes for a slide at 0-based page_index.",
      inputSchema: {
        type: "object",
        properties: {
          file_id: { type: "string" },
          page_index: { type: "integer" }
        },
        required: ["page_index"]
      },
      execute: (args) => {
        const engine = getTargetEngine(registry, args);
        return okResult({
          page_index: Number(args.page_index),
          notes: engine.getNotesText(Number(args.page_index))
        });
      }
    }),
    // 44. slide_set_notes_text
    defineTool({
      name: "slide_set_notes_text",
      description: "Write speaker notes for a slide at 0-based page_index.",
      inputSchema: {
        type: "object",
        properties: {
          file_id: { type: "string" },
          page_index: { type: "integer" },
          notes: { type: "string" }
        },
        required: ["page_index", "notes"]
      },
      execute: (args) => {
        const engine = getTargetEngine(registry, args);
        const pageIndex = Number(args.page_index);
        const tracked = runTrackedMutation(
          registry,
          engine,
          "slide_set_notes_text",
          `\u66F4\u65B0\u7B2C ${pageIndex + 1} \u9875\u6F14\u8BB2\u8005\u5907\u6CE8`,
          () => engine.setNotesText(pageIndex, String(args.notes)),
          { page_index: pageIndex }
        );
        return okResult({
          page_index: pageIndex,
          notes: tracked.data.notes,
          edit_id: tracked.edit_id,
          version: tracked.version
        });
      }
    }),
    // 45. slide_list_recent_ai_edits
    defineTool({
      name: "slide_list_recent_ai_edits",
      description: "List recent versioned AI edits on the presentation for auditing and undo.",
      inputSchema: {
        type: "object",
        properties: {
          file_id: { type: "string" },
          limit: { type: "integer" }
        }
      },
      execute: (args) => {
        const engine = getTargetEngine(registry, args);
        const edits = engine.listRecentAiEdits(
          args.limit ?? 20
        );
        return okResult({
          edits: edits.map(({ before_snapshot: _omit, ...rest }) => rest),
          count: edits.length
        });
      }
    }),
    // 46. slide_undo_ai_edit
    defineTool({
      name: "slide_undo_ai_edit",
      description: "Undo the latest (or specified edit_id) AI edit cleanly and restore the pre-edit slide snapshot.",
      inputSchema: {
        type: "object",
        properties: {
          file_id: { type: "string" },
          edit_id: { type: "string" }
        }
      },
      execute: (args) => {
        const engine = getTargetEngine(registry, args);
        const res = engine.undoAiEdit(args.edit_id);
        registry.notifyChange(res.deck.file_id);
        return okResult({
          reverted_edit_id: res.reverted_edit.edit_id,
          reverted_summary: res.reverted_edit.summary,
          version: res.deck.version
        });
      }
    }),
    // 47. slide_query_region (Fine-grained spatial index query)
    defineTool({
      name: "slide_query_region",
      description: "Query all slide elements intersecting a rectangular marquee bbox_pt on 0-based page_index, returning overlap_ratio, 0-based shape_index, shape_id, and recommended_tools.",
      inputSchema: {
        type: "object",
        properties: {
          file_id: { type: "string" },
          page_index: { type: "integer" },
          bbox_pt: {
            type: "object",
            properties: {
              x: { type: "number" },
              y: { type: "number" },
              w: { type: "number" },
              h: { type: "number" }
            },
            required: ["x", "y", "w", "h"],
            additionalProperties: false
          },
          min_overlap_ratio: { type: "number" }
        },
        required: ["page_index", "bbox_pt"]
      },
      execute: (args) => {
        const engine = getTargetEngine(registry, args);
        const result = querySlideRegion(
          engine.getDeckRef(),
          Number(args.page_index),
          args.bbox_pt,
          {
            minOverlapRatio: args.min_overlap_ratio ?? 0.05,
            selectionMode: "free-marquee"
          }
        );
        return okResult({ region: result });
      }
    }),
    // 48. slide_resolve_selection
    defineTool({
      name: "slide_resolve_selection",
      description: "Resolve a tdoc-selection:// URI, rangeId, or selection_payload against the live deck to obtain fresh 0-based shape indices and bounds.",
      inputSchema: {
        type: "object",
        properties: {
          file_id: { type: "string" },
          uri_or_range_id: { type: "string" },
          selection_payload: {
            type: "object",
            properties: {},
            additionalProperties: true
          }
        }
      },
      execute: (args) => {
        const rawPayload = args.selection_payload;
        const recorded = args.uri_or_range_id ? registry.getRecordedSelection(String(args.uri_or_range_id)) : void 0;
        const seed = rawPayload ?? recorded;
        if (!seed || seed.page_index === void 0) {
          throw new Error(
            "Unable to resolve selection: provide selection_payload or a recorded rangeId/tdoc-selection:// URI"
          );
        }
        const engine = registry.getEngine(
          args.file_id ?? seed.fileId
        );
        const deck = engine.getDeckRef();
        const resolved = buildSelectionPayload(deck, seed.page_index, {
          rangeId: seed.rangeId,
          bbox_pt: seed.shape_ids?.length ? void 0 : seed.bbox_pt,
          shape_ids: seed.shape_ids,
          shape_indices: seed.shape_indices,
          selection_mode: seed.selection_mode
        });
        return okResult({ selection: resolved });
      }
    }),
    // 49. slide_save_pptx
    defineTool({
      name: "slide_save_pptx",
      description: "Export the active or specified presentation deck as a real standard 16:9 .pptx file and write it to disk.",
      inputSchema: {
        type: "object",
        properties: {
          file_id: { type: "string", description: "Optional deck file_id; defaults to active deck." },
          file_path: { type: "string", description: "Destination path on disk (.pptx). Defaults to deck.file_path." }
        }
      },
      execute: async (args) => {
        const engine = getTargetEngine(registry, args);
        const deck = engine.getDeck();
        const rawPath = typeof args.file_path === "string" && args.file_path.trim() ? args.file_path.trim() : deck.file_path;
        if (!rawPath) {
          throw new Error("slide_save_pptx requires file_path or an existing deck.file_path");
        }
        const fsMod = "node:fs/promises";
        const pathMod = "node:path";
        const fs = await import(
          /* @vite-ignore */
          fsMod
        );
        const path = await import(
          /* @vite-ignore */
          pathMod
        );
        const absPath = path.resolve(rawPath);
        await fs.mkdir(path.dirname(absPath), { recursive: true });
        const buffer = await exportDeckToPptxBuffer(deck);
        await fs.writeFile(absPath, buffer);
        const liveDeck = engine.getDeckRef();
        liveDeck.file_path = absPath;
        liveDeck.file_name = path.basename(absPath);
        registry.notifyChange(liveDeck.file_id);
        return okResult({
          file_id: liveDeck.file_id,
          file_name: liveDeck.file_name,
          file_path: absPath,
          bytes: buffer.byteLength,
          slide_count: liveDeck.slides.length
        });
      }
    }),
    // 50. slide_open_pptx
    defineTool({
      name: "slide_open_pptx",
      description: "Open an existing .pptx file from disk into DSH PPT Studio for preview, block selection, and fine-grained editing.",
      inputSchema: {
        type: "object",
        properties: {
          file_path: { type: "string", description: "Absolute or workspace-relative path to the .pptx file on disk." }
        },
        required: ["file_path"]
      },
      execute: async (args) => {
        const rawPath = typeof args.file_path === "string" ? args.file_path.trim() : "";
        if (!rawPath) {
          throw new Error("slide_open_pptx requires a non-empty file_path");
        }
        const fsMod = "node:fs/promises";
        const pathMod = "node:path";
        const fs = await import(
          /* @vite-ignore */
          fsMod
        );
        const path = await import(
          /* @vite-ignore */
          pathMod
        );
        const absPath = path.resolve(rawPath);
        const buffer = await fs.readFile(absPath);
        const fileName = path.basename(absPath);
        const deck = await importDeckFromPptxBuffer(buffer, {
          fileName,
          filePath: absPath
        });
        deck.file_path = absPath;
        const engine = registry.registerDeck(deck);
        registry.setActiveFileId(deck.file_id);
        return okResult({
          file_id: deck.file_id,
          file_name: deck.file_name,
          file_path: absPath,
          info: engine.getInfo()
        });
      }
    })
  ];
}

// src/server/ai-edit-simulator.ts
var COLOR_KEYWORD_MAP = [
  [/荧光青|青色|青绿|cyan/i, "38E8D4", "\u8367\u5149\u9752 (#38E8D4)"],
  [/数字紫|紫色|紫罗兰|purple/i, "846BFF", "\u6570\u5B57\u7D2B (#846BFF)"],
  [/琥珀|金黄|金色|橙色|amber|orange/i, "F59E0B", "\u7425\u73C0\u6A59 (#F59E0B)"],
  [/科技蓝|深蓝|蓝色|blue/i, "2563EB", "\u79D1\u6280\u84DD (#2563EB)"],
  [/天蓝|浅蓝|sky/i, "38BDF8", "\u5929\u84DD (#38BDF8)"],
  [/翠绿|绿色|绿|green/i, "10B981", "\u7FE1\u7FE0\u7EFF (#10B981)"],
  [/珊瑚红|红色|红|red/i, "EF4444", "\u73CA\u745A\u7EA2 (#EF4444)"],
  [/粉色|玫红|pink/i, "EC4899", "\u73AB\u7C89 (#EC4899)"],
  [/白色|纯白|white/i, "FFFFFF", "\u7EAF\u767D (#FFFFFF)"],
  [/深海蓝|深黑|深色|dark/i, "090D18", "\u6DF1\u6D77\u84DD (#090D18)"],
  [/浅灰|灰白|gray|grey/i, "94A3B8", "\u94F6\u7070 (#94A3B8)"]
];
function extractColorFromInstruction(instruction) {
  const hexMatch = instruction.match(/#([0-9a-fA-F]{6})\b/);
  if (hexMatch) {
    const hex = normalizeColor(hexMatch[1]);
    return { hex, label: `#${hex}` };
  }
  const bareHexMatch = instruction.match(/\b([0-9a-fA-F]{6})\b/);
  if (bareHexMatch && /[a-fA-F]/.test(bareHexMatch[1])) {
    const hex = normalizeColor(bareHexMatch[1]);
    return { hex, label: `#${hex}` };
  }
  for (const [re, hex, label] of COLOR_KEYWORD_MAP) {
    if (re.test(instruction)) {
      return { hex, label };
    }
  }
  return null;
}
function extractReplacementText(instruction) {
  const quoteMatch = instruction.match(/[“"「『]([^”"」』]+)[”"」』]/);
  if (quoteMatch && quoteMatch[1].trim()) {
    return quoteMatch[1].trim();
  }
  const arrowMatch = instruction.match(
    /(?:改为|替换为|修改为|改成|设为|文案为|内容为)\s*[:：]?\s*(.+)$/
  );
  if (arrowMatch && arrowMatch[1].trim()) {
    const candidate = arrowMatch[1].trim().replace(/[。！!]+$/, "");
    if (!/颜色|字号|折线图|柱状图|饼图|面积图/.test(candidate)) {
      return candidate;
    }
  }
  return null;
}
function extractChartType(instruction) {
  if (/折线图|趋势图|line/i.test(instruction)) return "line";
  if (/柱状图|条形图|bar/i.test(instruction)) return "bar";
  if (/饼图|环形图|pie/i.test(instruction)) return "pie";
  if (/面积图|area/i.test(instruction)) return "area";
  return null;
}
async function executeLocalAiEdit(params) {
  const registry = params.registry ?? new DeckRegistry({ loadSampleDeck: false });
  if (params.engine && !registry.hasDeck(params.engine.getDeckRef().file_id)) {
    registry.registerEngine(params.engine);
  }
  const engine = params.engine ?? registry.getEngine(params.file_id ?? params.selection?.fileId);
  const deck = engine.getDeckRef();
  const fileId = deck.file_id;
  const pageIndex = params.selection?.page_index ?? params.page_index ?? 0;
  const instruction = params.instruction.trim();
  const toolsMap = /* @__PURE__ */ new Map();
  for (const t of createSlideTools(registry)) {
    toolsMap.set(t.name, t);
  }
  const callTool = async (name2, args) => {
    const fullArgs = { file_id: fileId, ...args };
    if (params.executeTool) {
      return params.executeTool(name2, fullArgs);
    }
    const tool = toolsMap.get(name2);
    if (!tool) throw new Error(`Tool "${name2}" not found`);
    return tool.execute(fullArgs);
  };
  const toolCalls = [];
  const invoke = async (name2, args) => {
    toolCalls.push({ tool: name2, args });
    return callTool(name2, args);
  };
  if (/撤销|回退|还原|undo/i.test(instruction)) {
    const res = await invoke("slide_undo_ai_edit", {});
    return {
      success: true,
      version: engine.getDeckRef().version,
      summary: `\u5DF2\u64A4\u9500\u4E0A\u4E00\u6B65 AI \u4FEE\u6539\uFF08${String(res.reverted_summary ?? "")}\uFF09`,
      tool_calls: toolCalls,
      page_index: pageIndex,
      affected_shape_ids: [],
      deck: engine.getDeck()
    };
  }
  const slide = engine.getDeckRef().slides[pageIndex];
  if (!slide) {
    throw new RangeError(`page_index ${pageIndex} out of bounds`);
  }
  let hits = [];
  if (params.selection) {
    if (params.selection.elements && params.selection.elements.length > 0) {
      hits = params.selection.elements;
    } else if (params.selection.shape_ids?.length) {
      const idSet = new Set(params.selection.shape_ids);
      slide.elements.forEach((el, idx) => {
        if (idSet.has(el.shape_id)) {
          hits.push({
            shape_id: el.shape_id,
            shape_index: idx,
            type: el.type,
            role: el.role,
            bounds_pt: { ...el.bounds },
            overlap_ratio: 1,
            text_preview: el.text?.content
          });
        }
      });
    } else if (params.selection.bbox_pt) {
      hits = querySlideRegion(slide, pageIndex, params.selection.bbox_pt).elements;
    }
  }
  if (hits.length === 0 && slide.elements.length > 0) {
    const primaryIdx = slide.elements.findIndex(
      (e) => e.type === "chart" || e.type === "table" || e.role === "kpi"
    ) ?? 0;
    const idx = primaryIdx >= 0 ? primaryIdx : 0;
    const el = slide.elements[idx];
    hits = [
      {
        shape_id: el.shape_id,
        shape_index: idx,
        type: el.type,
        role: el.role,
        bounds_pt: { ...el.bounds },
        overlap_ratio: 1,
        text_preview: el.text?.content
      }
    ];
  }
  const affectedIds = hits.map((h) => h.shape_id);
  const summaries = [];
  if (/备注|演讲稿|口播|notes/i.test(instruction)) {
    const textSnippets = slide.elements.filter((e) => e.text?.content && e.role !== "footer").slice(0, 4).map((e) => e.text.content.replace(/\s+/g, " ").trim());
    const generatedNotes = extractReplacementText(instruction) ?? `\u3010\u7B2C ${pageIndex + 1} \u9875\u53E3\u64AD\u5EFA\u8BAE\u3011\u672C\u9875\u56F4\u7ED5\u300C${slide.title}\u300D\u5C55\u5F00\u3002\u91CD\u70B9\u5F3A\u8C03\uFF1A${textSnippets.join("\uFF1B")}\u3002\u5EFA\u8BAE\u505C\u987F\u5F15\u5BFC\u542C\u4F17\u5173\u6CE8\u5173\u952E\u6570\u636E\u53D8\u5316\u3002`;
    await invoke("slide_set_notes_text", {
      page_index: pageIndex,
      notes: generatedNotes
    });
    summaries.push(`\u66F4\u65B0\u7B2C ${pageIndex + 1} \u9875\u6F14\u8BB2\u8005\u5907\u6CE8`);
  } else if (/删除|移除|去掉|delete|remove/i.test(instruction)) {
    const indices = hits.map((h) => h.shape_index);
    await invoke("slide_remove_shapes", {
      page_index: pageIndex,
      shape_indices: indices
    });
    summaries.push(`\u5220\u9664\u7B2C ${pageIndex + 1} \u9875\u9009\u4E2D\u7684 ${indices.length} \u4E2A\u5143\u7D20`);
  } else {
    const chartHit = hits.find((h) => h.type === "chart");
    const chartType = extractChartType(instruction);
    const colorChoice = extractColorFromInstruction(instruction);
    if (chartHit && chartType) {
      await invoke("slide_change_chart_type", {
        page_index: pageIndex,
        shape_index: chartHit.shape_index,
        chart_type: chartType
      });
      summaries.push(`\u5C06\u56FE\u8868 (${chartHit.shape_id}) \u5207\u6362\u4E3A ${chartType} \u89C6\u56FE`);
    }
    if (chartHit && (/数据|数值|增长|提升|改为\s*\d|调高|调低/.test(instruction) || /\d+%/.test(instruction))) {
      const nums = [...instruction.matchAll(/(\d+(?:\.\d+)?)/g)].map(
        (m) => Number(m[1])
      );
      const liveChart = engine.getChartInfo(pageIndex, chartHit.shape_index);
      const nextSeries = liveChart.series.map((s, idx) => {
        if (nums.length >= liveChart.categories.length && idx === 0) {
          return {
            ...s,
            values: nums.slice(0, liveChart.categories.length)
          };
        }
        if (nums.length === 1 && idx === liveChart.series.length - 1) {
          const updated = [...s.values];
          updated[updated.length - 1] = nums[0];
          return { ...s, values: updated };
        }
        return idx === liveChart.series.length - 1 ? { ...s, values: s.values.map((v) => Math.min(100, v + 5)) } : s;
      });
      await invoke("slide_update_chart_data", {
        page_index: pageIndex,
        shape_index: chartHit.shape_index,
        series: nextSeries
      });
      summaries.push(`\u66F4\u65B0\u56FE\u8868 (${chartHit.shape_id}) \u7CFB\u5217\u6570\u503C`);
    }
    if (chartHit && colorChoice) {
      await invoke("slide_update_chart_series_style", {
        page_index: pageIndex,
        shape_index: chartHit.shape_index,
        series_index: 0,
        color: colorChoice.hex
      });
      summaries.push(
        `\u8C03\u6574\u56FE\u8868 (${chartHit.shape_id}) \u4E3B\u7CFB\u5217\u914D\u8272\u4E3A ${colorChoice.label}`
      );
    }
    const textHits = hits.filter((h) => {
      const el = slide.elements[h.shape_index];
      return Boolean(el?.text);
    });
    if (/放大|调大|变大|加大|大一点|缩小|调小|变小|小一点|字号/.test(instruction)) {
      const explicitSizeMatch = instruction.match(/(\d{1,3})\s*(?:pt|px|号)/i);
      for (const h of textHits) {
        const curSize = slide.elements[h.shape_index]?.text?.fontSize ?? 14;
        const nextSize = explicitSizeMatch ? Number(explicitSizeMatch[1]) : /缩小|调小|变小|小一点/.test(instruction) ? Math.max(8, curSize - 4) : Math.min(96, curSize + 6);
        await invoke("slide_set_text_property", {
          page_index: pageIndex,
          shape_index: h.shape_index,
          font_size: nextSize
        });
      }
      if (textHits.length > 0) {
        summaries.push(`\u8C03\u6574 ${textHits.length} \u4E2A\u6587\u672C\u5143\u7D20\u5B57\u53F7`);
      }
    }
    if (/加粗|粗体|bold/i.test(instruction)) {
      for (const h of textHits) {
        await invoke("slide_set_text_property", {
          page_index: pageIndex,
          shape_index: h.shape_index,
          bold: true
        });
      }
      if (textHits.length > 0) summaries.push("\u5E94\u7528\u52A0\u7C97\u5F3A\u8C03");
    }
    if (/居中|左对齐|右对齐/.test(instruction)) {
      const align = /居中/.test(instruction) ? "center" : /右对齐/.test(instruction) ? "right" : "left";
      for (const h of textHits) {
        await invoke("slide_set_text_property", {
          page_index: pageIndex,
          shape_index: h.shape_index,
          align
        });
      }
      if (textHits.length > 0) summaries.push(`\u5BF9\u9F50\u65B9\u5F0F\u8C03\u6574\u4E3A ${align}`);
    }
    if (colorChoice && (!chartHit || hits.length > 1)) {
      const nonChartHits = hits.filter((h) => h.type !== "chart");
      const isBorder = /边框|描边|border|线/i.test(instruction);
      const isTextOnly = nonChartHits.every((h) => h.type === "text");
      if (isTextOnly || /字体颜色|文字颜色|字色/.test(instruction)) {
        for (const h of nonChartHits) {
          if (slide.elements[h.shape_index]?.text) {
            await invoke("slide_set_text_property", {
              page_index: pageIndex,
              shape_index: h.shape_index,
              font_color: colorChoice.hex
            });
          }
        }
        summaries.push(`\u4FEE\u6539\u9009\u4E2D\u6587\u672C\u989C\u8272\u4E3A ${colorChoice.label}`);
      } else if (nonChartHits.length > 0) {
        await invoke("slide_set_shape_properties", {
          page_index: pageIndex,
          shape_indices: nonChartHits.map((h) => h.shape_index),
          ...isBorder ? { border_color: colorChoice.hex, border_width: 2 } : { fill_color: colorChoice.hex }
        });
        summaries.push(
          `\u4FEE\u6539 ${nonChartHits.length} \u4E2A\u5143\u7D20${isBorder ? "\u8FB9\u6846" : "\u586B\u5145"}\u989C\u8272\u4E3A ${colorChoice.label}`
        );
      }
    }
    const replacement = extractReplacementText(instruction);
    if (replacement && textHits.length > 0) {
      const target = textHits[0];
      await invoke("slide_set_text", {
        page_index: pageIndex,
        shape_index: target.shape_index,
        content: replacement
      });
      summaries.push(`\u66F4\u65B0 ${target.shape_id} \u6587\u672C\u4E3A\u300C${replacement}\u300D`);
    }
    if (summaries.length === 0 && hits.length > 0) {
      const primary = hits[0];
      if (primary.type === "chart") {
        await invoke("slide_update_chart_series_style", {
          page_index: pageIndex,
          shape_index: primary.shape_index,
          series_index: 0,
          color: "38E8D4"
        });
        summaries.push(`\u5DF2\u4F18\u5316\u9AD8\u4EAE\u56FE\u8868 ${primary.shape_id} \u4E3B\u7CFB\u5217\u914D\u8272`);
      } else if (primary.type === "text") {
        await invoke("slide_set_text_property", {
          page_index: pageIndex,
          shape_index: primary.shape_index,
          bold: true,
          font_color: "38E8D4"
        });
        summaries.push(`\u5DF2\u9AD8\u4EAE\u5F3A\u8C03\u9009\u4E2D\u6587\u672C ${primary.shape_id}`);
      } else {
        await invoke("slide_set_shape_properties", {
          page_index: pageIndex,
          shape_index: primary.shape_index,
          border_color: "38E8D4",
          border_width: 2
        });
        summaries.push(`\u5DF2\u9AD8\u4EAE\u9009\u4E2D\u5BB9\u5668 ${primary.shape_id} \u8FB9\u6846`);
      }
    }
  }
  const latestEdits = engine.listRecentAiEdits(1);
  return {
    success: true,
    version: engine.getDeckRef().version,
    edit_id: latestEdits[0]?.edit_id,
    summary: summaries.join("\uFF1B") || "\u5DF2\u5B8C\u6210 AI \u7CBE\u51C6\u4FEE\u6539",
    tool_calls: toolCalls,
    page_index: pageIndex,
    affected_shape_ids: affectedIds,
    deck: engine.getDeck()
  };
}

// src/server/index.ts
var name = "dsh-plugin-ppt-studio";
var inject = ["tools"];
function apply(ctx, config) {
  const registry = config?.registry ?? new DeckRegistry({
    requireDesignMd: config?.requireDesignMd,
    loadSampleDeck: config?.loadSampleDeck === true
  });
  const tools = createSlideTools(registry, {
    requireDesignMd: config?.requireDesignMd
  });
  const toolsMap = /* @__PURE__ */ new Map();
  const disposers = [];
  for (const tool of tools) {
    toolsMap.set(tool.name, tool);
    const dispose = ctx.tools.register(tool);
    if (typeof dispose === "function") {
      disposers.push(dispose);
    }
  }
  const disposeRoutes = registerPptStudioRoutes(ctx, registry, toolsMap, {
    allowedDirectories: config?.allowedDirectories
  });
  disposers.push(disposeRoutes);
  ctx.logger?.info?.(
    `[dsh-plugin-ppt-studio] Registered ${tools.length} slide_* tools`
  );
  return () => {
    for (let i = disposers.length - 1; i >= 0; i--) {
      disposers[i]();
    }
  };
}
export {
  DEFAULT_TOOL_OUTPUT_SCHEMA,
  DeckRegistry,
  PPT_STUDIO_API_PREFIX,
  apply,
  createSlideTools,
  defaultDeckRegistry,
  defineTool,
  executeLocalAiEdit,
  inject,
  name,
  normalizeJsonSchemaNode,
  normalizeToolParametersSchema,
  registerPptStudioRoutes
};
