"use server";

import { redirect } from "next/navigation";
import { authFormSchema } from "@/schemas/auth";
import { loginUser } from "@/services/auth";
import type { Session } from "@/types/session";

// Крок 2. Замініть console.log: поставте куку session у браузер.
// Функція без export: у файлі з "use server" кожна експортована функція стає дією,
// яку можна викликати з браузера. Ця функція допоміжна.
async function saveSession(session: Session) {
  console.log("Сесія діє, секунд:", session.maxAge);
}

// Крок 2. Дія registerAction, за зразком loginAction

export async function loginAction(values: unknown) {
  const result = authFormSchema.safeParse(values);

  if (!result.success) {
    return { error: "Check your email and password." };
  }

  try {
    const session = await loginUser(result.data);
    await saveSession(session);
  } catch (error) {
    return {
      error:
        error instanceof Error ? error.message : "Could not log in. Try again.",
    };
  }

  redirect("/recipes");
}

// Крок 4. Дія logoutAction
