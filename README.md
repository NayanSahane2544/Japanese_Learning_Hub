# 🇯🇵 Minna no Nihongo – Master Study Hub

<p align="center">
  <strong>A Japanese Language Learning Platform | Cloud & DevOps Deployment Project</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Cloud-AWS-orange?logo=amazonaws" />
  <img src="https://img.shields.io/badge/Container-Docker-blue?logo=docker" />
  <img src="https://img.shields.io/badge/CI%2FCD-Jenkins-red?logo=jenkins" />
  <img src="https://img.shields.io/badge/Monitoring-Prometheus-orange?logo=prometheus" />
  <img src="https://img.shields.io/badge/Dashboard-Grafana-orange?logo=grafana" />
  <img src="https://img.shields.io/badge/Database-MongoDB-green?logo=mongodb" />
</p>

<p align="center">
  <a href="http://13.127.155.173/">🌐 Live Application</a> •
  <a href="https://github.com/NayanSahane2544/Japanese_Learning_Hub">📂 GitHub Repository</a>
</p>

---

## 📌 Project Overview

**Minna no Nihongo – Master Study Hub** is a Japanese language learning platform designed to help learners practice Japanese fundamentals, including Hiragana, Katakana, Kanji, vocabulary, compound Kanji, verbs, adjectives, particles and grammar.

This project also demonstrates practical implementation of **Cloud Computing and DevOps practices** by deploying the application on AWS EC2 using Docker Compose and automating deployment through Jenkins CI/CD.

The infrastructure is monitored using Prometheus and Grafana, with Grafana alert notification testing.

## 🎯 Project Objectives

- Develop and deploy a Japanese language learning platform.
- Host the application on an AWS EC2 Ubuntu server.
- Containerize application services using Docker.
- Manage multiple services using Docker Compose.
- Automate application build and deployment with Jenkins.
- Monitor server performance using Prometheus and Grafana.
- Configure alert notifications through Grafana.
- Apply basic cloud infrastructure security practices.

## ✨ Application Features

- **Hiragana & Katakana:** Practice Japanese basic characters.
- **Kanji Learning:** Study Kanji characters.
- **Vocabulary:** Learn Japanese words and meanings.
- **Compound Kanji (Jukugo):** Practice combinations of Kanji.
- **Verbs & Adjectives:** Learn Japanese verb and adjective forms.
- **Particles:** Practice Japanese grammar particles.
- **Grammar:** Study Japanese grammar concepts.
- **Writing Pad & Audio:** Practice writing and character pronunciation.
- **Quick Kana Quiz:** Test Kana recognition and learning.

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Cloud Platform | AWS EC2 |
| Operating System | Ubuntu Linux |
| Frontend | HTML, CSS, JavaScript, Nginx |
| Backend | Node.js |
| Database | MongoDB |
| Containerization | Docker |
| Container Orchestration | Docker Compose |
| CI/CD | Jenkins |
| Version Control | Git & GitHub |
| Monitoring | Prometheus |
| System Metrics | Node Exporter |
| Visualization | Grafana |
| Alerting | Grafana Contact Points |

## 🏗️ Project Architecture

The application is deployed on an AWS EC2 Ubuntu instance.

```text
                    Users
                      |
                      v
             AWS EC2 - Ubuntu
                      |
                      v
              Docker Compose
                      |
          +-----------+-----------+
          |           |           |
          v           v           v
       Frontend     Backend     MongoDB
        Nginx       Node.js     Database
        :80         :5000       :27017
          |           |
          +-----------+
               |
        Persistent Volume
          mongodb_data

       CI/CD Pipeline
              |
              v
          GitHub Repo
              |
              v
            Jenkins
              |
       Build & Deploy
              |
              v
       Docker Compose

       Monitoring Stack
              |
       +------+------+
       |             |
       v             v
   Prometheus    Node Exporter
       |
       v
    Grafana
       |
       v
  Alert Notifications
```

## ☁️ AWS Deployment

The application is hosted on an AWS EC2 Ubuntu instance.

**Deployment activities:**

- Launched and configured an EC2 instance.
- Installed and configured Docker and Docker Compose.
- Configured application containers.
- Exposed the application through HTTP port 80.
- Configured AWS Security Group inbound rules.
- Deployed the application using Docker Compose.

## 🐳 Docker & Docker Compose

The application uses multiple containers:

| Container | Responsibility |
|---|---|
| `japanese_hub_frontend` | Serves frontend using Nginx |
| `japanese_hub_backend` | Runs Node.js backend API |
| `japanese_hub_mongodb` | Stores application data |

**Important Docker concepts implemented:**

- Dockerfile creation.
- Docker image building.
- Container networking.
- Docker Compose multi-container deployment.
- Environment variable configuration.
- Persistent MongoDB storage using Docker volumes.
- Container health checks.
- Restart policies.

## 🔄 Jenkins CI/CD Pipeline

Jenkins is configured to automate the application deployment workflow.

**Pipeline stages:**

1. **Checkout:** Pull source code from GitHub.
2. **Validate Configuration:** Validate deployment configuration.
3. **Build Docker Images:** Build frontend and backend images.
4. **Deploy Application:** Deploy services using Docker Compose.
5. **Health Check:** Verify application health.
6. **Post Actions:** Execute post-deployment actions.

GitHub webhook integration is configured to support push-event-based Jenkins triggering.

## 📊 Monitoring with Prometheus & Grafana

