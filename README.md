# gymloco-paket-ve-ders-takibi

**Spotter**: PT paketlerini ve dersleri ortak takip etmek için tek sayfalık uygulama.

- Üyeler kendi hesaplarıyla ders ve paket girer, girişleri hemen işlenir.
- Hocanın girişleri, üyelerden biri onaylayınca pakete işlenir.
- Her kayıtta giren, düzenleyen ve onaylayan kişinin adı görünür.

## Dosyalar

- `index.html`: uygulamanın tamamı
- `capabilities.json`: sayfanın Claude artifact olarak kullandığı veritabanı kuralları ve kullanıcı izinleri
- `test/three-users.js`: iki üye ve bir hocayla giriş, onay, ret, düzeltme ve silme denemesi

## Çalıştırma

Uygulama bir Claude artifact'i olarak çalışır; kayıtlar ve hesaplar oradan gelir. `index.html` doğrudan tarayıcıda açılırsa kayıtlar yüklenmez. Kayıtlar bu depoda tutulmaz.

Test için Playwright gerekir: `node test/three-users.js`. Sonuçları ekrana yazar; satır başındaki sayılar beklenen kalan ders sayısıdır.
