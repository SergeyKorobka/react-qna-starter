import { cacheLife } from "next/cache";

export async function getCuisines() {
  "use cache";
  cacheLife("hours");

  const res = await fetch(`${process.env.API_URL}/cuisines`, {
    headers: { Authorization: `Bearer ${process.env.API_TOKEN}` },
  });

  if (!res.ok) {
    throw new Error("Failed to load cuisines");
  }

  const cuisines: string[] = await res.json();
  return cuisines;
}
