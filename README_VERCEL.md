# PRO Montaj - Professional Video Tahrirlash Web Ilovasi

![PRO Montaj Logo](https://via.placeholder.com/800x200/1e293b/3b82f6?text=PRO+MONTAJ)

PRO Montaj - bu professional video tahrirlash imkoniyatlarini taqdim etuvchi **serverless** web ilovasi. Ilova brauzerda ishlaydi va hech qanday server yo'qligida ham muammosiz ishlaraydi.

## 🌟 Asosiy Xususiyatlari

### 🎬 Video Tahrirlash
- ✅ Video kesish (trim)
- ✅ Video bo'lish (split)
- ✅ O'lcham o'zgartirish (resize, crop)
- ✅ Vaqt jadvali (timeline) boshqaruvi
- ✅ Video aylantirib ko'rsatish (rotate)

### 🎨 Effektlar va Filtrlar
- ✅ Video filtrlar (sepia, qora-oq, vintage)
- ✅ O'tish effektlari (transitions)
- ✅ Sifat sozlash (high, medium, low)

### 🔊 Audio Boshqaruv
- ✅ Audio trekni boshqarish
- ✅ Ovoz balansini sozlash

### 💾 Eksport va Saqlash
- ✅ MP4 formatida eksport
- ✅ Turli sifatlar
- ✅ Loyihalarni local storage-da saqlash

---

## ⚡ Serverless Xususiyati

Bu ilova **to'liq client-side**-da ishlaydi! Demak:

| Feature | Status |
|---------|--------|
| 🚀 Server kerak emas | ✅ |
| 🌍 Vercelga joylashtirish | ✅ |
| 💰 Bepul | ✅ |
| ⚡ Juda tez | ✅ |
| 🔒 Xavfsiz | ✅ |
| 📱 Responsive | ✅ |

---

## 🚀 O'rnatish va Ishga Tushirish

### Lokal Ishlab Chiqish

```bash
# Bog'lanishlarni o'rnatish
npm install

# Dev serverni ishga tushirish
npm run dev
```

### Build Yaratish

```bash
npm run build
```

Build natijasi `dist` papkasida bo'ladi.

---

## 🎯 Vercelga Deploy Qilish

### 1-usul: GitHub orqali (Tavsiya qilingan)

```bash
# GitHub-ga push qiling
git add .
git commit -m "Initial commit"
git push origin main
```

Keyin:
1. [Vercel.com](https://vercel.com)-ga kiring
2. GitHub-ni bog'lang
3. Repozitoriyani tanlang
4. Deploy tugmasini bosing ✨

### 2-usul: Vercel CLI orqali

```bash
# Vercel CLI-ni o'rnatish
npm install -g vercel

# Deploy qilish
vercel
```

---

## 📦 Texnologiyalar

| Texnologiya | Maqsad |
|------------|--------|
| **Vue 3** | Frontend framework |
| **Vite** | Build tool va dev server |
| **FFmpeg.wasm** | Client-side video processing |
| **Pinia** | State management |
| **Tailwind CSS** | Styling |
| **Vercel** | Deployment |

---

## 💻 Tizim Talablari

```bash
# Lokal ishlab chiqish uchun:
- Node.js 16.0+
- npm yoki yarn
- Internet (FFmpeg.wasm uchun)

# Vercelda:
- Hech qanday talabi yok! 🎉
```

---

## 🎮 Foydalanish

### Boshlash

1. Ilovani brauzerda oching
2. **Video Tanlash** - Video faylini yuklang
3. **Tahrirlash** - Kerakli o'zgartirishlarni qiling
4. **Eksport** - Natijani yuklab oling

### Video Kesish (Trim)

```
1. Videoni tanlang
2. Timeline-da qirqish nuqtalarini sozlang
3. "Trim" tugmasini bosing
4. Natijani yuklab oling
```

### Video Birlashtirish (Merge)

```
1. Bir nechta videoni tanlang
2. "Merge" tugmasini bosing
3. Tartibi sozlanadi
4. Natijani yuklab oling
```

---

## 📁 Papka Struktura

```
ilova/
├── src/
│   ├── components/       # Vue komponentlari
│   ├── services/         # FFmpeg va video serviselari
│   ├── store/           # Pinia state management
│   ├── utils/           # Utility funksiyalari
│   ├── views/           # Sahifa komponentlari
│   ├── assets/          # CSS va boshqa resurslar
│   ├── App.vue
│   └── main.js
├── public/              # Statik fayllar
├── dist/                # Build natijasi (joylashtirish uchun)
├── package.json
├── vite.config.js
├── vercel.json
└── README.md
```

---

## 🔧 Muhim Fayllar

| Fayl | Maqsad |
|-----|--------|
| `vite.config.js` | Vite konfiguratsiyasi |
| `vercel.json` | Vercel deployment konfiguratsiyasi |
| `package.json` | Bog'lanishlar va scriptlar |
| `src/main.js` | Ilova uchun kirish nuqtasi |
| `src/services/ffmpegService.js` | FFmpeg boshqaruvi |

---

## 🌐 Live Demo

Vercelga deploy qilingan ilova to'g'ridan-to'g'ri shu URL-da ishlaraydi:
```
https://your-project.vercel.app
```

---

## 📝 Environment Variabllar

Ushbu ilova **server yo'qligida** ishlashi uchun hech qanday environment variable talab qilmaydi.

---

## 🐛 Muammolarni Yozish

Muammoni yozish uchun [GitHub Issues](https://github.com/username/pro-montaj/issues)-da yozing.

---

## 📄 Litsenziya

MIT License - Batafsil ma'lumot uchun [LICENSE](LICENSE) faylni o'qing

---

## 👨‍💻 O'rtaklar

PRO Montaj Team

---

## 📞 Qo'llab-Quvva

- 📧 Email: support@pro-montaj.dev
- 💬 Issues: GitHub Issues-da yozing
- 🌐 Website: https://pro-montaj.dev

---

**Serverless. Tez. Xavfsiz. 🚀**
