"use client";

import { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Header } from "@/components/Header/Header";
import { Button } from "@/components/Button/Button";
import Link from "next/link";
import styles from "./login.module.css";

// Схема валидации
const loginSchema = Yup.object().shape({
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
});

export default function LoginPage() {
  const [error, setError] = useState("");

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: loginSchema,
    onSubmit: async () => {
      const success = Math.random() < 0.5; // Simulate login success/failure

      if (success) {
        setError("");
        // TODO: Integrate real authentication endpoint and redirect
      } else {
        setError("Invalid credentials.");
      }
    },
  });

  return (
    <>
      <Header />
      <main className={styles.loginPage}>
        <div className={`container ${styles.container}`}>
          <section className={styles.loginSection}>
            <h2 className={styles.title}>Log In</h2>
            <p className={styles.subtitle}>
              Welcome back! Please enter your details.
            </p>

            {error && <p className={styles.error}>{error}</p>}

            <form onSubmit={formik.handleSubmit} className={styles.form}>
              <div className={styles.formGroup}>
                <label htmlFor="email" className={styles.label}>
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formik.values.email}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  className={`${styles.input} ${formik.touched.email && formik.errors.email ? styles.inputError : ""}`}
                  placeholder="Enter your email"
                />
                {formik.touched.email && formik.errors.email && (
                  <p className={styles.errorMessage}>{formik.errors.email}</p>
                )}
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="password" className={styles.label}>
                  Password
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  value={formik.values.password}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  className={`${styles.input} ${formik.touched.password && formik.errors.password ? styles.inputError : ""}`}
                  placeholder="Enter your password"
                />
                {formik.touched.password && formik.errors.password && (
                  <p className={styles.errorMessage}>
                    {formik.errors.password}
                  </p>
                )}
              </div>

              <div className={styles.formActions}>
                <Link href="/register" className={styles.link}>
                  Don&apos;t have an account? Sign up
                </Link>
              </div>

              <Button
                type="submit"
                variant="primary"
                className={styles.submitButton}
              >
                Log In
              </Button>
            </form>
          </section>
        </div>
      </main>
    </>
  );
}
