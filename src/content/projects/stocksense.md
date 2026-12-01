---
title: StockSense
summary: A swing-trading app that turns technical indicators into scored, confidence-rated signals across daily, weekly and monthly timeframes.
tags:
  - Python
  - FastAPI
  - Flutter
  - Google Gemini API
  - Finnhub API
  - SQLite / PostgreSQL
  - Redis
github: https://github.com/BPUPitchaya/StockSense
demo: https://stock-sense-wheat.vercel.app/
order: 1
featured: true
status: Live
---

StockSense is a swing-trading application built around a simple question: given what the
indicators actually say right now, is this a trade or is it noise? It pairs a Python/FastAPI
backend with a Flutter frontend that runs on mobile and on the web from the same codebase.

## What it does

The backend computes a standard technical toolkit — RSI, MACD, Bollinger Bands, volume, ADX,
and the 50- and 200-day moving averages — and runs the same analysis across daily, weekly and
monthly timeframes. On top of that it produces stock predictions with a confidence score, keeps
a portfolio in a database, and can generate written analysis of a ticker through the Google
Gemini API. Everything is exposed as a RESTful API.

The Flutter client is built around four screens: a signals view with buy/sell recommendations,
portfolio management, a stock detail view with charts, and a predictions screen that shows
whether a signal is confirmed across timeframes. Search ties it together.

## Two decisions worth explaining

**Weighted scoring instead of a single oracle indicator.** Rather than trusting one signal,
predictions come from a weighted score across all of the indicators above, then get filtered by
trend strength — ADX above 20 — so that signals generated in a directionless chop are discarded
rather than reported with false confidence. The confidence score is the output of that
aggregation, not a number bolted on afterwards.

**The AI layer degrades instead of breaking.** Gemini writes the narrative analysis, but if no
API key is configured the service falls back to a rule-based explanation derived from the same
indicator values. That means a fresh clone runs end to end with no credentials, and the AI
features are an enhancement rather than a hard dependency.

## Running and deploying it

Locally it runs on SQLite with `flutter run -d chrome` for the client. The production setup
targets Render with Postgres and Redis, configured through environment variables for the
Finnhub and Gemini keys, the JWT secret and the admin credentials.
