# Oğuzhan Kul — Kişisel Site / Portfolyo

Junior data analyst başvuruları için hazırlanmış kişisel portfolyo sitesi.
Saf HTML + CSS + JavaScript; framework, build adımı veya bağımlılık yok.
GitHub'a atıp Vercel'e bağladığınız anda yayına girer.

Dil: **İngilizce** (uluslararası başvurulara da uygun olsun diye).

---

## Hızlı başlangıç

Node.js kurulu olmadığı için Python'un yerleşik sunucusu kullanılıyor:

```bash
python -m http.server 4323 --directory production/projects/portfolio
```

Ardından `http://localhost:4323` adresini açın.

> **`index.html`'e çift tıklayarak açmayın.** Sayfa ES modülleriyle
> (`<script type="module">`) çalışır ve tarayıcılar `file://` üzerinden
> modül yüklemeyi güvenlik nedeniyle engeller. Sayfa boş görünür.
> Yukarıdaki sunucuyu kullanın.

---

## İçeriği nereden değiştiririm

Tasarım koduna hiç dokunmadan tüm içerik `js/data/` altındaki beş
dosyadan yönetilir:

| Dosya | Ne var içinde |
| --- | --- |
| `js/data/profile.js` | Ad, unvan, giriş metni, araçlar, iletişim bağlantıları, CV dosyası yolu |
| `js/data/skills.js` | Yetkinlik satırları |
| `js/data/projects.js` | Giriş grafiği ve veri projeleri; bütün sayılar projelerin GitHub belgelerinden |
| `js/data/websites.js` | Yapılan web siteleri |
| `js/data/resume.js` | Deneyim satırları, iş geçmişi ve eğitim |

**Genel kural:** bir alan `null` veya boş dizi ise, ona ait düğme/bölüm
hiç basılmaz. Böylece kırık link veya çalışmayan buton oluşmaz.

---

## ⚠️ Yayına almadan önce yapılacaklar

### 1. Alan adı — ✅ tamam

Site yayında: **https://koestudio.vercel.app**

Adres 4 dosyada, 8 yerde geçiyor. İleride değişirse hepsini birden
güncelleyin:

- `index.html` — `canonical`, `og:url`, `og:image`, `twitter:image`, JSON-LD `url`
- `js/data/profile.js` — `siteUrl`
- `robots.txt` — `Sitemap:` satırı
- `sitemap.xml` — `<loc>` (ve `<lastmod>`)

Toplu bulmak için: `grep -rn "koestudio.vercel.app" .`

Neden göreli yol kullanılamıyor: sosyal medya botları (LinkedIn,
WhatsApp, X) `og:image` için **mutlak URL** ister. Göreli yol verilirse
paylaşımda görsel hiç çıkmaz.

### 2. CV PDF'i — ✅ tamam

`assets/cv/oguzhan-kul-cv.pdf` yerinde ve `profile.cvFile` ona işaret
ediyor. İndirme düğmesi giriş bölümünde.

CV'yi güncellerken yeni PDF'i aynı adla bu klasöre koyun ve içeriği
değiştiyse `js/data/resume.js` ile `js/data/skills.js` dosyalarını da
aynı bilgiye getirin.

> `vercel.json` içinde `/assets/cv/` için ayrı bir önbellek kuralı var
> (1 saat). Diğer `assets/` dosyaları bir yıl `immutable` önbelleklenir;
> CV aynı dosya adıyla değiştirildiği için o kuralın dışında tutuldu,
> yoksa ziyaretçiler bir yıl boyunca eski CV'yi indirirdi.

### 3. Sosyal medya önizleme görseli — ✅ tamam

`assets/img/og-cover.jpg` hazır (1200×630, 52 KB) ve `index.html` içinde
`og:image` + `twitter:image` etiketleri aktif.

