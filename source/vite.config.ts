import { defineConfig } from "vite";
export default defineConfig({
 base: process.env.AXISX_BASE_PATH || "/",
 plugins: [{
   name: "acquisition-preview",
   configureServer(server) {
     const path = server.config.base.replace(/\/$/, "") + "/acquisition/";
     server.middlewares.use((request, _response, next) => {
       if (request.url?.split("?")[0] === path) {
         request.url = request.url.replace(path, path + "index.html");
       }
       next();
     });
   }
 }],
 build: {outDir: process.env.AXISX_OUT_DIR || "dist", emptyOutDir:true, chunkSizeWarningLimit:700},
 server:{host:"0.0.0.0",allowedHosts:["terminal.local"]}
});
