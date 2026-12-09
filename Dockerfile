FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
ARG PUBLIC_SITE_URL
ARG PUBLIC_INDEXABLE=false
ARG PUBLIC_OG_IMAGE_URL
ARG PUBLIC_BOOKING_URL
ARG PUBLIC_WHATSAPP_NUMBER
ARG PUBLIC_CONTACT_EMAIL
ARG PUBLIC_CONTACT_PHONE
ARG PUBLIC_WORKSHOPS_URL
RUN npm run build

FROM nginx:stable-alpine
ENV PORT=8080
COPY --from=build /app/dist/ /usr/share/nginx/html/
COPY infra/nginx/security-headers-base.conf /etc/nginx/hotsite/security-headers-base.conf
COPY infra/nginx/csp-none.conf /etc/nginx/hotsite/csp-none.conf
COPY infra/railway/default.conf.template /etc/nginx/templates/default.conf.template
EXPOSE 8080
