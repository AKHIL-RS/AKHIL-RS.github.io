---
title: Self-Healing AI Web Scraping Platform
category: Agentic AI · Automation
summary: AI records how to navigate a website once; Playwright replays it at scale with no AI. When a site changes, an agent repairs the template in a sandbox before it goes back into production.
order: 1
current: true
role: Architect & technical lead
context: Software Incubator · 2026 — present
metric: Record once with AI · replay at scale with zero LLM calls
stack: [TypeScript, Node.js, Playwright, Redis Streams, PostgreSQL, Fastify, React 19, MinIO, Docker, Ollama · Claude · OpenAI · Gemini · Grok]
flow: [Prompt + URL, AI records actions, Versioned JSON template, Sandbox test & heal, Verified or human review, Replay at scale — no AI]
---

## The problem

Collecting documents from many public-record websites, such as county land records, means dealing with sites that all work differently, change without notice, and sit behind logins, CAPTCHAs and rate limits.

Hand-written scrapers break constantly. Running an LLM on every page of every run is slow, expensive and non-deterministic.

## The key idea: record with AI, run without it

The system works in two phases that never mix.

1. **Record.** An AI drives a real browser one action at a time and saves the session as a JSON **template**. The AI never writes selectors: the page is turned into numbered elements and the model picks a number. Only locator strategies that match exactly one element are kept.
2. **Run.** Playwright replays the template deterministically, with no AI involved. A broken step fails loudly with a screenshot instead of silently returning bad data.

The result is the flexibility of an AI agent at record time, and the speed, cost and predictability of a normal script at run time.

## What I built

- **Self-healing templates.** When a site changes, the live page is handed back to the AI, which repairs the template in a **sandbox**. A repair is saved only if a full replay passes checks: no dropped steps, duplicate-check keys built and valid downloads.
- **A template lifecycle with versions.** Each version moves from created, to sandbox tested or healed, to verified, with an optional human review. Production runs use only verified versions.
- **A multi-provider LLM chain.** It can use local Ollama models, Claude, OpenAI, Gemini or Grok; the first one that works answers. A `human` provider lets an operator take over the browser when needed.
- **Distributed agents on Redis Streams.** A run worker, a heal agent and a template agent can each scale horizontally. Two-phase *discover / extract* runs process records in parallel. Loops checkpoint after every iteration so a run can resume, and hash-based duplicate checks skip anything already collected.
- **Resilience at the browser layer.** A proxy pool with health checks and mid-run failover, site logins managed centrally and never printed or returned by the API, CAPTCHA solving, and browser fingerprint randomisation.
- **An operations control room** built in React 19. Operators get live run logs, a screenshot of every sandbox step, a visual template editor, schedules, human review queues, and analytics.
- **Enterprise access control.** Role-based rights with groups, per-template grants, scrypt-hashed passwords, API tokens and a full audit log. Every request is checked by the gateway.
- **A browser extension** for recording templates by clicking through a site. Jenkins-driven builds and deploys push the agents to client machines.

## Engineering quality

- About 37K lines of strictly-typed TypeScript in the backend, with an HTTP API documented in OpenAPI.
- **300+ automated test files** across the agents, the gateway and the UI, run in CI on every change.
- Containerised with Docker. Output streams live to MinIO object storage.
