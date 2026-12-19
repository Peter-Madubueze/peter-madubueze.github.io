# Designing a Highly Available Multi-AZ 3-Tier Web Application on AWS

*Architecture documentation and a locally validated CloudFormation template for a resilient AWS web application that separates the edge, application, and data tiers across Availability Zones.*

## Executive Summary / Context

A 3-tier web application is still one of the clearest tests of cloud architecture judgment. Presentation, application logic, and data storage have to stay independently scalable, traffic has to reach healthy resources across Availability Zones, and the data tier has to stay off the public internet. I documented that design in [AWS-3-tier-web-application](https://github.com/Peter-Madubueze/AWS-3-tier-web-application) and expressed it as Infrastructure as Code in `cloudformation/template.yaml` on `main`.

This repository is the architecture-and-CloudFormation companion to my Terraform 3-tier starter. The design explains the reliability and security decisions. The template shows how those decisions are written as AWS resources. Together they show how I think about highly available web systems on cloud platforms such as AWS.

> **Key takeaway:** A useful architecture artifact does two jobs. It explains why each tier exists, and it gives another engineer a reviewable template. Local validation is not the same thing as a live AWS deployment.

The CloudFormation template was validated locally with `cfn-lint` and `sam validate --lint`. It has not been deployed to AWS.

## Problem & Constraints

The design problem is failure isolation. A single Availability Zone, a single instance, or a publicly reachable database turns one incident into a full outage. The application also has to absorb traffic changes without a manual rebuild, and another engineer has to be able to review the design without reverse-engineering a console screenshot.

The constraints were availability, defense in depth, and honesty about scope. Multi-AZ placement, load balancing, Auto Scaling, caching, and Multi-AZ database failover all add cost and complexity. A portfolio template should include those production patterns where they teach the design, and it should not pretend the stack is already running in an account.

There was also a documentation constraint. Architecture prose and Infrastructure as Code drift apart if they live in different stories. The repository now keeps both: the design narrative and `cloudformation/template.yaml`.

## Architecture & System Design

The edge and routing tier uses Amazon Route 53 for DNS and Amazon CloudFront for content delivery, with Amazon S3 for durable static storage. In the template, CloudFront serves `/static/*` from a private, encrypted, versioned S3 bucket through Origin Access Control and forwards other requests to the load balancer. An optional Route 53 alias record is created only when hosted-zone and domain parameters are provided.

The web and application tier sits in a VPC across two Availability Zones. Public web-tier subnets host an internet-facing Application Load Balancer with an HTTP listener and a target group. Private application subnets host an Auto Scaling group of Amazon Linux 2023 EC2 instances, with a launch template, IMDSv2 enforced, and CPU target-tracking scaling. A NAT gateway provides outbound traffic from the private subnets. An internet gateway serves the public path.

The data and caching tier keeps state off the application instances. Amazon ElastiCache for Redis is defined as a two-node replication group with automatic failover, Multi-AZ placement, and encryption at rest. Amazon RDS for MySQL is Multi-AZ, with encrypted storage. AWS generates and manages the master password in AWS Secrets Manager.

Security groups allow traffic only between adjacent tiers: clients to the load balancer, the load balancer to the application tier, and the application tier to the cache and database. Parameters cover project and environment names, VPC CIDR, allowed HTTP client CIDR, instance type, Auto Scaling sizes, database settings, cache node type, and the optional Route 53 settings.

## Key Trade-Offs & Design Decisions

The first trade-off is Multi-AZ availability versus cost and complexity. Spreading the VPC, cache, and database across Availability Zones removes single-zone failure points. It also costs more than a single-AZ demo. For a highly available design, that is the correct default. For a cheap learning stack, my Terraform starter makes a different choice and leaves RDS Multi-AZ off by default.

The second trade-off is private compute versus operational convenience. Application instances in private subnets need a NAT path for outbound traffic. That is more moving parts than public instances, and it is the right isolation for a 3-tier design.

The third trade-off is managed secrets versus hardcoded credentials. Letting RDS manage the master password in Secrets Manager keeps database credentials out of the template parameters a reviewer might copy around.

The fourth trade-off is CloudFormation versus Terraform as the expression of the same pattern. CloudFormation is native to AWS and fits this repository's template. Terraform remains available in `aws-terraform-project` for readers who want a modular `.tf` layout. The two repositories are complementary, not competing claims of a live production estate.

## Verification, Scope & Production Readiness

The repository on `main` contains architecture documentation and `cloudformation/template.yaml`. I validated the template locally with `cfn-lint` and `sam validate --lint`. Those checks inspect template structure and lint findings. They do not create a stack, and they do not prove runtime behavior in an AWS account.

This article does not claim a live AWS deployment. The architecture overview image is a diagram drawn from the repository documentation. It is not a screenshot of a running production system.

The README describes how an operator could later deploy with the AWS CLI. That is a usage path, not evidence that I have deployed the stack. Until a stack is created in an account and reviewed, the accurate status is locally validated Infrastructure as Code.

## Lessons Learned & Next Steps

Good architecture work starts with clear boundaries: what each tier owns, how traffic moves, and where failure is absorbed. Keeping the narrative and the CloudFormation template in one repository makes those boundaries reviewable. Local validation with `cfn-lint` and `sam validate --lint` is the right gate before anyone spends money in an AWS account.

The next honest step, if the stack is later deployed, would be a controlled account, a reviewed change set, HTTPS at the edge, and a destroy plan for cost control. Until that happens, the portfolio claim stays exact: architecture documentation plus a locally validated template, not a live AWS deployment.

*Tags: AWS, Cloud Architecture, Solutions Architecture, System Design, High Availability*
