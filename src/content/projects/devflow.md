---
title: DevFlow
summary: An async standup and team-health platform built as a Turborepo monorepo — one repo holding a Next.js API, a web dashboard and an Expo mobile app.
tags:
  - Next.js
  - TypeScript
  - Turborepo
  - Prisma
  - PostgreSQL
  - React Native
  - Pusher
github: https://github.com/BPUPitchaya/DevFlow
order: 4
featured: false
status: Early-stage
---

DevFlow is an asynchronous daily standup and team-health platform for small dev teams. It is
also, openly, a learning project: I built it to work through full-stack architecture across
three deployment targets in a single repository, and that monorepo structure is the part of it
I would actually point at.

## Scope, honestly

Per its own README: early-stage and demo-grade. The core flows work against seeded data, but
expect rough edges and missing production hardening. It is not deployed, not load-tested, and
not intended for production use. I would rather say that than dress it up.

## What it does

Developers submit standups from the mobile app — what was completed, what they are focused on
now, what is blocking them. Those land in a team activity feed with comments and reactions.
Blockers are tracked separately and surface in a basic bottleneck analytics view on the web
dashboard. Users and teams are role-based, and Pusher delivers notifications in real time.

## The interesting part: one repo, three targets

The whole thing is a Turborepo monorepo: a Next.js API, a Next.js web dashboard and an Expo
React Native app, sharing types and a Prisma schema against Postgres. That means the standup
payload the mobile app sends and the shape the dashboard renders are the same definition rather
than two hand-synced copies, and a schema change propagates to both clients through the type
system instead of through a bug report.

Getting that boundary right — what genuinely belongs in a shared package versus what is
app-specific and should stay put — was the actual exercise, and it is the thing I took away
from building it.
