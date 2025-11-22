import { z } from "astro:schema";

const envSchema = z.object<Partial<ImportMetaEnv>>({
  STRAPI_TOKEN: z
    .string()
    .nonempty("Strapi token is required")
    .length(256, "Strapi token must be 256 characters long"),
  STRAPI_URL: z
    .string()
    .nonempty("Strapi URL is required")
    .url("Strapi URL must be a valid URL"),
});

const parsedEnv = envSchema.parse(import.meta.env);

const envConfig = {
  STRAPI_TOKEN: parsedEnv.STRAPI_TOKEN,
  STRAPI_URL: parsedEnv.STRAPI_URL,
} as const;

export const getEnvConfig = () => envConfig;
