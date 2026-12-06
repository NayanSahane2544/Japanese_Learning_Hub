# 🇯🇵 Japanese Learning Hub
### Cloud Deployment | Docker | Jenkins CI/CD | Prometheus | Grafana

A Japanese language learning platform deployed on **AWS EC2** using Docker Compose, automated with **Jenkins CI/CD**, and monitored using **Prometheus, Node Exporter, cAdvisor, and Grafana**.

<p align="center">
  <img src="https://img.shields.io/badge/AWS-EC2-orange?logo=amazonaws" alt="AWS EC2"/>
  <img src="https://img.shields.io/badge/Docker-Compose-blue?logo=docker" alt="Docker"/>
  <img src="https://img.shields.io/badge/Jenkins-CI%2FCD-red?logo=jenkins" alt="Jenkins"/>
  <img src="https://img.shields.io/badge/Prometheus-Monitoring-orange?logo=prometheus" alt="Prometheus"/>
  <img src="https://img.shields.io/badge/Grafana-Dashboard-orange?logo=grafana" alt="Grafana"/>
  <img src="https://img.shields.io/badge/MongoDB-Database-green?logo=mongodb" alt="MongoDB"/>
</p>

---

## 📌 Project Overview

Japanese Learning Hub is a web-based platform designed to support Japanese language learning. The project is deployed on an AWS EC2 Ubuntu server with a containerized application architecture.

The application uses Docker Compose to manage the frontend, backend, and database. Jenkins automates the application deployment pipeline, while Prometheus and Grafana provide infrastructure monitoring and visualization.

### 🎯 Project Objectives

- Deploy a web application on AWS EC2.
- Containerize application services using Docker.
- Manage multiple services with Docker Compose.
- Configure Nginx as a frontend web server and API reverse proxy.
- Automate deployment using Jenkins CI/CD.
- Integrate GitHub Webhooks with Jenkins.
- Monitor EC2 infrastructure and Docker containers.
- Visualize metrics through Grafana dashboards.

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Cloud | AWS EC2 |
| Operating System | Ubuntu Linux |
| Version Control | Git, GitHub |
| Containerization | Docker |
| Container Orchestration | Docker Compose |
| Web Server / Reverse Proxy | Nginx |
| Backend | Node.js |
| Database | MongoDB 7 |
| CI/CD | Jenkins |
| Infrastructure Monitoring | Prometheus |
| Host Metrics | Node Exporter |
| Container Metrics | cAdvisor |
| Visualization | Grafana |
| Automation | Jenkinsfile, GitHub Webhooks |

---

## 🏗️ System Architecture

The application is hosted on AWS EC2. Docker Compose manages the application containers, while Jenkins runs on the EC2 host and automates deployment.

Prometheus, Node Exporter, and Grafana are installed as host services. cAdvisor provides Docker container metrics.

![Japanese Learning Hub System Architecture](architecture/system-architecture.png)

### Application and CI/CD Flow

1. Developer pushes code to GitHub.
2. GitHub Webhook sends a notification to Jenkins.
3. Jenkins checks out the latest source code.
4. Jenkins validates the Docker Compose configuration.
5. Jenkins builds the application Docker images.
6. Jenkins deploys the application using Docker Compose.
7. Jenkins performs an application health check.
8. Users access the application through Nginx.

### Monitoring Flow

- Node Exporter exposes EC2 host metrics.
- Prometheus collects configured metrics.
- cAdvisor provides container-level metrics.
- Grafana visualizes metrics using dashboards and PromQL queries.

> Note: Prometheus scrape targets should be verified before claiming that a particular exporter is actively integrated.

---

## ☁️ AWS EC2 Deployment

The application is deployed on an Ubuntu EC2 instance.

### Infrastructure Components

- AWS EC2 Ubuntu instance
- Security Groups
- Docker Engine
- Docker Compose
- Jenkins
- Prometheus
- Node Exporter
- Grafana

### Application Access

The application is served through the EC2 public HTTP endpoint on port 80.

`http://YOUR-EC2-PUBLIC-IP/`

Replace the placeholder with your current EC2 public IP. The IP may change if you do not use an Elastic IP.

### AWS Security Group Ports

| Port | Service | Recommended Access |
|---|---|---|
| 22 | SSH | Trusted IP only |
| 80 | Nginx / Application | Public, if required |
| 8080 | Jenkins | Trusted IP / VPN |
| 3000 | Grafana | Trusted IP / VPN |
| 9090 | Prometheus | Local / Private only |
| 9100 | Node Exporter | Local / Private only |
| 8081 | cAdvisor | Local / Private only |
| 5000 | Backend API | Internal Docker network |
| 27017 | MongoDB | Internal Docker network |

Do not expose database or monitoring endpoints publicly without a specific security requirement.

---

## 🐳 Docker and Docker Compose

The application uses Docker Compose to manage three main application services.

