"use client";

import React, { useEffect, useRef } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import clsx from "clsx";
import { Button } from "../Button/Button";
import styles from "./BookingForm.module.css";

interface BookingFormValues {
  name: string;
  email: string;
  date: Date | null;
  comment: string;
}

const STORAGE_KEY = "bookingFormData";

const INITIAL_VALUES: BookingFormValues = {
  name: "",
  email: "",
  date: null,
  comment: "",
};

const validationSchema = Yup.object({
  name: Yup.string().trim().required("Name is required"),
  email: Yup.string()
    .trim()
    .email("Invalid email address")
    .required("Email is required"),
  date: Yup.date().nullable().required("Booking date is required"),
  comment: Yup.string(),
});

const parseSavedValues = (raw: string): BookingFormValues | null => {
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return null;

    const record = parsed as Record<string, unknown>;
    const dateValue =
      typeof record.date === "string" || typeof record.date === "number"
        ? new Date(record.date)
        : null;

    return {
      name: typeof record.name === "string" ? record.name : "",
      email: typeof record.email === "string" ? record.email : "",
      date:
        dateValue && !Number.isNaN(dateValue.getTime()) ? dateValue : null,
      comment: typeof record.comment === "string" ? record.comment : "",
    };
  } catch {
    return null;
  }
};

export const BookingForm = () => {
  const isHydratedRef = useRef(false);
  const skipNextSaveRef = useRef(false);

  const formik = useFormik<BookingFormValues>({
    initialValues: INITIAL_VALUES,
    validationSchema,
    onSubmit: (_values, { resetForm }) => {
      toast.success("Booking successful!");
      skipNextSaveRef.current = true;
      localStorage.removeItem(STORAGE_KEY);
      resetForm({ values: INITIAL_VALUES });
    },
  });

  const { setValues, values } = formik;

  useEffect(() => {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) {
      const parsed = parseSavedValues(savedData);
      if (parsed) {
        setValues(parsed, false);
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    }
    isHydratedRef.current = true;
  }, [setValues]);

  useEffect(() => {
    if (!isHydratedRef.current) return;
    if (skipNextSaveRef.current) {
      skipNextSaveRef.current = false;
      return;
    }

    const isEmpty =
      !values.name && !values.email && !values.date && !values.comment;
    if (isEmpty) {
      localStorage.removeItem(STORAGE_KEY);
      return;
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(values));
  }, [values]);

  return (
    <div className={styles.formWrapper}>
      <h3 className={styles.title}>Book your campervan now</h3>
      <p className={styles.subtitle}>
        Stay connected! We are always ready to help you.
      </p>
      <form onSubmit={formik.handleSubmit} className={styles.form} noValidate>
        <div className={styles.inputGroup}>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Name*"
            autoComplete="name"
            className={clsx(
              styles.input,
              formik.touched.name && formik.errors.name && styles.error,
            )}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.name}
          />
          {formik.touched.name && formik.errors.name ? (
            <div className={styles.errorMessage}>{formik.errors.name}</div>
          ) : null}
        </div>

        <div className={styles.inputGroup}>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Email*"
            autoComplete="email"
            className={clsx(
              styles.input,
              formik.touched.email && formik.errors.email && styles.error,
            )}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.email}
          />
          {formik.touched.email && formik.errors.email ? (
            <div className={styles.errorMessage}>{formik.errors.email}</div>
          ) : null}
        </div>

        <div className={styles.inputGroup}>
          <DatePicker
            id="booking-date"
            name="date"
            aria-label="Booking date"
            selected={formik.values.date}
            onChange={(date: Date | null) => formik.setFieldValue("date", date)}
            onBlur={() => formik.setFieldTouched("date", true)}
            placeholderText="Booking date*"
            className={clsx(
              styles.input,
              formik.touched.date && formik.errors.date && styles.error,
            )}
            dateFormat="dd/MM/yyyy"
            minDate={new Date()}
          />
          {formik.touched.date && typeof formik.errors.date === "string" ? (
            <div className={styles.errorMessage}>{formik.errors.date}</div>
          ) : null}
        </div>

        <div className={styles.inputGroup}>
          <textarea
            id="comment"
            name="comment"
            placeholder="Comment"
            className={clsx(styles.textarea)}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.comment}
          />
        </div>

        <Button type="submit" className={styles.submitButton}>
          Send
        </Button>
      </form>
    </div>
  );
};
