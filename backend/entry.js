import worker from './index.js';
// Adapter for a Worker route on the existing /ai/data/api/* URL prefix.
export default {
  fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname.startsWith('/ai/data/api/')) {
      url.pathname = url.pathname.slice('/ai/data'.length);
      request = new Request(url, request);
    }
    return worker.fetch(request, env, ctx);
  }
};
