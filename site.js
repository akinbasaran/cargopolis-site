// Oyun mağazada herkese açılınca ilgili değeri true yap: "Yakında" etiketi kalkar, düğme mağazaya gider.
var LIVE = { play: false, ios: false };

document.querySelectorAll("[data-store]").forEach(function (a) {
  if (LIVE[a.getAttribute("data-store")]) {
    a.classList.remove("is-soon");
    a.target = "_blank";
    a.rel = "noopener";
  } else {
    a.removeAttribute("href");
    a.setAttribute("aria-disabled", "true");
  }
});

// Dil seçimi hatırlanır; Türkçe sayfada, tarayıcı dili Türkçe değilse İngilizce sayfayı öneren şerit çıkar.
function savedLang() { try { return localStorage.getItem("lang"); } catch (e) { return null; } }
document.querySelectorAll("[data-setlang]").forEach(function (a) {
  a.addEventListener("click", function () {
    try { localStorage.setItem("lang", a.getAttribute("data-setlang")); } catch (e) {}
  });
});
var hint = document.getElementById("lang-hint");
if (hint) {
  var langs = (navigator.languages || [navigator.language || ""]).join(",").toLowerCase();
  if (!savedLang() && langs.indexOf("tr") === -1) hint.hidden = false;
}
