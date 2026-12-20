"use client";

import { useMemo } from "react";
import { useCampersStore } from "@/store/campers";
import { useFilterStore } from "@/store/filters";
import { useInfiniteCampers } from "@/hooks/useQuery";
import type { Camper, CampersQueryParams } from "@/types";
import { CamperCard } from "../CamperCard/CamperCard";
import { Button } from "../Button/Button";
import { Loader } from "../Loader/Loader";
import styles from "./CamperList.module.css";

export const CamperList = () => {
  const { limit } = useCampersStore();
  const { filters } = useFilterStore();

  const filterParams = useMemo<Omit<CampersQueryParams, "page" | "limit">>(() => {
    const params: Omit<CampersQueryParams, "page" | "limit"> = {};

    const trimmedLocation = filters.location.trim();
    if (trimmedLocation) params.location = trimmedLocation;
    if (filters.form) params.form = filters.form;
    if (filters.AC) params.AC = true;
    if (filters.bathroom) params.bathroom = true;
    if (filters.kitchen) params.kitchen = true;
    if (filters.TV) params.TV = true;
    if (filters.radio) params.radio = true;
    if (filters.refrigerator) params.refrigerator = true;
    if (filters.microwave) params.microwave = true;
    if (filters.gas) params.gas = true;
    if (filters.water) params.water = true;
    if (filters.transmission) params.transmission = filters.transmission;

    return params;
  }, [filters]);

  const {
    data,
    isLoading,
    isError,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
    refetch,
  } = useInfiniteCampers(filterParams, limit);

  const campers = useMemo<Camper[]>(() => {
    if (!data) return [];
    const seen = new Set<string>();
    const unique: Camper[] = [];
    for (const page of data.pages) {
      for (const item of page.items) {
        if (!seen.has(item.id)) {
          seen.add(item.id);
          unique.push(item);
        }
      }
    }
    return unique;
  }, [data]);

  if (isLoading) {
    return <Loader />;
  }

  if (isError && campers.length === 0) {
    return (
      <div className={styles.noResults} role="alert">
        <div className={styles.errorState}>
          <p className={styles.noResultsText}>
            Failed to load campers. Please check if the server is available and
            try again.
          </p>
          <Button variant="secondary" onClick={() => refetch()}>
            Retry
          </Button>
        </div>
      </div>
    );
  }

  if (campers.length === 0) {
    return (
      <div className={styles.noResults}>
        <p className={styles.noResultsText}>
          No campers found matching your criteria. Try adjusting your filters.
        </p>
      </div>
    );
  }

  return (
    <div className={styles.listWrapper}>
      <ul className={styles.list}>
        {campers.map((camper) => (
          <li key={camper.id}>
            <CamperCard camper={camper} />
          </li>
        ))}
      </ul>
      {isError && (
        <p className={styles.inlineError} role="alert">
          Could not load more campers. Please try again.
        </p>
      )}
      {hasNextPage && (
        <Button
          variant="secondary"
          onClick={() => fetchNextPage()}
          className={styles.loadMore}
          disabled={isFetchingNextPage}
        >
          {isFetchingNextPage ? "Loading..." : "Load More"}
        </Button>
      )}
    </div>
  );
};
