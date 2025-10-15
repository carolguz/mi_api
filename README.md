# mi_api (API de ejemplo para AWS EC2)

API mínima en **Node.js + Express** para desplegar en **AWS EC2**.

## Requisitos
- Node.js 18+ (LTS)

## Uso local
```bash
npm install
npm start
# abre http://localhost:3000
```

## Endpoints
- `GET /` → texto de bienvenida
- `GET /health` → estado 200 OK
- `GET /info` → JSON con metadatos

## Despliegue rápido en EC2 (Ubuntu 22.04)
```bash
# Dentro de la instancia EC2 (ya conectada por SSH)
sudo apt update && sudo apt -y install curl git
curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash -
sudo apt -y install nodejs
node -v && npm -v

# Clonar tu repo
git clone https://github.com/carolguz/mi_api.git
cd mi_api

npm install
npm start      # Servirá en 0.0.0.0:3000
```

## Mantener en segundo plano (opcional)
```bash
sudo npm -g install pm2
pm2 start "npm start" --name mia-t5-api
pm2 status
pm2 save
```