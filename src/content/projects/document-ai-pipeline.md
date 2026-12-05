---
title: Enterprise Document AI Pipeline
category: Generative AI
summary: End-to-end pipeline that parses, extracts and enriches data from PDFs, TSVs and spreadsheets using fine-tuned models on Vertex AI.
order: 4
role: Technical lead
context: Software Incubator · 2025
metric: 95%+ extraction accuracy
stack: [Vertex AI, Gemini, OpenAI, LoRA / QLoRA, Python, PostgreSQL, GCP]
flow: [PDF · TSV · Excel, Parse & normalise, Fine-tuned LLM extraction, Validate & enrich, Database]
---

## The problem

Business data arrived as a mix of PDFs, TSVs and Excel files with inconsistent layouts. Extracting it by hand was slow, and generic models weren't accurate enough on domain-specific documents.

## What I built

- **Fine-tuned extraction models.** LoRA and QLoRA fine-tuning on Vertex AI for domain-specific classification and field extraction.
- **Multi-step orchestration.** Parsing, extraction, enrichment and validation run as one pipeline, with dynamic database integration at the end.
- **Mixed model strategy.** OpenAI, Gemini and open-source LLMs are used where each performs best, for extraction, summarisation and structured output.
- **MLOps foundations**: model versioning, experiment tracking and continuous deployment.

## Outcome

**95%+ extraction accuracy** on enterprise documents. The pipeline now handles work that previously needed manual data entry.
