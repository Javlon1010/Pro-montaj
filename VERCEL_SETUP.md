# PRO Montaj - Vercel Deploy Qo'llanmasi

## 🚀 Tez Deploy

Ushbu ilova **serverless** ishlab chiqish uchun sozlangan. Vercelga joylashtirish juda oson:

### GitHub orqali (Tavsiya qilingan)

1. **GitHub-ga push qiling**
   ```bash
   git add .
   git commit -m "Serverless deploy setup"
   git push origin main
   ```

2. **Vercelga kiring**
   - https://vercel.com ga o'ting
   - GitHub-ni bog'lang
   - Repozitoriyani tanlang
   - "Deploy" tugmasini bosing

3. **Bajarildi!** ✨
   - Vercel avtomatik build qiladi
   - Natijani joylashtiradi
   - URL beriladi

---

## 📋 Deploy Konfiguratsiyasi

Vercel avtomatik quyidagilarni aniqlaydi:

- **Build Command**: `npm run build` ✅
- **Output Directory**: `dist` ✅
- **Framework**: Vue ✅
- **Environment Variables**: Hech qanday ❌

---

## ⚙️ Vercel Sozlamalari

Vercel console-da:

1. **Project Settings** → **General**
   - Framework Preset: `Vue.js`
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Development Command: `npm run dev`

2. **Project Settings** → **Domains**
   - Custom domain (ixtiyoriy)

3. **Deployments**
   - Avtomatik deploy har bir push-da

---

## 🔒 Environment Variables (kerak emas)

Bu serverless ilova **server tomonidan** hech qanday API kerak emas, shuning uchun environment variable talab yo'q.

Agarda kerak bo'lsa:
1. **Settings** → **Environment Variables**
2. Qiymatni qo'shing
3. Redeploy qiling

---

## 📊 Deployment Monitoring

Vercel Console-da:

- ✅ Build Logs - Qanday build qilingani ko'ring
- ✅ Deployment Logs - Muammolarni toping
- ✅ Analytics - Foydalanuvchi trafikini ko'ring
- ✅ Performance - Tezligini tahlil qiling

---

## 🐛 Muammolarni Hal Qilish

### Build xatosi
```
Solution: npm install && npm run build (lokal)
```

### Blank sahifa
```
Solution: vercel.json-da rewrite qoidasi tekshiring
```

### Old versiyon ko'rinishga o'tish
```
Solution: Hard refresh (Ctrl+Shift+R)
```

---

## 🎯 Next Steps

1. ✅ GitHub-ga push qiling
2. ✅ Vercel-ga connect qiling
3. ✅ Deploy qiling
4. ✅ URL-ni tanlang
5. ✅ Foydalanuvchilarga ulashing

---

## 💡 Versioning

Vercel avtomatik har bir push-da yangi versiya deploy qiladi:
- Main branch → Production
- Boshqa branchlar → Preview

---

**Serverless. Tez. Xavfsiz. 🚀**
