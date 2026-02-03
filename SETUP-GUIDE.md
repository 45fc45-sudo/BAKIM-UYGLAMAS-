# Google Apps Script Kurulum Rehberi

## 🚨 Adım Adım Kurulum

### 1. Google Sheets'i Hazırlayın

1. [Google Sheets](https://sheets.google.com)'e gidin
2. **Yeni** bir spreadsheet oluşturun
3. İsterseniz dosyayı isimlendirin (ör: "Uygulama Verileri")

### 2. Apps Script'i Açın

1. Menüden **Extensions** (Uzantılar) → **Apps Script**'e tıklayın
2. Yeni bir sekme açılacak

### 3. Kodu Yapıştırın

1. Açılan editörde varsayılan `function myFunction() {}` kodunu **tamamen silin**
2. `google-apps-script.gs` dosyasındaki **tüm kodu** kopyalayın
3. Apps Script editörüne yapıştırın
4. Dosyayı kaydedin (Ctrl+S veya File → Save)

### 4. Test Edin (Opsiyonel)

Script'in çalıştığından emin olmak için:

1. Üstteki fonksiyon seçiciden **`testCreateSheet`** seçin
2. **Run** (Oynat) butonuna tıklayın
3. İlk çalıştırmada yetki isteyecek:
   - **Review permissions** → Google hesabınızı seçin
   - **Advanced** → **Go to [Project Name] (unsafe)** 
   - **Allow** tıklayın
4. Execution log'da "Sheet ready: UserData" görmelisiniz
5. Google Sheets'e dönün, "UserData" adında yeni sheet oluşmuş olmalı

### 5. Web App Olarak Deploy Edin

Bu en önemli adım!

1. Apps Script editöründe sağ üstteki **Deploy** → **New deployment**
2. **Select type** → ⚙️ (dişli) ikonu → **Web app** seçin
3. Ayarları yapın:
   ```
   Description: Google Sheets API v1
   Execute as: Me (sizin e-postanız)
   Who has access: Anyone
   ```
   
   ⚠️ **ÇOK ÖNEMLİ**: "Who has access" kısmı **"Anyone"** olmalı!

4. **Deploy** butonuna tıklayın
5. Tekrar yetki isteyebilir, kabul edin
6. **Web app URL** kopyalayın (şuna benzer):
   ```
   https://script.google.com/macros/s/AKfycby.../exec
   ```

### 6. URL'yi Uygulamaya Ekleyin

1. `script.js` dosyasını açın
2. Satır 3-4'te şu kısmı bulun:
   ```javascript
   const CONFIG = {
       SCRIPT_URL: 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE',
   ```
3. Kopyaladığınız URL'yi yapıştırın:
   ```javascript
   const CONFIG = {
       SCRIPT_URL: 'https://script.google.com/macros/s/AKfycby.../exec',
   ```
4. Dosyayı kaydedin

### 7. Test Edin

1. Tarayıcıda `settings.html` açın
2. İsminizi girin ve "Devam Et"
3. Ana sayfada bir veri ekleyin
4. Google Sheets'e gidin → "UserData" sheet'inde veri görünmeli!

## 🔧 Sorun Giderme

### Hata: "Script function not found: doPost"

**Çözüm:**
- Apps Script kodunun tamamını kopyaladığınızdan emin olun
- Kaydetmeyi unutmayın
- Yeniden deploy edin

### Hata: "Authorization required"

**Çözüm:**
- Deploy ayarlarında "Execute as: **Me**" olmalı
- "Who has access: **Anyone**" olmalı
- Yeniden deploy edin

### Veri eklenmiyor ama hata da yok

**Çözüm:**
1. Apps Script editöründe **Executions** sekmesini açın
2. Son çalıştırmaları kontrol edin
3. Hata varsa detaylarına tıklayın

**Veya:**
1. Browser'da F12 tuşuna basın
2. Console sekmesine bakın
3. Kırmızı hataları kontrol edin

### CORS hatası

**Çözüm:**
- Bu normal! `no-cors` mode kullanıldığı için görünür
- Veri yine de kaydediliyordur, Google Sheets'i kontrol edin

### URL'yi güncelledim ama hala çalışmıyor

**Çözüm:**
1. URL'nin **sonunda `/exec` var mı** kontrol edin
2. URL'nin tamamını kopyaladığınızdan emin olun
3. Hard refresh yapın (Ctrl+Shift+R)
4. Browser cache'i temizleyin

## 📝 Test Komutları

Apps Script editöründen manuel test için:

### Test 1: Sheet Oluşturma
```
Fonksiyon seç: testCreateSheet
Run → Execution log'da "Sheet ready" görmeli
```

### Test 2: Veri Ekleme
```
Fonksiyon seç: testAddData  
Run → Google Sheets'te yeni satır eklenmeli
```

### Test 3: Veri Okuma
```
1. Önce testAddData çalıştırın
2. Google Sheets'te User ID'yi kopyalayın
3. testGetData fonksiyonunda userId'yi değiştirin
4. Run → Execution log'da veriyi görmeli
```

## 🔐 Güvenlik Notları

**"Anyone" erişimi güvenli mi?**
- Evet, sadece script çalıştırabilirler
- Sheets'e doğrudan erişemezler
- User ID ile filtreleme yapıldığı için herkes sadece kendi verilerini görür

**Daha güvenli yapmak için:**
1. "Who has access: **Anyone with Google Account**" seçin
2. Veya API anahtarı ekleyin

## ✅ Başarılı Deployment Kontrolü

Şunları kontrol edin:
- [ ] Apps Script kodu tamamen kopyalandı
- [ ] Test fonksiyonları çalışıyor
- [ ] Deploy type: **Web app**
- [ ] Execute as: **Me**
- [ ] Who has access: **Anyone**
- [ ] URL kopyalandı ve `.../exec` ile bitiyor
- [ ] `script.js` dosyasında URL güncellendi
- [ ] Browser cache temizlendi

Hepsi ✅ ise uygulama çalışmalı!

## 📞 Hala Sorun mu Var?

1. Apps Script **Executions** sekmesindeki logları kontrol edin
2. Browser Console'daki hataları kontrol edin
3. URL'nin doğru olduğundan emin olun
4. Deployment'ı silin ve yeniden oluşturun
