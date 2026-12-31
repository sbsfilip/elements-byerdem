ELEMENTS | BY ERDEM — KURULUM
=============================

GEREKSİNİMLER
- Node.js 18.17 veya üzeri
- AI asistanı için OpenAI API anahtarı

1) PROJE KLASÖRÜNDE TERMİNAL AÇ
   npm install

2) ORTAM AYARLARINI HAZIRLA
   .env.example dosyasını .env olarak kopyala.
   .env içindeki OPENAI_API_KEY alanına kendi API anahtarını yaz.
   ADMIN_PASSWORD alanını tahmin edilmesi zor, uzun bir şifreyle değiştir.
   API anahtarını veya .env dosyasını kimseyle paylaşma; web sitesinin içine yazma.

3) SUNUCUYU BAŞLAT
   npm start
   Tarayıcıdan http://localhost:3000 adresini aç.

NASIL ÇALIŞIR?
- TABLE: Element kutusuna basınca ayrı detay görünümü açılır. Geri düğmesi tabloya döndürür.
- Her elementte atom kütlesi, mol kütlesi, tam/kısaltılmış elektron dizilimi ve orbital kutu şeması gösterilir.
- EXPERIMENT: Kimya asistanı sunucudaki /api/chemistry-assistant uç noktasından OpenAI Responses API'ye bağlanır.
- ANNOUNCEMENTS: Duyurular data/announcements.json dosyasında sunucu tarafında tutulur; bütün ziyaretçiler aynı listeyi görür.
- Duyuru yayımlamak için duyuru panelindeki yönetici şifresi gerekir.

YAYINA ALMA
Bu proje artık yalnızca statik HTML dosyası değildir; Node.js çalıştırabilen bir sunucuya dağıtılmalıdır.
Hosting sağlayıcısında Node.js uygulaması aç, proje dosyalarını yükle, npm install ve npm start komutlarını çalıştır; OPENAI_API_KEY ve ADMIN_PASSWORD değerlerini hosting ortam değişkenleri olarak tanımla. .env dosyasını GitHub'a veya herkese açık bir yere yükleme.

BİLİMSEL NOT
Atom kütlesi verileri kararlı elementlerde standart atom ağırlıklarını, radyoaktif elementlerde ise köşeli parantez içindeki temsilî izotop kütle numaralarını gösterir. Ağır/süper ağır elementlerin elektron dizilimleri kaynaklara göre deneysel veya tahminî olabilir; eğitim amaçlı gösterimdir.

GÜVENLİK
- Canlı yayında HTTPS kullan.
- Yönetici parolasını kimseyle paylaşma ve düzenli olarak değiştir.
- API anahtarı yalnızca sunucunun ortam değişkenlerinde kalmalıdır.
- OpenAI API kullanımı, ChatGPT aboneliğinden ayrıdır ve API hesabında kullanım ücreti oluşturabilir.


LIVE CLASSROOM QUIZ (NEW)
- The race lobby, room-code joining, profile names, host-only start, shared timer and live leaderboard require this Node.js backend.
- GitHub Pages hosts only the static frontend; it cannot run server.js by itself. Deploy this project as a Render Web Service.
- In Render, set Build Command: npm install and Start Command: npm start. Add ADMIN_PASSWORD as a secret environment variable.
- After Render gives you a service URL (for example https://your-app.onrender.com), open script.js and set API_BASE near the top to that exact URL.
- The server currently keeps live race rooms in memory. Active rooms are lost if the free server restarts or sleeps; start a new room after a restart.
- Add OPENAI_API_KEY and OPENAI_MODEL only if you want to use the AI chemistry assistant. API usage may cost money.
- Never commit your real .env file or API keys to GitHub.
