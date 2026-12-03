
pipeline {
    agent any

    options {
        timestamps()
        disableConcurrentBuilds()
        skipDefaultCheckout(true)
    }

    environment {
        COMPOSE_PROJECT = 'japanese_learning_hub'
        ENV_FILE = '/var/lib/jenkins/app-config/japanese-hub.env'
    }

    stages {

        stage('Checkout') {
            steps {
                checkout scm
                echo 'GitHub repository checkout successful'
            }
        }

        stage('Validate Configuration') {
            steps {
                sh '''
                    set -e

                    test -r "$ENV_FILE"

                    docker compose \
                      -p "$COMPOSE_PROJECT" \
                      --env-file "$ENV_FILE" \
                      config --quiet

                    echo "Docker Compose configuration is valid"
                '''
            }
        }

        stage('Build Docker Images') {
            steps {
                sh '''
                    set -e

                    docker compose \
                      -p "$COMPOSE_PROJECT" \
                      --env-file "$ENV_FILE" \
                      build frontend backend
                '''
            }
        }

        stage('Deploy Application') {
            steps {
                sh '''
                    set -e

                    docker compose \
                      -p "$COMPOSE_PROJECT" \
                      --env-file "$ENV_FILE" \
                      up -d --no-build frontend backend

                    echo "Application deployment command completed"
                '''
            }
        }

        stage('Health Check') {
            steps {
                sh '''
                    set -e

                    echo "Waiting for application health..."

                    for i in $(seq 1 30); do
                        if curl -fsS http://127.0.0.1/api/health; then
                            echo ""
                            echo "Application is healthy!"
                            exit 0
                        fi

                        echo "Attempt $i: Application not ready yet"
                        sleep 5
                    done

                    echo "Health check failed"
                    docker compose \
                      -p "$COMPOSE_PROJECT" \
                      --env-file "$ENV_FILE" \
                      ps

                    exit 1
                '''
            }
        }
    }

    post {
        success {
            echo 'Japanese Learning Hub deployment successful!'
        }

        failure {
            echo 'Pipeline failed. Check the Jenkins console output.'
        }

        always {
            echo 'CI/CD pipeline execution completed.'
        }
    }
}

