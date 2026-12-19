"""Hangul utilities. Run: RAPIDAPI_KEY=xxx python hangul.py"""
from client import kdt

name = kdt("/v1/hangul/romanize", text="김민수", mode="name")
print(name["full"], "/", name["western"])  # Kim Minsu / Minsu Kim

print(kdt("/v1/hangul/initials", text="김민수")["initials"])  # ㄱㅁㅅ
print(kdt("/v1/hangul/amount", number="12345000")["check_style"])  # 금 일천이백삼십사만오천원정
