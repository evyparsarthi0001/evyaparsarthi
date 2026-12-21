/* ============================================================
   E Vyapar Sarthi — site settings
   Replace the WhatsApp number below with your real number:
   country code + number, digits only (no +, spaces or dashes).
   Example: "919876543210"
   ============================================================ */
const WHATSAPP_NUMBER = "910000000000"; // [PLACEHOLDER] your WhatsApp number

function whatsappLink(message) {
  return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);
}

// WhatsApp buttons (hero and floating button)
document.querySelectorAll(".js-whatsapp").forEach(function (el) {
  el.href = whatsappLink(el.dataset.msg || "Hello E Vyapar Sarthi");
  el.target = "_blank";
  el.rel = "noopener";
});

// Mobile menu
const toggle = document.getElementById("navToggle");
const nav = document.getElementById("nav");
toggle.addEventListener("click", function () {
  const open = nav.classList.toggle("is-open");
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});
nav.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
  });
});

// "Choose plan" and "Start selling" links pre-fill the form
document.querySelectorAll("[data-plan]").forEach(function (btn) {
  btn.addEventListener("click", function () {
    document.getElementById("plan").value = btn.dataset.plan;
  });
});
document.querySelectorAll("[data-seller]").forEach(function (link) {
  link.addEventListener("click", function () {
    document.getElementById("sellerType").value = link.dataset.seller;
  });
});

// Enquiry form -> WhatsApp
const form = document.getElementById("enquiryForm");

function setError(input, message) {
  const field = input.closest(".field");
  field.classList.toggle("has-error", Boolean(message));
  field.querySelector(".error").textContent = message;
}

["name", "phone"].forEach(function (id) {
  document.getElementById(id).addEventListener("input", function (e) {
    setError(e.target, "");
  });
});

form.addEventListener("submit", function (e) {
  e.preventDefault();
  const name = form.name.value.trim();
  const phone = form.phone.value.replace(/\D/g, "");
  let ok = true;

  if (!name) {
    setError(form.name, "Enter your name");
    ok = false;
  }
  if (phone.length < 10) {
    setError(form.phone, "Enter a 10-digit mobile number");
    ok = false;
  }
  if (!ok) {
    form.querySelector(".has-error input").focus();
    return;
  }

  const markets = Array.from(form.querySelectorAll('input[name="market"]:checked'))
    .map(function (c) { return c.value; })
    .join(", ") || "Not selected";

  const lines = [
    "Hello E Vyapar Sarthi, I'd like a free consultation.",
    "",
    "Name: " + name,
    "Mobile: " + form.phone.value.trim(),
    "City: " + (form.city.value.trim() || "-"),
    "I am a: " + form.sellerType.value,
    "Marketplaces: " + markets,
    "Plan: " + form.plan.value,
  ];
  const msg = form.message.value.trim();
  if (msg) lines.push("Products: " + msg);

  window.open(whatsappLink(lines.join("\n")), "_blank", "noopener");
});

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();
