/* Shared helpers for the guided projects, plus a tiny reward for finishing. */
(function () {
  const safe = selector => selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  function ruleText(css, selector) {
    const match = new RegExp(safe(selector) + "\\s*\\{([^}]*)\\}", "i").exec(css || "");
    return match ? match[1] : "";
  }
  function has(text, pattern) {
    return new RegExp(pattern, "i").test(text || "");
  }
  function blockCount(src, pattern) {
    return (String(src || "").match(pattern) || []).length;
  }
  function tagInner(src, tag) {
    const m = new RegExp("<" + tag + "[^>]*>([\\s\\S]*?)<\\/" + tag + ">", "i").exec(src || "");
    return m ? m[1] : "";
  }
  /* Returns the contents of @media (...max-width: Npx...) { ... }. */
  function mediaBody(css, width) {
    const src = css || "";
    const re = new RegExp("@media[^{]*max-width\\s*:\\s*" + width + "px[^{]*\\{", "i");
    const m = re.exec(src);
    if (!m) return "";
    const start = m.index + m[0].length;
    let depth = 1, i = start;
    while (i < src.length && depth > 0) {
      if (src[i] === "{") depth++;
      else if (src[i] === "}") depth--;
      i++;
    }
    return depth === 0 ? src.slice(start, i - 1) : "";
  }

  window.ZTC.projectHelpers = { ruleText, has, blockCount, tagInner, mediaBody };
})();
