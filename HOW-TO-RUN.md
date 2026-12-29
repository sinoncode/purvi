# How to run this project

This archive holds the standalone website. It does not require PocketBase or a
database server. All website content is included locally and the project can be
run with Node.js and Bun alone.

## 1. Install the tools

- Node.js 24 or later: https://nodejs.org/
- Bun, which installs the dependencies the way the platform does, from `bun.lock`: https://bun.sh/

## 2. Install the dependencies

In the project folder, run:

```sh
bun install
```

## 3. Start the site

```sh
npm run dev --prefix apps/web
```

Then open http://localhost:3000.
