import { resolve } from "node:path";
import { defineConfig } from "vite";
import handlebars from "vite-plugin-handlebars";

export default defineConfig({
  base: "./",
  build: {
    rollupOptions: {
      input: {
        home: resolve(__dirname, "index.html"),
        category: resolve(__dirname, "category.html"),
        product: resolve(__dirname, "product.html"),
        filters: resolve(__dirname, "filters.html"),
        cart: resolve(__dirname, "cart.html"),
      },
    },
  },
  resolve: { alias: { "@": resolve(__dirname) } },
  plugins: [handlebars({ partialDirectory: resolve(__dirname, "modules") })],
});
