---
title: watchdog
summary: An intrusion detection and prevention system that classifies live network traffic with a Random Forest model and explains what it caught in plain English.
tags:
  - Python
  - Machine Learning
  - Scikit-learn
  - PyQt6
  - Scapy
  - Llama 3 / Ollama
  - Network Security
github: https://github.com/BPUPitchaya/watchdog
order: 3
featured: false
---

watchdog is an AI-powered network intrusion detection and prevention system. It watches traffic
in real time, classifies it with a machine learning model, and can respond to a threat without
waiting for a human — all from a desktop app, and all on the machine it is running on.

## What it does

Packets are captured and analysed live with Scapy. A Random Forest classifier trained on the
NSL-KDD dataset decides whether what it sees is normal or an attack. A PyQt6 dashboard shows
the result as real-time visualisations, and an automated response layer can block an offending
IP through macOS `pfctl`, with a timeout that unblocks it again so a false positive does not
cut the network off permanently.

There is also an interactive attack simulation mode, which generates the traffic patterns the
classifier is looking for. That exists for a practical reason: demonstrating an IDS normally
requires an attacker, and this lets the detection path be shown end to end without one.

## Two decisions worth explaining

**The AI assistant runs locally.** Detected threats are explained in plain English by Llama 3
through Ollama, on the same machine. For a tool whose whole job is inspecting network traffic,
shipping that traffic to a third-party API to be described would undercut the premise — so the
model is local, and the app has no phone-home and no auto-update.

**Prevention has a safety valve.** Automated firewall blocking is the feature most likely to
cause damage when the classifier is wrong, so blocks are timeout-based and self-expiring rather
than permanent. The system can act on its own without requiring that it always be right.
