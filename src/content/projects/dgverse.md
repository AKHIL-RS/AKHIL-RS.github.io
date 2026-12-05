---
title: DgVerse — Web3 Credential Platform
category: Blockchain
summary: Enterprise platform for issuing and verifying tamper-proof credentials on Hedera Hashgraph, used for over a million certificates.
order: 6
role: Senior Blockchain Developer · blockchain lead
context: Wayfyr Info
metric: 1M+ credentials · 60% lower transaction costs
stack: [Hedera HCS / HTS, Next.js, TypeScript, IPFS, W3C Verifiable Credentials, DIDs, ZKPs]
flow: [Issuer dashboard, Credential + DID binding, Mint NFT / SBT on Hedera, Share & verify]
links: [{ label: 'dgverse.in', url: 'https://dgverse.in' }]
---

## The problem

Paper and PDF certificates are easy to forge and slow to verify. Organisations needed credentials that anyone could verify instantly, without giving up the holder's privacy.

## What I built

- **The complete on-chain infrastructure on Hedera.** Credential flows were designed for high throughput, low latency and low cost.
- **W3C Verifiable Credentials with DID-based identity**, so certificates are bound to their holder and can be verified instantly.
- **A tokenisation engine** that issues certificates and achievements as NFTs and Soul Bound Tokens, with full lifecycle management: mint, freeze, revoke and track.
- **Zero-knowledge proof patterns** for selective disclosure, so holders reveal only what a verifier needs.
- **An enterprise SaaS dashboard** with integrations for LinkedIn, job portals and organisational systems.

## Outcome

**1M+ credentials** issued on Hedera. Optimising Consensus Service and Token Service usage cut **transaction costs by 60%**.
