/* Gonzalez Tapia Landscaping - site scripts */
(function () {
  "use strict";

  /* ---------- mobile menu ---------- */
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  /* ---------- chat widget ---------- */
  var launcher = document.getElementById("chatLaunch");
  var panel = document.getElementById("chatPanel");
  var closeBtn = document.getElementById("chatClose");

  if (launcher && panel) {
    launcher.addEventListener("click", function () {
      var open = panel.classList.toggle("open");
      panel.setAttribute("aria-hidden", open ? "false" : "true");
      if (closeBtn) closeBtn.focus({ preventScroll: true });
    });
    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        panel.classList.remove("open");
        panel.setAttribute("aria-hidden", "true");
        launcher.focus({ preventScroll: true });
      });
    }
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && panel.classList.contains("open")) {
        panel.classList.remove("open");
        panel.setAttribute("aria-hidden", "true");
        launcher.focus({ preventScroll: true });
      }
    });

    panel.querySelectorAll(".chat-opt").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var body = panel.querySelector(".chat-body");
        if (!body) return;
        var answer = document.createElement("div");
        answer.className = "chat-msg";
        answer.textContent = btn.getAttribute("data-answer") || "";
        body.appendChild(answer);
        answer.scrollIntoView({ block: "nearest" });
      });
    });
  }

  /* ---------- estimate form ---------- */
  var form = document.getElementById("estimateForm");
  if (!form) return;

  var services = [
    "Artificial turf",
    "Rock and gravel",
    "Pavers and hardscaping",
    "Desert landscaping",
    "Tree and shrub planting",
    "Lawn care",
    "Irrigation installation and repair",
    "Yard cleanup and haul-away",
    "Not sure yet"
  ];

  var calRoot = document.getElementById("cal");
  var dateInput = document.getElementById("preferredDate");
  var timeInput = document.getElementById("preferredTime");
  var pickedBox = document.getElementById("picked");
  var monthLabel = document.getElementById("calMonth");
  var calButton = document.getElementById("calApply");
  var prevBtn = document.getElementById("calPrev");
  var nextBtn = document.getElementById("calNext");

  var today = new Date();
  today.setHours(0, 0, 0, 0);
  var earliest = new Date(today);
  earliest.setDate(earliest.getDate() + 1);
  var view = new Date(earliest.getFullYear(), earliest.getMonth(), 1);
  var selected = null;

  var MONTHS = ["January", "February", "March", "April", "May", "June", "July",
    "August", "September", "October", "November", "December"];
  var DOW = ["S", "M", "T", "W", "T", "F", "S"];

  function pad(n) { return n < 10 ? "0" + n : "" + n; }

  function iso(d) {
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  }

  function niceDate(d) {
    return d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
  }

  function sameDay(a, b) {
    return a && b && a.getFullYear() === b.getFullYear() &&
      a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  }

  function monthDiff(from, to) {
    return (to.getFullYear() - from.getFullYear()) * 12 + (to.getMonth() - from.getMonth());
  }

  function renderCalendar() {
    if (!calRoot) return;
    calRoot.innerHTML = "";
    DOW.forEach(function (d) {
      var cell = document.createElement("div");
      cell.className = "cal-dow";
      cell.textContent = d;
      calRoot.appendChild(cell);
    });
    var first = new Date(view.getFullYear(), view.getMonth(), 1);
    var startPad = first.getDay();
    var days = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
    for (var i = 0; i < startPad; i++) {
      var blank = document.createElement("div");
      blank.className = "cal-day is-empty";
      calRoot.appendChild(blank);
    }
    for (var d = 1; d <= days; d++) {
      var date = new Date(view.getFullYear(), view.getMonth(), d);
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cal-day";
      btn.textContent = d;
      btn.dataset.date = iso(date);
      if (date < earliest) {
        btn.disabled = true;
      } else {
        btn.addEventListener("click", function (ev) {
          var parts = ev.currentTarget.dataset.date.split("-");
          selected = new Date(+parts[0], +parts[1] - 1, +parts[2]);
          renderCalendar();
          updatePicked();
        });
      }
      if (sameDay(date, selected)) btn.setAttribute("aria-pressed", "true");
      calRoot.appendChild(btn);
    }
    if (monthLabel) monthLabel.textContent = MONTHS[view.getMonth()] + " " + view.getFullYear();
    if (prevBtn) prevBtn.disabled = monthDiff(earliest, view) <= 0;
    var maxView = new Date(earliest.getFullYear(), earliest.getMonth() + 3, 1);
    if (nextBtn) nextBtn.disabled = monthDiff(view, maxView) <= 0;
  }

  function updatePicked() {
    if (!pickedBox) return;
    pickedBox.innerHTML = "";
    if (selected) {
      var s = document.createElement("span");
      s.textContent = niceDate(selected);
      pickedBox.appendChild(s);
    }
    var t = timeInput ? timeInput.value : "";
    if (t) {
      var ts = document.createElement("span");
      ts.textContent = "Time: " + t;
      pickedBox.appendChild(ts);
    }
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", function () {
      view = new Date(view.getFullYear(), view.getMonth() - 1, 1);
      renderCalendar();
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", function () {
      view = new Date(view.getFullYear(), view.getMonth() + 1, 1);
      renderCalendar();
    });
  }
  if (calButton) {
    calButton.addEventListener("click", function () {
      if (selected) {
        view = new Date(selected.getFullYear(), selected.getMonth(), 1);
        renderCalendar();
      }
    });
  }

  document.querySelectorAll(".slot").forEach(function (slot) {
    slot.addEventListener("click", function () {
      document.querySelectorAll(".slot").forEach(function (s) {
        s.setAttribute("aria-pressed", "false");
      });
      slot.setAttribute("aria-pressed", "true");
      if (timeInput) timeInput.value = slot.dataset.time;
      updatePicked();
      clearError("field-time");
    });
  });

  if (timeInput) {
    timeInput.addEventListener("change", updatePicked);
  }

  renderCalendar();

  /* ---------- validation + submit ---------- */
  function clearError(id) {
    var el = document.getElementById(id);
    if (el) el.classList.remove("invalid");
  }

  function setError(id, message) {
    var el = document.getElementById(id);
    if (!el) return;
    el.classList.add("invalid");
    var err = el.querySelector(".err");
    if (err && message) err.textContent = message;
  }

  function contactLooksValid(value) {
    var v = value.trim();
    if (!v) return false;
    var email = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    var phoneish = /^[+()\d][\d\s().+-]{6,}$/;
    return email.test(v) || phoneish.test(v);
  }

  var success = document.getElementById("successPanel");
  var formCard = document.getElementById("bookerCard");

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = document.getElementById("name");
    var contact = document.getElementById("contact");
    var service = document.getElementById("service");
    var notes = document.getElementById("notes");
    var ok = true;

    ["field-name", "field-contact", "field-service", "field-date", "field-time"].forEach(clearError);

    if (!name.value.trim() || name.value.trim().length < 2) {
      setError("field-name", "Please enter your name.");
      ok = false;
    }
    if (!contactLooksValid(contact.value)) {
      setError("field-contact", "Enter an email address or a mobile number.");
      ok = false;
    }
    if (!service.value) {
      setError("field-service", "Choose the service you need.");
      ok = false;
    }
    if (!selected) {
      setError("field-date", "Pick a preferred day on the calendar.");
      ok = false;
    }
    if (!timeInput.value) {
      setError("field-time", "Pick a preferred time.");
      ok = false;
    }

    if (!ok) {
      var firstBad = form.querySelector(".field.invalid");
      if (firstBad) firstBad.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    var ref = "GT-" + String(selected.getFullYear()).slice(2) +
      pad(selected.getMonth() + 1) + pad(selected.getDate()) + "-" +
      String(Math.floor(Math.random() * 9000) + 1000);

    var request = {
      ref: ref,
      name: name.value.trim(),
      contact: contact.value.trim(),
      service: service.value,
      date: niceDate(selected),
      time: timeInput.value,
      notes: notes.value.trim()
    };

    var summary = document.getElementById("summaryList");
    if (summary) {
      summary.innerHTML = "";
      var rows = [
        ["Name", request.name],
        ["Contact", request.contact],
        ["Service", request.service],
        ["Preferred day", request.date],
        ["Preferred time", request.time],
        ["Notes", request.notes || "\u2014"]
      ];
      rows.forEach(function (row) {
        var dt = document.createElement("dt");
        dt.textContent = row[0];
        var dd = document.createElement("dd");
        dd.textContent = row[1];
        summary.appendChild(dt);
        summary.appendChild(dd);
      });
    }

    var refEl = document.getElementById("refNumber");
    if (refEl) refEl.textContent = request.ref;

    var message =
      "Estimate request " + request.ref + "\n" +
      "Name: " + request.name + "\n" +
      "Contact: " + request.contact + "\n" +
      "Service: " + request.service + "\n" +
      "Preferred day: " + request.date + "\n" +
      "Preferred time: " + request.time + "\n" +
      (request.notes ? "Notes: " + request.notes + "\n" : "") +
      "Address: Chandler, AZ area";

    var copyBtn = document.getElementById("copyRequest");
    if (copyBtn) {
      copyBtn.onclick = function () {
        var done = function () {
          copyBtn.textContent = "Copied";
          setTimeout(function () { copyBtn.textContent = "Copy request details"; }, 2200);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(message).then(done, function () { fallback(); });
        } else {
          fallback();
        }
        function fallback() {
          var ta = document.createElement("textarea");
          ta.value = message;
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand("copy"); done(); } catch (err) { copyBtn.textContent = "Select the text above"; }
          document.body.removeChild(ta);
        }
      };
    }

    if (formCard) formCard.hidden = true;
    if (success) {
      success.classList.add("show");
      success.focus({ preventScroll: true });
      success.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });

  var restart = document.getElementById("restartForm");
  if (restart) {
    restart.addEventListener("click", function () {
      form.reset();
      selected = null;
      if (timeInput) timeInput.value = "";
      document.querySelectorAll(".slot").forEach(function (s) {
        s.setAttribute("aria-pressed", "false");
      });
      updatePicked();
      renderCalendar();
      if (success) success.classList.remove("show");
      if (formCard) formCard.hidden = false;
      var first = document.getElementById("name");
      if (first) first.focus({ preventScroll: true });
    });
  }

  /* preselect a service from a query string, e.g. contact.html?service=Pavers%20and%20hardscaping */
  var params = new URLSearchParams(window.location.search);
  var pre = params.get("service");
  if (pre) {
    var select = document.getElementById("service");
    if (select) {
      services.forEach(function (s) {
        if (s.toLowerCase() === pre.toLowerCase()) select.value = s;
      });
      if (!select.value) {
        for (var i = 0; i < select.options.length; i++) {
          if (select.options[i].value.toLowerCase() === pre.toLowerCase()) {
            select.value = select.options[i].value;
            break;
          }
        }
      }
    }
  }
})();
