import axios from "axios";
import type { Camper, CampersApiResponse, CampersQueryParams } from "@/types";

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL?.trim();

export const instance = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
});

const assertBaseUrl = () => {
  if (!BASE_URL) {
    throw new Error(
      "NEXT_PUBLIC_API_BASE_URL is not configured. Check your .env file.",
    );
  }
};

export const getCampers = async (
  params?: CampersQueryParams,
): Promise<CampersApiResponse> => {
  assertBaseUrl();
  const { data } = await instance.get<CampersApiResponse>("/campers", {
    params,
  });
  return data;
};

export const getCamperById = async (id: string): Promise<Camper> => {
  assertBaseUrl();
  const { data } = await instance.get<Camper>(
    `/campers/${encodeURIComponent(id)}`,
  );
  return data;
};
