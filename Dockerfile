FROM ruby:3.3-slim
RUN apt-get update \
 && apt-get install -y --no-install-recommends chromium fonts-dejavu-core ca-certificates \
 && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY Gemfile ./
RUN bundle install
COPY server ./server
COPY site ./site
ENV LANG=C.UTF-8 PORT=8080 DATA_DIR=/data SOURCE=demo \
    CHROME_PATH=/usr/bin/chromium CHROME_NO_SANDBOX=1
VOLUME /data
EXPOSE 8080
CMD ["ruby", "server/server.rb"]
