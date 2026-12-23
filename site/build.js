import { mkdir, rm, writeFile } from "node:fs/promises";

const outDir = new URL("./build/", import.meta.url);

const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>hi@chrisrzhou.me</title>
</head>
<body>
  <h1>Hi, I'm Chris Zhou 👋</h1>
</body>
</html>
`;

await rm(outDir, { recursive: true, force: true });
await mkdir(outDir, { recursive: true });
await writeFile(new URL("index.html", outDir), html);

console.log("Built site/build/index.html");
