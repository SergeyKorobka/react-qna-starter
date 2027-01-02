import { parseSetCookie } from "set-cookie-parser";
import type { AuthFormValues } from "@/schemas/auth";
import type { Session } from "@/types/session";

type ErrorResponse = {
  message?: string;
};

// Бекенд ставить куку у відповіді, але цю відповідь отримує сервер Next.js,
// а не браузер. Тому дістаємо куку звідси, а в браузер її поставить Server Action.
function getSession(res: Response): Session {
  const cookie = parseSetCookie(res, { map: true }).session;

  if (!cookie) {
    throw new Error("Could not start a session. Try again.");
  }

  return { value: cookie.value, maxAge: cookie.maxAge };
}

// Крок 1. Функція registerUser: POST /auth/register, за зразком loginUser

export async function loginUser(values: AuthFormValues) {
  const res = await fetch(`${process.env.API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(values),
  });

  if (!res.ok) {
    const errorData: ErrorResponse = await res.json();
    throw new Error(errorData.message ?? "Could not log in. Try again.");
  }

  return getSession(res);
}

// Крок 4. Функція logoutUser: POST /auth/logout із заголовком Cookie
