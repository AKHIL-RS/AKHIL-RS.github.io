---
title: HelixID — Identity & Authorization for AI Agents
category: AI Agents · Decentralized Identity
summary: An open-source trust layer that replaces API keys with verifiable, scoped and revocable credentials for AI agents. Every action an agent takes can be checked and audited.
order: 2
current: true
role: Architect & technical lead
context: DgVerse · open source (Apache-2.0) · 2026 — present
metric: ~1–6 ms credential verification · no ledger on the hot path
stack: [TypeScript, Fastify, Prisma, PostgreSQL, W3C VC 2.0, DIDs (did:web · did:key · did:hedera), Ed25519, MCP, LangChain, Python SDK]
flow: [Agent onboarded, Agent-Authority VC (issuer), User consents at service, Delegated Grant VC, Agent presents VP, Service verifies locally, Audit trail]
links:
  - { label: 'helixid.dev', url: 'https://www.helixid.dev/' }
  - { label: 'GitHub', url: 'https://github.com/helixid/helixid' }
  - { label: 'Docs', url: 'https://docs.helixid.dev' }
---

## The problem

AI agents authenticate with static API keys. Those keys were designed for humans clicking through consent screens, not for autonomous software making decisions across organisations.

With API keys there is no delegation chain, no scoped authority, no trust between organisations, no revocation that really works, and no cryptographic audit trail of what an agent did and who allowed it.

## My role

I was the **architect and technical lead** of HelixID. I owned the overall system architecture, and led the engineering team that built the issuer API, the JavaScript and Python SDKs, the framework integrations, the operator console and the end-to-end demos.

## The approach: two issuers, one intersection

HelixID gives every agent a portable, verifiable and revocable credential instead of a key. Two credentials matter, and they come from different parties.

- **Agent-Authority VC.** Issued once by the HelixID issuer when the agent is onboarded. It sets the agent's ceiling: the most it could ever be allowed to do.
- **Delegated Grant VC.** Issued by a service provider after the user logs in and consents. It covers exactly what the user approved at that one service.

The agent's effective authority is the **intersection** of the two. A grant can never widen what the issuer allowed, and the agent can never exceed what the user approved. Private keys never leave custody, and the agent never signs anything itself.

## What I designed and led

- **An issuer and verifier API** (Fastify + Prisma). It issues credentials, hosts Bitstring Status Lists for revocation, and records every decision in an audit trail.
- **Local verification in the SDK.** A service verifies an agent's presentation in-process. DID documents and status lists are cached, so the verification path never touches a ledger.
- **Standards-based identity.** It uses W3C Verifiable Credentials 2.0 and DIDs, with `did:web` by default, `did:key` locally and **Hedera** (`did:hedera`) as an opt-in anchor.
- **Agent-to-agent delegation.** An agent can pass on a narrower slice of its authority to a sub-agent, with a configurable depth limit.
- **Framework integrations.** These include LangChain/LangGraph and MCP middleware in TypeScript, plus a Python SDK with CrewAI and MCP support. A protected MCP tool runs only after the agent's credential and scopes are verified.
- **An operator console** for onboarding agents, revoking credentials and browsing the audit log.
- **End-to-end demos.** A travel agent books across two independent providers with per-service user consent. An LLM concierge calls a protected MCP tool, showing read-only scopes, revocation and delegation.

## Performance

"DLT is slow" is the first objection, so verification was designed to stay off the ledger. Only the write path (DID anchoring and credential issuance) touches it.

| Operation | HelixID (warm cache) | JWT / OAuth |
|---|---|---|
| Credential verification | ~1–6 ms | 1–5 ms |
| Revocation check | ~0.01 ms | 50–200 ms (introspection) |

A single LLM call takes 500 ms to 5 s, so verification at around 5 ms is noise in an agent's latency budget. For very high-frequency calls, an optional session bridge verifies the credential once and then issues a short-lived EdDSA JWT.
