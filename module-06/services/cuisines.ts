// Крок 4. Кеш: "use cache" і cacheLife("hours")
export async function getCuisines() {
  const res = await fetch(`${process.env.API_URL}/cuisines`, {
    headers: { Authorization: `Bearer ${process.env.API_TOKEN}` },
  });

  if (!res.ok) {
    throw new Error("Failed to load cuisines");
  }

  const cuisines: string[] = await res.json();
  return cuisines;
}
