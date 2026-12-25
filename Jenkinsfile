pipeline {
    agent any

    stages {
        stage('Install Dependencies') {
            steps {
                sh 'npm ci'
            }
        }
        stage('Test') {
            steps {
                sh 'npm test'
            }
        }
        stage('Build Docker Image') {
            steps {
                sh 'docker build -t inventory-api .'
            }
        }
        stage('Deploy') {
            steps {
                sh 'docker rm -f inventory || true'
                sh 'docker run -d --name inventory --restart unless-stopped -p 3000:3000 inventory-api'
                sh 'sleep 5'
                sh 'curl -f http://localhost:3000/health'
            }
        }
    }
}