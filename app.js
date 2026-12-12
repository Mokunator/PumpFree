(function () {
  var book = document.getElementById("book");
  var panels = Array.prototype.slice.call(document.querySelectorAll(".panel"));
  var railLinks = Array.prototype.slice.call(
    document.querySelectorAll(".rail a")
  );
  var nextBtn = document.querySelector("[data-next]");
  var cfg = window.PUMPFREE || {};
  var mint = (cfg.mint || "").trim();
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var current = 0;
  var ticking = false;

  function panelById(id) {
    return document.getElementById(id);
  }

  function goTo(index, instant) {
    var i = Math.max(0, Math.min(panels.length - 1, index));
    var node = panels[i];
    if (!node) return;
    node.scrollIntoView({
      behavior: instant || reduce ? "auto" : "smooth",
      block: "start",
    });
  }

  function setCurrent(index) {
    current = index;
    panels.forEach(function (panel, i) {
      panel.classList.toggle("is-in", i === index);
    });
    railLinks.forEach(function (link, i) {
      var on = i === index;
      link.classList.toggle("is-on", on);
      if (on) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
    var id = panels[index] && panels[index].id;
    if (id && history.replaceState) {
      history.replaceState(null, "", "#" + id);
    }
  }

  function nearest() {
    var mid = book.scrollTop + book.clientHeight * 0.5;
    var best = 0;
    var dist = Infinity;
    panels.forEach(function (panel, i) {
      var top = panel.offsetTop;
      var d = Math.abs(top + panel.offsetHeight * 0.5 - mid);
      if (d < dist) {
        dist = d;
        best = i;
      }
    });
    return best;
  }

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var index = Number(entry.target.getAttribute("data-index"));
          if (!Number.isNaN(index)) setCurrent(index);
        });
      },
      { root: book, threshold: 0.55 }
    );
    panels.forEach(function (panel) {
      io.observe(panel);
    });
  }

  book.addEventListener(
    "scroll",
    function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        setCurrent(nearest());
        ticking = false;
      });
    },
    { passive: true }
  );

  railLinks.forEach(function (link, i) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      goTo(i);
    });
  });

  if (nextBtn) {
    nextBtn.addEventListener("click", function () {
      goTo(current + 1);
    });
  }

  document.addEventListener("keydown", function (event) {
    var keys = ["ArrowDown", "PageDown", " ", "ArrowUp", "PageUp", "Home", "End"];
    if (keys.indexOf(event.key) === -1) return;
    var tag = (event.target && event.target.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA") return;
    event.preventDefault();
    if (event.key === "ArrowDown" || event.key === "PageDown" || event.key === " ") {
      goTo(current + 1);
    } else if (event.key === "ArrowUp" || event.key === "PageUp") {
      goTo(current - 1);
    } else if (event.key === "Home") {
      goTo(0);
    } else {
      goTo(panels.length - 1);
    }
  });

  function renderVenues() {
    var root = document.getElementById("venues");
    var status = document.getElementById("buy-status");
    var contract = document.getElementById("contract");
    var copyBtn = document.getElementById("copy-mint");
    if (!root) return;
    var venues = cfg.venues || [];
    root.innerHTML = "";
    venues.forEach(function (venue) {
      if (mint) {
        var link = document.createElement("a");
        link.className = "venue is-live";
        link.href = venue.href(mint);
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.innerHTML =
          "<span>" +
          venue.name +
          "</span><small>Buy PumpFree</small>";
        root.appendChild(link);
      } else {
        var wait = document.createElement("div");
        wait.className = "venue is-wait";
        wait.setAttribute("aria-disabled", "true");
        wait.innerHTML =
          "<span>" +
          venue.name +
          "</span><small>Opens when the coin is live</small>";
        root.appendChild(wait);
      }
    });
    if (status) {
      status.textContent = mint
        ? "Buy on Jupiter, Axiom, or Based. Pump is closed."
        : "Trading opens when the coin is live.";
    }
    if (contract && copyBtn) {
      if (mint) {
        contract.hidden = false;
        copyBtn.textContent = mint;
        copyBtn.addEventListener("click", function () {
          if (!navigator.clipboard) return;
          navigator.clipboard.writeText(mint).then(function () {
            copyBtn.textContent = "Copied";
            setTimeout(function () {
              copyBtn.textContent = mint;
            }, 1400);
          });
        });
      } else {
        contract.hidden = true;
      }
    }
  }

  renderVenues();

  var hash = (location.hash || "").replace("#", "");
  if (hash) {
    var fromHash = panelById(hash);
    if (fromHash) {
      var idx = panels.indexOf(fromHash);
      if (idx >= 0) goTo(idx, true);
    }
  } else {
    setCurrent(0);
    panels[0].classList.add("is-in");
  }
})();
