import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  // Pin workspace root so Turbopack/Vercel don't pick a parent folder with another lockfile.
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
