// Add business days and count business days, skipping Korean public and substitute holidays.
// Run: RAPIDAPI_KEY=xxx node business-days.mjs
import { kdt } from "./client.mjs";

// Friday 2027-02-05 + 1 business day. Seollal (Feb 6-8) plus a substitute holiday (Feb 9)
// push the answer to Wednesday 2027-02-10, not Monday 2027-02-08.
const added = await kdt("/v1/business-days/add", { date: "2027-02-05", days: 1 });
console.log(`${added.start_date} + ${added.days} business day = ${added.result.date} (${added.result.weekday})`);

// Business days in February 2027 (inclusive range).
const count = await kdt("/v1/business-days/count", { start: "2027-02-01", end: "2027-02-28" });
console.log(`Feb 2027: ${count.business_days} business days, ${count.holiday_days} weekday holidays`);
