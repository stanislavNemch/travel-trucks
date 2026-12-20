import React from "react";
import clsx from "clsx";
import type { Review } from "@/types";
import { Icon } from "../Icon/Icon";
import styles from "./Reviews.module.css";

interface ReviewsProps {
  reviews: Review[];
}

export const Reviews: React.FC<ReviewsProps> = ({ reviews }) => {
  if (!reviews.length) {
    return <p className={styles.comment}>No reviews yet.</p>;
  }

  return (
    <div className={styles.reviewsList}>
      {reviews.map((review, index) => {
        const name = review.reviewer_name || "Guest";
        const initial = name.charAt(0).toUpperCase();

        return (
          <div key={`${name}-${index}`} className={styles.reviewItem}>
            <div className={styles.header}>
              <div className={styles.avatar}>{initial}</div>
              <div className={styles.info}>
                <span className={styles.name}>{name}</span>
                <div
                  className={styles.rating}
                  aria-label={`Rating: ${review.reviewer_rating} out of 5`}
                >
                  {[...Array(5)].map((_, i) => (
                    <Icon
                      key={i}
                      id="star"
                      aria-hidden="true"
                      className={clsx(
                        styles.starIcon,
                        i < review.reviewer_rating
                          ? styles.filled
                          : styles.empty,
                      )}
                    />
                  ))}
                </div>
              </div>
            </div>
            <p className={styles.comment}>{review.comment}</p>
          </div>
        );
      })}
    </div>
  );
};
