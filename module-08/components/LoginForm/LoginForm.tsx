"use client";

import { useEffect, useId } from "react";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { loginAction } from "@/actions/auth";
import { Button } from "@/components/Button/Button";
import { authFormSchema, type AuthFormValues } from "@/schemas/auth";
import styles from "./LoginForm.module.css";

export function LoginForm() {
  const id = useId();

  const {
    register,
    handleSubmit,
    reset,
    setError,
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

  // Після успіху дія переходить на /recipes, сюди повертається лише помилка.
  const handleFormSubmit = async (values: AuthFormValues) => {
    const result = await loginAction(values);

    setError("root", { message: result.error });
  };

  return (
    <form
      className={styles.form}
      noValidate
      onSubmit={handleSubmit(handleFormSubmit)}
    >
      <h1 className={styles.title}>Log in</h1>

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
          autoComplete="current-password"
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
        {isSubmitting ? "Logging in…" : "Log in"}
      </Button>

      <p className={styles.switch}>
        No account yet? <Link href="/register">Sign up</Link>
      </p>
    </form>
  );
}
