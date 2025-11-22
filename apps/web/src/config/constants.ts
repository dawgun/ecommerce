import type { ApiRouteKey, ApiRouteValue, WebLanguages } from "./interface";

export const AppLanguages: WebLanguages = ["en", "es"] as const;

export const API_ROUTES: Record<ApiRouteKey, ApiRouteValue> = {
  HOME: "home",
  ABOUT: "about",
  CONTACT: "contact",
};
