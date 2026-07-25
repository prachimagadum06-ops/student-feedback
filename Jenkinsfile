pipeline {
  agent any

  stages {
    stage('Clone Repository') {
      steps {
        echo 'Cloning repository...'
        git branch: 'main', url: 'https://github.com/your-username/student-feedback-website.git'
      }
    }

    stage('Install Dependencies') {
      steps {
        echo 'Installing Node dependencies...'
        sh 'npm install'
      }
    }

    stage('Build Docker Image') {
      steps {
        echo 'Building Docker image...'
        sh 'docker build -t student-feedback-website:latest .' 
      }
    }

    stage('Deploy Container') {
      steps {
        echo 'Stopping old container if it exists...'
        sh 'docker rm -f student-feedback-website || true'
        echo 'Starting the new container...'
        sh 'docker run -d -p 3000:3000 --name student-feedback-website student-feedback-website:latest'
      }
    }

    stage('Deployment Success') {
      steps {
        echo 'Deployment completed successfully! Application is available at http://localhost:3000'
      }
    }
  }
}
