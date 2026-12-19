# Korea Data Toolkit API examples

![Korea Data Toolkit API](assets/cover.png)

Copy-paste JavaScript and Python examples for the **[Korea Data Toolkit API](https://rapidapi.com/seosunglim80/api/korea-data-toolkit1)**: Korean public holidays (including substitute and temporary holidays), business-day math, and Hangul utilities such as name romanization and Korean amount words.

> Generic holiday libraries often miss Korea's **substitute holidays (대체공휴일)**, one-off **temporary holidays (임시공휴일)** and **election days**. This API syncs weekly from the official KASI source and returns an explicit error for years it has no data for, instead of guessing.

## Quick example

Friday, Feb 5, 2027 plus one business day is **Wednesday, Feb 10**, not Monday. Seollal runs Feb 6–8 and the Sunday overlap creates a substitute holiday on Feb 9.

```bash
curl "https://korea-data-toolkit1.p.rapidapi.com/v1/business-days/add?date=2027-02-05&days=1" \
  -H "X-RapidAPI-Key: $RAPIDAPI_KEY" \
  -H "X-RapidAPI-Host: korea-data-toolkit1.p.rapidapi.com"
```

```json
{
  "start_date": "2027-02-05",
  "days": 1,
  "result": {
    "date": "2027-02-10",
    "weekday": "Wednesday",
    "is_weekend": false,
    "is_holiday": false,
    "is_business_day": true,
    "holidays": []
  }
}
```

## Read more

- [How to calculate Korean business days (and why substitute holidays break your code)](https://dev.to/seosunglim80/how-to-calculate-korean-business-days-and-why-substitute-holidays-break-your-code-1acg) on DEV Community

## Getting started

1. Open the [Korea Data Toolkit API on RapidAPI](https://rapidapi.com/seosunglim80/api/korea-data-toolkit1) and subscribe to the free **BASIC** plan (500 requests/month, no card needed).
2. Copy your key from the RapidAPI dashboard and set it as an environment variable. **Do not commit it.**

   ```bash
   export RAPIDAPI_KEY=your-key        # macOS / Linux
   setx RAPIDAPI_KEY your-key          # Windows (open a new terminal afterwards)
   ```

3. Run an example.

   **JavaScript (Node.js 18+, no dependencies)**

   ```bash
   cd javascript
   node business-days.mjs
   node holidays.mjs 2027
   node hangul.mjs
   ```

   **Python 3.8+**

   ```bash
   cd python
   pip install -r requirements.txt
   python business_days.py
   python holidays.py 2027
   python hangul.py
   ```

## Endpoints

| Endpoint | What it does | Example |
|---|---|---|
| `GET /v1/holidays` | Public holidays for a year (optional `month`) | `?year=2027` |
| `GET /v1/holidays/check` | Is this date a weekend, holiday or business day? | `?date=2027-02-09` |
| `GET /v1/holidays/years` | Years with official data | |
| `GET /v1/business-days/add` | Add or subtract business days | `?date=2027-02-05&days=1` |
| `GET /v1/business-days/count` | Business days in an inclusive range | `?start=2027-02-01&end=2027-02-28` |
| `GET /v1/hangul/romanize` | Romanize text or a Korean name | `?text=김민수&mode=name` → `Kim Minsu` |
| `GET /v1/hangul/initials` | Initial consonants for search | `?text=김민수` → `ㄱㅁㅅ` |
| `GET /v1/hangul/disassemble` | Split syllables into jamo | `?text=한글` → `ㅎㅏㄴㄱㅡㄹ` |
| `GET /v1/hangul/amount` | Numbers in Korean words | `?number=12345000` → `천이백삼십사만오천` |

Each holiday has `date`, `name_ko`, `name_en` and `type` (`public`, `substitute`, `temporary`, …). Errors share one JSON format with an HTTP status and a code such as `DATA_NOT_AVAILABLE`.

## Use cases

- **HR and payroll:** pay dates and leave balances that respect Korean holidays
- **Logistics:** delivery ETAs that skip Seollal and Chuseok
- **Fintech and KYC:** romanized Korean names that match passport spelling, amounts written in Korean for contracts
- **AI agents:** answer "is next Monday a business day in Korea?" with official data

## Security

These examples read the key from `RAPIDAPI_KEY` only. `.env` is in `.gitignore`. If you ever leak a key, rotate it in the RapidAPI dashboard.

## License

Examples are MIT licensed. The API itself is a paid service with a free tier: see the [pricing on RapidAPI](https://rapidapi.com/seosunglim80/api/korea-data-toolkit1).
