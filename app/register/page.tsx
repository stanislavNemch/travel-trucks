"use client";

import { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Header } from "@/components/Header/Header";
import { Button } from "@/components/Button/Button";
import Link from "next/link";
import styles from "./register.module.css";

// Схема валидации
const registerSchema = Yup.object().shape({
  name: Yup.string()
    .min(2, "Name must be at least 2 characters")
    .required("Name is required"),
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
});

export default function RegisterPage() {
  const [success, setSuccess] = useState("");

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
    },
    validationSchema: registerSchema,
    onSubmit: () => {
      // TODO: Integrate real registration endpoint
      setSuccess("Registration successful! Please log in.");
    },
  });

  return (
    <>
      <Header />
      <main className={styles.registerPage}>
        <div className={`container ${styles.container}`}>
          <section className={styles.registerSection}>
            <h2 className={styles.title}>Sign Up</h2>
            <p className={styles.subtitle}>
              Create your account and start your journey with us.
            </p>

            {success && <p className={styles.success}>{success}</p>}

            <form onSubmit={formik.handleSubmit} className={styles.form}>
              <div className={styles.formGroup}>
                <label htmlFor="name" className={styles.label}>
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={formik.values.name}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  className={`${styles.input} ${formik.touched.name && formik.errors.name ? styles.inputError : ""}`}
                  placeholder="Enter your name"
                />
                {formik.touched.name && formik.errors.name && (
                  <p className={styles.errorMessage}>{formik.errors.name}</p>
                )}
              </div>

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
                <Link href="/login" className={styles.link}>
                  Already have an account? Log in
                </Link>
              </div>

              <Button
                type="submit"
                variant="primary"
                className={styles.submitButton}
              >
                Sign Up
              </Button>
            </form>
          </section>
        </div>
      </main>
    </>
  );
}
