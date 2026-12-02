// src/core/constants.ts
var SLIDE_CANVAS_WIDTH_PT = 960;
var SLIDE_CANVAS_HEIGHT_PT = 540;
var SLIDE_CANVAS_WIDTH_PX = 1280;
var SLIDE_CANVAS_HEIGHT_PX = 720;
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
var ZONE_TITLE_MAX_Y_PX = 120;
var ZONE_CONTENT_MAX_Y_PX = 660;
var SAFE_MARGIN_HORIZONTAL_PX = 60;
var ZONE_TITLE_MAX_Y_PT = 90;
var ZONE_CONTENT_MAX_Y_PT = 495;
var SAFE_MARGIN_HORIZONTAL_PT = 45;
var OFFICE_WINDOW_DEFAULT_WIDTH = 1440;
var OFFICE_WINDOW_DEFAULT_HEIGHT = 900;
var RIBBON_TABS = [
  "\u5F00\u59CB",
  "\u63D2\u5165",
  "\u7F8E\u5316",
  "\u5207\u6362",
  "\u52A8\u753B",
  "\u653E\u6620",
  "\u89C6\u56FE"
];
var DEFAULT_CANVAS_ZOOM_PERCENT = 39;
var SELECTION_EVENT_CHANGED = "docs:selectionChanged";
var SELECTION_EVENT_SEND = "docs:selectionSend";
var SELECTION_URI_SCHEME = "tdoc-selection://";
var SELECTION_MENTION_TYPE = "tencentDocsSelection";
var SELECTION_DEFAULT_SEQUENCE_EPOCH = "__legacy_epoch__";
var SELECTION_WAKEUP_MAX_RETRIES = 20;
var SELECTION_WAKEUP_RETRY_INTERVAL_MS = 100;
var SELECTION_SENT_DEDUP_CACHE_MAX = 100;
var SELECTION_INDEX_BASE = 0;
var ZORDER_BRING_TO_FRONT_OP = 0;
var ZORDER_SEND_TO_BACK_OP = 1;
var ZORDER_BRING_FORWARD_OP = 2;
var ZORDER_SEND_BACKWARD_OP = 3;
var FREE_MARQUEE_MIN_DRAG_PT = 6;
var SNAP_GUIDE_THRESHOLD_PT = 5;
var SUPPORTED_SLIDE_EXTENSIONS = [
  ".pptx",
  ".ppt",
  ".pps",
  ".pot",
  ".pptm",
  ".ppsx",
  ".ppsm",
  ".potx",
  ".potm"
];
var SLIDE_EXTENSION_REGEX = /\.(pptx|ppt|pps|pot|pptm|ppsx|ppsm|potx|potm)($|\?)/i;
var HOST_THEME_CHANGED_EVENT = "workbuddy:themeChanged";
var HOST_LOCALE_CHANGED_EVENT = "workbuddy:localeChanged";
var ENGINE_DEFAULT_PORT = 39099;
var ENGINE_PORT_SCAN_LIMIT = 100;
var ENGINE_START_RETRY_LIMIT = 5;
var ENGINE_HEALTH_POLL_INTERVAL_MS = 100;
var ENGINE_HEALTH_TIMEOUT_MS = 6e4;
var ENGINE_LOCALAPI_TIMEOUT_MS = 1e4;
var SUPERVISOR_START_HANDSHAKE = '{"command":"start"}';
var SUPERVISOR_TERMINATE_WAIT_MS = 5e3;
var SUPERVISOR_JOB_DRAIN_TIMEOUT_MS = 1e3;
var SUPERVISOR_JOB_DRAIN_POLL_MS = 10;
var JOB_OBJECT_LIMIT_FLAGS = 9216;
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
var PPT_QUICK_ACTIONS = [
  { id: "summarize", label: "\u603B\u7ED3\u63D0\u70BC", prompt: "\u8BF7\u603B\u7ED3\u63D0\u70BC\u5F53\u524D\u5E7B\u706F\u7247\u7684\u6838\u5FC3\u89C2\u70B9\u4E0E\u5173\u952E\u6570\u636E\u7ED3\u8BBA\u3002" },
  { id: "speech", label: "\u751F\u6210\u6F14\u8BB2\u7A3F", prompt: "\u8BF7\u4E3A\u5F53\u524D\u5E7B\u706F\u7247\u751F\u6210\u4E00\u6BB5\u81EA\u7136\u6D41\u7545\u3001\u7EA6 120 \u5B57\u7684\u6F14\u8BB2\u8005\u5907\u6CE8\u53E3\u64AD\u7A3F\u3002" },
  { id: "polish", label: "\u6DA6\u8272\u4F18\u5316", prompt: "\u8BF7\u6DA6\u8272\u5F53\u524D\u9009\u4E2D\u533A\u57DF\u7684\u6587\u6848\uFF0C\u4F7F\u5176\u66F4\u4E13\u4E1A\u3001\u7CBE\u70BC\u4E14\u6709\u6570\u636E\u8BF4\u670D\u529B\u3002" },
  { id: "structure", label: "\u4F18\u5316\u7ED3\u6784", prompt: "\u8BF7\u5206\u6790\u5F53\u524D\u9875\u9762\u7684\u4FE1\u606F\u5C42\u7EA7\u4E0E\u6392\u7248\u7ED3\u6784\uFF0C\u5E76\u7ED9\u51FA\u6216\u76F4\u63A5\u6267\u884C\u4F18\u5316\u5EFA\u8BAE\u3002" }
];
function ptToPx(pt) {
  return pt * PT_TO_PX_RATIO;
}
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
function isValidHexColor(input) {
  if (!input) return false;
  const trimmed = input.trim();
  if (trimmed.toLowerCase() === "none") return true;
  const raw = trimmed.startsWith("#") ? trimmed.slice(1) : trimmed;
  return /^[0-9a-fA-F]{6}$/.test(raw) || /^[0-9a-fA-F]{3}$/.test(raw);
}
function toCssColor(color, alpha = 0) {
  if (!color || color.toLowerCase() === "none") return "transparent";
  const hex = normalizeColor(color);
  if (hex === "none") return "transparent";
  if (!alpha || alpha <= 0) return `#${hex}`;
  const clamped = Math.max(0, Math.min(100, alpha));
  const opacity = (100 - clamped) / 100;
  const r = parseInt(hex.slice(0, 2), 16);
  const g = parseInt(hex.slice(2, 4), 16);
  const b = parseInt(hex.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${opacity.toFixed(3)})`;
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
    const name = readStr(p, ["name"]);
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
        name,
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
        name,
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
        name: name ?? readStr(p, ["title"]) ?? "\u56FE\u8868",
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
        name: name ?? "\u8868\u683C",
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
        name: name ?? "\u77E2\u91CF\u56FE\u5F62",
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
        name: name ?? "\u56FE\u7247",
        role,
        bounds: { x, y, w, h },
        zIndex: elements.length,
        image: {
          src: readStr(p, ["src"]) ?? "",
          alt: readStr(p, ["alt"]) ?? name,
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
        name,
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
function buildWholeSlideSelectionPayload(deck, pageIndex, options) {
  return buildSelectionPayload(deck, pageIndex, {
    ...options,
    selection_mode: "whole-slide"
  });
}
function sanitizeDocumentSelectionForDraft(payload) {
  const clone = JSON.parse(JSON.stringify(payload));
  delete clone.aiPrompt;
  delete clone.sourceApi;
  return clone;
}
function toActiveDocumentSelection(event) {
  const sel = event.selection;
  const sanitized = sanitizeDocumentSelectionForDraft(sel);
  return {
    sessionId: event.sessionId,
    documentResourceUri: event.documentResourceUri,
    filePath: event.filePath,
    fileType: event.fileType,
    consumerSurface: event.consumerSurface,
    sequence: event.sequence,
    sequenceEpoch: event.sequenceEpoch || SELECTION_DEFAULT_SEQUENCE_EPOCH,
    fileId: sel.fileId,
    rangeId: sel.rangeId,
    title: sel.title,
    selectionText: sel.text,
    description: sel.description,
    timestamp: sel.timestamp,
    aiPrompt: sel.aiPrompt,
    selectionPayload: sanitized
  };
}
function getDocumentSelectionBlockKey(input) {
  if ("_meta" in input) {
    const m = input._meta;
    return `${m.documentResourceUri}
${m.rangeId}
${m.sequenceEpoch || SELECTION_DEFAULT_SEQUENCE_EPOCH}
${m.sequence}`;
  }
  if ("selection" in input) {
    return `${input.documentResourceUri}
${input.selection.rangeId}
${input.sequenceEpoch || SELECTION_DEFAULT_SEQUENCE_EPOCH}
${input.sequence}`;
  }
  return `${input.documentResourceUri}
${input.rangeId}
${input.sequenceEpoch || SELECTION_DEFAULT_SEQUENCE_EPOCH}
${input.sequence}`;
}
function createDocumentSelectionContextBlock(input, options) {
  const active = "selection" in input ? toActiveDocumentSelection(input) : input;
  return {
    type: "resource_link",
    name: active.title || active.selectionText || "\u5E7B\u706F\u7247\u9009\u533A",
    uri: `${SELECTION_URI_SCHEME}${encodeURIComponent(active.rangeId)}`,
    title: active.title,
    _meta: {
      mentionType: SELECTION_MENTION_TYPE,
      type: "document-selection",
      displayAsPhrase: true,
      displayAsContext: false,
      documentResourceUri: active.documentResourceUri,
      filePath: active.filePath,
      fileType: active.fileType,
      fileId: active.fileId,
      rangeId: active.rangeId,
      sequence: active.sequence,
      sequenceEpoch: active.sequenceEpoch || SELECTION_DEFAULT_SEQUENCE_EPOCH,
      selectionPayload: active.selectionPayload,
      ...active.aiPrompt ? { aiPrompt: active.aiPrompt } : {},
      ...options?.selectionPairId ? { selectionPairId: options.selectionPairId } : {},
      ...options?.selectionAutoPrompt !== void 0 ? { selectionAutoPrompt: options.selectionAutoPrompt } : {}
    }
  };
}
function isDocumentSelectionContextBlock(block) {
  if (!block || typeof block !== "object") return false;
  const obj = block;
  if (obj.type !== "resource_link") return false;
  const meta = obj._meta;
  return meta?.mentionType === SELECTION_MENTION_TYPE && typeof obj.uri === "string" && obj.uri.startsWith(SELECTION_URI_SCHEME);
}
function syncDocumentSelectionContextBlock(blocks, activeSelection, options) {
  const replaceDoc = options?.replaceExistingDocumentSelection ?? true;
  if (!activeSelection) {
    return blocks.filter((b) => !isDocumentSelectionContextBlock(b));
  }
  const nextBlock = createDocumentSelectionContextBlock(activeSelection, {
    selectionPairId: options?.selectionPairId,
    selectionAutoPrompt: options?.selectionAutoPrompt
  });
  const nextKey = getDocumentSelectionBlockKey(nextBlock);
  const filtered = blocks.filter((b) => {
    if (!isDocumentSelectionContextBlock(b)) return true;
    if (getDocumentSelectionBlockKey(b) === nextKey) return false;
    if (replaceDoc && b._meta.documentResourceUri === nextBlock._meta.documentResourceUri) {
      return false;
    }
    if (b._meta.rangeId === nextBlock._meta.rangeId) {
      return false;
    }
    return true;
  });
  return [...filtered, nextBlock];
}
function formatSelectionAnchor(timestamp) {
  return `@tdoc-selection#${timestamp}`;
}
function renderTencentDocsSelectionPrompt(blocksInput, userMessage) {
  const blocks = Array.isArray(blocksInput) ? blocksInput : [blocksInput];
  const validBlocks = blocks.filter(isDocumentSelectionContextBlock);
  if (validBlocks.length === 0) {
    return userMessage ?? "";
  }
  const anchors = [];
  const xmlSegments = [];
  for (const block of validBlocks) {
    const payload = sanitizeDocumentSelectionForDraft(
      block._meta.selectionPayload
    );
    anchors.push(formatSelectionAnchor(payload.timestamp));
    xmlSegments.push(
      [
        "<tencent_docs_selection>",
        `  <selection_payload format="json">${JSON.stringify(payload)}</selection_payload>`,
        "</tencent_docs_selection>"
      ].join("\n")
    );
  }
  const anchorLine = anchors.join(" ");
  const xmlBody = xmlSegments.join("\n");
  if (userMessage && userMessage.trim()) {
    const hasAnchor = userMessage.includes("@tdoc-selection#");
    const promptHeader = hasAnchor ? userMessage.trim() : `${anchorLine} ${userMessage.trim()}`;
    return `${promptHeader}

${xmlBody}`;
  }
  return `${anchorLine}
${xmlBody}`;
}
function formatSelectionReferenceText(payload, options) {
  const page = payload.page_index + 1;
  const fileName = options?.fileName || payload.title?.split("\xB7")[0]?.trim() || "\u6F14\u793A\u6587\u7A3F";
  const mode = payload.selection_mode;
  if (mode === "whole-slide") {
    const preview = (payload.elements || []).map((el) => el.text_preview).filter((t) => Boolean(t)).slice(0, 4).join(" \xB7 ");
    return preview ? `\u5F15\u7528\u300A${fileName}\u300B\u7B2C ${page} \u9875\uFF08\u6574\u9875\uFF0C\u5171 ${payload.elements.length} \u4E2A\u5143\u7D20\uFF09\uFF1A${preview}` : `\u5F15\u7528\u300A${fileName}\u300B\u7B2C ${page} \u9875\uFF08\u6574\u9875\uFF0C\u5171 ${payload.elements.length} \u4E2A\u5143\u7D20\uFF09`;
  }
  const modeLabel = selectionModeLabel(mode);
  const parts = (payload.elements || []).slice(0, 6).map((el, i) => {
    const preview = el.text_preview?.trim();
    const typeLabel = el.role || el.type || "\u5143\u7D20";
    return preview ? `${i + 1}. ${typeLabel}\u300C${preview}\u300D` : `${i + 1}. ${typeLabel}`;
  });
  const head = `\u5F15\u7528\u300A${fileName}\u300B\u7B2C ${page} \u9875 \xB7 ${modeLabel}\uFF08\u5171 ${payload.elements.length} \u4E2A\u5143\u7D20\uFF09`;
  return parts.length > 0 ? `${head}\uFF1A
${parts.join("\n")}` : head;
}
function selectionModeLabel(mode) {
  switch (mode) {
    case "free-marquee":
      return "\u6846\u9009\u533A\u57DF";
    case "multi-element":
      return "\u591A\u9009\u5143\u7D20";
    case "table-cells":
      return "\u8868\u683C\u9009\u533A";
    case "whole-slide":
      return "\u6574\u9875";
    default:
      return "\u5143\u7D20";
  }
}
function buildSelectionQuoteSummary(payload, options) {
  const page = payload.page_index + 1;
  const fileName = options?.fileName || payload.title?.split("\xB7")[0]?.trim() || "\u6F14\u793A\u6587\u7A3F";
  const body = formatSelectionReferenceText(payload, options);
  const modeLabel = selectionModeLabel(payload.selection_mode);
  if (payload.selection_mode === "whole-slide") {
    return {
      label: "PPT \u5F15\u7528",
      title: `${fileName} \xB7 \u7B2C ${page} \u9875\uFF08\u6574\u9875\uFF09`,
      detail: `${payload.elements.length} \u4E2A\u5143\u7D20`,
      body
    };
  }
  const firstPreview = (payload.elements || []).map((el) => el.text_preview?.trim()).find(Boolean) || "";
  const pLabel = (payload.elements || [])[0]?.role || (payload.elements || [])[0]?.type || "";
  const detailParts = [`${payload.elements.length} \u4E2A\u5143\u7D20`];
  if (pLabel) detailParts.unshift(pLabel);
  if (firstPreview) detailParts.push(`\u300C${firstPreview.slice(0, 18)}\u300D`);
  return {
    label: "PPT \u5F15\u7528",
    title: `${fileName} \xB7 \u7B2C ${page} \u9875 \xB7 ${modeLabel}`,
    detail: detailParts.join(" \xB7 "),
    body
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
  const pushRect = (name, x, y, w, h, fillHex, borderHex, prst = "rect") => {
    const id = allocId();
    const ln = borderHex ? `<a:ln w="9525"><a:solidFill><a:srgbClr val="${normalizeColor(borderHex)}"/></a:solidFill></a:ln>` : "";
    children.push(`<p:sp>
      <p:nvSpPr><p:cNvPr id="${id}" name="${escapeXml(name)}"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr>
      <p:spPr>
        <a:xfrm><a:off x="${ptToEmu(x)}" y="${ptToEmu(y)}"/><a:ext cx="${Math.max(12700, ptToEmu(w))}" cy="${Math.max(12700, ptToEmu(h))}"/></a:xfrm>
        <a:prstGeom prst="${prst}"><a:avLst/></a:prstGeom>
        <a:solidFill><a:srgbClr val="${normalizeColor(fillHex)}"/></a:solidFill>
        ${ln}
      </p:spPr>
      <p:txBody><a:bodyPr/><a:lstStyle/><a:p><a:endParaRPr lang="zh-CN"/></a:p></p:txBody>
    </p:sp>`);
  };
  const pushLabel = (name, x, y, w, h, text, fontSize, colorHex, align = "ctr", bold = false) => {
    const id = allocId();
    const sz = Math.round(fontSize * 100);
    children.push(`<p:sp>
      <p:nvSpPr><p:cNvPr id="${id}" name="${escapeXml(name)}"/><p:cNvSpPr txBox="1"/><p:nvPr/></p:nvSpPr>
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
async function createBlankPptxBuffer(options) {
  const deck = createEmptyDeck({
    aspect_ratio: options?.aspect_ratio ?? ASPECT_RATIO_16_9,
    title: options?.title ?? "\u7A7A\u767D\u6F14\u793A\u6587\u7A3F"
  });
  return exportDeckToPptxBuffer(deck);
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
var DEFAULT_SAMPLE_PAGE_INDEX = 5;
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

// src/core/svg-sanitizer.ts
var DANGEROUS_TAG_PAIRS = [
  "script",
  "foreignObject",
  "iframe",
  "object",
  "embed",
  "applet",
  "link",
  "meta",
  "base"
];
var DANGEROUS_SELF_CLOSING_TAGS = [
  "script",
  "foreignObject",
  "iframe",
  "object",
  "embed",
  "applet",
  "link",
  "meta",
  "base"
];
function decodeHtmlEntitiesForCheck(input) {
  return input.replace(/&#x([0-9a-f]+);?/gi, (_, hex) => {
    const code = Number.parseInt(hex, 16);
    return Number.isFinite(code) ? String.fromCodePoint(code) : "";
  }).replace(/&#([0-9]+);?/g, (_, dec) => {
    const code = Number.parseInt(dec, 10);
    return Number.isFinite(code) ? String.fromCodePoint(code) : "";
  }).replace(/&colon;/gi, ":").replace(/&tab;/gi, "	").replace(/&newline;/gi, "\n");
}
function isDangerousUrlValue(rawValue) {
  const decoded = decodeHtmlEntitiesForCheck(rawValue).replace(/[\u0000-\u0020]+/g, "").toLowerCase();
  return decoded.startsWith("javascript:") || decoded.startsWith("vbscript:") || decoded.startsWith("data:text/html") || decoded.startsWith("data:application/xhtml");
}
function sanitizeStyleText(cssText) {
  return cssText.replace(/@import\b[^;]*(;|$)/gi, "").replace(/expression\s*\([^)]*\)/gi, "").replace(/url\s*\(\s*(['"]?)\s*(?:javascript|vbscript|data:text\/html)[\s\S]*?\1\s*\)/gi, "none");
}
function sanitizeSvgMarkup(markup) {
  if (!markup || typeof markup !== "string") return "";
  let out = markup;
  for (const tag of DANGEROUS_TAG_PAIRS) {
    const pairRe = new RegExp(`<${tag}\\b[^>]*>[\\s\\S]*?<\\/${tag}\\s*>`, "gi");
    out = out.replace(pairRe, "");
  }
  for (const tag of DANGEROUS_SELF_CLOSING_TAGS) {
    const openRe = new RegExp(`<\\/?${tag}\\b[^>]*\\/?>`, "gi");
    out = out.replace(openRe, "");
  }
  out = out.replace(
    /(<style\b[^>]*>)([\s\S]*?)(<\/style\s*>)/gi,
    (_m, open, body, close) => `${open}${sanitizeStyleText(body)}${close}`
  );
  out = out.replace(
    /\s+on[a-z0-9_-]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+)/gi,
    ""
  );
  out = out.replace(
    /\s+((?:xlink:)?href|src|action|formaction)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/gi,
    (match, _attr, dq, sq, uq) => {
      const value = dq ?? sq ?? uq ?? "";
      return isDangerousUrlValue(value) ? "" : match;
    }
  );
  out = out.replace(
    /(\s+style\s*=\s*)(?:"([^"]*)"|'([^']*)')/gi,
    (_m, prefix, dq, sq) => {
      const quote = dq !== void 0 ? '"' : "'";
      const cleaned = sanitizeStyleText(dq ?? sq ?? "");
      return `${prefix}${quote}${cleaned}${quote}`;
    }
  );
  return out;
}
export {
  ASPECT_RATIO_16_9,
  ASPECT_RATIO_4_3,
  BUILTIN_ANIM_TYPES,
  BUILTIN_THEMES,
  DEFAULT_CANVAS_ZOOM_PERCENT,
  DEFAULT_FONT_FAMILY,
  DEFAULT_SAMPLE_PAGE_INDEX,
  DeckEngine,
  DesignGateError,
  EMU_PER_PT,
  ENGINE_DEFAULT_PORT,
  ENGINE_HEALTH_POLL_INTERVAL_MS,
  ENGINE_HEALTH_TIMEOUT_MS,
  ENGINE_LOCALAPI_TIMEOUT_MS,
  ENGINE_PORT_SCAN_LIMIT,
  ENGINE_START_RETRY_LIMIT,
  FREE_MARQUEE_MIN_DRAG_PT,
  HOST_LOCALE_CHANGED_EVENT,
  HOST_THEME_CHANGED_EVENT,
  JOB_OBJECT_LIMIT_FLAGS,
  MAX_AI_EDIT_HISTORY,
  OFFICE_WINDOW_DEFAULT_HEIGHT,
  OFFICE_WINDOW_DEFAULT_WIDTH,
  OOXML_STANDARD_4_3_CX_EMU,
  OOXML_STANDARD_4_3_CY_EMU,
  OOXML_WIDESCREEN_CX_EMU,
  OOXML_WIDESCREEN_CY_EMU,
  PPT_QUICK_ACTIONS,
  PT_TO_PX_RATIO,
  RIBBON_TABS,
  SAFE_MARGIN_HORIZONTAL_PT,
  SAFE_MARGIN_HORIZONTAL_PX,
  SAMPLE_DESIGN_MD,
  SELECTION_DEFAULT_SEQUENCE_EPOCH,
  SELECTION_EVENT_CHANGED,
  SELECTION_EVENT_SEND,
  SELECTION_INDEX_BASE,
  SELECTION_MENTION_TYPE,
  SELECTION_SENT_DEDUP_CACHE_MAX,
  SELECTION_URI_SCHEME,
  SELECTION_WAKEUP_MAX_RETRIES,
  SELECTION_WAKEUP_RETRY_INTERVAL_MS,
  SLIDE_4_3_HEIGHT_PT,
  SLIDE_4_3_WIDTH_PT,
  SLIDE_CANVAS_HEIGHT_PT,
  SLIDE_CANVAS_HEIGHT_PX,
  SLIDE_CANVAS_WIDTH_PT,
  SLIDE_CANVAS_WIDTH_PX,
  SLIDE_EXTENSION_REGEX,
  SNAP_GUIDE_THRESHOLD_PT,
  SUPERVISOR_JOB_DRAIN_POLL_MS,
  SUPERVISOR_JOB_DRAIN_TIMEOUT_MS,
  SUPERVISOR_START_HANDSHAKE,
  SUPERVISOR_TERMINATE_WAIT_MS,
  SUPPORTED_SLIDE_EXTENSIONS,
  ZONE_CONTENT_MAX_Y_PT,
  ZONE_CONTENT_MAX_Y_PX,
  ZONE_TITLE_MAX_Y_PT,
  ZONE_TITLE_MAX_Y_PX,
  ZORDER_BRING_FORWARD_OP,
  ZORDER_BRING_TO_FRONT_OP,
  ZORDER_SEND_BACKWARD_OP,
  ZORDER_SEND_TO_BACK_OP,
  buildIndexedElementHit,
  buildSelectionPayload,
  buildSelectionQuoteSummary,
  buildWholeSlideSelectionPayload,
  cloneDeck,
  compileJsxPage,
  computeOverlapRatio,
  computeRectIntersection,
  computeUnionBounds,
  createBlankPptxBuffer,
  createBlankSlide,
  createDocumentSelectionContextBlock,
  createEmptyDeck,
  createSampleDeck,
  emuToPt,
  exportDeckToPptxBuffer,
  formatSelectionAnchor,
  formatSelectionReferenceText,
  getDocumentSelectionBlockKey,
  importDeckFromPptxBuffer,
  isDocumentSelectionContextBlock,
  isValidHexColor,
  normalizeColor,
  normalizeRectPt,
  parseJsxMarkup,
  ptToEmu,
  ptToPx,
  pxToPt,
  querySlideRegion,
  recommendToolsForHits,
  renderTencentDocsSelectionPrompt,
  sanitizeDocumentSelectionForDraft,
  sanitizeSvgMarkup,
  syncDocumentSelectionContextBlock,
  toActiveDocumentSelection,
  toCssColor
};
