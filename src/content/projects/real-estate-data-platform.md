---
title: Real-Estate Data Platform (IDEAS & IZAAT)
category: Data Engineering
summary: In-house tooling for large-scale real-estate data processing — a data-entry portal, an automated assessment tool and the ETL behind them.
order: 8
role: Engineer → Technical Project Lead
context: Software Incubator · 2017 — 2025
metric: 100K+ records/day · 500+ concurrent users
stack: [Python, Flask, Angular, React, Node.js, PostgreSQL, MySQL, Jenkins, Docker]
flow: [Raw property data, Flask ETL API, Standardise & QC (IZAAT), IDEAS portal, Feed delivery]
---

## The problem

Zillow's real-estate assessment data needed to be extracted, standardised and quality-checked at high volume. Much of that work was done by hand.

## What I built

- **IDEAS**, a data-entry portal with role-based access control that supports 500+ concurrent users. Processing efficiency rose by **45%**.
- **IZAAT**, an automated assessment tool with extraction, standardisation, quality-check and delivery modules. It cut manual analyst effort by **60%**.
- **A Python Flask ETL API** that processes **100K+ records a day** for preprocessing and feed generation.
- **Delivery practices.** Jenkins and Docker CI/CD took deployments from hours to minutes, and schema and query tuning made responses 40% faster.

## Outcome

I worked on this platform from data analyst to engineering lead, and later led the 8+ person team that ran it with 100% on-time delivery.
