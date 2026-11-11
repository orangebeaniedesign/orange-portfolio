import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

const projectRoot = fileURLToPath(new URL(".", import.meta.url));
const publicImageExtensions = new Set([
  ".avif",
  ".gif",
  ".jpeg",
  ".jpg",
  ".png",
  ".svg",
  ".webp",
]);
const imageFileCollator = new Intl.Collator("en", {
  numeric: true,
  sensitivity: "base",
});

function readPublicImageUrls(folder: string) {
  const fullFolderPath = path.resolve(projectRoot, "public", folder);

  try {
    return fs
      .readdirSync(fullFolderPath, { withFileTypes: true })
      .filter((entry) => {
        const extension = path.extname(entry.name).toLowerCase();
        return entry.isFile() && publicImageExtensions.has(extension);
      })
      .map((entry) => entry.name)
      .sort(imageFileCollator.compare)
      .map((fileName) => `/${folder}/${fileName}`);
  } catch {
    return [];
  }
}

function publicImageManifestPlugin(): Plugin {
  const virtualModuleId = "virtual:portfolio-images";
  const resolvedVirtualModuleId = `\0${virtualModuleId}`;
  const nativeAmsterdamSocialMediaFolder = "projects/native-amsterdam-socialmedia";
  const watchedFolderPath = path.resolve(
    projectRoot,
    "public",
    nativeAmsterdamSocialMediaFolder,
  );

  return {
    name: "portfolio-public-image-manifest",
    resolveId(id) {
      if (id === virtualModuleId) return resolvedVirtualModuleId;
      return null;
    },
    load(id) {
      if (id !== resolvedVirtualModuleId) return null;

      const images = readPublicImageUrls(nativeAmsterdamSocialMediaFolder);

      return `export const nativeAmsterdamSocialMediaImages = ${JSON.stringify(
        images,
        null,
        2,
      )};\n`;
    },
    configureServer(server) {
      server.watcher.add(watchedFolderPath);
      server.watcher.on("all", (_eventName, changedPath) => {
        const isFolderChange =
          changedPath === watchedFolderPath ||
          changedPath.startsWith(`${watchedFolderPath}${path.sep}`);

        if (!isFolderChange) return;

        const module = server.moduleGraph.getModuleById(resolvedVirtualModuleId);
        if (module) server.moduleGraph.invalidateModule(module);
        server.ws.send({ type: "full-reload" });
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), publicImageManifestPlugin()],
  base: "/",
});
