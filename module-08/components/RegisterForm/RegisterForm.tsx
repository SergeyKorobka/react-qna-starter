"use client";

import { useEffect, useId } from "react";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/Button/Button";
import { authFormSchema, type AuthFormValues } from "@/schemas/auth";
import styles from "./RegisterForm.module.css";

export function RegisterForm() {
  const id = useId();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(authFormSchema),
    mode: "onTouched",
    defaultValues: { email: "", password: "" },
  });

  // Очищаємо форму, коли користувач залишає сторінку.
  useEffect(() => {
    return () => reset();
  }, [reset]);

  // Крок 2. Викличте registerAction і покажіть помилку через setError("root", …)
  const handleFormSubmit = (values: AuthFormValues) => {
    console.log(values);
  };

  return (
    <form
      className={styles.form}
      noValidate
      onSubmit={handleSubmit(handleFormSubmit)}
    >
      <h1 className={styles.title}>Sign up</h1>

      <div className="field">
        <label className="label" htmlFor={`${id}-email`}>
          Email
        </label>
        <input
          className="input"
          id={`${id}-email`}
          type="email"
          autoComplete="email"
          aria-invalid={!!errors.email}
          {...register("email")}
        />
        {errors.email && <p className="fieldError">{errors.email.message}</p>}
      </div>

      <div className="field">
        <label className="label" htmlFor={`${id}-password`}>
          Password
        </label>
        <input
          className="input"
          id={`${id}-password`}
          type="password"
          autoComplete="new-password"
          aria-invalid={!!errors.password}
          {...register("password")}
        />
        {errors.password && (
          <p className="fieldError">{errors.password.message}</p>
        )}
      </div>

      {errors.root && (
        <p className="formError" role="alert">
          {errors.root.message}
        </p>
      )}

      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Creating account…" : "Create account"}
      </Button>

      <p className={styles.switch}>
        Already have an account? <Link href="/login">Log in</Link>
      </p>
    </form>
  );
}
