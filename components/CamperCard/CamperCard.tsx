"use client";

import React, { useSyncExternalStore } from "react";
import Image from "next/image";
import clsx from "clsx";
import type { Camper } from "@/types";
import { useFavoritesStore } from "@/store/favorites";
import { Button } from "../Button/Button";
import { Icon } from "../Icon/Icon";
import styles from "./CamperCard.module.css";

interface CamperCardProps {
  camper: Camper;
}

const emptySubscribe = () => () => {};

export const CamperCard: React.FC<CamperCardProps> = ({ camper }) => {
  const { isFavorite, addFavorite, removeFavorite } = useFavoritesStore();
  const isMounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const favorite = isMounted ? isFavorite(camper.id) : false;
  const coverImage = camper.gallery?.[0]?.thumb;
  const reviewCount = camper.reviews?.length ?? 0;

  const toggleFavorite = () => {
    if (favorite) {
      removeFavorite(camper.id);
    } else {
      addFavorite(camper);
    }
  };

  return (
    <div className={styles.card}>
      <div className={styles.imageWrapper}>
        {coverImage && (
          <Image
            src={coverImage}
            alt={camper.name}
            width={290}
            height={310}
            className={styles.image}
          />
        )}
      </div>
      <div className={styles.content}>
        <div className={styles.header}>
          <h2 className={styles.name}>{camper.name}</h2>
          <div className={styles.priceRow}>
            <span className={styles.price}>€{camper.price.toFixed(2)}</span>
            <button
              type="button"
              onClick={toggleFavorite}
              aria-label={
                favorite
                  ? `Remove ${camper.name} from favorites`
                  : `Add ${camper.name} to favorites`
              }
              aria-pressed={favorite}
              className={clsx(
                styles.favoriteButton,
                favorite && styles.active,
              )}
            >
              <Icon
                id="heart"
                aria-hidden="true"
                className={clsx(
                  styles.heartIcon,
                  favorite && styles.heartActive,
                )}
              />
            </button>
          </div>
        </div>
        <div className={styles.ratingLocation}>
          <div className={styles.rating}>
            <Icon id="star" aria-hidden="true" className={styles.starIcon} />
            <span className={styles.ratingText}>
              {camper.rating} ({reviewCount} Reviews)
            </span>
          </div>
          <div className={styles.location}>
            <Icon id="map-16" aria-hidden="true" className={styles.mapIcon} />
            {camper.location}
          </div>
        </div>
        <p className={styles.description}>{camper.description}</p>
        <div className={styles.categories}>
          <span className={styles.category}>
            <Icon
              id="diagram"
              aria-hidden="true"
              className={styles.categoryIcon}
            />
            {camper.transmission}
          </span>
          <span className={styles.category}>
            <Icon
              id="fuel-pump"
              aria-hidden="true"
              className={styles.categoryIcon}
            />
            {camper.engine}
          </span>
          {camper.kitchen && (
            <span className={styles.category}>
              <Icon
                id="cup-hot"
                aria-hidden="true"
                className={styles.categoryIcon}
              />
              Kitchen
            </span>
          )}
          {camper.AC && (
            <span className={styles.category}>
              <Icon
                id="wind-20"
                aria-hidden="true"
                className={styles.categoryIcon}
              />
              AC
            </span>
          )}
          {camper.bathroom && (
            <span className={styles.category}>
              <Icon
                id="ph_shower"
                aria-hidden="true"
                className={styles.categoryIcon}
              />
              Bathroom
            </span>
          )}
          {camper.TV && (
            <span className={styles.category}>
              <Icon
                id="tv"
                aria-hidden="true"
                className={styles.categoryIcon}
              />
              TV
            </span>
          )}
          {camper.radio && (
            <span className={styles.category}>
              <Icon
                id="ui-radios"
                aria-hidden="true"
                className={styles.categoryIcon}
              />
              Radio
            </span>
          )}
          {camper.refrigerator && (
            <span className={styles.category}>
              <Icon
                id="solar_fridge-outline"
                aria-hidden="true"
                className={styles.categoryIcon}
              />
              Refrigerator
            </span>
          )}
          {camper.microwave && (
            <span className={styles.category}>
              <Icon
                id="lucide_microwave-20"
                aria-hidden="true"
                className={styles.categoryIcon}
              />
              Microwave
            </span>
          )}
          {camper.gas && (
            <span className={styles.category}>
              <Icon
                id="hugeicons_gas-stove-20"
                aria-hidden="true"
                className={styles.categoryIcon}
              />
              Gas
            </span>
          )}
          {camper.water && (
            <span className={styles.category}>
              <Icon
                id="ion_water-outline-20"
                aria-hidden="true"
                className={styles.categoryIcon}
              />
              Water
            </span>
          )}
        </div>
        <Button
          href={`/catalog/${encodeURIComponent(camper.id)}`}
          className={styles.showMoreLink}
        >
          Show more
        </Button>
      </div>
    </div>
  );
};
