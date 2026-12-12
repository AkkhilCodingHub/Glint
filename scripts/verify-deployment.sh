#!/bin/bash

# Exit immediately if a command exits with a non-zero status
set -e

echo "===================================================="
echo "🚀 STARTING LOCAL CI/CD DEPLOYMENT VERIFICATION..."
echo "===================================================="

echo "📦 Installing dependencies..."
npm install

echo "🧹 Running ESLint lint checks..."
npm run lint

echo "⚙️ Simulating Next.js Production Build..."
npm run build

echo "===================================================="
echo "✨ DEPLOYMENT VERIFICATION SUCCESSFUL!"
echo "Your codebase is fully verified for production deployment."
echo "===================================================="
