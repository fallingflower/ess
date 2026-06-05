const fs = require("node:fs/promises");
const path = require("node:path");

exports.default = async function afterPack(context) {
  const localesDir = path.join(context.appOutDir, "locales");
  const redundantElectronDir = path.join(
    context.appOutDir,
    "resources",
    "app.asar.unpacked",
    "node_modules",
    "electron"
  );

  const keepLocaleFiles = new Set(["en-US.pak", "zh-CN.pak"]);

  try {
    const localeEntries = await fs.readdir(localesDir, { withFileTypes: true });
    await Promise.all(
      localeEntries
        .filter((entry) => entry.isFile() && !keepLocaleFiles.has(entry.name))
        .map((entry) => fs.rm(path.join(localesDir, entry.name), { force: true }))
    );
  } catch {
    // Ignore locale pruning failures so packaging is not blocked.
  }

  await fs.rm(redundantElectronDir, { recursive: true, force: true });
};
