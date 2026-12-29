import { RecipeForm } from "@/components/RecipeForm/RecipeForm";

// Крок 6. Отримайте кухні через getCuisines і передайте їх у форму
export default function NewRecipePage() {
  return <RecipeForm cuisines={[]} />;
}
