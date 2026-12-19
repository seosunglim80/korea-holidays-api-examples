"""Minimal Korea Data Toolkit client. The API key comes from the RAPIDAPI_KEY environment variable."""
import os

import requests

HOST = "korea-data-toolkit1.p.rapidapi.com"


def kdt(path: str, **params) -> dict:
    key = os.environ.get("RAPIDAPI_KEY")
    if not key:
        raise SystemExit("Set the RAPIDAPI_KEY environment variable (see .env.example).")
    r = requests.get(
        f"https://{HOST}{path}",
        params=params,
        headers={"X-RapidAPI-Key": key, "X-RapidAPI-Host": HOST},
        timeout=10,
    )
    if not r.ok:
        raise RuntimeError(f"{r.status_code}: {r.text}")
    return r.json()
