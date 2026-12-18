import type { MetadataRoute } from "next";
import { site } from "./content";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: "Jaide",
    description: site.description,
    start_url: "/",
    display: "browser",
    background_color: "#ffffff",
    theme_color: "#ffffff",
    icons: [
      { src: "/icon.svg", type: "image/svg+xml", sizes: "any" },
      { src: "/icons/icon-192.png", type: "image/png", sizes: "192x192" },
      { src: "/icons/icon-512.png", type: "image/png", sizes: "512x512" },
      { src: "/icons/square-512.png", type: "image/png", sizes: "512x512", purpose: "maskable" },
    ],
  };
}
