// Ekran görüntüleri: oklarla kaydırma; tıklayınca büyük görünüm (oklar, klavye, kaydırma).
(function () {
  var strip = document.querySelector(".shots-strip");
  if (!strip) return;
  var track = strip.querySelector(".shots-track");
  var prev = strip.querySelector(".shots-nav.prev"), next = strip.querySelector(".shots-nav.next");
  function step() { var li = track.querySelector("li"); return li ? li.getBoundingClientRect().width + 18 : 250; }
  function sync() {
    prev.disabled = track.scrollLeft < 8;
    next.disabled = track.scrollLeft + track.clientWidth > track.scrollWidth - 8;
  }
  prev.addEventListener("click", function () { track.scrollBy({ left: -step() * 2, behavior: "smooth" }); });
  next.addEventListener("click", function () { track.scrollBy({ left: step() * 2, behavior: "smooth" }); });
  track.addEventListener("scroll", sync, { passive: true });
  window.addEventListener("resize", sync);
  sync();

  var shots = Array.prototype.slice.call(track.querySelectorAll(".shot"));
  var viewer = document.getElementById("viewer");
  if (!viewer || !viewer.showModal) return;
  var big = viewer.querySelector("img"), count = viewer.querySelector(".v-count"), at = 0;
  function show(i) {
    at = (i + shots.length) % shots.length;
    var img = shots[at].querySelector("img");
    big.src = shots[at].getAttribute("data-full") || img.src;
    big.alt = img.alt;
    count.textContent = (at + 1) + " / " + shots.length;
  }
  shots.forEach(function (b, i) { b.addEventListener("click", function () { show(i); viewer.showModal(); }); });
  viewer.querySelector(".v-prev").addEventListener("click", function () { show(at - 1); });
  viewer.querySelector(".v-next").addEventListener("click", function () { show(at + 1); });
  viewer.querySelector(".v-close").addEventListener("click", function () { viewer.close(); });
  viewer.addEventListener("click", function (e) { if (e.target === viewer) viewer.close(); });
  viewer.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") show(at - 1);
    if (e.key === "ArrowRight") show(at + 1);
  });
  var x0 = null;
  viewer.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  viewer.addEventListener("touchend", function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 40) show(at + (dx < 0 ? 1 : -1));
  });
})();
