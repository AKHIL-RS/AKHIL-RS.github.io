---
title: DHIS — Distributed Health Information System
category: Blockchain · Privacy
summary: An open-source platform for sharing medical records where patients hold cryptographic control over who sees their data, and for how long.
order: 7
role: Co-architect
context: Open source
metric: End-to-end encrypted · time-bound, revocable access
stack: [Next.js 14, TypeScript, Hedera HCS / HFS, IPFS (Pinata), AES-256-GCM, ECDH, TanStack Query]
flow: [Patient DID, Encrypt (AES-256-GCM), Store on IPFS, Audit trail on Hedera HCS, Time-bound provider access]
---

## The problem

Medical records are spread across providers, and patients rarely control who can see them. A shared system has to be both auditable and private, which is hard to achieve with a central database.

## What I built

- **End-to-end encryption.** Records are encrypted with AES-256-GCM, and ECDH key exchange means only authorised parties can decrypt them.
- **Immutable audit trail** on the Hedera Consensus Service, with encrypted payloads on IPFS.
- **Time-bound access control.** Access expires automatically, can be revoked, and is managed through cryptographic sessions.
- **DID-based identity** with a public key infrastructure for secure key exchange between patients and providers.
- **Secure PDF streaming** with no plaintext stored on servers, designed around HIPAA data-handling principles.
