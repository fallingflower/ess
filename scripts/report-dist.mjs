import fs from "node:fs/promises";
import path from "node:path";

async function getFileStats(targetPath) {
  const stat = await fs.stat(targetPath);

  if (stat.isFile()) {
    return { files: 1, bytes: stat.size };
  }

  const children = await fs.readdir(targetPath);
  let files = 0;
  let bytes = 0;

  for (const child of children) {
    const childStats = await getFileStats(path.join(targetPath, child));
    files += childStats.files;
    bytes += childStats.bytes;
  }

  return { files, bytes };
}

function formatMegabytes(bytes) {
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
}

const rootDir = process.cwd();
const inputs = process.argv.slice(2);
const targets = inputs.length > 0 ? inputs : [
  "dist-renderer",
  "dist-electron",
  "release"
];

for (const relativeTarget of targets) {
  const absoluteTarget = path.resolve(rootDir, relativeTarget);

  try {
    const stats = await getFileStats(absoluteTarget);
    console.info(`${relativeTarget}: ${formatMegabytes(stats.bytes)} across ${stats.files} files`);
  } catch (error) {
    console.info(`${relativeTarget}: unavailable (${error instanceof Error ? error.message : "unknown error"})`);
  }
}
