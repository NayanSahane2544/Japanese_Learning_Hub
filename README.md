# 🇯🇵 Japanese Learning Hub
### AWS EC2 | Docker | Jenkins CI/CD | Prometheus | Grafana

A Japanese language learning platform deployed on AWS EC2 using Docker Compose, automated through Jenkins CI/CD, and monitored using Prometheus, Node Exporter, cAdvisor, and Grafana.

<p align="center">
  <img src="https://img.shields.io/badge/AWS-EC2-orange?logo=amazonaws" />
  <img src="https://img.shields.io/badge/Docker-Compose-blue?logo=docker" />
  <img src="https://img.shields.io/badge/Jenkins-CI%2FCD-red?logo=jenkins" />
  <img src="https://img.shields.io/badge/Prometheus-Monitoring-orange?logo=prometheus" />
  <img src="https://img.shields.io/badge/Grafana-Dashboard-orange?logo=grafana" />
  <img src="https://img.shields.io/badge/MongoDB-Database-green?logo=mongodb" />
</p>

---

## 📌 Project Overview

Japanese Learning Hub is a web-based Japanese language learning platform deployed on an AWS EC2 Ubuntu server.

This project demonstrates practical Cloud and DevOps implementation, including application containerization, automated deployment, CI/CD integration, infrastructure monitoring, and container monitoring.

The application uses Docker Compose to manage the frontend, backend, and MongoDB services. Jenkins automates the application deployment pipeline, while Prometheus and Grafana provide infrastructure monitoring and visualization.

### 🎯 Project Objectives

- Deploy a web application on AWS EC2.
- Containerize application services using Docker.
- Manage multiple services using Docker Compose.
- Configure Nginx as a frontend web server and API reverse proxy.
- Automate deployment using Jenkins CI/CD.
- Integrate GitHub Webhooks with Jenkins.
- Monitor EC2 infrastructure and Docker containers.
- Visualize monitoring metrics using Grafana.
- Configure email notifications through Grafana Alerting.

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Cloud Platform | AWS EC2 |
| Operating System | Ubuntu Linux |
| Version Control | Git, GitHub |
| Containerization | Docker |
| Container Management | Docker Compose |
| Web Server | Nginx |
| Backend | Node.js |
| Database | MongoDB 7 |
| CI/CD | Jenkins |
| Infrastructure Monitoring | Prometheus |
| Host Metrics | Node Exporter |
| Container Monitoring | cAdvisor |
| Visualization | Grafana |
| Alerting | Grafana Alerting, Email Notifications |

---

## 🏗️ System Architecture

The application is hosted on AWS EC2 Ubuntu. Docker Compose manages the application containers, Jenkins automates deployment, and Prometheus and Grafana monitor the infrastructure.

### Architecture Diagram

![Japanese Learning Hub AWS Architecture](architecture-diagram/Japanese%20Learning%20Hub%20AWS%20Architecture.png)

### Application Workflow

1. Developer pushes code to GitHub.
2. GitHub Webhook sends a notification to Jenkins.
3. Jenkins checks out the latest source code.
4. Jenkins validates the Docker Compose configuration.
5. Jenkins builds the Docker images.
6. Jenkins deploys the application using Docker Compose.
7. Jenkins performs an application health check.
8. Users access the application through Nginx on port 80.

### Monitoring Workflow

- Node Exporter exposes Linux host metrics.
- Prometheus collects configured metrics.
- cAdvisor provides Docker container metrics.
- Grafana visualizes monitoring data.
- Grafana Alerting sends email notifications based on configured alerting rules.

---

## ☁️ AWS EC2 Deployment

The application is deployed on an Ubuntu EC2 instance.

### Infrastructure Components

- AWS EC2 Ubuntu instance
- AWS Security Groups
- Docker Engine
- Docker Compose
- Jenkins
- Prometheus
- Node Exporter
- Grafana
- cAdvisor

### Application Access

```text
http://YOUR-EC2-PUBLIC-IP/
```

Replace the placeholder with your current EC2 public IP.

### AWS Security Group Configuration

| Port | Service | Recommended Access |
|---|---|---|
| 22 | SSH | Trusted IP only |
| 80 | Nginx / Web Application | Public, if required |
| 8080 | Jenkins | Trusted IP / VPN |
| 3000 | Grafana | Trusted IP / VPN |
| 9090 | Prometheus | Local / Private only |
| 9100 | Node Exporter | Local / Private only |
| 8081 | cAdvisor | Local / Private only |
| 5000 | Backend API | Internal Docker network |
| 27017 | MongoDB | Internal Docker network |

Never expose database credentials or internal monitoring endpoints publicly without a specific security requirement.

---

## 🐳 Docker and Docker Compose

Docker Compose is used to manage the main application services.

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

Build and start the application:

```bash
docker compose up -d --build
```

View application logs:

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

**Note:** Avoid `docker compose down -v` during normal deployment because it removes named volumes and may delete persistent database data.

---

## 🔄 Jenkins CI/CD Pipeline

Jenkins automates application building, deployment, and health verification.

**Jenkins Job:** `Japanese-Learning-Hub-CI-CD`

**Source Repository:** GitHub  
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

### Application Health Check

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

Jenkins Build #4 showed all six pipeline stages successful.

The initial GitHub webhook ping delivery was also successful. A real push-triggered build should be verified separately through Jenkins build cause and console output.

---

## 🔗 GitHub Webhook Integration

GitHub Webhooks connect the source repository with Jenkins.

