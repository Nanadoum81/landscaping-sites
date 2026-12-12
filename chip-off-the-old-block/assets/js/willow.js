/* Willow — web-call widget. Voice only, no phone number. */
(function () {
  "use strict";


  var BASE = document.documentElement.getAttribute("data-base") || "";

  var GREETING = "Hi, thanks for calling Chip Off The Old Block, this is Willow — how can I help you today?";

  var markup =
    '<button class="willow-toggle" id="willow-toggle" type="button" aria-expanded="false" aria-controls="willow-panel">' +
      '<span class="dot" aria-hidden="true"></span> Talk to Willow' +
    "</button>" +
    '<section class="willow" id="willow-panel" aria-label="Call Willow, the Chips Tree Service receptionist">' +
      '<div class="willow-head">' +
        '<img src="' + BASE + 'assets/img/crew-team.jpg" alt="The Chip Off The Old Block crew in Phoenix" width="1100" height="733" loading="lazy">' +
        '<button class="willow-close" id="willow-close" type="button" aria-label="Close">✕</button>' +
        '<div class="willow-identity">' +
          '<span class="willow-avatar" aria-hidden="true">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 3a3 3 0 0 1 3 3v4a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3Z"/><path d="M5 10a7 7 0 0 0 14 0M12 17v4M8 21h8"/></svg>' +
          "</span>" +
          "<div><strong>Willow</strong><span>AI receptionist · voice</span></div>" +
        "</div>" +
      "</div>" +
      '<div class="willow-body">' +
        '<p class="willow-bubble">“' + GREETING + '”<em>Voice only. No phone number needed.</em></p>' +
        '<button class="willow-call" id="willow-call" type="button">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3Z"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>' +
          "Tap to talk" +
        "</button>" +
        '<p class="willow-status" id="willow-status" role="status" aria-live="polite"></p>' +
        '<p class="willow-heard" id="willow-heard" aria-live="polite"></p>' +
        '<div class="willow-links">' +
          '<a href="' + BASE + 'contact/index.html">Book an estimate</a>' +
          '<a href="' + BASE + 'reviews/index.html">Read reviews</a>' +
        "</div>" +
      "</div>" +
    "</section>";

  var host = document.createElement("div");
  host.innerHTML = markup;
  document.body.appendChild(host);

  var panel = document.getElementById("willow-panel");
  var toggle = document.getElementById("willow-toggle");
  var closeBtn = document.getElementById("willow-close");
  var callBtn = document.getElementById("willow-call");
  var statusEl = document.getElementById("willow-status");
  var heardEl = document.getElementById("willow-heard");

  var MIC_ICON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3Z"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';

  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  var synth = window.speechSynthesis;
  var rec = null;
  var call = { active: false, step: "idle", service: "", address: "", emergency: false };

  function openPanel() {
    panel.classList.add("open");
    toggle.setAttribute("aria-expanded", "true");
    toggle.style.display = "none";
    callBtn.focus();
  }
  function closePanel() {
    panel.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.style.display = "";
    endCall();
    toggle.focus();
  }

  toggle.addEventListener("click", openPanel);
  closeBtn.addEventListener("click", closePanel);
  document.querySelectorAll("[data-willow-open]").forEach(function (btn) {
    btn.addEventListener("click", openPanel);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && panel.classList.contains("open")) closePanel();
  });

  function say(text, next) {
    statusEl.textContent = "Willow: " + text;
    if (!call.active) { if (next) next(); return; }
    if (!synth) { if (next) next(); return; }

    var done = false;
    function go() {
      if (done) return;
      done = true;
      if (call.active && next) next();
    }
    try {
      synth.cancel();
      var utter = new SpeechSynthesisUtterance(text);
      utter.lang = "en-US";
      utter.rate = 1;
      utter.pitch = 1.02;
      utter.onend = go;
      utter.onerror = go;
      synth.speak(utter);
      setTimeout(go, 1500 + text.length * 95);
    } catch (err) {
      go();
    }
  }

  function listen() {
    if (!call.active) return;
    if (!SR) {
      say("I cannot hear voice in this browser. Send the estimate form and the crew will call you back.");
      return;
    }
    try {
      if (rec) { try { rec.abort(); } catch (e) {} }
      rec = new SR();
      rec.lang = "en-US";
      rec.interimResults = false;
      rec.maxAlternatives = 1;
      rec.continuous = false;
      rec.onresult = function (event) {
        var transcript = event.results[0][0].transcript || "";
        heardEl.textContent = "You: " + transcript;
        handle(transcript);
      };
      rec.onerror = function (event) {
        if (!call.active) return;
        if (event.error === "not-allowed" || event.error === "service-not-allowed") {
          statusEl.textContent = "The microphone is blocked. Allow it in your browser, or send the estimate form.";
        } else if (event.error === "no-speech") {
          listen();
        }
      };
      rec.start();
      statusEl.textContent = "Listening… speak now.";
    } catch (err) {
      say("I cannot hear voice in this browser. Send the estimate form and the crew will call you back.");
    }
  }

  function matchService(text) {
    if (/(stump|grind)/.test(text)) return "Stump removal";
    if (/(trim|prune|palm|cut back|shape)/.test(text)) return "Tree trimming";
    if (/(shrub|hedge|bush)/.test(text)) return "Trees and shrubs — trim or remove";
    if (/(remove|removal|take down|taking down|cut down|dead tree)/.test(text)) return "Tree removal";
    return "";
  }

  function handle(text) {
    var said = text.toLowerCase();

    if (/(how much|price|prices|pricing|cost|charge|fee|quote)/.test(said)) {
      say("I cannot give prices. The visit and the estimate are free, and the crew gives the estimate in person. What do you need done — removal, trimming, stumps, or shrubs?", listen);
      return;
    }

    if (call.step === "ask_address" || call.step === "emergency_address") {
      call.address = text.trim();
      finish();
      return;
    }

    if (/(emergency|storm|tree down|fell on|fallen|on the roof|split|cracked|leaning|hanging|blocking)/.test(said)) {
      call.emergency = true;
      call.step = "emergency_address";
      say("That sounds like an emergency. I am flagging it for the crew right now. What is the address or cross streets?", listen);
      return;
    }

    var service = matchService(said);
    if (service) {
      call.service = service;
      call.step = "ask_address";
      say("Got it, " + service.toLowerCase() + ". What is the address or area?", listen);
      return;
    }

    if (call.step === "ask_service") {
      call.step = "ask_address";
      say("No problem. What is the address or area for the free estimate?", listen);
      return;
    }

    call.step = "ask_service";
    say("I can set up a free estimate. Do you need a removal, trimming, stumps, or work on trees and shrubs?", listen);
  }

  function finish() {
    var notes = document.getElementById("notes");
    var select = document.getElementById("service");
    var serviceValue = call.emergency ? "Emergency or storm damage" : (call.service || "");

    if (select && serviceValue) {
      select.value = serviceValue;
      select.dispatchEvent(new Event("change", { bubbles: true }));
    }
    if (notes) {
      var line = "Willow call" + (call.address ? " — " + call.address : "") + "." + (call.emergency ? " Emergency." : "");
      notes.value = notes.value ? notes.value + "\n" + line : line;
    }

    var closing = call.emergency
      ? "I have flagged this as an emergency at " + call.address + ". The crew will call you back. Send the form as well so the details are written down."
      : "Thank you. I have started a request for " + (call.service ? call.service.toLowerCase() : "tree work") + (call.address ? " at " + call.address : "") + ". Pick a day and time on the estimate form and send it, and the crew will call to confirm.";

    call.step = "done";
    say(closing, function () {
      call.active = false;
      resetButton();
      var formLink = panel.querySelector('.willow-links a[href$="contact/index.html"]');
      if (formLink) formLink.textContent = "Open the estimate form";
    });
  }

  function resetButton() {
    callBtn.classList.remove("live");
    callBtn.innerHTML = MIC_ICON + "Tap to talk";
    if (rec) { try { rec.abort(); } catch (e) {} rec = null; }
  }

  function endCall() {
    call.active = false;
    call.step = "idle";
    if (rec) { try { rec.abort(); } catch (e) {} rec = null; }
    if (synth) { try { synth.cancel(); } catch (e) {} }
    resetButton();
  }

  callBtn.addEventListener("click", function () {
    if (call.active) {
      endCall();
      statusEl.textContent = "Call ended.";
      return;
    }

    call = { active: true, step: "idle", service: "", address: "", emergency: false };
    heardEl.textContent = "";
    callBtn.classList.add("live");
    callBtn.innerHTML = "■ End call";
    statusEl.textContent = "";

    say(GREETING, function () {
      if (!call.active) return;
      if (!SR) {
        say("I cannot hear voice in this browser. Send the estimate form and the crew will call you back.", function () {
          call.active = false;
          resetButton();
        });
        return;
      }
      listen();
    });
  });
})();
