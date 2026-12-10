# cargopolisgame.com

Cargopolis oyununun tanıtım sitesi. GitHub Pages'te yayınlanıyor; `main` dalına yapılan her push birkaç dakika içinde yayına çıkar.

## Sayfalar

- `index.html`: Türkçe sayfa (`/`).
- `en/index.html`: İngilizce sayfa (`/en/`).
- İki sayfanın metinleri ayrı ayrı yazıldı. Birinde bir metni değiştirirsen diğerinde de değiştir.
- Ortak tasarım `style.css`, ortak davranış `site.js` dosyasında.
- "Oyundan kareler" / "Screenshots" bölümü (10.12.2026): mağazalardaki 8 Play ekran görüntüsü, Türkçe sayfada Türkçe set, İngilizce sayfada İngilizce set. Kaynak oyun deposunda `store/screenshot-1..8.jpg` ve `store/en/`. Sitede iki boy var: `img/shots/<dil>/N.jpg` (540x960, şeritte görünen) ve `img/shots/<dil>/full/N.jpg` (1080x1920, büyük görünüm, yalnız tıklayınca iner). Mağaza görselleri değişince ikisi de yeniden üretilir (ImageMagick: `convert kaynak.jpg -resize 540x960 -strip -interlace Plane -quality 80 hedef.jpg`; büyük boy için `-resize` olmadan `-quality 78`). Başlıklar görsellerin `alt` metninde; sıra değişirse iki sayfada da değişir. Bölümün stili `gallery.css`, davranışı `gallery.js`.
- `hesap-sil/index.html` (`/hesap-sil/`) ve `en/delete-account/index.html` (`/en/delete-account/`): oyundaki hesabın ve e-postanın nasıl silineceği (6.12.2026). Google Play'in "hesap silme" bağlantısı ve Apple'ın hesap silme kuralı için. Oyundaki "Hesabımı sil" akışı ya da silinen veriler değişirse burası da değişir.
- Tarayıcı dili Türkçe değilse Türkçe sayfanın üstünde İngilizce sayfayı öneren bir şerit çıkar. Kullanıcı başka sayfaya yönlendirilmez, çünkü Google'ın iki sayfayı da görebilmesi gerekiyor.

## Oyun mağazalara çıkınca

`site.js` içindeki `LIVE = { play: false, ios: false }` değerleri:

- `false`: "Yakında" etiketi, bağlantı kapalı.
- `"pre"`: mağaza sayfası açıldı ama oyun çıkmadı (Play ön kayıt, App Store ön sipariş). Düğme mağazaya gider, etikette "Ön kayıt" / "Ön sipariş" yazar (bağlantının `data-pre` değeri).
- `true`: oyun herkese açık; etiket kalkar.

İki mağaza da 10.12.2026 sabahı incelemeye gitti; sayfalar o gün 404 veriyordu. 10.12: sahibinin isteğiyle ikisi de `"pre"` yapıldı (Play sayfası açıktı, App Store sayfası incelemeden sonra açılır). Oyun çıkınca `true`.

## Arama motorları (SEO)

- Her sayfada şunlar var:
  - başlık ve açıklama,
  - `canonical` adresi,
  - `hreflang` bağlantıları (tr, en, x-default = en),
  - paylaşım kartı etiketleri (Open Graph, Twitter),
  - schema.org yapılandırılmış verisi (WebSite, Organization, VideoGame/MobileApplication).
- `sitemap.xml` ve `robots.txt` sitenin kök klasöründe.
- Sayfa eklenir ya da çıkarılırsa `sitemap.xml` güncellenmeli. İçerik değişince `lastmod` tarihi de güncellenmeli.
- Paylaşım görseli `img/og-image.jpg` (1200x630). Oyunun açılış görseli `assets/splash/scene.jpg` kırpılarak yapıldı.

## Reklam (app-ads.txt)

- Kökteki `app-ads.txt`, oyunun reklamlarını hangi AdMob hesabının satabileceğini söyler. AdMob bu dosyayı mağaza sayfalarındaki geliştirici web sitesinde (bu site) arar; dosya yoksa reklam sınırlı gösterilir.
- Şu an Akın'ın şahsi AdMob hesabı yazılı (`pub-9362180974079066`, 6.12.2026, sahibinin kararı). Reklamlar şirket hesabına taşınırsa bu satır şirketin yayıncı kimliğiyle değiştirilir.

## Kaynaklar

- Görseller ve yazı tipi `cargo-tycoon/assets` klasöründen kopyalandı.
- Paytone One yazı tipi OFL lisanslı (`fonts/OFL-PaytoneOne.txt`).
- Gizlilik politikası ayrı bir depoda: https://akinbasaran.github.io/cargopolis-privacy/
