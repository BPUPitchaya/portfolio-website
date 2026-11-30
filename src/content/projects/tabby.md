---
title: Tabby
summary: A mobile finance tracker that also settles flatmate bills, with AI handling categorisation, natural-language entry and plain-English questions about your spending.
tags:
  - React Native
  - TypeScript
  - Expo
  - Supabase
  - PostgreSQL
  - Gemini API
  - Sentry
github: https://github.com/BPUPitchaya/Tabby
order: 2
featured: false
---

Tabby is a personal finance tracker for people who also share a flat. The tracking half is
what you would expect; the interesting half is that household expenses, chores and balances
live in the same app, so splitting rent with a flatmate and watching your own budget are not
two separate tools.

## What it does

**Transactions.** Enter them manually or let the AI do the work: it auto-categorises, scans
receipts, and parses natural language, so "coffee $6 at Starbucks" becomes a categorised
transaction. Everything exports to CSV.

**Budgeting.** AI-suggested budgets, a live spending pie chart, and natural-language Q&A over
your own spending data — you can ask about your spending in plain English and get an answer
with a trend summary rather than having to build a report.

**Bills and goals.** Recurring bills with due-date reminders, plus savings goals with progress
tracking.

**Flat.** Shared expense splitting with running balances, AI-parsed split entry, recurring
chores that can be fixed or rotating with their own reminders, friend requests, and a flat
health score that summarises how the household is doing.

## Two decisions worth explaining

**AI calls never leave the backend.** Gemini is reached through a Supabase Edge Function acting
as a proxy, so no model key is shipped inside the app bundle. The client sends a request to its
own backend; the backend holds the credential. That also means prompt changes ship as a
function deploy instead of an app-store release.

**Supabase doing the heavy lifting.** Postgres, Auth, Edge Functions and Row Level Security
come from one service, with RLS as the actual enforcement boundary for who can see which flat's
expenses rather than client-side filtering. The stack is Expo (React Native + TypeScript, SDK 57) with NativeWind for styling, Expo Router for navigation, and Sentry for crash reporting.
