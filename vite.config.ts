import { defineConfig } from "vite";

const angabe = (name: string) => process.env[name]?.trim() ?? "";

// Angaben beim Bauen, siehe README. Zum Beispiel: APP_NAME="Neuer Name" npm run build
const festgelegterName = angabe("APP_NAME");
const appName = festgelegterName || "kidsplay";
const eltern = { name: angabe("KONTAKT_NAME"), email: angabe("KONTAKT_EMAIL"), hosting: angabe("HOSTING") };
const elternVollstaendig = Object.values(eltern).every(Boolean);

const htmlText = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;");

// Angaben für das Symbol auf dem Startbildschirm und den Start ohne Adressleiste
const manifest = JSON.stringify({
  name: appName,
  short_name: appName,
  lang: "de-CH",
  start_url: "/",
  scope: "/",
  display: "fullscreen",
  background_color: "#8fd6ff",
  theme_color: "#8fd6ff",
  icons: [192, 512].flatMap((g) =>
    ["any", "maskable"].map((purpose) => ({ src: `/symbol-${g}.png`, sizes: `${g}x${g}`, type: "image/png", purpose })),
  ),
});

export default defineConfig({
  define: {
    __APP_NAME__: JSON.stringify(festgelegterName),
    __ELTERN__: JSON.stringify(elternVollstaendig ? eltern : null),
  },
  plugins: [
    {
      name: "app-name",
      transformIndexHtml: (html) => ({
        html: html.replace("__APP_NAME__", () => htmlText(appName)),
        tags: [
          { tag: "link", attrs: { rel: "manifest", href: "/manifest.webmanifest" } },
          { tag: "meta", attrs: { name: "apple-mobile-web-app-title", content: appName } },
        ],
      }),
      configureServer: (server) => {
        server.middlewares.use("/manifest.webmanifest", (_, antwort) => {
          antwort.setHeader("Content-Type", "application/manifest+json");
          antwort.end(manifest);
        });
      },
      generateBundle() {
        this.emitFile({ type: "asset", fileName: "manifest.webmanifest", source: manifest });
      },
    },
  ],
});
