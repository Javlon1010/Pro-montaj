#!/bin/bash
# PRO Montaj - Vercel Deploy Script

echo "🚀 PRO Montaj Vercel Deploy Setup"
echo "=================================="

# Node modules o'rnatish
echo "📦 Dependencies o'rnatilmoqda..."
npm install

# Build qilish
echo "🔨 Build qilinmoqda..."
npm run build

# Vercel CLI o'rnatish (optional)
if ! command -v vercel &> /dev/null; then
    echo "⚡ Vercel CLI o'rnatilmoqda..."
    npm install -g vercel
fi

echo "✅ Tayyorlandi!"
echo ""
echo "Deploy qilish uchun:"
echo "  vercel"
echo ""
echo "Yoki GitHub-ga push qiling va Vercel avtomatik deploy qiladi."
