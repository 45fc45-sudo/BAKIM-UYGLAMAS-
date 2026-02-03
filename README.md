# Google Sheets Mobil Web Uygulaması

Modern, mobil uyumlu (Android & iOS) bir HTML uygulaması. Google Sheets ile entegre çalışır ve kullanıcı bazlı veri yönetimi sağlar.

## 🚀 Özellikler

- ✅ **Kullanıcı Yönetimi**: Ayarlar sayfasında otomatik ID oluşturma
- ✅ **Veri Ekleme**: Google Sheets'e veri kaydetme
- ✅ **Veri Görüntüleme**: Kullanıcıya özel verileri listeleme
- ✅ **Mobil Uyumlu**: Android ve iOS için optimize edilmiş tasarım
- ✅ **Modern Tasarım**: Glassmorphism, gradients, smooth animations
- ✅ **Local Storage**: Kullanıcı bilgileri cihazda saklanır

## 📋 Google Sheets Yapısı

Uygulama Google Sheets'te şu sütun yapısını kullanır:

| Sütun | İçerik | Açıklama |
|-------|--------|----------|
| A | User Permission | Kullanıcı yetkisi (ör: "user", "admin") |
| B | User Name | Kullanıcı adı |
| C | User ID | Otomatik oluşturulan benzersiz kullanıcı ID'si |
| D | Title | Veri başlığı |
| E | Content | Veri içeriği |
| F | Timestamp | Kayıt zamanı |

## 🛠️ Kurulum

### Adım 1: Dosyaları Yerleştirin

Tüm dosyaları bir klasöre yerleştirin:
```
google-sheets-app/
├── index.html
├── settings.html
├── styles.css
├── script.js
├── google-apps-script.gs
└── README.md
```

### Adım 2: Google Sheets Oluşturun

1. [Google Sheets](https://sheets.google.com)'e gidin
2. Yeni bir spreadsheet oluşturun
3. İsterseniz "UserData" adında bir sheet oluşturun (script otomatik oluşturur)

### Adım 3: Google Apps Script Yapılandırın

1. Spreadsheet'inizde **Extensions** > **Apps Script**'e tıklayın
2. Varsayılan kodu silin
3. `google-apps-script.gs` dosyasındaki kodu kopyalayıp yapıştırın
4. İsterseniz `SHEET_NAME` değişkenini değiştirin (varsayılan: `UserData`)
5. **Deploy** > **New deployment**'e tıklayın
6. **Select type** > **Web app**'i seçin
7. Ayarları yapın:
   - **Description**: "Google Sheets API"
   - **Execute as**: "Me"
   - **Who has access**: "Anyone" (önerilir)
8. **Deploy**'a tıklayın
9. **Web app URL**'yi kopyalayın

### Adım 4: HTML Uygulamasını Yapılandırın

1. `script.js` dosyasını açın
2. `CONFIG.SCRIPT_URL` değerini Google Apps Script URL'si ile değiştirin:

```javascript
const CONFIG = {
    SCRIPT_URL: 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE',  // Buraya URL'yi yapıştırın
    // ...
};
```

### Adım 5: Uygulamayı Çalıştırın

1. `settings.html` veya `index.html` dosyasını tarayıcıda açın
2. İlk açılışta ayarlar sayfası gelecek
3. Adınızı girin ve devam edin
4. Otomatik olarak ana sayfaya yönlendirileceksiniz

## 📱 Kullanım

### İlk Kurulum
1. Uygulamayı açın (`settings.html` veya `index.html`)
2. Ayarlar sayfasında adınızı girin
3. Sistem otomatik benzersiz bir ID oluşturur
4. Ana sayfaya yönlendirilirsiniz

### Veri Ekleme
1. Ana sayfada "Yeni Veri Ekle" formunu doldurun
2. Başlık ve içerik girin
3. "Kaydet" butonuna tıklayın
4. Veri Google Sheets'e kaydedilir

### Verileri Görüntüleme
1. Ana sayfada "Verilerim" bölümünde tüm verileriniz listelenir
2. Yalnızca kendi ID'nize ait veriler görüntülenir
3. "Yenile" butonu ile verileri güncelleyebilirsiniz

### Ayarları Değiştirme
1. Sağ üstteki ayarlar (⚙️) ikonuna tıklayın
2. Ayarlar sayfasına gidip yeni ad girebilirsiniz

## 🎨 Tasarım Özellikleri

- **Glassmorphism**: Modern cam efekti
- **Gradients**: Canlı renk geçişleri
- **Animations**: Yumuşak geçişler ve hover efektleri
- **Responsive**: Mobil, tablet ve masaüstü uyumlu
- **Dark Mode**: Koyu tema desteği
- **iOS/Android Optimized**: Her iki platform için optimize edilmiş

## 🔧 Sorun Giderme

### Veriler Görünmüyor
1. `script.js` dosyasında `CONFIG.SCRIPT_URL` doğru ayarlandı mı?
2. Google Apps Script deployment'ı "Anyone" erişimine açık mı?
3. Tarayıcı konsolunda hata var mı? (F12 tuşu)

### Veri Eklenmiyor
1. Google Apps Script doPost() fonksiyonu çalışıyor mu?
2. Apps Script'te "Execute as: Me" seçili mi?
3. Spreadsheet'e yazma izinleri var mı?

### Demo Mod
- API URL'si ayarlanmadıysa, uygulama demo mod'da çalışır
- Demo veriler gösterilir ancak gerçek kayıt yapılmaz

## 🔒 Güvenlik

- Kullanıcı bilgileri sadece tarayıcının localStorage'ında saklanır
- Her kullanıcı yalnızca kendi verilerini görebilir
- Google Apps Script deployment'ı isteğe bağlı olarak "Only me" yapılabilir
- User ID'ler benzersiz ve tahmin edilemez

## 📝 Geliştirme

### Ek Özellikler Eklemek
- `script.js` dosyasına yeni fonksiyonlar ekleyin
- `google-apps-script.gs` dosyasına yeni endpoint'ler ekleyin
- `styles.css` ile tasarımı özelleştirin

### PWA Desteği
Service Worker ekleyerek Progressive Web App yapabilirsiniz:
1. `sw.js` dosyası oluşturun
2. `script.js` dosyasındaki ilgili satırı aktif edin

## 📞 Destek

Sorularınız için:
- Google Apps Script dokümantasyonu: [developers.google.com/apps-script](https://developers.google.com/apps-script)
- Google Sheets API: [developers.google.com/sheets/api](https://developers.google.com/sheets/api)

## 📄 Lisans

Bu proje özgürce kullanılabilir.

---

**Not**: Bu uygulama demo amaçlıdır. Üretim ortamında kullanmadan önce güvenlik testlerini tamamlayın.