**Webhook URL pattern:**

```text
http://YOUR-EC2-PUBLIC-IP:8080/github-webhook/
```

Configuration:

- Content type: `application/json`
- Event: Push events
- Active: Enabled
- Jenkins trigger: GitHub hook trigger for GITScm polling

A successful initial ping delivery was observed during setup.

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

The active host configuration is maintained at:

```text
/etc/prometheus/prometheus.yml
```

Repository configuration copy:

```text
monitoring/prometheus/prometheus.yml
```

Example scrape configuration:

```yaml
scrape_configs:
  - job_name: prometheus
    static_configs:
      - targets: ['localhost:9090']

  - job_name: node
    static_configs:
      - targets: ['localhost:9100']
```

Verify cAdvisor's Prometheus scrape target separately before relying on its metrics.

### Useful Prometheus Commands

```bash
sudo systemctl status prometheus
```

```bash
sudo systemctl status prometheus-node-exporter
```

```bash
curl -I http://localhost:9090/-/healthy
```

```bash
curl -s http://localhost:9090/api/v1/targets
```

---

## 📈 Grafana Dashboard and PromQL

Grafana is configured to use Prometheus as its data source.

**Prometheus Data Source URL:**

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

Example query when the corresponding cAdvisor metrics and labels are available:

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

1. Configure SMTP settings.
2. Create an email contact point.
3. Test email notifications.
4. Configure an alert rule.
5. Define alert conditions and evaluation settings.
6. Connect the alert rule to a notification policy.

A Grafana email contact-point test notification was successfully observed.

**Security:** Never upload Gmail App Passwords, SMTP credentials, or actual secrets to GitHub. Keep sensitive configuration outside the repository.

---

## 📸 Project Implementation Screenshots

The following images are the original screenshots from the project implementation.

### 1. AWS EC2 Instance

![AWS EC2 Instance](screenshot/EC2%20instance.png)

### 2. Docker Container Deployment

![Docker Container Deployment](screenshot/Dockercontainer.png)

### 3. Container Monitoring with cAdvisor

![Container Monitoring](screenshot/Container_monitoring.png)

### 4. GitHub Webhook Integration

![GitHub Webhook](screenshot/GithubWebhook.png)

### 5. EC2 Instance Monitoring

![Instance Monitoring](screenshot/InstanceMonitoring.png)

### 6. Jenkins CI/CD Pipeline

![Jenkins CI CD](screenshot/JenkinsCICd.png)

### 7. Live Japanese Learning Hub Authentication

![Live Application Authentication](screenshot/LiveApplicationAuth.png)

### 8. Live Application Working

![Live Application Working](screenshot/LiveApplicationWork.png)

### 9. Grafana Monitoring Dashboard

![Grafana Monitoring](screenshot/Monitoring.png)

### 10. Grafana Notification and Alerting

![Grafana Notification and Alerting](screenshot/NotificationAndAlerting.png)

### 11. Prometheus Targets

![Prometheus Targets](screenshot/Prometheus_Target.png)

### 12. AWS Security Group Configuration

![AWS Security Group](screenshot/Security%20Group.png)

### 13. Email Notification

![AWS Security Group](screenshot/Email%Notification.png)

---

## 📁 Repository Structure

```text
Japanese_Learning_Hub/
│
├── architecture-diagram/
│   ├── .gitkeep
│   └── Japanese Learning Hub Architecture Diagram.png
│
├── screenshots/
│   ├── Container_monitoring.png
│   ├── Dockercontainer.png
│   ├── EC2 instance.png
│   ├── GithubWebhook.png
│   ├── InstanceMonitoring.png
│   ├── JenkinsCICd.png
│   ├── LiveApplicationAuth.png
│   ├── LiveApplicationWork.png
│   ├── Monitoring.png
│   ├── NotificationAndAlerting.png
│   ├── Prometheus_Target.png
│   └── Security Group.png
│
├── monitoring/
│   ├── prometheus/
│   │   └── prometheus.yml
│   └── grafana/
│       └── grafana.ini.example
│
├── backend/
├── frontend/
├── nginx/
│
├── docker-compose.yml
├── Jenkinsfile
└── README.md
```

---

## 🔐 Security Best Practices

- Restrict SSH access to trusted IP addresses.
- Restrict Jenkins and Grafana access to trusted administrators.
- Do not expose MongoDB publicly.
- Keep Prometheus, Node Exporter, and cAdvisor private.
- Store application secrets in protected environment files.
- Never commit `.env`, SMTP passwords, or Jenkins credentials.
- Use HTTPS for production application access.
- Treat Jenkins Docker access as highly privileged.

---

## 🚀 Future Improvements

- Configure HTTPS with a domain and SSL certificate.
- Add automated MongoDB backups.
- Implement centralized log management.
- Expand Grafana dashboards and alert rules.
- Verify and expand Prometheus exporter integration.
- Improve deployment security and access control.
- Introduce additional CI/CD quality checks.

---

## 👨‍💻 Author

**Nayan Sahane**

Cloud & DevOps Enthusiast | AWS | Docker | Jenkins | Kubernetes | Monitoring

- GitHub: [NayanSahane2544](https://github.com/NayanSahane2544)
- Project Repository: [Japanese Learning Hub](https://github.com/NayanSahane2544/Japanese_Learning_Hub)

---

⭐ If you find this project useful, consider giving the repository a star!

**Built with learning, automation, and continuous improvement.**
