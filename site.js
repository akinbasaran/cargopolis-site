// Mağaza düğmeleri. false: "Yakında", bağlantı kapalı. "pre": ön kayıt (Play) ya da ön sipariş (App Store)
// açık; düğme mağazaya gider, etikette data-pre yazar. true: oyun herkese açık, etiket kalkar.
var LIVE = { play: "pre", ios: "pre" };

document.querySelectorAll("[data-store]").forEach(function (a) {
  var state = LIVE[a.getAttribute("data-store")];
  if (state) {
    a.classList.remove("is-soon");
    a.target = "_blank";
    a.rel = "noopener";
    if (state === "pre") {
      a.classList.add("is-pre");
      var tag = a.querySelector(".tag");
      if (tag) tag.textContent = a.getAttribute("data-pre");
      var small = a.querySelector("small");
      if (small) small.textContent = a.getAttribute("data-pre-small");
    }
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
