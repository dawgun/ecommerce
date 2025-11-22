import { API_ROUTES } from "../config/constants";
import type { HomePageData } from "./interface";
import { queryStrapi } from "./strapi";

export const getHomeData = async (): Promise<HomePageData> => {
  return await queryStrapi<HomePageData>(API_ROUTES.HOME);
};
