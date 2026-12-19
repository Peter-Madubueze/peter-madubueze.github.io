# Implementing a Company-Grounded AI Customer Representative for an Oil and Gas Client

*How grounding an assistant in approved company information creates more consistent access to business and service details, and why scope boundaries matter in B2B energy work.*

## Executive Summary / Context

Through Raccoon Technology Company Limited (Raccoon Networks), I implemented an AI customer representative for an oil and gas client. The client is described only as an Oil and Gas Client. The solution was designed to respond from the client's own company-specific business and service information, so customers and stakeholders could get more consistent answers than scattered documents or ad hoc replies usually provide.

This engagement is part of my applied AI portfolio because it shows a different product problem from a public study app or a market-analysis tool. The user is not exploring a syllabus or a ticker. The user is asking what a company does, how its services work, and how to start a conversation. In that setting, a fluent wrong answer is worse than a slower human reply.

> **Key takeaway:** For a company-facing assistant, knowledge curation and scope discipline matter as much as model choice. The assistant is only as reliable as the approved information behind it.

Results for this engagement are qualitative. I do not claim quantitative before-and-after metrics.

## Problem & Constraints

In B2B energy and industrial services, prospective clients, vendors, and commercial partners ask recurring questions about capabilities, service lines, and how to initiate an inquiry. When those answers live across brochures, old emails, or whoever happens to pick up the phone, wording drifts and response time varies.

The client needed a practical way to give customers and stakeholders more consistent access to accurate business and service information. The risk was equally clear: an open-ended chatbot can invent details, wander off-brand, or speak with more commercial certainty than the company has approved.

The constraints were confidentiality, accuracy, and scope. Public writing about the engagement cannot name the client. The assistant had to stay grounded in verified company material. It also had to remain an informational representative, not an unsupervised commercial actor quoting prices, contracts, or binding technical commitments.

## Architecture & System Design

The workflow started with a knowledge audit, not a model demo. I organized the client's approved business and service descriptions as the grounding source. That source defined what the assistant was allowed to treat as company fact.

System instructions then constrained tone and scope. Replies were meant to stay factual, consistent, and faithful to the company material. Sample responses were reviewed against company terminology and service descriptions. The quality bar was consistency with approved language, not conversational improvisation.

The interaction design is a customer-inquiry workflow. A stakeholder asks a recurring informational question. The assistant answers from the curated company source. If the question falls outside documented business and service details, the responsible design is to stop, not to guess.

For a B2B production setting, I treat two additional guardrails as standard design practice. The first is an explicit refusal boundary around unverified pricing, contract terms, or binding technical commitments. The second is a clean escalation path to a human representative when an inquiry leaves approved documentation. Those guardrails are how this pattern should scale. They are also the difference between a useful information channel and a reputational risk.

## Key Trade-Offs & Design Decisions

The first decision was company-specific grounding over general model knowledge. A stronger model does not fix a weak or unofficial knowledge base. If the company cannot say what is approved, the assistant cannot stay on-brand.

The second decision was informational scope over transactional ambition. Recurring questions about company profile, services, and engagement channels are a good fit for a grounded assistant. Pricing negotiations, contract interpretation, and operational commitments are not. Keeping the assistant inside documented information protects the client.

The third decision was consistency over flair. In energy-sector communication, stakeholders trust an assistant that sounds like the company and stays inside known facts. They do not need a more entertaining answer.

The fourth decision was to separate shipped grounding work from recommended production governance. The delivered outcome is a company-grounded AI customer representative supporting more consistent access to business and service information. Refusal rules, human escalation, and a knowledge-refresh cadence are the operating model I recommend when this pattern is scaled. A named internal owner and a regular documentation review matter because service offerings change.

## Verification, Scope & Production Readiness

The verified outcome is qualitative: an AI customer representative grounded in the Oil and Gas Client's company-specific information, delivered through Raccoon Technology Company Limited, supporting more consistent access to business and service information.

No quantitative accuracy, speed, or self-service metrics are claimed for this engagement. Recommended production KPIs, such as a grounded-accuracy sample or first-contact resolution for routine informational questions, are planning measures for a later operating review. They are not reported results.

There is no public product URL and no public screenshot for this engagement. The only responsible public description is the anonymized one used here and in the accompanying case study.

## Lessons Learned & Next Steps

The hardest part of a business-facing AI representative is rarely the model. It is curating and governing the company information behind it. Teams often assume a smarter model automatically means better customer communication. Without structured source material and clear scope, a fluent model can drift off-brand.

The next step for this pattern is operational, not theatrical. Keep the grounding library current. Assign an owner. Sample answers against approved documents. Refuse commercial questions the assistant cannot support. Hand those questions to a person. In B2B and energy-sector work, disciplined restraint is what makes AI adoption possible. Stakeholders trust a system whose boundaries are visible and whose answers can be checked against the company's own material.

*Tags: Enterprise AI, Customer Experience, Grounded AI, Oil and Gas, AI Strategy*
