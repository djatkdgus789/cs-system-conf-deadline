// Deadline timeline at the top of the page: one row per category, one dot
// per open deadline, on a time axis that starts today. A filled dot is a
// deadline from a published CFP; a hollow dot is an expected (estimated) one.
// It shows the conferences the list below shows, so the subject filter and
// the "Show expected deadlines" box apply to it too. Hovering or focusing a
// dot names it; clicking one scrolls to its entry. The list itself is the
// table view: every date the timeline draws is written out there.
//
// TIMELINE (the data) and sub2name come from index.html.

var TL = {
  laneHeight: 50,     // dot line in the middle, a label slot above and below
  top: 26,            // room for the month labels
  bottom: 6,
  labelWidth: 118,    // category chip, name and count
  right: 14,
  dotR: 5,
  months: 6,          // default range; 3 / 6 / 12 are offered
  svgNS: "http://www.w3.org/2000/svg"
};

function tlEl(tag, attrs, parent) {
  var el = document.createElementNS(TL.svgNS, tag);
  for (var k in attrs) el.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(el);
  return el;
}

function tlShowTip(anchor, d) {
  var tip = accTooltip();
  tip.textContent = "";
  var head = document.createElement("div");
  head.className = "acc-tip-year";
  head.textContent = d.title + " " + d.year + (d.expected ? " (Expected)" : "");
  tip.appendChild(head);
  var row = document.createElement("div");
  row.className = "acc-tip-row";
  var val = document.createElement("strong");
  val.textContent = d.when.format("ddd, MMM D, YYYY");
  var lab = document.createElement("span");
  lab.className = "acc-tip-label";
  var days = Math.ceil(d.when.diff(moment(), "hours") / 24);
  lab.textContent = " · " + (days <= 0 ? "today" : days + (days === 1 ? " day left" : " days left"));
  row.appendChild(val); row.appendChild(lab);
  tip.appendChild(row);
  if (d.expected) {
    var note = document.createElement("div");
    note.className = "acc-tip-label";
    note.textContent = "Estimated from last year's deadline; no CFP yet";
    tip.appendChild(note);
  }
  tip.style.display = "block";
  var r = anchor.getBoundingClientRect();
  var left = window.scrollX + r.left + r.width / 2 - tip.offsetWidth / 2;
  left = Math.max(window.scrollX + 4, Math.min(left, window.scrollX + document.documentElement.clientWidth - tip.offsetWidth - 4));
  tip.style.left = left + "px";
  tip.style.top = (window.scrollY + r.top - tip.offsetHeight - 8) + "px";
}

function tlJump(id) {
  var el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "center" });
  el.classList.add("tl-flash");
  setTimeout(function () { el.classList.remove("tl-flash"); }, 1600);
}

