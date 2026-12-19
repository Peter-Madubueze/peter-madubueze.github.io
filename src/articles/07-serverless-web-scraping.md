# Designing a Guardrailed Serverless Web Scraper on AWS Lambda and SAM

*Building a Python 3.12 Lambda pipeline that scrapes a practice catalogue, enforces a host allowlist, and writes structured JSON, with local tests before any cloud deploy.*

## Executive Summary / Context

Web scraping scripts often start as fragile notebooks that break silently, hammer a target, or become accidental open proxies when someone later wraps them in a cloud function. [serverless-web-scraping](https://github.com/Peter-Madubueze/serverless-web-scraping) is my small AWS serverless project for doing that workload more carefully: event-driven execution, offline tests, a narrow IAM role, and a host allowlist.

The project scrapes [Books to Scrape](https://books.toscrape.com/), a public sandbox built for scraping practice. Each run extracts structured book listings and is designed to store JSON in a private S3 bucket. The repository is a portfolio demonstration of serverless data collection, not a live production crawler.

> **Key takeaway:** Separate parsing from cloud glue, then put hard limits around the fetcher. A scraper that can request any host is not a data pipeline. It is an open proxy waiting to happen.

The project is tested locally and packaged for deployment with AWS SAM. It runs as a local project and has not been deployed to AWS.

## Problem & Constraints

The operational risks are well known. A scraper can fail without a useful log, request too many pages, follow redirects to unexpected hosts, or run with credentials broader than the job needs. Once the same code is placed in Lambda, those mistakes become someone else's incident.

The constraints I designed around were politeness, testability, and least privilege. The target had to be a practice site, not a random commercial catalogue. Each run had to fetch one page, send an identifying User-Agent, use a timeout, and stop at 20 books. The Lambda function had to reject any host other than `books.toscrape.com`. Results storage, if deployed, had to be a private bucket with write access limited to a results prefix.

There was also a verification constraint. I wanted to prove parsing and local execution without needing AWS credentials. That is why fixtures, pytest, and a local runner exist.

## Architecture & System Design

The intended cloud path is simple. An Amazon EventBridge schedule invokes a Python 3.12 Lambda function once per day. The handler in `src/app.py` reads configuration, calls `src/scraper.py`, and writes a timestamped JSON object under the `scrapes/` prefix. CloudWatch Logs retain execution history for 14 days. `template.yaml` defines the function, bucket, schedule, logs, and IAM.

The scraper fetches the allowed catalogue page over HTTPS and parses title, structured price fields, stock availability, star rating, and product URL with Beautiful Soup. HTTP fetching and HTML parsing stay in `src/scraper.py`, independent of the Lambda wrapper. That split is what makes fixture-based tests possible.

Local execution does not need S3. `scripts/run_local.py` writes JSON under `./output`. `LOCAL_OUTPUT_DIR` can also redirect the handler away from AWS. Unit tests in `tests/test_scraper.py` parse a saved catalogue fixture. The suite can also make a single polite live request to the practice site.

If the SAM stack were later deployed, it would create a private encrypted bucket with public access blocked, a narrowly scoped execution role, a daily schedule, and a log group. The function role is designed for `s3:PutObject` on the results prefix, plus the log permissions SAM adds. It does not receive get, delete, or list permissions on the bucket.

## Key Trade-Offs & Design Decisions

The first decision was a practice target over a real commercial site. A portfolio scraper should not create load or terms-of-service risk for someone else's business. Books to Scrape exists for this kind of exercise.

The second decision was a host allowlist over a configurable open fetcher. Flexibility is how scrapers become SSRF-like tools. Rejecting other hosts is a security control, not a missing feature.

The third decision was one page and 20 books over a full-site crawl. The project demonstrates extraction, structure, and storage. It does not need to harvest an entire catalogue to prove the design.

The fourth decision was local verification before cloud deployment. Parser tests with fixtures catch HTML edge cases without AWS. A local runner proves the handler path. SAM packaging can wait until those checks pass.

The fifth decision was write-only storage permissions. A scraper that stores results does not need to read or delete the bucket. Narrow IAM is part of the architecture.

## Verification, Scope & Production Readiness

The repository on `main` contains the Lambda handler, scraper module, SAM template, local runner, sample schedule event, HTML fixture, and pytest suite. Local testing is the verified path: install dependencies, run pytest, and execute the local runner.

This project has not been deployed to AWS. The architecture overview image is a diagram of the intended EventBridge, Lambda, and S3 flow. It is not evidence of a running cloud stack. Deploy commands in the README describe how an operator could later create resources in an account they control. That is not a claim that I have done so.

The sample JSON shape, including fields such as title, price, availability, rating, and product URL, documents the extraction contract. It is not a live production feed.

## Lessons Learned & Next Steps

Separating pure parsing from cloud glue pays off immediately. Fixture tests run in seconds. Guardrails such as a host allowlist, timeout, User-Agent, and page cap turn a script into a component another engineer can review.

The next step, if this were deployed, would be a controlled SAM deploy, a check of the first S3 object, and a delete of the stack afterward. Additional production work would include stronger observability, a dead-letter path, and a terms review before pointing the scraper at any site other than a practice sandbox. Until a deploy actually happens, the accurate status remains a locally tested serverless scraping project packaged with SAM.

*Tags: AWS Lambda, Serverless, Python, AWS SAM, Data Engineering*
