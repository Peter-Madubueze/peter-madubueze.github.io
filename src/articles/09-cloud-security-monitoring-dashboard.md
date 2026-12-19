# Checking AWS for Public S3 Buckets and Open Security Groups

*A read-only AWS security monitoring starter that looks for two common exposure risks and presents severity-ranked findings in a local dashboard.*

## Executive Summary / Context

Cloud security failures often start with simple configuration drift: an S3 bucket left publicly readable, or an EC2 security group opened to `0.0.0.0/0` on SSH, RDP, or a database port. Drawing on earlier cybersecurity analyst work and cloud architecture on platforms such as AWS, I built [cloud-security-monitoring-dashboard](https://github.com/Peter-Madubueze/cloud-security-monitoring-dashboard) as a focused, readable tool for those checks.

The repository is a defensive starter. It inspects, reports, and stops. It does not remediate findings, change security groups, or alter bucket policies. The local dashboard can run on sample data, which is how the screenshot in this article was captured: demo mode, sample findings, no live account required.

> **Key takeaway:** Security tooling earns trust when the signal is clear and the permissions are narrow. Read-only checks, severity ranking, and visible evidence beat a broad scanner that nobody can audit.

This project does not deploy anything to AWS.

## Problem & Constraints

Public buckets and internet-open administrative ports are high-signal risks. They are also easy to miss in a busy account. A useful starter has to answer three questions quickly: what failed, how severe is it, and what should a reviewer fix first?

The constraints were least privilege, local review, and no surprise changes. The scanners may call only describe, get, and list APIs. They must not create, modify, or delete resources. A reviewer without AWS credentials still needs a way to inspect the report shape, which is why mock mode exists. Tests must not call AWS.

There was also a scope constraint. A first version that tries to cover every CIS control becomes unreadable. I started with S3 public exposure and security-group ingress because those findings are concrete and easy to explain.

## Architecture & System Design

The scan path is orchestrated in `src/scanner.py`, with S3 and EC2 implementations under `src/scanners/` and boto3 or mock clients under `src/aws/`. S3 checks cover account-level Block Public Access, bucket-level Block Public Access, public ACL grants to `AllUsers` or `AuthenticatedUsers`, and bucket policy status reported as public. EC2 checks look for security-group ingress from `0.0.0.0/0` or `::/0`.

Severity is part of the design. All traffic, all ports, or sensitive ports such as SSH 22, RDP 3389, and database ports including MySQL 3306 are treated as critical. Other administrative ports such as Telnet, SMB, VNC, Docker, and the Kubernetes API are high. Other internet-open ports, including HTTP and HTTPS, are medium so a reviewer can confirm whether public exposure is intended.

Each finding includes a stable id, severity, resource, description, recommendation, and evidence from the API response. `src/report.py` produces a severity-ranked JSON report. `src/html_report.py` can write a self-contained HTML report. `src/cli.py` exposes scan and report commands. `src/dashboard.py` serves a local FastAPI dashboard with summary counts, filters, and the same JSON at `/api/report`. `src/lambda_handler.py` is the Lambda entry point. `template.yaml` defines a SAM function with read-only IAM actions. The daily schedule event is present and disabled.

Demo mode uses built-in sample AWS responses. The dashboard screenshot shows that mode clearly: sample account metadata, severity counts, and findings such as SSH, RDP, and MySQL ports open to the internet. Those counts come from the sample findings. They are not measurements from a live customer account.

## Key Trade-Offs & Design Decisions

The first decision was read-only inspection over automated remediation. A tool that closes security groups can also break a production path. Reporting first lets a human decide.

The second decision was two checks over a wide control catalog. Public S3 exposure and world-open security groups are understandable to a hiring manager and useful to an engineer. Breadth can come later.

The third decision was mock mode over requiring credentials for every review. Sample data makes the dashboard demonstrable. The UI keeps the "Demo mode · sample data" label visible so nobody mistakes the screenshot for a live scan.

The fourth decision was a disabled schedule and no deploy. The Lambda handler and SAM template show how the checks could run in AWS later. Shipping the template is not the same as creating the stack.

The fifth decision was evidence in every finding. A severity label without the underlying rule or policy status is hard to trust. Reviewers should be able to see why the tool fired.

## Verification, Scope & Production Readiness

The repository on `main` contains the scanners, mock clients, CLI, local dashboard, HTML report, Lambda handler, SAM template, and pytest suite. Tests mock boto3 clients and cover public-access cases, world-open ports, report ranking, mock-mode scan, handler, CLI, and dashboard endpoints. Tests do not call AWS.

Live read-only scanning is possible with credentials that have the listed describe, get, and list permissions. That capability is not a claim that I have deployed the SAM stack or that a production monitoring service is running. The README is explicit: this project does not deploy the stack, and `sam deploy` should not be run unless someone intends to create resources in an account they control.

The screenshot is a local demo-mode capture. Sample findings are illustrative. They are not a report from a live AWS account.

## Lessons Learned & Next Steps

Security tooling succeeds when it produces a clear signal. Starting with public buckets and internet-exposed security groups keeps the tool practical. Keeping the checks read-only follows least privilege and lets a team review findings before anyone changes infrastructure.

The next steps, if this starter were taken further, would be additional read-only checks, a reviewed deploy into a controlled account, and a workflow for tracking finding status over time. Remediation should remain a separate, permissioned action. Until a deploy happens, the accurate portfolio statement is a locally runnable defensive monitoring starter with sample-data demo mode, unit tests, and no AWS deployment.

*Tags: Cloud Security, AWS, Cybersecurity, DevSecOps, Python*
