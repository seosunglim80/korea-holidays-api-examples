// Romanize a Korean name, extract initial consonants, and write an amount in Korean words.
// Run: RAPIDAPI_KEY=xxx node hangul.mjs
import { kdt } from "./client.mjs";

const name = await kdt("/v1/hangul/romanize", { text: "김민수", mode: "name" });
console.log(name.full, "/", name.western); // Kim Minsu / Minsu Kim

const initials = await kdt("/v1/hangul/initials", { text: "김민수" });
console.log(initials.initials); // ㄱㅁㅅ

const amount = await kdt("/v1/hangul/amount", { number: 12345000 });
console.log(amount.check_style); // 금 일천이백삼십사만오천원정
