import { getEnvConfig } from "../config/environments";
import type { ApiRouteValue } from "../config/interface";
import { languageSelected } from "../store/language";
import type { QueryStrapiOptions } from "./interface";

const env = getEnvConfig();

console.log(env);

export const queryStrapi = async <T extends object>(
  strapiEndpoint: ApiRouteValue,
  options: QueryStrapiOptions = { method: "GET" }
): Promise<T> => {
  try {
    const locale = languageSelected.value;
    const url = new URL(
      `${env.STRAPI_URL}/api/${strapiEndpoint}?locale=${locale}`
    );
    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${env.STRAPI_TOKEN}`,
        "Content-Type": "application/json",
        ...options,
      },
    });

    const { data, error } = await response.json();

    if (error) {
      throw new Error(error.message);
    }

    return data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};
