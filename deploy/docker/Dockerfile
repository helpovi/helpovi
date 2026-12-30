# syntax=docker/dockerfile:1
# Helpovi on Hermes's official image. Hermes keeps its own layout (the code in /opt/hermes, the
# /opt/data volume as its home, the s6 supervisor that runs the gateway); Helpovi's database,
# secret and the company's working folder live in the same volume, so one volume holds the company.
# The -desktop tag carries the Bot's own screen; the plain tag (:v1.1.2) is about 1 GB smaller.
ARG HERMES_IMAGE=nousresearch/hermes-agent:v1.1.2-desktop

FROM node:24-trixie-slim AS build
WORKDIR /src
ENV CI=1 HUSKY=0
COPY package.json ./
RUN npm install --global --no-audit --no-fund \
    "pnpm@$(node -p 'require("./package.json").packageManager.split("@")[1]')"
COPY . .
# Only what the package is built from: the server, the web app and the command, with the root
# for its postinstall (varlock writes each app's env module there).
RUN pnpm install --frozen-lockfile \
    --filter helpovi --filter "server..." --filter "web..." --filter "@helpovi/cli..."
RUN pnpm helpovi:pack && mv apps/cli/dist/helpovi-*.tgz /helpovi.tgz

FROM ${HERMES_IMAGE}
USER root
# LibreOffice without its windows draws slides and PDF files; the fonts have the widths of the ones
# most documents name, so their lines break where the author saw them break.
RUN apt-get update && \
    apt-get install -y --no-install-recommends \
      libreoffice-impress-nogui libreoffice-writer-nogui \
      fonts-liberation fonts-crosextra-carlito fonts-crosextra-caladea && \
    rm -rf /var/lib/apt/lists/*
COPY --from=build /helpovi.tgz /tmp/helpovi.tgz
# npm ci brings exactly the packages the package's shrinkwrap pins, for this image's platform, and
# runs none of their scripts. npm 12 reads the pinned list only as package-lock.json.
RUN mkdir -p /opt/helpovi/node_modules/helpovi && \
    tar -xzf /tmp/helpovi.tgz -C /opt/helpovi/node_modules/helpovi \
      --strip-components=1 --no-same-owner && \
    cp /opt/helpovi/node_modules/helpovi/npm-shrinkwrap.json \
      /opt/helpovi/node_modules/helpovi/package-lock.json && \
    npm ci --prefix /opt/helpovi/node_modules/helpovi --omit=dev --ignore-scripts \
      --no-audit --no-fund && \
    ln -s /opt/helpovi/node_modules/helpovi/bin/helpovi.mjs /usr/local/bin/helpovi && \
    rm /tmp/helpovi.tgz && npm cache clean --force
# On a stop, Hermes's supervisor signals the server first and waits for it. Without this it stops
# everything else first and then gives the server three seconds.
ENV S6_CMD_RECEIVE_SIGNALS=1
# Not /opt/data/helpovi: that folder is the company's, shared with the Bots through the plugin.
ENV HELPOVI_HOME=/opt/data/.helpovi \
    HELPOVI_WORKSPACE=/opt/data/workspace \
    HOST=0.0.0.0 \
    PORT=5831
EXPOSE 5831
HEALTHCHECK --interval=30s --timeout=5s --start-period=120s --retries=3 \
    CMD ["node", "-e", "fetch('http://127.0.0.1:5831/api/health').then((r) => process.exit(r.ok ? 0 : 1), () => process.exit(1))"]
# Hermes's entrypoint runs this as its unprivileged user, after its own start-up scripts.
CMD ["helpovi", "serve"]
