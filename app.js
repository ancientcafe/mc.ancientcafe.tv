(function () {
  "use strict";

  var SERVER_ADDRESS = "mc.ancientcafe.tv";
  var STATUS_API = "https://api.mcstatus.io/v2/status/java/" + SERVER_ADDRESS;

  // ── copy server address ─────────────────────────────
  var copyBtn = document.getElementById("copy-address");
  var addressEl = document.getElementById("server-address");
  if (copyBtn && addressEl) {
    copyBtn.addEventListener("click", function () {
      var text = addressEl.textContent.trim() || SERVER_ADDRESS;
      function done() {
        copyBtn.textContent = "copied";
        copyBtn.classList.add("copied");
        setTimeout(function () {
          copyBtn.textContent = "copy";
          copyBtn.classList.remove("copied");
        }, 1800);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(function () { fallbackCopy(text, done); });
      } else {
        fallbackCopy(text, done);
      }
    });
  }
  function fallbackCopy(text, done) {
    try {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      done();
    } catch (e) {
      window.prompt("Server address:", text);
    }
  }

  // ── live server status ──────────────────────────────
  var row = document.getElementById("status-row");
  var statusText = document.getElementById("status-text");
  var factPlayers = document.getElementById("fact-players");
  var factVersion = document.getElementById("fact-version");

  function setStatus(kind, text) {
    if (!row) return;
    row.classList.remove("online", "offline", "unknown");
    row.classList.add(kind);
    if (statusText) statusText.textContent = text;
  }

  function refreshStatus() {
    if (!window.fetch) {
      setStatus("unknown", "live status unavailable — try the address anyway");
      return;
    }
    fetch(STATUS_API, { headers: { Accept: "application/json" } })
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .then(function (data) {
        if (data && data.online) {
          var players = data.players || {};
          var online = typeof players.online === "number" ? players.online : 0;
          var max = typeof players.max === "number" ? players.max : 10;
          var who = (players.list || []).map(function (p) { return p.name_clean || p.name_raw; }).filter(Boolean);
          var text = online === 0
            ? "online · nobody in the cafe right now"
            : "online · " + online + "/" + max + (who.length ? " — " + who.join(", ") : "");
          setStatus("online", text);
          if (factPlayers) factPlayers.textContent = online + " / " + max;
          var version = data.version && (data.version.name_clean || data.version.name_raw);
          if (factVersion && version) factVersion.textContent = version + " · fabric";
        } else {
          setStatus("offline", "server's asleep right now — back soon");
          if (factPlayers) factPlayers.textContent = "0 / 10";
        }
      })
      .catch(function () {
        setStatus("unknown", "couldn't reach the status checker — the server may still be up");
      });
  }
  refreshStatus();
  setInterval(refreshStatus, 60000);

  // ── invite form: post-submit banner ─────────────────
  var form = document.getElementById("invite-form");
  var banner = document.getElementById("sent-banner");
  var submitBtn = document.getElementById("invite-submit");
  var sendAnother = document.getElementById("send-another");

  var params = new URLSearchParams(window.location.search);
  if (params.get("sent") === "1" && banner) {
    banner.hidden = false;
    if (form) form.hidden = true;
    var inviteSection = document.getElementById("invite");
    if (inviteSection) {
      var y = inviteSection.getBoundingClientRect().top + window.pageYOffset - 88;
      window.scrollTo({ top: y, behavior: "instant" });
    }
  }

  if (sendAnother) {
    sendAnother.addEventListener("click", function () {
      if (banner) banner.hidden = true;
      if (form) {
        form.hidden = false;
        form.reset();
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = "request an invite";
        }
        var first = document.getElementById("ff-username");
        if (first) first.focus();
      }
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, "", window.location.pathname + "#invite");
      }
    });
  }

  if (form && submitBtn) {
    form.addEventListener("submit", function () {
      // native validation has passed by the time submit fires
      submitBtn.disabled = true;
      submitBtn.textContent = "sending…";
    });
  }
})();