function drawTimeline() {
  var holder = document.getElementById("timeline-chart");
  if (!holder) return;
  holder.textContent = "";
  accHideTip();

  var now = moment();
  var end = moment().add(TL.months, "months");

  // What the list below shows right now: entries still on the page (closed
  // ones are removed) and not hidden by the subject filter or the toggle.
  var items = [];
  TIMELINE.forEach(function (d) {
    var el = document.getElementById(d.id);
    if (!el || el.offsetParent === null) return;
    var when = moment.tz(d.deadline, d.timezone);
    if (when.isBefore(now) || when.isAfter(end)) return;
    items.push({ id: d.id, title: d.title, year: d.year, sub: d.sub, expected: d.expected, when: when });
  });

  // One lane per category, in the order of the filter menu.
  var lanes = [];
  TIMELINE_SUBS.forEach(function (s) {
    var rows = items.filter(function (d) { return d.sub === s; });
    if (rows.length) lanes.push({ sub: s, rows: rows.sort(function (a, b) { return a.when - b.when; }) });
  });

  var caption = document.getElementById("timeline-caption");
  if (!items.length) {
    var none = document.createElement("div");
    none.className = "acc-empty";
    none.textContent = "No deadlines in the next " + TL.months + " months for this selection.";
    holder.appendChild(none);
    if (caption) caption.textContent = "";
    return;
  }

  var width = Math.max(300, holder.clientWidth || 600);
  var narrow = width < 520;
  var labelW = narrow ? 96 : TL.labelWidth;
  var plotX0 = labelW, plotX1 = width - TL.right;
  var height = TL.top + lanes.length * TL.laneHeight + TL.bottom;
  var span = end.valueOf() - now.valueOf();
  var x = function (m) { return plotX0 + (m.valueOf() - now.valueOf()) / span * (plotX1 - plotX0); };

  var next = items.filter(function (d) { return !d.expected; }).sort(function (a, b) { return a.when - b.when; })[0];
  var svg = tlEl("svg", {
    width: width, height: height, viewBox: "0 0 " + width + " " + height, "class": "tl-svg", role: "img",
    "aria-label": items.length + " deadlines in the next " + TL.months + " months" +
      (next ? "; next: " + next.title + " " + next.year + " on " + next.when.format("MMM D") : "")
  }, holder);

  // Today: the axis starts here.
  tlEl("line", { x1: plotX0, x2: plotX0, y1: TL.top - 6, y2: height - TL.bottom, "class": "acc-baseline" }, svg);
  var today = tlEl("text", { x: plotX0, y: TL.top - 11, "text-anchor": "start", "class": "acc-tick tl-today" }, svg);
  today.textContent = "Today";
  var labelEnd = plotX0 + today.getComputedTextLength();

  // Month gridlines and labels: hairlines at the first of each month. A
  // month label that would run into "Today" or the previous label is skipped.
  var m = moment(now).startOf("month").add(1, "month");
  var every = TL.months > 6 ? 2 : 1;
  var k = 0;
  while (m.isBefore(end)) {
    var gx = x(m);
    tlEl("line", { x1: gx, x2: gx, y1: TL.top - 6, y2: height - TL.bottom, "class": "acc-grid" }, svg);
    if (k % every === 0) {
      var t = tlEl("text", { x: gx, y: TL.top - 11, "text-anchor": "middle", "class": "acc-tick" }, svg);
      t.textContent = m.month() === 0 ? m.format("MMM 'YY") : m.format("MMM");
      var w = t.getComputedTextLength();
      if (gx - w / 2 < labelEnd + 6 || gx + w / 2 > plotX1 + 4) svg.removeChild(t);
      else labelEnd = gx + w / 2;
    }
    m.add(1, "month"); k++;
  }

  lanes.forEach(function (lane, li) {
    var y0 = TL.top + li * TL.laneHeight;
    var cy = y0 + TL.laneHeight / 2;
    // Alternate row bands keep each category's row distinct at a glance.
    if (li % 2 === 0) tlEl("rect", { x: 0, y: y0, width: plotX1, height: TL.laneHeight, "class": "tl-band" }, svg);
    // Row header: the category's tag color as a chip, its name, its count.
    tlEl("rect", { x: 0, y: cy - 6, width: 4, height: 12, rx: 1, fill: TIMELINE_COLORS[lane.sub] || "#898781" }, svg);
    var name = tlEl("text", { x: 9, y: cy + 4, "class": "tl-lane" }, svg);
    name.textContent = (typeof sub2name !== "undefined" && sub2name[lane.sub]) || lane.sub;
    var count = tlEl("tspan", { "class": "tl-count", dx: 5 }, name);
    count.textContent = lane.rows.length;

    // Dots on (nearly) the same day step up and down so both stay visible.
    var offsets = [0, -7, 7];
    var lastX = [-1e9, -1e9, -1e9];
    var placed = [];
    lane.rows.forEach(function (d) {
      var dx = x(d.when), level = 0;
      while (level < offsets.length && dx - lastX[level] < 2 * TL.dotR + 3) level++;
      if (level === offsets.length) level = 0;
      lastX[level] = dx;
      placed.push({ d: d, x: dx, y: cy + offsets[level] });
    });

    // Direct labels for deadlines with a published CFP, one per series:
    // try the slot above the dots, then below; a label that fits neither is
    // left to the tooltip (and to the list below). Narrow screens label only
    // each row's soonest deadline.
    var slots = [{ y: cy - 13, end: -1e9 }, { y: cy + 21, end: -1e9 }];
    var seen = {};
    placed.forEach(function (p) {
      if (p.d.expected) return;
      var series = p.d.title.split(" (")[0];
      if (seen[series] || (narrow && Object.keys(seen).length)) return;
      var text = series + " " + p.d.when.format("M/D");
      for (var si = 0; si < slots.length; si++) {
        var lab = tlEl("text", { x: p.x, y: slots[si].y, "text-anchor": "middle", "class": "tl-label" }, svg);
        lab.textContent = text;
        var w = lab.getComputedTextLength();
        var lx = Math.max(plotX0 + 2, Math.min(p.x - w / 2, plotX1 - w));
        if (lx > slots[si].end + 6) {
          lab.setAttribute("x", lx); lab.setAttribute("text-anchor", "start");
          slots[si].end = lx + w;
          seen[series] = true;
          break;
        }
        svg.removeChild(lab);
      }
    });

    var dots = placed.map(function (p) {
      var c = tlEl("circle", { cx: p.x, cy: p.y, r: TL.dotR, "class": p.d.expected ? "tl-dot tl-expected" : "tl-dot" }, svg);
      return { p: p, c: c };
    });

    // Pointer: one hit layer per row picks the nearest dot, so dense
    // stretches never hide a dot behind its neighbour's hit area.
    var layer = tlEl("rect", { x: plotX0 - 12, y: y0, width: plotX1 - plotX0 + 24, height: TL.laneHeight, "class": "acc-hit tl-hit" }, svg);
    var active = null;
    var nearest = function (e) {
      var pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
      var loc = pt.matrixTransform(svg.getScreenCTM().inverse());
      var best = null, bestD = 1e9;
      dots.forEach(function (o) {
        var dd = Math.abs(o.p.x - loc.x) + 0.3 * Math.abs(o.p.y - loc.y);
        if (dd < bestD) { bestD = dd; best = o; }
      });
      return bestD <= 24 ? best : null;
    };
    var activate = function (o) {
      if (active === o) return;
      if (active) active.c.classList.remove("tl-active");
      active = o;
      if (o) { o.c.classList.add("tl-active"); tlShowTip(o.c, o.p.d); } else accHideTip();
      layer.style.cursor = o ? "pointer" : "default";
    };
    layer.addEventListener("pointermove", function (e) { activate(nearest(e)); });
    layer.addEventListener("pointerleave", function () { activate(null); });
    layer.addEventListener("click", function (e) { var o = nearest(e); if (o) tlJump(o.p.d.id); });

    // Keyboard: every dot is a focus stop (not a pointer target).
    dots.forEach(function (o) {
      var f = tlEl("rect", {
        x: o.p.x - 8, y: o.p.y - 8, width: 16, height: 16, "class": "tl-focus", tabindex: 0, role: "button",
        "aria-label": o.p.d.title + " " + o.p.d.year + (o.p.d.expected ? " (expected)" : "") + ", " + o.p.d.when.format("MMM D, YYYY")
      }, svg);
      f.addEventListener("focus", function () { o.c.classList.add("tl-active"); tlShowTip(o.c, o.p.d); });
      f.addEventListener("blur", function () { o.c.classList.remove("tl-active"); accHideTip(); });
      f.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tlJump(o.p.d.id); }
      });
    });
  });

  if (caption) {
    var real = items.filter(function (d) { return !d.expected; }).length;
    caption.textContent = real + " deadline" + (real === 1 ? "" : "s") + " with a published CFP" +
      (items.length > real ? " and " + (items.length - real) + " expected" : "") +
      " in the next " + TL.months + " months.";
  }
}

function setupTimeline() {
  try {
    var saved = store.get("{{site.domain}}-timeline-months");
    if (saved === 3 || saved === 6 || saved === 12) TL.months = saved;
  } catch (err) {}
  $(".tl-range button").each(function () {
    var mo = parseInt($(this).data("months"), 10);
    $(this).toggleClass("active", mo === TL.months).attr("aria-pressed", mo === TL.months);
  }).on("click", function () {
    TL.months = parseInt($(this).data("months"), 10);
    try { store.set("{{site.domain}}-timeline-months", TL.months); } catch (err) {}
    $(".tl-range button").each(function () {
      var mo = parseInt($(this).data("months"), 10);
      $(this).toggleClass("active", mo === TL.months).attr("aria-pressed", mo === TL.months);
    });
    drawTimeline();
  });

  // Redraw whenever the list below changes what it shows.
  if (typeof update_filtering === "function") {
    var original = update_filtering;
    update_filtering = function (data) { original(data); drawTimeline(); };
  }
  $("#show-expected").on("change", function () { setTimeout(drawTimeline, 0); });
  drawTimeline();
}
