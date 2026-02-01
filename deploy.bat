@echo off
REM PRO Montaj - Vercel Deploy Script (Windows)

echo.
echo 🚀 PRO Montaj Vercel Deploy Setup
echo ==================================
echo.

REM Node modules o'rnatish
echo 📦 Dependencies o'rnatilmoqda...
call npm install

REM Build qilish
echo 🔨 Build qilinmoqda...
call npm run build

REM Vercel CLI o'rnatish (optional)
echo.
echo Deploy qilish uchun:
echo   vercel
echo.
echo Yoki GitHub-ga push qiling va Vercel avtomatik deploy qiladi.
echo.
echo ✅ Tayyorlandi!
pause