Monitoring is implemented to observe the EC2 server's performance.

**Prometheus:**
- Collects system metrics.
- Monitors Prometheus server health.
- Scrapes Node Exporter metrics.
- Tracks target availability.

**Node Exporter:**
- Exposes Linux server metrics.
- Provides CPU, memory, disk and network statistics.

**Grafana:**
- Connects to Prometheus as a data source.
- Uses PromQL queries for metric visualization.
- Provides monitoring dashboard panels.
- Supports alert rules and notification contact points.

**Monitoring targets verified:**
- Prometheus – UP
- Node Exporter – UP

## 🚨 Alerting & Notifications

Grafana notification configuration has been tested successfully.

- Configured an email contact point.
- Sent a test notification.
- Verified the successful test notification response.

## 📸 Project Screenshots

Screenshots provide evidence of application deployment, infrastructure, CI/CD and monitoring.

### 1. Live Application

![Japanese Learning Hub](screenshots/01-live-application.webp)

### 2. Docker & Deployment

![Docker Deployment](screenshots/02-docker-containers.png)

### 3. Jenkins CI/CD Pipeline

![Jenkins Pipeline](screenshots/03-jenkins-pipeline.png)

### 4. Prometheus Monitoring Targets

![Prometheus Targets](screenshots/04-prometheus-targets.webp)

### 5. Grafana Monitoring

![Grafana Monitoring](screenshots/05-grafana-monitoring.webp)

### 6. Grafana Alert Notification

![Grafana Alert Notification](screenshots/06-grafana-alert-notification.webp)

### 7. AWS Security Group

![AWS Security Group](screenshots/07-aws-security-group.webp)

> Add the corresponding screenshots to the `screenshots/` folder. Update the image filenames if your actual filenames differ.

## 🚀 Run the Project Locally

### Prerequisites

- Git
- Docker
- Docker Compose

### Step 1: Clone the repository

```bash
git clone https://github.com/NayanSahane2544/Japanese_Learning_Hub.git

cd Japanese_Learning_Hub
```

### Step 2: Configure environment variables

Create your local `.env` file using the example:

```bash
cp .env.example .env
```

Configure the required MongoDB credentials, database name and JWT secret in `.env`.

**Never upload your actual `.env` file or credentials to GitHub.**

### Step 3: Build and start containers

```bash
docker compose up -d --build
```

### Step 4: Check running containers

```bash
docker compose ps
```

### Step 5: Verify backend health

```bash
curl http://localhost/api/health
```

Expected response:

```json
{
  "status": "ok",
  "service": "Minna no Nihongo Study API"
}
```

### Step 6: Access the application

Open your browser:

```text
http://localhost
```

### Useful Docker Commands

```bash
# View running containers
docker compose ps

# View application logs
docker compose logs -f

# View backend logs
docker compose logs -f backend

# Restart services
docker compose restart

# Stop services without deleting persistent data
docker compose down
```

## 📁 Repository Structure

```text
Japanese_Learning_Hub/
│
├── backend/
│   ├── Dockerfile
│   └── ...
│
├── nginx/
│   └── Dockerfile
│
├── screenshots/
│   ├── 01-live-application.webp
│   ├── 02-docker-containers.png
│   ├── 03-jenkins-pipeline.png
│   ├── 04-prometheus-targets.webp
│   ├── 05-grafana-monitoring.webp
│   ├── 06-grafana-alert-notification.webp
│   └── 07-aws-security-group.webp
│
├── docker-compose.yml
├── Jenkinsfile
├── .env.example
├── .gitignore
└── README.md
```

*The structure above highlights the main deployment-related files; other application files and folders are omitted for readability.*

## 🔐 Security Practices

- Store sensitive values in environment variables.
- Exclude `.env` files from Git.
- Use AWS Security Groups to restrict inbound access.
- Restrict SSH and administrative interfaces to trusted IP addresses.
- Avoid exposing internal database and monitoring ports publicly.
- Use persistent storage for MongoDB data.

## 🧠 Key Learning Outcomes

Through this project, I gained practical experience in:

- Deploying applications on AWS EC2.
- Working with Ubuntu Linux.
- Building and managing Docker containers.
- Creating multi-container environments using Docker Compose.
- Automating deployment using Jenkins.
- Integrating GitHub with Jenkins.
- Monitoring infrastructure using Prometheus.
- Collecting Linux metrics using Node Exporter.
- Visualizing metrics using Grafana.
- Configuring and testing alert notifications.
- Understanding cloud infrastructure security.

## 🔮 Future Improvements

- Configure HTTPS using SSL/TLS.
- Implement more complete Grafana dashboards for CPU, RAM, disk and network.
- Add container-level monitoring using cAdvisor.
- Improve automated alert rules for server health.
- Strengthen deployment security and access control.
- Enhance CI/CD pipeline with additional validation and rollback strategies.

## 👨‍💻 Author

**Nayan Gangadhar Sahane**

Cloud & DevOps Enthusiast | AWS | Linux | Docker | Jenkins | Kubernetes | Prometheus | Grafana

- GitHub: [NayanSahane2544](https://github.com/NayanSahane2544)
- Project Repository: [Japanese Learning Hub](https://github.com/NayanSahane2544/Japanese_Learning_Hub)

---

<p align="center">
  ⭐ If you find this project interesting, consider giving it a star!
</p>

<p align="center">
  <strong>Learning • Building • Deploying • Monitoring</strong>
</p>
