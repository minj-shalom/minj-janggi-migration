# 마이그레이션 · 시딩 실행용 이미지 - 콘솔(Database > Migrations)이 이 이미지를 잠깐 띄워 yarn 명령을 실행합니다.
# DB 접속 정보(DB_HOST · DB_PORT · DB_USER · DB_PASSWORD · DB_NAME)와 APP_VERSION 은 실행할 때 환경변수로 넘어옵니다.
FROM node:22-alpine
WORKDIR /app
COPY package.json yarn.lock ./
# --ignore-scripts: arm64 이미지를 x86 러너에서 QEMU 로 빌드할 때 esbuild 의 postinstall(바이너리 실행 확인)이 멈추는 것을 막음
# (실행에 필요한 @esbuild/linux-arm64 바이너리는 패키지로 이미 설치되므로 스크립트 없이도 tsx 가 동작함)
RUN yarn install --frozen-lockfile --ignore-scripts
COPY . .
