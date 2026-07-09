import { build } from "esbuild";
import { existsSync } from "fs";

const isVercel = process.env.VERCEL === "1" || process.env.VERCEL_ENV !== undefined;

if (!isVercel && !process.argv.includes("--force")) {
  process.exit(0);
}

await build({
  entryPoints: ["src/lib/*.ts", "src/db/*.ts"],
  outdir: ".",
  outbase: ".",
  format: "esm",
  platform: "node",
  logLevel: "info",
});
