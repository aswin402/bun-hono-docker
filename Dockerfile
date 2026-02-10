# -------- Base image --------
FROM oven/bun:1.1.0

# -------- App directory --------
WORKDIR /app

# -------- Copy dependency files first (cache friendly) --------
COPY package.json bun.lock ./

# -------- Install dependencies --------
RUN bun install

# -------- Copy source code --------
COPY src ./src
COPY tsconfig.json ./

# -------- Expose app port --------
EXPOSE 3000

# -------- Environment --------
ENV PORT=3000

# -------- Start server --------
CMD ["bun", "run", "dev"]
