# Chat CiPiTi

Türkçe mizah soslu, ChatGPT benzeri arayüz. OpenAI tabanlı kendi backend'inle konuşmak için kullanabileceğin TypeScript + Vite tabanlı UI iskeletidir.

## Özellikler

- ChatGPT yapısına benzeyen iki kolonlu layout (konuşma geçmişi, klasörler, yeni sohbet).
- Konuşma oluşturma, isim değiştirme, silme, pinleme ve klasör alanları.
- Mesaj geçmişi, baloncuk, reasoning alanı ve ek gösterimleri.
- Çoklu hızlı işlem butonları (proje oluşturma, klasöre taşı vs.).
- Model/temperature/max token gibi ayarlar için çekmece (Chat CiPiTi ayarları).
- OpenAI uyumlu REST çağrılarına hazır `chatService` + mock servisleri.

## Kurulum

```bash
npm install
npm run dev # http://localhost:5175
```

## Backend entegrasyonu

Varsayılan olarak `VITE_CHAT_CIPITI_MOCKS=true` ile mock servisler döner. Kendi API'nı bağlamak için `.env` dosyası oluştur:

```
VITE_CHAT_CIPITI_API=https://backend.example.com
VITE_CHAT_CIPITI_KEY=sekret-token
VITE_CHAT_CIPITI_MOCKS=false
```

Ardından `chatService.ts` OpenAI'ye benzer uç noktalara `fetch` atar. URL yolları örnek amaçlıdır, kendi backend'ine göre güncelle.
