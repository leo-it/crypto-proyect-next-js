#!/bin/bash

echo "🧹 Limpiando proyecto..."

# Detener procesos de desarrollo
echo "⏹️  Deteniendo procesos de desarrollo..."
pkill -f "next dev" 2>/dev/null || true
pkill -f "npm run dev" 2>/dev/null || true

# Eliminar directorios generados
echo "🗑️  Eliminando directorios generados..."
rm -rf node_modules
rm -rf .next
rm -rf .turbo
rm -rf .vercel
rm -rf dist
rm -rf build

# Eliminar archivos de lock
echo "🔓 Eliminando archivos de lock..."
rm -f package-lock.json
rm -f yarn.lock
rm -f pnpm-lock.yaml

# Limpiar cache del sistema (opcional)
if [ "$1" = "--full" ]; then
    echo "🧼 Limpiando cache del sistema..."
    rm -rf ~/.npm ~/.cache ~/.yarn ~/.pnpm-store 2>/dev/null || true
fi

# Mostrar tamaño final
echo "📊 Tamaño del proyecto después de la limpieza:"
du -sh .

echo "✅ Limpieza completada!"
echo ""
echo "Para reinstalar dependencias: npm install"
echo "Para ejecutar: npm run dev" 