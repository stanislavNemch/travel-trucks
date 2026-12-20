"use client";

import React, { useState } from "react";
import clsx from "clsx";
import type { BooleanFilterKey, CamperForm } from "@/types";
import { useFilterStore } from "@/store/filters";
import { useCampersStore } from "@/store/campers";
import { Button } from "../Button/Button";
import { Icon } from "../Icon/Icon";
import styles from "./Filters.module.css";

type EquipmentOption =
  | { key: BooleanFilterKey; label: string; icon: string }
  | { key: "transmission"; label: string; icon: string; value: "automatic" };

const EQUIPMENT_OPTIONS: EquipmentOption[] = [
  { key: "AC", label: "AC", icon: "wind" },
  {
    key: "transmission",
    label: "Automatic",
    icon: "diagram",
    value: "automatic",
  },
  { key: "kitchen", label: "Kitchen", icon: "cup-hot" },
  { key: "TV", label: "TV", icon: "tv" },
  { key: "radio", label: "Radio", icon: "ui-radios" },
  { key: "refrigerator", label: "Refrigerator", icon: "solar_fridge-outline" },
  { key: "microwave", label: "Microwave", icon: "lucide_microwave" },
  { key: "gas", label: "Gas", icon: "hugeicons_gas-stove" },
  { key: "water", label: "Water", icon: "ion_water-outline" },
  { key: "bathroom", label: "Shower/WC", icon: "ph_shower" },
];

const VEHICLE_TYPE_OPTIONS: {
  value: CamperForm;
  label: string;
  icon: string;
}[] = [
  { value: "panelTruck", label: "Van", icon: "bi_grid-1x2" },
  { value: "fullyIntegrated", label: "Fully Integrated", icon: "bi_grid" },
  { value: "alcove", label: "Alcove", icon: "bi_grid-3x3-gap" },
];

export const Filters = () => {
  const { filters, setFilters } = useFilterStore();
  const { resetPage } = useCampersStore();
  const [localFilters, setLocalFilters] = useState(filters);

  const handleLocationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLocalFilters((prev) => ({ ...prev, location: e.target.value }));
  };

  const handleBooleanToggle = (key: BooleanFilterKey) => {
    setLocalFilters((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleTransmissionToggle = () => {
    setLocalFilters((prev) => ({
      ...prev,
      transmission: prev.transmission === "automatic" ? "" : "automatic",
    }));
  };

  const handleTypeToggle = (value: CamperForm) => {
    setLocalFilters((prev) => ({
      ...prev,
      form: prev.form === value ? "" : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    resetPage();
    setFilters(localFilters);
  };

  return (
    <aside className={styles.filters}>
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.locationGroup}>
          <label htmlFor="location" className={styles.label}>
            Location
          </label>
          <div className={styles.inputWrapper}>
            <Icon id="map" aria-hidden="true" className={styles.inputIcon} />
            <input
              type="text"
              id="location"
              placeholder="City"
              value={localFilters.location}
              onChange={handleLocationChange}
              className={styles.input}
            />
          </div>
        </div>

        <div className={styles.filterGroup}>
          <h3 className={styles.groupTitle}>Filters</h3>

          <div className={styles.subGroup}>
            <h4 className={styles.subTitle}>Vehicle equipment</h4>
            <div className={styles.divider}></div>
            <div className={styles.checkboxGrid}>
              {EQUIPMENT_OPTIONS.map((item) => {
                const isChecked =
                  item.key === "transmission"
                    ? localFilters.transmission === item.value
                    : localFilters[item.key];

                return (
                  <label
                    key={item.key}
                    className={clsx(
                      styles.checkboxLabel,
                      isChecked && styles.checked,
                    )}
                  >
                    <input
                      type="checkbox"
                      className={styles.hiddenCheckbox}
                      checked={isChecked}
                      onChange={() => {
                        if (item.key === "transmission") {
                          handleTransmissionToggle();
                        } else {
                          handleBooleanToggle(item.key);
                        }
                      }}
                    />
                    <Icon
                      id={item.icon}
                      aria-hidden="true"
                      className={styles.filterIcon}
                    />
                    <span className={styles.filterText}>{item.label}</span>
                  </label>
                );
              })}
            </div>
          </div>

          <div className={styles.subGroup}>
            <h4 className={styles.subTitle}>Vehicle type</h4>
            <div className={styles.divider}></div>
            <div
              className={styles.radioGrid}
              role="group"
              aria-label="Vehicle type"
            >
              {VEHICLE_TYPE_OPTIONS.map((item) => {
                const isSelected = localFilters.form === item.value;

                return (
                  <button
                    key={item.value}
                    type="button"
                    aria-pressed={isSelected}
                    className={clsx(
                      styles.radioLabel,
                      isSelected && styles.checked,
                    )}
                    onClick={() => handleTypeToggle(item.value)}
                  >
                    <Icon
                      id={item.icon}
                      aria-hidden="true"
                      className={styles.filterIcon}
                    />
                    <span className={styles.filterText}>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <Button type="submit" className={styles.searchButton}>
          Search
        </Button>
      </form>
    </aside>
  );
};
