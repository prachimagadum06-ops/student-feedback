# Student Feedback Website

## Project Overview
A responsive student feedback website built with Node.js, Express, HTML, CSS, and JavaScript. Students can submit feedback, which is stored in a JSON file. The project is containerized with Docker and can be deployed using Jenkins on an AWS EC2 instance.

## Features
- Responsive student feedback form
- Server-side validation
- Feedback stored in feedback.json
- Admin page to view all feedback
- Docker support
- Jenkins CI/CD pipeline
- AWS EC2 deployment instructions

## Technologies Used
- Frontend: HTML5, CSS3, JavaScript
- Backend: Node.js, Express.js
- Storage: JSON file
- Containerization: Docker
- CI/CD: Jenkins
- Cloud: AWS EC2

## Installation Steps
1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   npm start
   ```
4. Open the application in your browser at:
   ```text
   http://localhost:3000
   ```

## API Endpoints
- GET /feedback - Retrieve all feedback
- POST /feedback - Submit new feedback
- GET /admin - View the admin page

## Docker Instructions
Build the image:
```bash
docker build -t student-feedback-website:latest .
```

Run the container:
```bash
docker run -d -p 3000:3000 --name student-feedback-website student-feedback-website:latest
```

View containers:
```bash
docker ps
```

Stop the container:
```bash
docker stop student-feedback-website
```

Remove the container:
```bash
docker rm student-feedback-website
```

## Jenkins Pipeline
The Jenkinsfile includes stages to:
1. Clone the repository
2. Install dependencies
3. Build the Docker image
4. Stop and remove the old container
5. Run the new container
6. Display a success message

## AWS Deployment
### 1. Launch an Ubuntu EC2 instance
- Choose Ubuntu 22.04 LTS
- Open ports 22 and 3000 in the security group

### 2. Install Git
```bash
sudo apt update
sudo apt install -y git
```

### 3. Install Docker
```bash
sudo apt install -y docker.io
sudo systemctl enable docker
sudo systemctl start docker
sudo usermod -aG docker ubuntu
```

### 4. Install Jenkins
```bash
sudo apt update
sudo apt install -y openjdk-17-jdk
curl -fsSL https://pkg.jenkins.io/debian/jenkins.io.key | sudo tee /usr/share/keyrings/jenkins-keyring.asc > /dev/null
echo deb [signed-by=/usr/share/keyrings/jenkins-keyring.asc] https://pkg.jenkins.io/debian binary/ | sudo tee /etc/apt/sources.list.d/jenkins.list > /dev/null
sudo apt update
sudo apt install -y jenkins
sudo systemctl enable jenkins
sudo systemctl start jenkins
```

### 5. Configure Jenkins permissions for Docker
```bash
sudo usermod -aG docker jenkins
sudo systemctl restart jenkins
```

### 6. Clone the repository on EC2
```bash
git clone https://github.com/your-username/student-feedback-website.git
cd student-feedback-website
```

### 7. Run the Jenkins pipeline
- Open Jenkins in your browser at http://<EC2-Public-IP>:8080
- Create a new pipeline job
- Point it to your GitHub repository
- Run the job

### 8. Access the application
```text
http://<EC2-Public-IP>:3000
```

## GitHub Commands
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/your-username/student-feedback-website.git
git push -u origin main
```

## Testing
- Submit feedback using the form.
- Verify the data is stored in feedback.json.
- View all feedback on the admin page.
- Test the Docker container with docker ps and docker logs.
- Verify the Jenkins deployment by checking the pipeline output.
- Test the app on AWS EC2 using http://<EC2-Public-IP>:3000.

## Project Structure
```text
feedback-website/
├── public/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── admin.html
├── server.js
├── feedback.json
├── package.json
├── Dockerfile
├── Jenkinsfile
├── README.md
└── .gitignore
```

## Screenshots
- Placeholder: Add screenshots of the feedback form and admin page here.

## Future Enhancements
- Add authentication for admin access
- Store feedback in a database instead of a JSON file
- Add export to CSV
- Add charts and analytics