| Service | Container | Purpose |
|---|---|---|
| Frontend | `japanese_hub_frontend` | Nginx frontend |
| Backend | `japanese_hub_backend` | Node.js API |
| Database | `japanese_hub_mongodb` | MongoDB database |

### Application Networking

- Nginx serves the frontend on port 80.
- Nginx forwards `/api/` requests to the backend on port 5000.
- Backend connects to MongoDB on port 27017.
- Application services communicate over the Docker network.
- MongoDB data is persisted using a named Docker volume.

### Useful Docker Commands

Check running containers:

```bash
docker ps
```

Check all containers:

```bash
docker ps -a
```

Check Compose services:

```bash
docker compose ps
```

Build and start application:

```bash
docker compose up -d --build
```

View logs:

```bash
docker compose logs -f
```

View backend logs:

```bash
docker compose logs -f backend
```

Restart services:

```bash
docker compose restart
```

Stop services:

```bash
docker compose down
```

> Avoid `docker compose down -v` during normal deployments because it removes named volumes and can delete persistent database data.

---

## 🔄 Jenkins CI/CD Pipeline

Jenkins automates application building, deployment, and health verification.

**Jenkins Job:** `Japanese-Learning-Hub-CI-CD`

**Pipeline Source:** GitHub repository  
**Pipeline File:** `Jenkinsfile`

### Pipeline Stages

| Stage | Description |
|---|---|
| Checkout | Retrieves source code from GitHub |
| Validate Configuration | Validates deployment configuration |
| Build Docker Images | Builds frontend and backend images |
| Deploy Application | Deploys services using Docker Compose |
| Health Check | Checks application health endpoint |
| Post Actions | Reports final pipeline status |

### CI/CD Workflow

```text
Developer
    |
    v
GitHub Repository
    |
    v
GitHub Webhook
    |
    v
Jenkins Pipeline
    |
    +--> Checkout
    |
    +--> Validate Configuration
    |
    +--> Build Docker Images
    |
    +--> Deploy Application
    |
    +--> Health Check
    |
    v
Application Running on AWS EC2
```

### Health Check

The backend health endpoint is:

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

Jenkins Build #4 completed with all six displayed pipeline stages successful.

A successful GitHub webhook ping was also observed. Verify a real push-triggered Jenkins build separately through its build cause and console output.

---

## 🔔 GitHub Webhook Integration

GitHub Webhooks connect the source repository to Jenkins.

**Webhook endpoint pattern:**

```text
http://YOUR-EC2-PUBLIC-IP:8080/github-webhook/
```

Configuration:

- Content type: `application/json`
- Event: Push events
- Active: Enabled
- Jenkins trigger: GitHub hook trigger for GITScm polling

The initial webhook ping delivery was successful.

---

## 📊 Monitoring and Observability

The EC2 infrastructure and Docker environment are monitored using Prometheus, Node Exporter, cAdvisor, and Grafana.

### Monitoring Components

| Tool | Responsibility |
|---|---|
| Prometheus | Collects and stores time-series metrics |
| Node Exporter | Exposes Linux host metrics |
| cAdvisor | Provides Docker container metrics |
| Grafana | Visualizes metrics and creates alerts |

### Prometheus Configuration

The host configuration file is:

```text
/etc/prometheus/prometheus.yml
```

Repository copy:

```text
monitoring/prometheus/prometheus.yml
```

Example configured scrape targets:

```yaml
scrape_configs:
  - job_name: prometheus
    static_configs:
      - targets: ['localhost:9090']

  - job_name: node
    static_configs:
      - targets: ['localhost:9100']
```

If cAdvisor is configured as a Prometheus scrape target, add its target according to the actual host port and verify it in Prometheus before using its metrics.

### Useful Prometheus Commands

Check Prometheus:

```bash
sudo systemctl status prometheus
```

Check Node Exporter:

```bash
sudo systemctl status prometheus-node-exporter
```

Check Prometheus health:

```bash
curl -I http://localhost:9090/-/healthy
```

Check Node Exporter metrics:

```bash
curl http://localhost:9100/metrics
```

---

## 📈 Grafana Dashboard and PromQL

Grafana is connected to Prometheus using:

```text
http://localhost:9090
```

### CPU Usage

```promql
100 * (1 - avg(rate(node_cpu_seconds_total{mode="idle"}[5m])))
```

### Memory Usage

```promql
100 * (1 - node_memory_MemAvailable_bytes / node_memory_MemTotal_bytes)
```

### Root Disk Usage

```promql
100 * (
  1 -
  node_filesystem_avail_bytes{mountpoint="/",fstype!="rootfs"}
  /
  node_filesystem_size_bytes{mountpoint="/",fstype!="rootfs"}
)
```

### Network Received

```promql
rate(node_network_receive_bytes_total{device!="lo"}[5m]) * 8
```

