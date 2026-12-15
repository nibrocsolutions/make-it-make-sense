(function () {
  var root = document.querySelector("[data-yard]");
  if (!root) return;

  var wages = Number(root.dataset.wages);
  var plumber = Number(root.dataset.plumber);
  var pce = Number(root.dataset.pce);
  var receipts = Number(root.dataset.receipts);
  var input = root.querySelector("#share");
  var shareOut = root.querySelector("[data-share]");
  var hole = root.querySelector("[data-hole]");
  var times = root.querySelector("[data-times]");
  var ofPce = root.querySelector("[data-of-pce]");
  var ofRec = root.querySelector("[data-of-receipts]");
  var note = root.querySelector("#yard-note");

  function money(billions) {
    if (billions >= 1000) {
      return "$" + (billions / 1000).toFixed(2) + " trillion";
    }
    return "$" + billions.toFixed(0) + " billion";
  }

  function render(share, noteText) {
    var h = wages * (share / 100);
    shareOut.textContent = share.toFixed(1) + "%";
    hole.textContent = money(h);
    times.textContent = (h / plumber).toFixed(1) + "×";
    ofPce.textContent = ((100 * h) / pce).toFixed(1) + "%";
    ofRec.textContent = ((100 * h) / receipts).toFixed(1) + "%";
    input.setAttribute("aria-valuetext", share.toFixed(1) + " percent of wages and salaries");
    if (noteText) note.textContent = noteText;
  }

  input.addEventListener("input", function () {
    root.querySelectorAll("[data-set]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", "false");
    });
    render(
      Number(input.value),
      "This share is a yardstick you set. It holds the rest of the economy fixed, so you can see the size of the hole before new jobs, lower prices, or new transfers fill any of it."
    );
  });

  root.querySelectorAll("[data-set]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      input.value = btn.getAttribute("data-set");
      root.querySelectorAll("[data-set]").forEach(function (other) {
        other.setAttribute("aria-pressed", other === btn ? "true" : "false");
      });
      render(Number(btn.getAttribute("data-set")), btn.getAttribute("data-note"));
    });
  });

  var pressed = root.querySelector("[data-set][aria-pressed='true']");
  render(
    Number(input.value),
    pressed ? pressed.getAttribute("data-note") : ""
  );
})();
