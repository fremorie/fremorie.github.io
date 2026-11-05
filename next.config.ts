import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // Exports /projects as projects/index.html, inside public/projects/, instead of a projects.html beside that folder.
  trailingSlash: true,
  images: { unoptimized: true },
  reactCompiler: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
      "*.glsl": {
        type: "raw",
      },
    },
  },
};

export default nextConfig;
