"""List Korean public holidays for a year. Run: RAPIDAPI_KEY=xxx python holidays.py 2027"""
import sys

from client import kdt

year = sys.argv[1] if len(sys.argv) > 1 else "2027"
for h in kdt("/v1/holidays", year=year)["holidays"]:
    print(f"{h['date']}  {h['type']:<10}  {h['name_en']}")

day = kdt("/v1/holidays/check", date="2027-02-09")
print(f"\n2027-02-09 is a business day? {day['is_business_day']}", [h["name_en"] for h in day["holidays"]])
