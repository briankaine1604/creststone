import { onRequestPost as __api_ai_js_onRequestPost } from "C:\\Users\\steph\\Documents\\creststone-estates\\creststone\\functions\\api\\ai.js"

export const routes = [
    {
      routePath: "/api/ai",
      mountPath: "/api",
      method: "POST",
      middlewares: [],
      modules: [__api_ai_js_onRequestPost],
    },
  ]