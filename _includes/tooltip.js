// Shared floating tooltip (#acc-tooltip), used by the acceptance chart on the
// detail page and by the deadline timeline on the front page.

function accTooltip() {
  var tip = document.getElementById("acc-tooltip");
  if (!tip) {
    tip = document.createElement("div");
    tip.id = "acc-tooltip";
    tip.setAttribute("role", "tooltip");
    document.body.appendChild(tip);
  }
  return tip;
}

function accHideTip() {
  var tip = document.getElementById("acc-tooltip");
  if (tip) tip.style.display = "none";
}