Kaynağı **`assets/img/og-cover.html`** — sitenin kendi tasarımıyla aynı
(koyu zemin, ızgara, pirinç parıltı, logo). Değiştirmek isterseniz o
dosyayı düzenleyip yeniden render edin; komut dosyanın içindeki yorumda.

> `og:image` **mutlak URL** ister; göreli yol çalışmaz. Yani alan adı
> değişince burası da güncellenmeli (aşağıdaki 1. maddeye dahil).

### 4. Ekran görüntüleri — ✅ tamam

Üç sitenin de gerçek ekran görüntüsü `assets/img/websites/` içinde
(1400px genişlik, JPEG %82, 78–89 KB). Kart oranı `16/9` — masaüstü
tarayıcı ekran görüntüsünün doğal oranına yakın, böylece kırpma az.

Yeni bir site eklerken ekran görüntüsünü komutla da alabilirsiniz:

```bash
"C:\Program Files\Google\Chrome\Application\chrome.exe" --headless=new --disable-gpu --hide-scrollbars --window-size=1400,730 --screenshot="shot.png" "https://SITE-ADRESI"
```

Ardından ~150 KB altına inecek şekilde JPEG'e çevirip
`assets/img/websites/` içine koyun ve `websites.js` içinde `image:`
alanına yolu yazın. `null` bırakırsanız kart, site adının baş
harfleriyle tasarlanmış bir yer tutucu çizer — bozuk görsel çıkmaz.

### 5. E-posta adresi — ✅ tamam

Sitede ve CV'de aynı adres kullanılıyor. Sitede iki yerde geçiyor:
`js/data/profile.js` ve `index.html`.

---

## Vercel'e yayınlama

1. Bu klasörü kendi GitHub deposuna gönderin:

```bash
git init && git add . && git commit -m "Kişisel portfolyo sitesi" && git branch -M main
```

2. Depoyu GitHub'a ekleyip gönderin:

```bash
git remote add origin https://github.com/Oguzhan-35/portfolio.git && git push -u origin main
```

