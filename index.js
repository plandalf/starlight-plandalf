import { settings } from "./markup.js";
export default function starlightPlandalf(options) {
  const config = settings(options, "astro.config (all pages):");
  return {
    name: "starlight-plandalf",
    hooks: {
      "i18n:setup"({ injectTranslations }) {
        injectTranslations({ en: { "plandalf.buy": "Buy now" } });
      },
      "config:setup"({ addIntegration }) {
        addIntegration({
          name: "starlight-plandalf-runtime",
          hooks: {
            "astro:config:setup"({ updateConfig, injectScript }) {
              updateConfig({
                vite: {
                  define: { __PLANDALF_MODE__: JSON.stringify(config.mode) },
                },
              });
              injectScript(
                "page",
                "import { start } from 'starlight-plandalf/client'; start(" +
                  JSON.stringify(config) +
                  ");",
              );
            },
          },
        });
      },
    },
  };
}
