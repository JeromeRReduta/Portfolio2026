import react from "@vitejs/plugin-react";
import browserslist from "browserslist";
import { browserslistToTargets } from "lightningcss";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
    css: {
        transformer: "lightningcss",
        lightningcss: {
            targets: browserslistToTargets(browserslist(">= 0.25%")),
        },
    },
    build: {
        cssMinify: "lightningcss",
    },
    devtools: {
        // Remove this `apply` property to enable devtools for build as well
        apply: "serve",
    },
    plugins: [react()],
});
