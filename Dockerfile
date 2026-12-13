FROM node:24-alpine AS build
WORKDIR /usr/src/app
RUN corepack enable
COPY package.json yarn.lock .yarnrc.yml ./
RUN yarn install --immutable
COPY . .
RUN yarn build --configuration production

FROM nginx:stable-alpine
COPY --from=build /usr/src/app/dist/circe-angular /usr/share/nginx/html
