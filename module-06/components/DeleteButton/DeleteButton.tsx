"use client";

import { Trash2 } from "lucide-react";
import { Button } from "@/components/Button/Button";

// Крок 8. Отримайте recipeId через пропси й викличте дію за кліком
export function DeleteButton() {
  return (
    <Button variant="danger">
      <Trash2 size={18} />
      Delete
    </Button>
  );
}
