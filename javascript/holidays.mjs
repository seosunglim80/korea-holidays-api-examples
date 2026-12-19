// List Korean public holidays for a year, and check a single date.
// Run: RAPIDAPI_KEY=xxx node holidays.mjs 2027
import { kdt } from "./client.mjs";

const year = process.argv[2] ?? "2027";
const { holidays } = await kdt("/v1/holidays", { year });
for (const h of holidays) console.log(`${h.date}  ${h.type.padEnd(10)}  ${h.name_en}`);

const day = await kdt("/v1/holidays/check", { date: "2027-02-09" });
console.log(`\n2027-02-09 is a business day? ${day.is_business_day}`, day.holidays.map((h) => h.name_en));
