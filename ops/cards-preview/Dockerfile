FROM mcr.microsoft.com/playwright:v1.61.1-noble@sha256:5b8f294aff9041b7191c34a4bab3ac270157a28774d4b0660e9743297b697e48
RUN apt-get update \
    && apt-get install -y --no-install-recommends fonts-noto-core fonts-noto-cjk \
    && rm -rf /var/lib/apt/lists/*
WORKDIR /app/ops/cards-preview
COPY ops/cards-preview/package*.json ./
RUN npm ci --omit=dev
COPY ops/cards-preview/*.mjs ./
COPY lib/questionnaires/unifiedCard/scene.mjs /app/lib/questionnaires/unifiedCard/scene.mjs
COPY public/images /app/public/images
ENV NODE_ENV=production
USER pwuser
CMD ["node", "server.mjs"]
