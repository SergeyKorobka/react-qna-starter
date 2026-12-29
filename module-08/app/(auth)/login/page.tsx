import type { Metadata } from "next";
import { LoginForm } from "@/components/LoginForm/LoginForm";

export const metadata: Metadata = {
  title: "Log in",
};

export default function LogInPage() {
  return <LoginForm />;
}