3. [vercel.com/new](https://vercel.com/new) adresinden depoyu içe aktarın.
   - **Framework Preset:** Other
   - **Build Command:** boş bırakın
   - **Output Directory:** boş bırakın (kök dizin)

Derleme adımı yoktur; Vercel dosyaları olduğu gibi yayınlar.
`vercel.json` güvenlik başlıklarını ve önbellek kurallarını uygular.

---

## Dosya yapısı

```
portfolio/
├── index.html              Tek sayfa — tüm bölümler
├── 404.html                Bulunamadı sayfası
├── css/
│   ├── fonts.css           @font-face tanımları
│   └── style.css           Tüm tasarım
├── js/
│   ├── theme.js            Tema seçimini ilk boyamadan önce uygular
│   ├── render.js           Veriyi DOM'a çevirir
│   ├── main.js             Davranışlar (menü, tema, detay penceresi)
│   └── data/
│       ├── profile.js      ┐
│       ├── skills.js       │ İÇERİK BURADA
│       ├── projects.js     │
│       ├── websites.js     │
│       └── resume.js       ┘
├── book/                   3B kitap sürümü; aynı veri dosyalarını kullanır
├── assets/
│   ├── fonts/              Manrope ve Fredoka (woff2)
│   ├── img/logo.png        Koe Design logosu — açık tema (siyah/beyaz zemin)
│   ├── img/logo-dark.png   Koe Design logosu — koyu tema + favicon (beyaz/siyah zemin)
│   ├── img/websites/       Site ekran görüntüleri (JPEG, ~1400px)
│   └── cv/                 CV PDF'i
├── vercel.json             Güvenlik başlıkları ve önbellek kuralları
├── robots.txt
├── sitemap.xml
├── site.webmanifest
└── README.md               Bu dosya
```

---

## Teknik notlar

**Yaklaşım:** Mobile-first. `style.css` içindeki temel kurallar telefon
için yazılmıştır; büyük ekranlar `min-width` medya sorgularıyla üzerine
eklenir. Kırılma noktaları: 800px ve 900px (masaüstü navigasyonu).

**Renk paleti:** Koyu tema varsayılan. Vurgu rengi pirinç sarısı
(`#E0A93F`) — developer portfolyolarının çoğunun kullandığı neon
camgöbeği/yeşil yerine bilinçli olarak seçildi. Açık tema aynı rolleri
daha koyu bir pirinçle (`#9A6A14`) karşılıyor; tercih `localStorage`'da
saklanıyor ve ilk boyamadan önce uygulanıyor (tema atlaması olmaz).

**İçerik neden JavaScript ile basılıyor:** "İçeriği tek bir dosyadan
yönetebileyim" isteğini build adımı olmadan karşılamanın yolu bu. Buna
karşılık, JavaScript çalıştırmayan tarayıcılara/botlara bakan her şey
statik HTML içinde duruyor: `<title>`, meta açıklama, Open Graph,
Twitter Card ve `schema.org/Person` JSON-LD. Sosyal medya önizleme
botları zaten sadece bu etiketleri okur, JS çalıştırmaz — yani paylaşım
önizlemeleri etkilenmez. Google ise JS çalıştırır.

**Erişilebilirlik:** İçeriğe atlama bağlantısı, `aria-expanded` /
`aria-controls` ile hamburger, `<dialog>` ile yerel odak tuzağı ve ESC, tüm ikonlarda
`aria-hidden` + erişilebilir etiket, görünür klavye odağı,
`prefers-reduced-motion` desteği.

**Performans:** Sıfır harici istek — font, ikon, CSS, JS hepsi kendi
alan adından. İkonlar tek bir satır içi SVG sprite. Görsellerde `loading="lazy"` + `width`/`height` (CLS önlenir).

**Gizlilik:** Çerez yok, analiz aracı yok, üçüncü taraf isteği yok.
Bu yüzden çerez onay çubuğu da gerekmiyor. `localStorage`'da sadece
tema tercihi tutuluyor — kişisel veri değil.

**Güvenlik:** `vercel.json` içinde CSP `script-src 'self'` ve
`style-src 'self'` — `unsafe-inline` yok. Bu yüzden sayfada satır içi
`<script>` veya `style="..."` özniteliği kullanılmıyor; tema betiği
ayrı bir dosyada (`js/theme.js`).

**Tarayıcı desteği:** Chrome, Edge, Firefox, Safari'nin güncel
sürümleri. ES modülleri, `<dialog>`, `color-mix()`, `clamp()`,
`:where()`, `dvh` birimi ve CSS özel değişkenleri kullanılmıştır.
Internet Explorer desteklenmez.

---

## Sık yapılacak değişiklikler

**Vurgu rengini değiştirmek:** `css/style.css` en üstteki `:root` bloğu
(`--accent`, `--accent-2`, `--accent-line`) ve açık tema
için `[data-theme='light']` bloğundaki aynı değişkenler.

**Zemin rengini (`--bg`) değiştirmek — logoya dikkat:** Logo PNG'lerinin
kendi zemini, sayfa zeminiyle **birebir aynı renge** pişirilmiş durumda
(`logo-dark.png` → `#0A0B0D`, `logo.png` → `#FBFAF8`). Marka işaretinin
header'da kare bir çip gibi durmaması, tamamen zemine karışması bunun
sayesinde. `--bg` değerini değiştirirseniz bu iki dosyayı da yeni renge
göre yeniden üretmeniz gerekir, yoksa logonun arkasında hafif farklı
tonda bir kare belirir.

**Bölüm sırasını değiştirmek:** `index.html` içindeki `<section>`
bloklarını taşıyın.

**Yeni bölüm eklemek:** `index.html`'e bir `<section id="...">` ekleyin,
navigasyona ve mobil menüye link koyun.
