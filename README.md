roject Phoenix: A Complete DevOps CI/CD Pipeline
This project demonstrates a full CI/CD pipeline for a containerized web application, deployed on Kubernetes in the AWS cloud using Infrastructure as Code.

Project Goal
To fulfill the requirements by setting up a robust, multi-branch CI/CD pipeline that automatically builds, tests, and deploys a sample application to a Kubernetes cluster running on AWS EKS.

Phase 1: The Application

Application: A simple React-based "Collaborative Whiteboard".

Source Code: The application code is provided in src/.

Containerization: The application is containerized using the provided Dockerfile. This file creates a lean, production-ready image using a multi-stage build.

Phase 2: Infrastructure as Code (IaaC) with Terraform

Cloud Provider: Amazon Web Services (AWS).

IaaC Tool: Terraform.

Resources Provisioned:

VPC: A custom Virtual Private Cloud for network isolation.

S3 Bucket: To store the Terraform state file remotely and securely.

EKS Cluster: An Amazon Elastic Kubernetes Service cluster to orchestrate our application containers.

Terraform files are located in the terraform/ directory.

Phase 3: CI/CD with GitHub Actions

We will implement a multi-branch strategy:

feature/* branches: When a developer pushes code to a branch prefixed with feature/, a GitHub Actions workflow will:

Check out the code.

Install dependencies.

Run tests (e.g., unit tests).

Build the React application.

This provides rapid feedback to the developer without deploying anything.

main branch: When code is merged or pushed to the main branch, a separate workflow will execute all the steps from the feature branch, plus:

Build the Docker image.

Log in to a container registry (e.g., Docker Hub or AWS ECR).

Push the Docker image with a unique tag.

Configure access to the AWS EKS cluster.

Apply the Kubernetes manifests to deploy the new version of the application.

CI/CD files are located in the .github/workflows/ directory.

Phase 4: Kubernetes Deployment

Manifests: The kubernetes/ directory contains the deployment definitions.

deployment.yaml: Specifies how to run the application, including the Docker image to use, the number of replicas, and resource requests.

service.yaml: Exposes the application to the internet via a Load Balancer, making it accessible to users.

How to Execute This Plan
Prerequisites:

An AWS account with programmatic access (API Key & Secret).

A GitHub account.

A Docker Hub account.

Terraform CLI installed locally.

kubectl installed locally.

aws-cli installed locally.xk

Setup the Project:

Create a new repository on GitHub.

Push all the provided files to your repository.

Configure Secrets:

In your GitHub repository, go to Settings > Secrets and variables > Actions.

Create the following encrypted secrets:

AWS_ACCESS_KEY_ID: Your AWS access key.

AWS_SECRET_ACCESS_KEY: Your AWS secret key.

DOCKERHUB_USERNAME: Your Docker Hub username.

DOCKERHUB_TOKEN: Your Docker Hub access token.

Provision Infrastructure:

Navigate to the terraform/ directory.

Initialize Terraform: terraform init

Review the plan: terraform plan

Apply the plan to create the AWS resources: terraform apply

Trigger CI/CD:

Create a new feature branch: git checkout -b feature/initial-setup

Make a small change, commit, and push: git push origin feature/initial-setup. Observe the "Build and Test" workflow run in the Actions tab on GitHub.

Merge the branch into main: git checkout main, git merge feature/initial-setup, git push origin main. Observe the "Deploy to Production" workflow run. After it succeeds, your application will be live!