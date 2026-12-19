# Building a Modular 3-Tier AWS Stack with Terraform

*How I structured a readable, secret-free Infrastructure as Code starter covering VPC networking, an Application Load Balancer, private EC2 compute, and RDS for MySQL.*

## Executive Summary / Context

Drawing a 3-tier diagram is easy. Translating it into Infrastructure as Code that another engineer can inspect, validate, and later apply is the real work. [aws-terraform-project](https://github.com/Peter-Madubueze/aws-terraform-project) is my modular Terraform starter for that pattern on AWS: public load balancing, private application instances, and an isolated MySQL database, with no hardcoded credentials.

This repository complements the CloudFormation design in `AWS-3-tier-web-application`. That project documents a highly available architecture and a locally validated template. This project shows the same 3-tier idea as a small Terraform codebase split by layer. It is a portfolio and learning stack, not a claim of a currently running production environment.

> **Key takeaway:** Good Terraform is written for the next engineer. Split resources by tier, keep secrets out of Git, and be explicit about which high-availability choices were deferred to save cost.

The configuration is meant to be initialized, formatted, validated, planned, applied, and destroyed in an AWS account. This article does not claim that a live stack is currently deployed.

## Problem & Constraints

A 3-tier AWS stack has to isolate networks, restrict traffic between tiers, and keep the database unreachable from the public internet. It also has to avoid the usual starter-project failures: one giant `main.tf`, hardcoded passwords, committed state files, and security groups that trust the whole internet.

The constraints were readability, least privilege, and cost. A NAT gateway, load balancer, EC2 instances, and RDS all create billable resources. A learning stack that defaults to two NAT gateways and Multi-AZ RDS teaches availability, but it also creates surprise charges. I wanted a realistic topology with honest cost defaults.

The security constraint was credential handling. AWS keys and database passwords do not belong in the repository. RDS can generate the master password and store it in AWS Secrets Manager. Local `terraform.tfvars` files and state stay gitignored.

## Architecture & System Design

Traffic enters through an internet gateway and reaches an internet-facing Application Load Balancer in public subnets across two Availability Zones. The load balancer listens on HTTP port 80 and forwards requests only to healthy application targets.

The application tier runs in private subnets. By default, two Amazon Linux 2023 EC2 instances run nginx and have no public IP addresses. They accept HTTP only from the load balancer security group. Outbound package installation goes through a single NAT gateway. IMDSv2 is required.

The database tier runs Amazon RDS for MySQL in isolated database subnets. The database security group accepts port 3306 only from the application security group. The instance is not publicly accessible. RDS manages the master password in Secrets Manager.

The default network layout is a `10.0.0.0/16` VPC, with public subnets `10.0.1.0/24` and `10.0.2.0/24`, private application subnets `10.0.11.0/24` and `10.0.12.0/24`, and private database subnets `10.0.21.0/24` and `10.0.22.0/24`. The codebase is split by concern: `vpc.tf`, `security_groups.tf`, `alb.tf`, `compute.tf`, and `rds.tf`, supported by `versions.tf`, `providers.tf`, `variables.tf`, `locals.tf`, and `outputs.tf`. A provider lock file pins versions. `terraform.tfvars.example` documents inputs without secrets.

## Key Trade-Offs & Design Decisions

The first decision was modular files over a monolith. Networking, security boundaries, load balancing, compute, and persistence change for different reasons. Separate files make review faster and reduce the chance that a database edit silently breaks a subnet route.

The second decision was one NAT gateway and Single-AZ RDS by default. Those choices keep the starter less expensive. They are suitable for a demo, not for production high availability. The CloudFormation 3-tier design is where I show Multi-AZ cache and database failover. Terraform variables still expose `db_multi_az`, defaulting to false, so the availability choice is visible rather than hidden.

The third decision was HTTP on the load balancer for starter simplicity. A public production site would need an ACM certificate and an HTTPS listener. Leaving HTTP in the sample is acceptable only because the README says so.

The fourth decision was no SSH keys by default and no credentials in Git. Instances can launch without a key pair. Database passwords never appear in variables. That is a small discipline with a large review benefit.

## Verification, Scope & Production Readiness

The repository contains a working Terraform configuration: version constraints, provider lock file, modular resources, example variables, and outputs for the load balancer DNS name, RDS endpoint, and Secrets Manager secret ARN. The documented local checks are `terraform fmt -check` and `terraform validate`. A reviewer can then run `terraform plan` in an AWS account.

I do not claim a currently live AWS deployment for this project. Apply and destroy instructions exist because the stack is meant to be exercised and then torn down. NAT gateways and Application Load Balancers are common sources of unexpected charges, so destroy-after-test is part of the operating guidance.

The architecture overview image is a diagram of this design. It is not a screenshot of a running production system.

## Lessons Learned & Next Steps

Readable Infrastructure as Code is a product for the next engineer. Layered files, pinned providers, private compute, security-group chaining, and Secrets Manager credentials are the difference between a toy script and a reviewable starter.

The next improvements, if this pattern were taken toward production, would be HTTPS, Multi-AZ database failover, tighter egress, remote state with locking, and a documented deployment in a controlled account. Until that work is done and evidenced, the accurate portfolio statement is a modular, validated Terraform starter for a 3-tier AWS architecture, ready for plan and review, not a live production deployment.

*Tags: Terraform, AWS, Infrastructure as Code, Cloud Architecture, DevOps*
