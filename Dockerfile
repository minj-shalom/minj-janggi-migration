# 마이그레이션 · 시딩 실행용 이미지 - 콘솔(Database > Migrations)이 이 이미지를 잠깐 띄워 yarn 명령을 실행합니다.
# DB 접속 정보(DB_HOST · DB_PORT · DB_USER · DB_PASSWORD · DB_NAME)와 APP_VERSION 은 실행할 때 환경변수로 넘어옵니다.
FROM node:22-alpine
WORKDIR /app
COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile
COPY . .
