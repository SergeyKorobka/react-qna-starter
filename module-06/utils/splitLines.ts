// Кожен рядок тексту стає окремим елементом масиву, порожні рядки пропускаємо.
export function splitLines(text: string) {
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line !== "");
}
