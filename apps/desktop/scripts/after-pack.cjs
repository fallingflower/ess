const fs = require("node:fs/promises");
const path = require("node:path");

exports.default = async function afterPack(context) {
  const redundantElectronDir = path.join(
    context.appOutDir,
    "resources",
    "app.asar.unpacked",
    "node_modules",
    "electron"
  );

  await fs.rm(redundantElectronDir, { recursive: true, force: true });
};
