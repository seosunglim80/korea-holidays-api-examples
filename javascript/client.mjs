// Minimal Korea Data Toolkit client (Node.js 18+, no dependencies).
// The API key is read from the RAPIDAPI_KEY environment variable. Never hard-code it.
const HOST = "korea-data-toolkit1.p.rapidapi.com";

export async function kdt(path, params = {}) {
  const key = process.env.RAPIDAPI_KEY;
  if (!key) throw new Error("Set the RAPIDAPI_KEY environment variable (see .env.example).");

  const url = new URL(path, `https://${HOST}`);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, String(v));

  const res = await fetch(url, { headers: { "X-RapidAPI-Key": key, "X-RapidAPI-Host": HOST } });
  const body = await res.json();
  if (!res.ok) throw new Error(`${res.status}: ${JSON.stringify(body)}`);
  return body;
}
