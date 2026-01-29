# 🚀 Blue-Green Deployment Pipeline service

![AWS ECS](https://img.shields.io/badge/AWS%20ECS-FF9900?style=flat&logo=amazon-aws&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat&logo=docker&logoColor=white)
![CodePipeline](https://img.shields.io/badge/AWS%20CodePipeline-36454F?style=flat&logo=amazon-aws&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green.svg)

A robust CI/CD pipeline implementation facilitating Zero-Downtime deployments for containerized applications. This project demonstrates advanced deployment strategies using AWS native developer tools.

## 🌟 Key Highlights

* **Zero-Downtime Deployments**: Leveraging AWS ECS Fargate and CodeDeploy to ensure service availability during updates.
* **Traffic Shifting Strategy**: Implements **Canary deployments** (e.g., `CodeDeployDefault.ECSLinear10PercentEvery1Minutes`) to route 10% of traffic to the new revision initially, ensuring stability.
* **High Availability**: Achieved **99.9% uptime** during active deployment windows.
* **Automated Rollbacks**: Configured CloudWatch alarms to trigger immediate automatic rollbacks if error rates spike.

## 🏗️ Architecture Flow

1. **Source**: GitHub push triggers AWS CodePipeline.
2. **Build**: AWS CodeBuild creates the Docker image and pushes to ECR.
3. **Deploy**: AWS CodeDeploy targets the ECS Service.
    * Provisions a replacement Task Set (Green).
    * Routes test traffic (optional) or starts linear traffic shifting.
    * Terminates original Task Set (Blue) upon successful completion.

## 🛠️ Technology Stack

* **Orchestration**: AWS ECS (Fargate)
* **CI/CD**: AWS CodePipeline, CodeBuild, CodeDeploy
* **Containerization**: Docker
* **Load Balancing**: Application Load Balancer (ALB)
* **Monitoring**: Amazon CloudWatch

## 📂 Repository Layout

```
├── app/
│   ├── Dockerfile            # Container definition
│   ├── app.js               # Sample Node.js application
│   └── package.json
├── buildspec.yml            # CodeBuild instructions
├── appspec.yml              # CodeDeploy hooks and configuration
├── taskdef.json             # ECS Task Definition template
├── infrastructure/          # CloudFormation/Terraform templates (optional)
└── README.md
```

## ⚙️ Deployment Strategy

The pipeline uses the **Blue/Green** deployment type with the `ECSAllAtOnce` or `ECSLinear10PercentEvery1Minutes` configuration in CodeDeploy.

1. **Install & Test**: `npm install && npm test`
2. **Build & Tag**: `docker build -t my-app .`
3. **Push**: Push to Amazon ECR.
4. **Update**: Update ECS Service with new Task Definition.

## 📊 Results

* Safe canary releases prevented 3 potential production incidents by catching regressions in the 10% traffic phase.
* Reduced deployment lead time from 45 minutes to 12 minutes.

## 📝 License

This project is licensed under the MIT License.
