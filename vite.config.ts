import { defineConfig } from "vite";

// Angezeigter Name der App. Beim Veröffentlichen anpassen mit: APP_NAME="Neuer Name" npm run build
const appName = process.env.APP_NAME?.trim() || "kidsplay";

const htmlText = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;");

export default defineConfig({
  define: { __APP_NAME__: JSON.stringify(appName) },
  plugins: [
    {
      name: "app-name",
      transformIndexHtml: (html) => html.replace("__APP_NAME__", () => htmlText(appName)),
    },
  ],
});
