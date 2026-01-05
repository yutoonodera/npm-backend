FROM node:20-slim

WORKDIR /app

# package.json / lock を先にコピー（キャッシュ効かせる）
COPY package*.json ./

# devDependencies も含めてインストール
RUN npm install

# ソースコピー
COPY . .

# build（dts含む）
RUN npm run build

