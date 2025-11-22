import { defineMiddleware } from "astro/middleware";
import { languageSelected, type Language } from "./store/language";
import { AppLanguages } from "./config/constants";

export const onRequest = defineMiddleware(async (context, next) => {
  const localeDefault: Language = "es";
  const locale = context.cookies.get("locale")?.value as Language;
  const localeStored = languageSelected.value;

  if (!locale) {
    context.cookies.set("locale", localeDefault, { path: "/" });
    languageSelected.set(localeDefault);
    return next();
  }

  if (locale !== localeStored && AppLanguages.includes(locale)) {
    languageSelected.set(locale);
  }

  return next();
});
