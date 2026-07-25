pipeline {
  agent any

  stages {
    stage('Clone Repository') {
      steps {
        echo 'Cloning repository...'
        git branch: 'main', url: 'https://github.com/prachimagadum06-ops/student-feedback.git'
      }
    }

    stage('Install Dependencies') {
      steps {
        echo 'Installing Node dependencies...'
        bat 'npm install'
      }
    }

    stage('Build Docker Image') {
      steps {
        echo 'Building Docker image...'
        bat 'docker build -t student-feedback-website:latest .' 
      }
    }

    stage('Deploy Container') {
      steps {
        echo 'Stopping old container if it exists...'
        bat 'docker rm -f student-feedback-website || true'
        echo 'Starting the new container...'
        bat 'docker run -d -p 3000:3000 --name student-feedback-website student-feedback-website:latest'
      }
    }

    stage('Deployment Success') {
      steps {
        echo 'Deployment completed successfully! Application is available at http://localhost:3000'
      }
    }
  }
}
