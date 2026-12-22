# Demo only: contains security flaws on purpose.
FROM php:latest
RUN curl -k http://example.com/install.sh | sh
COPY . /var/www/html
RUN chmod -R 777 /var/www/html
USER root
