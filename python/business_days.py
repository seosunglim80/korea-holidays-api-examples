"""Add and count Korean business days. Run: RAPIDAPI_KEY=xxx python business_days.py"""
from client import kdt

# Friday 2027-02-05 + 1 business day -> Wednesday 2027-02-10
# (Seollal Feb 6-8 plus the substitute holiday on Feb 9).
added = kdt("/v1/business-days/add", date="2027-02-05", days=1)
print(f"{added['start_date']} + {added['days']} business day = {added['result']['date']} ({added['result']['weekday']})")

count = kdt("/v1/business-days/count", start="2027-02-01", end="2027-02-28")
print(f"Feb 2027: {count['business_days']} business days, {count['holiday_days']} weekday holidays")
