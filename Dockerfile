FROM nginx:alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY index.html robots.txt sitemap.xml llms.txt llms-full.txt manifest.webmanifest /usr/share/nginx/html/
COPY speisekarte /usr/share/nginx/html/speisekarte
COPY css /usr/share/nginx/html/css
COPY js /usr/share/nginx/html/js
COPY assets /usr/share/nginx/html/assets

EXPOSE 80