### Network Sent

```promql
rate(node_network_transmit_bytes_total{device!="lo"}[5m]) * 8
```

### System Uptime

```promql
time() - node_boot_time_seconds
```

### Docker Container CPU Usage

Example query for cAdvisor metrics when the corresponding labels are available:

```promql
sum by (container_label_com_docker_compose_service) (
  rate(container_cpu_usage_seconds_total{
    image!="",
    container_label_com_docker_compose_service!=""
  }[5m])
) * 100
```

---

## 🚨 Grafana Alerting and Email Notifications

Grafana Alerting was configured to send email notifications.

### Alerting Workflow

1. Configure the SMTP settings.
2. Create an email contact point.
3. Test the email notification.
4. Configure an alert rule.
5. Define alert conditions and evaluation settings.
6. Connect the alert rule to a notification policy.

A Grafana email contact-point test notification was successfully observed.

**Security:** Never upload Gmail App Passwords, SMTP credentials, or actual secrets to GitHub. Keep sensitive configuration outside the repository.

---

## 📸 Project Screenshots

The following sections contain the 12 original project screenshots.

### 1. AWS EC2 Instance

![AWS EC2 Instance](screenshots/01-ec2-instance.png)

### 2. Docker Containers

![Docker Containers](screenshots/02-docker-containers.png)

### 3. cAdvisor Container Monitoring

![cAdvisor Monitoring](screenshots/03-cadvisor-container-monitoring.png)

### 4. GitHub Webhook

![GitHub Webhook](screenshots/04-github-webhook.png)

### 5. Monitoring Infrastructure

![Monitoring Infrastructure](screenshots/05-monitoring-infrastructure.png)

### 6. Jenkins CI/CD Pipeline

![Jenkins Pipeline](screenshots/06-jenkins-pipeline.png)

### 7. Live Japanese Learning Hub Application

![Live Application](screenshots/07-live-application.png)

### 8. Application Working

![Application Working](screenshots/08-application-working.png)

### 9. Grafana Monitoring Query

![Grafana Query](screenshots/09-grafana-monitoring-query.png)

### 10. Grafana Email Notification Test

![Grafana Email Notification](screenshots/10-grafana-email-notification.png)

### 11. Prometheus Targets

![Prometheus Targets](screenshots/11-prometheus-targets.png)

### 12. AWS Security Group

![AWS Security Group](screenshots/12-aws-security-group.png)

---

## 📁 Repository Structure

```text
Japanese_Learning_Hub/
│
├── architecture/
│   └── system-architecture.png
│
├── screenshots/
│   ├── 01-ec2-instance.png
│   ├── 02-docker-containers.png
│   ├── 03-cadvisor-container-monitoring.png
│   ├── 04-github-webhook.png
│   ├── 05-monitoring-infrastructure.png
│   ├── 06-jenkins-pipeline.png
│   ├── 07-live-application.png
│   ├── 08-application-working.png
│   ├── 09-grafana-monitoring-query.png
│   ├── 10-grafana-email-notification.png
│   ├── 11-prometheus-targets.png
│   └── 12-aws-security-group.png
│
├── backend/
│   └── Dockerfile
│
├── frontend/
│
├── nginx/
│   ├── Dockerfile
│   └── configuration files
│
├── monitoring/
│   ├── prometheus/
│   │   └── prometheus.yml
│   └── grafana/
│       └── grafana.ini.example
│
├── docker-compose.yml
├── Jenkinsfile
└── README.md
```

The structure above documents the intended organization. Keep only files and directories that actually exist in the repository.

---

## 🔐 Security Best Practices

- Restrict SSH access to trusted IP addresses.
- Restrict Jenkins and Grafana access to trusted administrators.
- Do not expose MongoDB publicly.
- Do not expose Prometheus or Node Exporter publicly.
- Keep application secrets in protected environment files.
- Never commit `.env`, SMTP passwords, or Jenkins credentials.
- Use HTTPS for production application access.
- Treat Jenkins Docker access as highly privileged.

---

## 🚀 Future Improvements

- Configure HTTPS using a domain and SSL certificate.
- Add automated backups for MongoDB.
- Implement centralized log management.
- Add more Grafana dashboards and alert rules.
- Verify and expand Prometheus exporter integration.
- Improve deployment security and access control.
- Introduce infrastructure automation and additional CI/CD quality checks.

---

## 👨‍💻 Author

**Nayan Sahane**

Cloud & DevOps Enthusiast | AWS | Docker | Jenkins | Kubernetes | Monitoring

- GitHub: [NayanSahane2544](https://github.com/NayanSahane2544)
- Project Repository: [Japanese Learning Hub](https://github.com/NayanSahane2544/Japanese_Learning_Hub)

---

⭐ If you find this project useful, consider giving the repository a star!

**Built with learning, automation, and continuous improvement.**
