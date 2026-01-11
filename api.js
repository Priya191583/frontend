export async function translateText(data) {
  const response = await fetch("http://localhost:8000/translate", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  if (!response.ok) {
    throw new Error("API failed");
  }

  return await response.json();
}
