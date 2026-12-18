# Kitaplar ve bölümleri güncellemesi

Kaynak: Kullanıcının 18 Aralık 2026 tarihinde güncel olduğunu belirttiği `PROF (1).DOC`. Dosyanın içeriği RTF biçimindedir; Windows RichTextBox ile metne dönüştürülmüştür. Özgün dosya değiştirilmemiştir; belge ve geçici metinler yayımlanan dosyalara dahil edilmez.

Kaynak SHA256: `016491332eef709bcefd994d62a0e23a98ca590c946a7be2f8ad862fa59eed41`.

## Aktarım

- `js/yayinlar` dosyasındaki yalnızca `C.K. KİTAPLAR VE BÖLÜMLERİ` bölümü yeni belgenin tam metniyle değiştirilmiştir. Kaynak sırası, noktalama ve konferans açıklamaları korunmuştur.
- Önceki 99 kayıt yerine yeni belgede 98 kayıt vardır. Önceki C.K.26, “Besin Kimyası Analizleri”, yeni belgede bulunmadığından çıkarılmıştır; sonraki kayıtlar yeni kaynak numaralarını izler.
- Sayfa aralıkları 85–100, 223–230 ve 411–425 ile El-Bakry ve Abd-Elsalam adlarındaki tireler yeni kaynaktaki biçimiyle aktarılmıştır.
- Kaynaktaki `CK.19.` yazımı korunmuştur. Arşiv ayrıştırıcısı bu biçimi de ayrı kayıt olarak tanır; önceki davranışta bu kayıt C.K.18 metnine ekleniyordu.
- Araştırma ve derleme bölümleri değişmemiştir. C.K. başlığından önceki UTF-8 metnin SHA256 özeti: `38805b837831fb529ebb1c0baa0a44e2df3ca71e312a22a97ff293e8bd8b4fbc`.
- Kaynak yalnızca kitap ve bölüm listesini içerir. Excel kaynaklı yıllık yayın istatistikleri ve ayrı kapak kataloğu bu güncellemenin kapsamı dışındadır. Birden fazla bölümü aynı numara altında veren kaynak kayıtları bölünmemiştir; 98 sayısı ayrı kitap veya ayrı bölüm sayısı olarak yorumlanmaz.

## Doğrulama

Kaynak metin ile aktarılan C.K. bölümünün satır sonları ve sondaki boşluklar dışında eşitliği ve önceki bölümlerin korunması yerelde doğrulanmıştır.

- `node --test tests/*.test.cjs`: 10 test geçti; 98 kaydın ardışık numaralandırması, CK/C.K ayrıştırması ve HTML kaçışı dahil.
- `node scripts/build-static.cjs`: yayın paketi oluşturuldu.
- Chromium / Playwright: 320, 390, 768 ve 1280 px genişliklerinin her birinde 10 sayfanın tamamı gezildi. Görüntülenen 98 kaydın metni kaynakla eşleşir; yatay taşma, kırpılan kayıt metni veya tarayıcı/kaynak hatası görülmedi. CK.19 ayrıca kontrol edildi.
- 390 ve 1280 px ekran görüntüleri görsel olarak incelendi.
- `git diff --check`: geçti.
