#!/bin/zsh
# Abre el portal Rango 70–120 en tu navegador.
# La primera vez instala dependencias si faltan y compila el sitio.
cd "$(dirname "$0")" || exit 1

if ! command -v npm >/dev/null 2>&1; then
  echo "No encontré Node.js/npm. Instala Node.js desde https://nodejs.org y vuelve a intentar."
  read -r "?Presiona Enter para cerrar…"
  exit 1
fi

if [ ! -d node_modules ]; then
  echo "Instalando dependencias por primera vez…"
  npm install --no-audit --no-fund || { read -r "?Presiona Enter para cerrar…"; exit 1; }
fi

echo "Compilando el portal…"
npm run build >/dev/null 2>&1 || { echo "Falló la compilación. Ejecuta 'npm run build' para ver el detalle."; read -r "?Presiona Enter para cerrar…"; exit 1; }

echo "Abriendo Rango 70–120 en http://127.0.0.1:4173 …"
echo "Deja esta ventana abierta mientras navegas. Para cerrar el portal, pulsa Control + C."
npm run preview -- --host 127.0.0.1 --port 4173 --open
