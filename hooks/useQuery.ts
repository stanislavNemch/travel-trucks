import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { getCampers, getCamperById } from "@/lib/api";
import type { Camper, CampersApiResponse, CampersQueryParams } from "@/types";

export type CampersResult = {
  items: Camper[];
  total: number | null;
};

const normalizeCampersResponse = (data: CampersApiResponse): CampersResult => ({
  items: Array.isArray(data) ? data : (data.items ?? []),
  total: Array.isArray(data) ? data.length : (data.total ?? null),
});

export const useCampers = (params?: CampersQueryParams) => {
  return useQuery<CampersApiResponse, Error, CampersResult>({
    queryKey: ["campers", params],
    queryFn: () => getCampers(params),
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    retry: 1,
    select: normalizeCampersResponse,
  });
};

export const useInfiniteCampers = (
  filtersParams: Omit<CampersQueryParams, "page" | "limit">,
  limit: number,
) => {
  return useInfiniteQuery({
    queryKey: ["campers", "infinite", filtersParams, limit],
    initialPageParam: 1,
    queryFn: async ({ pageParam }) => {
      const response = await getCampers({
        ...filtersParams,
        page: pageParam,
        limit,
      });
      return normalizeCampersResponse(response);
    },
    getNextPageParam: (lastPage, allPages) => {
      const loadedCount = allPages.reduce(
        (sum, page) => sum + page.items.length,
        0,
      );

      if (lastPage.total !== null) {
        return loadedCount < lastPage.total ? allPages.length + 1 : undefined;
      }

      return lastPage.items.length === limit ? allPages.length + 1 : undefined;
    },
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    retry: 1,
  });
};

export const useCamperById = (id: string) => {
  return useQuery<Camper, Error>({
    queryKey: ["camper", id],
    queryFn: () => getCamperById(id),
    enabled: Boolean(id),
    staleTime: 1000 * 60 * 10,
  });
};
