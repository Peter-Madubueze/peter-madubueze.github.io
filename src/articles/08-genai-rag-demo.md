# Building a Transparent Python RAG Demo with Grounded, Cited Answers

*A local retrieval-augmented generation demo that answers questions over a sample document set, shows BM25 scores, and cites the passages behind each answer.*

## Executive Summary / Context

Retrieval-augmented generation is one of the most practical patterns in applied AI, and one of the easiest to hide behind a framework. After using RAG in CPP Mastermind, I wanted a compact open-source repository that a hiring manager or engineer could read from top to bottom. [genai-rag-demo](https://github.com/Peter-Madubueze/genai-rag-demo) is that demo: a local Python application that loads sample notes, retrieves relevant passages, and answers through a small web interface.

The point of the project is transparency. The default path needs no API keys. A question goes in, retrieved chunks come back with scores, and the answer cites the passages it used. If the documents do not contain the answer, the system should say so rather than improvise.

> **Key takeaway:** In a RAG system, chunking, retrieval relevance, and missing-answer behavior matter more than a flashy interface. Showing the retrieved passages next to the answer makes failures visible.

This is a runnable local demonstration, not a deployed production service.

## Problem & Constraints

Many public RAG demos ask the reader to trust a black box. A question goes in, a paragraph comes out, and nobody can see whether retrieval found the right passage or the model filled a gap from general knowledge. That is a poor teaching artifact and a poor review artifact.

The constraints were inspectability, local reproducibility, and honest scope. The sample documents had to live in the repository so anyone cloning it could run the same queries. The default generator had to work without credentials. An optional language-model path could exist, but the demo could not depend on it. The project also had to stay clearly separate from CPP Mastermind's production RAG system. The sample notes are original educational text written for the demo. They are not certification exam items, and they do not report product metrics.

## Architecture & System Design

The pipeline has four stages. First, `rag_demo/loader.py` reads Markdown and text notes from `data/documents/`. The sample knowledge base covers security management, cloud governance for cloud platforms such as AWS, and exam-prep concepts related to knowledge-base design.

Second, `rag_demo/chunker.py` splits documents by heading and paragraph, with overlap. Default settings target about 700 characters per chunk with 120 characters of overlap, so a passage is large enough to answer from and small enough to rank.

Third, `rag_demo/retrieval.py` scores chunks with Okapi BM25. The default retrieval count is four. Each returned chunk carries a relevance score, which the interface displays. The local app screenshot shows this directly: a question about least privilege, BM25 scores on retrieved chunks, and a grounded answer with citations.

Fourth, `rag_demo/synthesis.py` builds the answer from the retrieved chunks. Without an LLM key, it extracts relevant sentences and cites them as `[1]`, `[2]`, and so on. If `OPENAI_API_KEY` is set, `rag_demo/llm.py` can call an OpenAI-compatible chat completions endpoint and still falls back to extractive synthesis if that call fails.

`rag_demo/pipeline.py` wires load, chunk, retrieve, and synthesize. `rag_demo/app.py` serves a FastAPI UI and JSON API. Health and query endpoints report document counts, chunk counts, retriever type, generator mode, citations, and sources. Pytest covers loading, chunking, BM25 ranking, extractive and fallback synthesis, a mocked LLM client, and the API routes.

## Key Trade-Offs & Design Decisions

The first decision was BM25 over a hosted vector database. For a small local corpus, lexical ranking is inspectable, dependency-light, and good enough to show retrieval working. A production CPP Mastermind-scale system can justify heavier retrieval. A teaching demo should not hide the ranking step.

The second decision was extractive answers by default. An extractive generator makes groundedness obvious because the sentences come from retrieved chunks. An optional LLM path is useful, but it is not required to review the system.

The third decision was a small original corpus over a large scraped dataset. Three documents and a few dozen chunks are enough to demonstrate the pipeline. They also keep the repository self-contained.

The fourth decision was to show citations and source chunks in the UI. If retrieval is wrong, the reader can see it. That is more valuable than a smoother paragraph with no evidence.

## Verification, Scope & Production Readiness

The repository on `main` is a local Python RAG demo with a web interface, local retrieval, an optional LLM hook, and automated tests. The default setup runs without API keys. The screenshot in this article is a capture of the app running locally, answering "How does least privilege support a security management program?" with citations and BM25-scored chunks.

This project is not a deployed production service. It is not the CPP Mastermind tutor. It does not claim live user metrics. Tests are local. The FastAPI app is meant to run on a developer machine.

## Lessons Learned & Next Steps

Chunking and retrieval quality dominate the user-visible answer. If the wrong passage is retrieved, a stronger generator can still produce a confident miss. Showing scores and citations is the fastest way to debug that. Missing-answer behavior is part of the product, not an edge case.

The next steps for a production RAG system would be evaluation sets, citation audits, access control around private documents, and monitoring of retrieval misses. Those belong to a live product. For this repository, the right next step is to keep the demo readable: small corpus, visible retrieval, tests that fail when grounding breaks. A transparent local RAG demo is more useful in a portfolio than a hosted black box with no evidence trail.

*Tags: Generative AI, RAG, Python, LLM Engineering, AI Product*
