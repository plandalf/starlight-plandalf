import type {} from "@astrojs/starlight";
import type { StarlightPlugin } from "@astrojs/starlight/types";
export interface Options {
  host?: string;
  mode?: "live" | "test";
  everyPage?: boolean;
}
export default function starlightPlandalf(options?: Options): StarlightPlugin;
